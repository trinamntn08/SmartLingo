import { lessonSchema, type Lesson } from '@smartlingo/domain';

// This is the immutable v1 format used by live databases and accepted by snapshot recovery.
export const curriculumSchemaVersionV1 = 1;
export const lessonRevisionsTableSqlV1 = `CREATE TABLE lesson_revisions (
  id TEXT NOT NULL,
  revision INTEGER NOT NULL CHECK (revision > 0),
  payload TEXT NOT NULL,
  PRIMARY KEY (id, revision)
) STRICT`;

export class InvalidStoredLessonError extends Error {
  constructor() {
    // Do not include stored payloads in logs or HTTP errors.
    super('Stored lesson failed validation');
    this.name = 'InvalidStoredLessonError';
  }
}

export function decodeLessonRevision(row: Record<string, unknown>): Lesson {
  try {
    if (typeof row.payload !== 'string') throw new Error('Missing payload');
    const lesson = lessonSchema.parse(JSON.parse(row.payload));
    if (lesson.id !== row.id || lesson.revision !== row.revision) throw new Error('Revision mismatch');
    return lesson;
  } catch {
    throw new InvalidStoredLessonError();
  }
}
