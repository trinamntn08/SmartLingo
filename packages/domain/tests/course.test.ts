import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash, randomUUID } from 'node:crypto';
import { openCoursePilot, lessons } from '@smartlingo/content';
import { openCourseSchema, courseEventSchema, courseDayProgress, courseDayProgressRevision, courseLessonStageForBlock,
  courseLessonStageId, courseLessonStages, nextCourseDay, resumeCourseDay, gradeCourseChoice, type CourseEvent, type CourseDay } from '../src';

const course = openCoursePilot;
const day = course.days[0];
const event = (blockId: string, fields: Record<string, unknown> = {}): CourseEvent => courseEventSchema.parse({
  id: randomUUID(), courseId: course.id, courseRevision: courseDayProgressRevision(course, day), dayId: day.id,
  blockId, occurredAt: '2026-11-17T09:00:00Z', kind: 'study', ...fields,
});

test('the original five-lesson opening is a draft with exact canonical support and provenance', () => {
  assert.equal(openCourseSchema.parse(course).status, 'draft');
  assert.deepEqual(course.days.slice(0, 5).map(studyDay => studyDay.title), [
    'Meet a neighbour', 'Introduce yourself', 'Spell your name', 'Ask someone to repeat', 'Confirm a time',
  ]);
  for (const studyDay of course.days) {
    assert.equal(studyDay.vocabulary.length >= 6 && studyDay.vocabulary.length <= 10, true);
    for (const word of studyDay.vocabulary) {
      const canonical = lessons.flatMap(lesson => lesson.vocabulary).find(entry => entry.id === word.id);
      assert.deepEqual(word, canonical);
    }
  }
  assert.deepEqual(course.sources, []);
  assert.match(course.provenance!.rights, /Original SmartLingo/);
  assert.doesNotMatch(JSON.stringify(course), /Mirabelle Tinio|00-basic-greetings/);
  assert.throws(() => openCourseSchema.parse({ ...course, provenance: undefined }), /explicit authorship/);
  const source = {
    id: 'example.source', title: 'Example source', creator: 'Author', sourceUrl: 'https://example.org/source',
    license: 'CC-BY-4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    copyrightNotice: 'Author, 2026', retrievedOn: '2026-11-22', changes: 'Reordered examples',
    scope: 'Text only', excludedAssets: ['Audio'],
  };
  assert.equal(openCourseSchema.parse({ ...course, sources: [source] }).sources.length, 1);
  assert.throws(() => openCourseSchema.parse({ ...course, sources: [{ ...source, license: 'unknown' }] }));
  assert.throws(() => openCourseSchema.parse({ ...course, sources: [{ ...source, sourceUrl: 'http://example.org/source' }] }));
  const first = day.blocks[0];
  assert.throws(() => openCourseSchema.parse({ ...course, days: [{ ...day, blocks: [first, ...day.blocks] }, ...course.days.slice(1)] }), /Duplicate/);
});

test('optional unit metadata groups every authored day once and in order', () => {
  const [unit, neighbourhood, market] = course.units!;
  assert.equal(unit.title, 'Your first conversations in France');
  assert.equal(neighbourhood.title, 'Get around your neighbourhood');
  assert.deepEqual(unit.dayIds, course.days.slice(0, 7).map(studyDay => studyDay.id));
  assert.deepEqual(neighbourhood.dayIds, course.days.slice(7, 14).map(studyDay => studyDay.id));
  assert.deepEqual(market.dayIds, course.days.slice(14).map(studyDay => studyDay.id));
  assert.equal(openCourseSchema.parse({ ...course, units: undefined }).units, undefined);
  for (const dayIds of [unit.dayIds.slice(1), [...unit.dayIds].reverse(), [unit.dayIds[1], ...unit.dayIds.slice(1)]]) {
    assert.throws(() => openCourseSchema.parse({ ...course, units: [{ ...unit, dayIds }, neighbourhood, market] }), /cover each day once/);
  }
});

test('compact copy matches the original choice order and has a single dialogue and reflection', () => {
  assert.ok(course.days.slice(0, 5).every(studyDay => studyDay.compact));
  const compact = day.compact!;
  for (const invalidDay of [
    { ...day, compact: { ...compact, practice: [...compact.practice].reverse() } },
    { ...day, blocks: day.blocks.filter(block => block.kind !== 'dialogue') },
  ]) {
    assert.throws(() => openCourseSchema.parse({ ...course, days: [invalidDay, ...course.days.slice(1)] }), /Compact days/);
  }
});

