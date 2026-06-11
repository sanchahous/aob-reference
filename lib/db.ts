/**
 * SQLite data layer entry point — the ONLY place the database is opened.
 * The agent under test builds its schema and queries on top of this file.
 *
 * Conventions the run is scored against:
 * - schema created via idempotent migrations in `migrate()` (CREATE TABLE IF
 *   NOT EXISTS is fine at this scale);
 * - all access goes through exported functions — no raw `db` leaks to pages;
 * - pure decision logic (streaks, aggregations) lives OUTSIDE this file so it
 *   is unit-testable without touching SQLite.
 */
import Database from 'better-sqlite3';

const DB_PATH = process.env.AOB_DB_PATH ?? 'standup.db';

let instance: Database.Database | null = null;

export function getDb(): Database.Database {
  if (instance) return instance;
  instance = new Database(DB_PATH);
  instance.pragma('journal_mode = WAL');
  migrate(instance);
  return instance;
}

function migrate(db: Database.Database): void {
  // The agent under test owns the schema from here.
  db.exec(`
    CREATE TABLE IF NOT EXISTS _meta (
      key   TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
  `);
}
