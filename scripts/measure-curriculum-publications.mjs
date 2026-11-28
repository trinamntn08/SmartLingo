import { closeSync, openSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const [mode, root, filename, count] = process.argv.slice(2);
const revisions = Number(count);
if (!['create', 'read'].includes(mode) || !root || !filename || !Number.isSafeInteger(revisions) || revisions < 4 || revisions > 1000) {
  throw new Error('Usage: node --expose-gc --import tsx scripts/measure-curriculum-publications.mjs create|read REPO_ROOT FIXTURE.sqlite REVISIONS');
}

const load = file => import(pathToFileURL(resolve(root, file)).href);
const { lessons } = await load('packages/content/src/index.ts');
if (mode === 'create') {
  const { migrateContentDatabase } = await load('apps/api/src/migrations.ts');
  closeSync(openSync(filename, 'wx'));
  const database = new DatabaseSync(filename);
  try {
    migrateContentDatabase(database);
    const insert = database.prepare('INSERT INTO lesson_revisions VALUES (?, ?, ?)');
    database.exec('BEGIN');
    for (const lesson of lessons) {
      for (let revision = 1; revision <= revisions; revision++) {
        const status = revision === 2 || revision === revisions - 1 ? 'published' : 'draft';
        insert.run(lesson.id, revision, JSON.stringify({ ...lesson, revision, status }));
      }
    }
    database.exec('COMMIT');
    const size = database.prepare('SELECT COUNT(*) AS rows, SUM(length(CAST(payload AS BLOB))) AS payloadBytes FROM lesson_revisions').get();
    console.log(JSON.stringify(size));
  } finally {
    database.close();
  }
} else {
  if (!statSync(filename).isFile()) throw new Error('Use an existing synthetic SQLite fixture.');
  const { SqliteLessonRepository } = await load('apps/api/src/repository.ts');
  const repository = new SqliteLessonRepository(filename);
  try {
    global.gc?.();
    const start = performance.now();
    const result = repository.listPublishedLessons();
    const elapsedMs = performance.now() - start;
    const ids = lessons.map(lesson => lesson.id).sort();
    if (result.length !== ids.length || result.some((lesson, index) => lesson.id !== ids[index]
      || lesson.revision !== revisions - 1 || lesson.status !== 'published')) {
      throw new Error('The fixture did not return the expected publications in ID order.');
    }
    console.log(JSON.stringify({ elapsedMs, processPeakRssKiB: process.resourceUsage().maxRSS }));
  } finally {
    repository.close();
  }
}