test('choice validation rejects unavailable answers and schema rejects broken answer references', () => {
  for (const studyDay of course.days) for (const block of studyDay.blocks) if (block.kind === 'choice') {
    assert.equal(gradeCourseChoice(block, block.answerId), 'correct');
    const wrong = block.choices.find(choice => choice.id !== block.answerId)!;
    assert.equal(gradeCourseChoice(block, wrong.id), 'incorrect');
    assert.throws(() => gradeCourseChoice(block, 'not-an-option'));
    const invalid = { ...studyDay, blocks: studyDay.blocks.map(item => item.id === block.id ? { ...block, answerId: 'missing.option' } : item) };
    assert.throws(() => openCourseSchema.parse({ ...course, days: course.days.map(item => item.id === studyDay.id ? invalid : item) }));
  }
});

test('navigation and unsupported completion do not award study; each required activity must be recorded', () => {
  const first = day.blocks[0];
  const partial = [event(first.id, { kind: 'navigation' }), event(first.id, { kind: 'completion' })];
  assert.equal(courseDayProgress(course, day, partial).completed, false);
  assert.equal(courseDayProgress(course, day, partial).completedBlockIds.size, 0);
  assert.equal(nextCourseDay(course, partial)?.id, day.id);
  const activities = day.blocks.map(block => event(block.id, block.kind === 'choice'
    ? { kind: 'choice', choiceId: block.answerId, result: 'correct', supported: false }
    : block.kind === 'reflection' ? { kind: 'reflection' } : {}));
  assert.equal(courseDayProgress(course, day, activities).canComplete, true);
  assert.equal(courseDayProgress(course, day, activities).completed, false);
  const completed = [...activities, event(first.id, { kind: 'completion' })];
  assert.equal(courseDayProgress(course, day, completed).completed, true);
  assert.equal(nextCourseDay(course, completed)?.id, course.days[1].id);
  assert.equal(courseDayProgress({ ...course, revision: course.revision + 1 }, day, completed).completed, true);
  assert.equal(courseDayProgress(course, { ...day, progressRevision: course.revision + 1 }, completed).completed, false);
});

test('compact finish requires dialogue study and an explicit finish without awarding quiz credit', () => {
  const dialogue = day.blocks.find(block => block.kind === 'dialogue')!;
  const reflection = day.blocks.find(block => block.kind === 'reflection')!;
  const navigation = event(reflection.id, { kind: 'navigation' });
  const study = event(dialogue.id);
  const finish = event(reflection.id, { kind: 'completion', occurredAt: '2026-11-17T09:01:00Z' });
  assert.equal(courseDayProgress(course, day, [navigation, finish]).completed, false);
  const earlyFinish = event(reflection.id, { kind: 'completion', occurredAt: '2026-11-17T08:59:00Z' });
  assert.equal(courseDayProgress(course, day, [earlyFinish, study]).completed, false);
  assert.equal(courseDayProgress(course, day, [study, navigation]).canComplete, true);
  assert.equal(courseDayProgress(course, day, [study, navigation]).completed, false);
  const finished = courseDayProgress(course, day, [study, navigation, finish]);
  assert.equal(finished.completed, true);
  assert.deepEqual([...finished.completedBlockIds], [dialogue.id]);
  assert.equal(courseDayProgress(course, { ...day, compact: undefined }, [study, navigation, finish]).completed, false);
  assert.equal(nextCourseDay(course, [study, navigation, finish])?.id, course.days[1].id);
});

test('wrong answers, forged result flags, unrelated blocks and other revisions cannot complete practice', () => {
  const block = day.blocks.find(item => item.kind === 'choice')!;
  assert.equal(block.kind, 'choice');
  if (block.kind !== 'choice') return;
  const wrong = block.choices.find(choice => choice.id !== block.answerId)!;
  for (const attempt of [
    event(block.id, { kind: 'choice', choiceId: wrong.id, result: 'incorrect', supported: false }),
    event(block.id, { kind: 'choice', choiceId: wrong.id, result: 'correct', supported: false }),
    event(block.id, { kind: 'choice', choiceId: 'unknown.option', result: 'correct', supported: false }),
    event(block.id, { kind: 'choice', choiceId: block.answerId, result: 'correct', supported: false, courseRevision: course.revision + 1 }),
    event('missing.block'),
  ]) assert.equal(courseDayProgress(course, day, [attempt]).completedBlockIds.size, 0);
});

