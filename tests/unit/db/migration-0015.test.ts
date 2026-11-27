import { afterEach, describe, expect, it } from 'vitest';
import { bundledMigrations, migrate } from '../../../src/main/db/migrations';
import { seedSystem } from '../../../src/main/db/seed';
import { createTestDatabase, type TestDatabase } from './helpers';

let test: TestDatabase | null = null;

afterEach(() => {
  test?.cleanup();
  test = null;
});

function triggerSql(test: TestDatabase): string {
  return test.db
    .prepare("SELECT sql FROM sqlite_master WHERE type = 'trigger' AND name = 'trg_sales_complete'")
    .pluck()
    .get() as string;
}

describe('migration 0015 : plus de plafond de crédit (D100)', () => {
  it('retire le contrôle du plafond et garde les autres règles de validation', () => {
    test = createTestDatabase({ migrateAndSeed: false });
    migrate(test.db, bundledMigrations().slice(0, 14));
    seedSystem(test.db);
    expect(triggerSql(test)).toContain('SALE_CREDIT_LIMIT');

    const applied = migrate(test.db, bundledMigrations().slice(0, 15));
    expect(applied.map((migration) => migration.version)).toEqual([15]);
    const sql = triggerSql(test);
    expect(sql).not.toContain('SALE_CREDIT_LIMIT');
    for (const rule of ['SALE_EMPTY', 'SALE_TOTALS', 'SALE_PAYMENTS', 'SALE_SERIAL_REQUIRED']) {
      expect(sql).toContain(rule);
    }
    expect(test.db.pragma('integrity_check', { simple: true })).toBe('ok');
  });
});
