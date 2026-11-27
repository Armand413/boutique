import { randomBytes } from 'node:crypto';
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { AppError } from '@shared/ipc/errors';
import type { BackupPreview } from '@shared/schemas/backup';
import { integrityProblems, openDatabase } from '../db/connection';
import { bundledMigrations } from '../db/migrations';
import { unwrapEscrow } from '../db/keystore';
import {
  databaseWrappingKey,
  decodeBackup,
  readBackupHeader,
  type BackupContent,
  type BackupHeader,
  type KdfInfo,
} from './backup-format';
import { deriveBackupKey } from './backup-secret';

const TOKEN_TTL_MS = 15 * 60_000;

/** Fichiers choisis pour une restauration : l'interface ne manipule qu'un jeton, jamais un chemin. */
export class RestoreTokens {
  private readonly tokens = new Map<string, { path: string; expires: number }>();

  issue(path: string): string {
    const token = randomBytes(16).toString('hex');
    this.tokens.set(token, { path, expires: Date.now() + TOKEN_TTL_MS });
    return token;
  }

  take(token: string): string {
    const entry = this.tokens.get(token);
    this.tokens.delete(token);
    if (entry === undefined || entry.expires < Date.now()) {
      throw new AppError('NOT_FOUND', 'Choisissez de nouveau le fichier de sauvegarde.');
    }
    return entry.path;
  }
}

function latestSchemaVersion(): number {
  return Math.max(...bundledMigrations().map((migration) => migration.version));
}

/** Aperçu d'un fichier choisi (en-tête lisible sans mot de passe). */
export function previewBackup(path: string, token: string): BackupPreview {
  const header = readBackupHeader(readFileSync(path));
  return {
    token,
    fileName: basename(path),
    kind: header.kind,
    createdAt: header.createdAt,
    shopName: header.shopName,
    appVersion: header.appVersion,
    protection: header.format === 1 ? 'password' : 'database',
    compatible: header.schemaVersion <= latestSchemaVersion(),
  };
}

export interface PreparedRestore {
  header: BackupHeader;
  /** Base déchiffrée, vérifiée, écrite à côté de la base courante. */
  temporaryFile: string;
  databaseKey: Buffer;
  escrow: string | null;
  /** Secret d'une sauvegarde à mot de passe (format 1), gardé sur un poste qui n'en a pas. */
  passwordSecret: { kdf: KdfInfo; key: Buffer } | null;
}

/**
 * Ouvre le contenu d'une sauvegarde. Format 1 : mot de passe des sauvegardes. Format 2 (D101) : clé
 * de la base courante (même installation), sinon clé de récupération appliquée au séquestre de
 * l'en-tête (autre poste, Windows réinstallé).
 */
async function openContent(
  file: Buffer,
  header: BackupHeader,
  secret: string | null,
  currentKey: Buffer | null,
): Promise<BackupContent & { passwordSecret: PreparedRestore['passwordSecret'] }> {
  if (header.format === 1) {
    if (secret === null) {
      throw new AppError('VALIDATION_ERROR', 'Saisissez le mot de passe de cette sauvegarde.');
    }
    const key = await deriveBackupKey(secret, header.kdf);
    return { ...decodeBackup(file, key), passwordSecret: { kdf: header.kdf, key } };
  }
  if (currentKey !== null) {
    try {
      return { ...decodeBackup(file, databaseWrappingKey(currentKey)), passwordSecret: null };
    } catch (error) {
      if (!(error instanceof AppError) || error.code !== 'INVALID_CREDENTIALS') throw error;
    }
  }
  if (secret === null || header.escrow === null) {
    throw new AppError(
      'INVALID_CREDENTIALS',
      header.escrow === null
        ? 'Cette sauvegarde vient d’une autre installation et ne porte pas de séquestre : elle ne peut pas être ouverte ici.'
        : 'Cette sauvegarde vient d’une autre installation : saisissez la clé de récupération de la boutique.',
    );
  }
  const databaseKey = await unwrapEscrow(header.escrow, secret);
  return { ...decodeBackup(file, databaseWrappingKey(databaseKey)), passwordSecret: null };
}

/**
 * Prépare une restauration sans toucher à la base courante : secret, étiquette GCM,
 * empreinte, version du schéma, puis ouverture et `integrity_check` de la copie (B.3, B.8).
 */
export async function prepareRestore(
  path: string,
  secret: string | null,
  dataDirectory: string,
  currentKey: Buffer | null,
): Promise<PreparedRestore> {
  const file = readFileSync(path);
  const header = readBackupHeader(file);
  if (header.schemaVersion > latestSchemaVersion()) {
    throw new AppError(
      'CONFLICT',
      'Cette sauvegarde vient d’une version plus récente de l’application : mettez-la à jour d’abord.',
    );
  }
  const content = await openContent(file, header, secret, currentKey);
  const temporaryFile = join(dataDirectory, `restauration-${randomBytes(6).toString('hex')}.db`);
  writeFileSync(temporaryFile, content.database, { mode: 0o600 });
  try {
    const db = openDatabase(temporaryFile, content.databaseKey);
    const problems = integrityProblems(db);
    db.close();
    if (problems.length > 0)
      throw new AppError(
        'VALIDATION_ERROR',
        'La base contenue dans cette sauvegarde est endommagée.',
      );
  } catch (error) {
    rmSync(temporaryFile, { force: true });
    for (const suffix of ['-wal', '-shm']) rmSync(`${temporaryFile}${suffix}`, { force: true });
    if (error instanceof AppError) throw error;
    throw new AppError('VALIDATION_ERROR', 'La base contenue dans cette sauvegarde est illisible.');
  }
  for (const suffix of ['-wal', '-shm']) rmSync(`${temporaryFile}${suffix}`, { force: true });
  return {
    header,
    temporaryFile,
    databaseKey: content.databaseKey,
    escrow: content.escrow,
    passwordSecret: content.passwordSecret,
  };
}