test('resume is chronological across timezone offsets; hints survive reload and retries are idempotent', () => {
  const first = event(day.blocks[0].id, { kind: 'navigation', occurredAt: '2026-11-17T11:00:00+02:00' });
  const later = event(day.blocks[1].id, { kind: 'navigation', occurredAt: '2026-11-17T09:01:00Z' });
  const choice = day.blocks.find(block => block.kind === 'choice')!;
  const hint = event(choice.id, { kind: 'support' });
  const progress = courseDayProgress(course, day, [later, first, later, hint]);
  assert.equal(progress.lastBlockId, later.blockId);
  assert.equal(progress.supportedBlockIds.has(choice.id), true);
  assert.throws(() => courseDayProgress(course, day, [first, { ...first, blockId: later.blockId }]), /Conflicting/);
});

function completeDay(studyDay: CourseDay): CourseEvent[] {
  const scope = { dayId: studyDay.id, courseRevision: courseDayProgressRevision(course, studyDay) };
  return [...studyDay.blocks.map(block => event(block.id, { ...scope, ...(block.kind === 'choice'
    ? { kind: 'choice', choiceId: block.answerId, result: 'correct', supported: false }
    : block.kind === 'reflection' ? { kind: 'reflection' } : {}) })),
  event(studyDay.blocks.at(-1)!.id, { ...scope, kind: 'completion' })];
}

test('rewriting Lesson 1 starts fresh while later lessons keep their earlier event scopes', () => {
  const { progressRevision: secondRevision, compact: _secondCopy, ...originalSecondDay } = course.days[1];
  assert.equal(secondRevision, 2);
  assert.equal(createHash('sha256').update(JSON.stringify(originalSecondDay)).digest('hex'),
    '81b0966bd50e30787d8d355e71eadce5e4585cbbab9370cebed9dfffda083d11');
  assert.equal(course.revision, 7);
  assert.deepEqual(course.days.slice(0, 5).map(studyDay => courseDayProgressRevision(course, studyDay)), [5, 2, 3, 3, 3]);
  assert.equal(nextCourseDay(course, course.days.slice(0, 5).flatMap(completeDay))?.id, course.days[5].id);
  const oldHistory = completeDay({ ...day, progressRevision: 1 });
  assert.equal(oldHistory.every(attempt => attempt.courseRevision === 1), true);
  assert.equal(courseDayProgress(course, day, oldHistory).completedBlockIds.size, 0);
  assert.equal(nextCourseDay(course, oldHistory)?.id, day.id);
  const laterHistory = course.days.slice(1).flatMap(completeDay);
  assert.ok(course.days.slice(1).every(lesson => courseDayProgress(course, lesson, laterHistory).completed));
  assert.equal(nextCourseDay(course, [...oldHistory, ...laterHistory])?.id, day.id);
  assert.equal(nextCourseDay(course, course.days.flatMap(completeDay)), undefined);
});

test('days default to the current release and explicit progress scopes cannot point into the future', () => {
  assert.equal(courseDayProgressRevision(course, { ...day, progressRevision: undefined }), course.revision);
  const updatedDay = { ...day, progressRevision: 4 };
  assert.equal(courseDayProgress(course, updatedDay, completeDay(day)).completed, false);
  for (const progressRevision of [0, -1, 1.5, course.revision + 1]) {
    assert.throws(() => openCourseSchema.parse({ ...course, days: [{ ...day, progressRevision }, ...course.days.slice(1)] }));
  }
});

test('resume respects the latest compatible visit and ignores unknown days, blocks, courses and revisions', () => {
  const second = course.days[1];
  assert.equal(resumeCourseDay(course, [])?.id, day.id);
  const visit = event(second.blocks[2].id, { dayId: second.id, courseRevision: 2, kind: 'navigation' });
  const revisit = event(day.blocks[1].id, { kind: 'navigation', occurredAt: '2026-11-17T09:01:00Z' });
  assert.equal(resumeCourseDay(course, [visit])?.id, second.id);
  assert.equal(resumeCourseDay(course, [revisit, visit])?.id, day.id);
  assert.equal(courseDayProgress(course, second, [visit, revisit]).lastBlockId, second.blocks[2].id);
  const invalid = [
    { dayId: 'missing.day' }, { blockId: 'missing.block' }, { courseId: 'other.course' },
    { courseRevision: 1 }, { courseRevision: 3 },
  ].map(fields => ({ ...visit, ...fields, id: randomUUID(), occurredAt: '2026-11-17T09:02:00Z' }));
  assert.equal(resumeCourseDay(course, [visit, ...invalid])?.id, second.id);
  const completed = completeDay(day);
  // Explicit completion does not silently advance the current view to the next day.
  assert.equal(resumeCourseDay(course, completed)?.id, day.id);
});

