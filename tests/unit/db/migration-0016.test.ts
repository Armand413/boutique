import { afterEach, describe, expect, it } from 'vitest';
import { bundledMigrations, migrate } from '../../../src/main/db/migrations';
import { seedSystem } from '../../../src/main/db/seed';
import { createTestDatabase, type TestDatabase } from './helpers';

let test: TestDatabase | null = null;

afterEach(() => {
  test?.cleanup();
  test = null;
});

describe('migration 0016 : garantie par défaut à 0 mois (D107)', () => {
  it('remet à 0 la garantie proposée par les catégories sans toucher aux produits', () => {
    test = createTestDatabase({ migrateAndSeed: false });
    const { db } = test;
    migrate(db, bundledMigrations().slice(0, 15));
    seedSystem(db);
    db.prepare('UPDATE categories SET default_warranty_months = 12').run();
    const family = db
      .prepare('SELECT id FROM categories ORDER BY id LIMIT 1')
      .pluck()
      .get() as number;
    const productId = Number(
      db
        .prepare(
          "INSERT INTO products (name, category_id, product_type, warranty_months) VALUES ('Téléviseur 43', ?, 'electronics', 12)",
        )
        .run(family).lastInsertRowid,
    );

    const applied = migrate(db, bundledMigrations().slice(0, 16));
    expect(applied.map((migration) => migration.version)).toEqual([16]);
    expect(
      db
        .prepare('SELECT count(*) FROM categories WHERE default_warranty_months <> 0')
        .pluck()
        .get(),
    ).toBe(0);
    expect(
      db.prepare('SELECT warranty_months FROM products WHERE id = ?').pluck().get(productId),
    ).toBe(12);
    expect(db.pragma('integrity_check', { simple: true })).toBe('ok');
  });

  it('crée les familles d’une nouvelle installation sans garantie proposée', () => {
    test = createTestDatabase();
    expect(
      test.db.prepare('SELECT max(default_warranty_months) FROM categories').pluck().get(),
    ).toBe(0);
  });
});
