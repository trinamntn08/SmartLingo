import type { DatabaseSync } from 'node:sqlite';
import { curriculumSchemaVersionV1, lessonRevisionsTableSqlV1 } from './curriculum-sqlite';

export function migrateContentDatabase(database: DatabaseSync): void {
  database.exec('BEGIN IMMEDIATE');
  try {
    const version = database.prepare('PRAGMA user_version').get()?.user_version;
    if (typeof version !== 'number' || version < 0 || version > curriculumSchemaVersionV1) {
      throw new Error('Unsupported content database schema version');
    }
    if (version === 0) {
      database.exec(`${lessonRevisionsTableSqlV1}; PRAGMA user_version = ${curriculumSchemaVersionV1};`);
    }
    database.exec('COMMIT');
  } catch (error) {
    database.exec('ROLLBACK');
    throw error;
  }
}