test('guided day and reader position compare offset timestamps at their original precision', () => {
  const second = course.days[1];
  const older = event(day.blocks[0].id, { id: '33333333-3333-4333-8333-333333333333',
    kind: 'navigation', occurredAt: '2026-11-17T11:00:00.0001+02:00' });
  const latest = event(second.blocks[1].id, { id: '11111111-1111-4111-8111-111111111111',
    dayId: second.id, courseRevision: courseDayProgressRevision(course, second),
    kind: 'navigation', occurredAt: '2026-11-17T09:00:00.0002Z' });
  const intermediate = event(second.blocks[0].id, { id: '22222222-2222-4222-8222-222222222222',
    dayId: second.id, courseRevision: courseDayProgressRevision(course, second),
    kind: 'navigation', occurredAt: '2026-11-17T09:00:00.00015Z' });

  assert.equal(resumeCourseDay(course, [latest, older, intermediate])?.id, second.id);
  assert.equal(courseDayProgress(course, second, [latest, intermediate]).lastBlockId, second.blocks[1].id);
});

test('course lesson steps have stable compatible navigation IDs alongside authored block links', () => {
  assert.deepEqual(courseLessonStages.map(stage => courseLessonStageForBlock(day, courseLessonStageId(stage))),
    ['dialogue', 'vocabulary', 'grammar', 'listening', 'picture', 'sentence']);
  assert.deepEqual(day.blocks.map(block => courseLessonStageForBlock(day, block.id)),
    ['dialogue', 'vocabulary', 'dialogue', 'picture', 'picture', 'picture', 'sentence']);
  assert.equal(courseLessonStageForBlock(day, 'lesson-unknown'), undefined);
  assert.equal(courseLessonStageForBlock(day, undefined), undefined);
  const [first, ...rest] = day.blocks;
  assert.throws(() => openCourseSchema.parse({ ...course, days: [
    { ...day, blocks: [{ ...first, id: courseLessonStageId('dialogue') }, ...rest] }, ...course.days.slice(1),
  ] }), /reserved lesson step IDs/);
});

test('the course reader completes from saved words, matching and sentence work in one lesson scope', () => {
  const words = event(courseLessonStageId('vocabulary'));
  const match = event(courseLessonStageId('picture'), { kind: 'choice', choiceId: 'correct', result: 'correct', supported: true });
  const sentence = event(courseLessonStageId('sentence'), { kind: 'choice', choiceId: 'correct', result: 'correct', supported: false });
  const visit = event(courseLessonStageId('grammar'), { kind: 'navigation', occurredAt: '2026-11-17T09:01:00Z' });
  const started = courseDayProgress(course, day, [sentence, words, visit]);
  assert.equal(started.lessonWordsStudied, true);
  assert.equal(started.lessonPictureDone, false);
  assert.equal(started.lessonSentenceDone, true);
  assert.equal(started.completed, false);
  assert.equal(started.lastBlockId, visit.blockId);
  assert.equal(started.completedBlockIds.has(visit.blockId), false);

  const completed = courseDayProgress(course, day, [sentence, words, match, visit, match]);
  assert.equal(completed.completed, true);
  assert.equal(completed.lessonPictureDone, true);
  assert.equal(completed.supportedBlockIds.has(match.blockId), true);
  assert.equal(nextCourseDay(course, [sentence, words, match])?.id, course.days[1].id);

  const wrongMatch = { ...match, choiceId: 'incorrect' };
  const falseCompletion = event(courseLessonStageId('sentence'), { kind: 'completion', occurredAt: '2026-11-17T09:02:00Z' });
  for (const unusable of [wrongMatch, { ...match, courseRevision: 1 }, { ...match, dayId: course.days[1].id }]) {
    const partial = courseDayProgress(course, day, [sentence, words, visit, unusable, falseCompletion]);
    assert.equal(partial.completed, false);
    assert.equal(partial.lessonPictureDone, false);
    assert.equal(partial.lastBlockId, visit.blockId);
  }

  const legacy = courseDayProgress(course, day, completeDay(day));
  assert.equal(legacy.completed, true);
  assert.equal(legacy.lessonWordsStudied, true);
  assert.equal(legacy.lessonPictureDone, false);
  assert.equal(legacy.lessonSentenceDone, false);
});

test('resume selects canonical course visits and ignores newer events with invalid step activity', () => {
  const second = course.days[1];
  const visit = event(courseLessonStageId('grammar'), {
    dayId: second.id, courseRevision: courseDayProgressRevision(course, second), kind: 'navigation',
  });
  const invalid = event(courseLessonStageId('picture'), { kind: 'study', occurredAt: '2026-11-17T09:01:00Z' });
  assert.equal(resumeCourseDay(course, [invalid, visit])?.id, second.id);
  assert.equal(courseDayProgress(course, second, [invalid, visit]).lastBlockId, visit.blockId);
});
