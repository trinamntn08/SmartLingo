import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lessonCategory, bundledTopicLessons as lessons, lessons as originalFrenchLessons, japaneseLessons, getLessonPractice } from '@smartlingo/content';
import { japanesePracticeSetSchema, notebookLanguage, completedLessonPracticeIds, checkLessonPracticeAnswer, checkAnswer, pathLevels, pathProgress, draftSaveSchema, groupLessonTopics,
  lessonSchema, matchesVocabulary, normalizeSearch, parseBackupText, romaji, serializeBackup,
  type LearningEvent, type Lesson } from '../src/index';

const pathLessons = lessons.filter(item => item.id.includes('.path.'));

test('both catalogues add 50 ten-item topics without merging names or duplicating entries within the path', () => {
  assert.equal(originalFrenchLessons.length, 185);
  assert.equal(japaneseLessons.length, 69);
  assert.equal(pathLessons.length, 100);
  assert.equal(new Set(lessons.map(item => item.id)).size, lessons.length);
  for (const language of ['fr-FR', 'ja-JP']) {
    const course = lessons.filter(item => item.language === language);
    const additions = pathLessons.filter(item => item.language === language);
    assert.equal(additions.length, 50);
    assert.equal(groupLessonTopics(course).length, additions.length + groupLessonTopics(language === 'fr-FR' ? originalFrenchLessons : japaneseLessons).length);
    assert.deepEqual([...new Set(additions.map(item => item.level))], pathLevels(language));
    const forms = new Set<string>();
    const ids = new Set<string>();
    for (const lesson of additions) {
      assert.equal(lesson.status, 'draft');
      assert.equal(lesson.vocabulary.length, 10);
      assert.equal(lesson.dialogue.length, 4);
      assert.ok(lesson.category && lesson.tip && lesson.grammar.explanation);
      assert.equal(lessonCategory(lesson), lesson.category);
      for (const word of lesson.vocabulary) {
        assert.ok(!ids.has(word.id), word.id);
        ids.add(word.id);
        const form = normalizeSearch(word.target);
        assert.ok(!forms.has(form), word.target);
        forms.add(form);
        assert.ok(word.reading && word.example && word.exampleMeaning);
        if (language === 'ja-JP') {
          assert.match(romaji(word.reading), /^[a-z ,.'-]+$/, word.target);
          assert.equal(matchesVocabulary(word, romaji(word.reading)), true);
        }
      }
    }
  }
});

test('each new lesson has eight solvable questions grounded in the authored material', () => {
  for (const lesson of pathLessons) {
    const { vocabulary, exercises, dialogue, sentenceActivity, pictureActivity } = lesson;
    const target = vocabulary.find(word => word.id === pictureActivity.entryId)!;
    assert.equal(vocabulary.filter(word => pictureActivity.choices.includes(word.id) && word.meaning === target.meaning).length, 1);
    const separator = lesson.language === 'ja-JP' ? '' : ' ';
    const tokens = sentenceActivity.tokens;
    const rotations = tokens.map((_, i) => [...tokens.slice(i), ...tokens.slice(0, i)].join(separator));
    assert.ok(rotations.some(answer => checkAnswer(answer, sentenceActivity) === 'correct'), lesson.id);
    assert.equal(sentenceActivity.answers[0], dialogue[1].target);
    assert.ok(exercises);
    assert.deepEqual(exercises.map(item => item.kind), ['cloze', 'cloze', 'translation', 'review', 'review', 'review']);
    const tasks = japanesePracticeSetSchema.parse(getLessonPractice(lesson)).tasks;
    assert.equal(tasks.length, 6);
    for (const [i, item] of exercises.entries()) {
      const task = tasks[i];
      assert.equal(task.id, `${lesson.id}.exercise.${i}`);
      if (task.mode === 'text') {
        assert.deepEqual(task.wordBank, item.choices);
        assert.ok(checkLessonPracticeAnswer(item.answer, task, lesson.language === 'ja-JP' ? 'ja-JP' : 'fr-FR'));
        assert.ok(!checkLessonPracticeAnswer('wrong answer', task, 'fr-FR'));
      } else {
        assert.equal(task.mode, 'choice');
        assert.equal(task.answer, item.answer);
        assert.deepEqual(task.choices, item.choices);
      }
      assert.equal(new Set(item.choices).size, 4, lesson.id);
      assert.ok(item.choices.includes(item.answer));
      if (item.kind === 'cloze') {
        assert.equal(item.prompt.replace('____', item.answer).toLowerCase(), item.explanation.toLowerCase(), lesson.id);
        assert.ok(vocabulary.some(word => word.example === item.explanation && word.exampleMeaning === item.context));
      } else if (item.kind === 'translation') {
        assert.ok(dialogue.some(line => line.target === item.prompt && line.meaning === item.answer));
      } else assert.ok(vocabulary.some(word => (word.target === item.prompt && word.meaning === item.answer)
        || (word.meaning === item.prompt && word.target === item.answer)));
    }
  }
});

test('Japanese spelling accepts kanji readings and keeps written particles and voiced kana distinct', () => {
  const accepts = (answer: string, value: string) => {
    const task = pathLessons.flatMap(item => getLessonPractice(item)!.tasks)
      .find(task => task.mode === 'text' && task.answers[0] === answer);
    assert.ok(task?.mode === 'text');
    return checkLessonPracticeAnswer(value, task, 'ja-JP');
  };
  assert.ok(accepts('切符', 'きっぷ'));
  assert.ok(accepts('顔を洗います', 'かおをあらいます'));
  assert.ok(!accepts('顔を洗います', 'かおおあらいます'));
  assert.ok(!accepts('こんにちは', 'こんにちわ'));
  assert.notEqual(normalizeSearch('が'), normalizeSearch('か'));
  assert.equal(romaji('きっぷ でんしゃ コーヒー しんよう'), "kippu densha koohii shin'you");
  assert.equal(lessonSchema.safeParse({ ...pathLessons[0], level: 'N1' }).success, false);
});

test('draft edits update dependent prompts and keys without changing bundled or previous revisions', () => {
  const original = pathLessons[0];
  const lesson = structuredClone(original);
  lesson.dialogue[1].meaning = 'That is my aunt Julie.';
  lesson.dialogue[2].meaning = 'And over there, is that your father?';
  lesson.vocabulary[9].meaning = 'cousin (male)';
  lesson.vocabulary[1].example = 'Voici mon père.';
  const updated = draftSaveSchema.parse({ expectedRevision: 1, lesson }).lesson;
  assert.ok(updated.sentenceActivity.prompt.includes(lesson.dialogue[1].meaning));
  assert.equal(updated.exercises![2].answer, lesson.dialogue[2].meaning);
  assert.equal(updated.exercises![5].answer, lesson.vocabulary[9].meaning);
  assert.equal(updated.exercises![0].explanation, 'Voici mon père.');
  assert.notDeepEqual(original.exercises, updated.exercises);
  assert.deepEqual(original.exercises, lesson.exercises);
});

function event(lesson: Lesson, index: number, completed = false): LearningEvent {
  return { id: crypto.randomUUID(), lessonId: lesson.id, revision: lesson.revision, itemId: `${lesson.id}.exercise.${index}`,
    activity: completed ? 'completion' : 'practice', result: completed ? 'completed' : 'correct', hints: 0,
    occurredAt: new Date(1700000000000 + index).toISOString() };
}

test('resume, next, and completion count use course and revision, including after publication', () => {
  const course = pathLessons.filter(lesson => lesson.language === 'ja-JP');
  const first = course[0];
  const started = [event(first, 0), event(first, 1), event(first, 1), event(originalFrenchLessons[0], 5)];
  assert.equal(completedLessonPracticeIds(first, started, getLessonPractice(first)).length, 2);
  assert.equal(pathProgress(course, started).next, first);
  const completed = [...started, event(first, 6, true), event(first, 7, true)];
  assert.equal(pathProgress(course, completed).completed.size, 1);
  assert.equal(pathProgress(course, completed).next, course[1]);
  const revised = { ...first, revision: first.revision + 1 };
  assert.equal(pathProgress([revised, ...course.slice(1)], completed).next, revised);
  assert.equal(completedLessonPracticeIds(revised, completed, getLessonPractice(revised)).length, 0);
});

test('a learner backup can round-trip the entire published catalogue and exercise history', () => {
  const events = pathLessons.map(item => event(item, 1));
  const publishedLessons = lessons.map(item => ({ ...item, status: 'published' as const }));
  const restored = parseBackupText(serializeBackup({ format: 'smartlingo-learning-backup', version: 4, courseEvents: [],
    createdAt: new Date().toISOString(), events, publishedLessons, notebook: [], reviewEvents: [] }));
  assert.equal(restored.publishedLessons.length, lessons.length);
  assert.deepEqual(restored.events, events);
  assert.deepEqual(restored.publishedLessons.at(-1)?.exercises, publishedLessons.at(-1)?.exercises);
});

test('version 2 path backups preserve quiz progress and the original notebook language', () => {
  const lesson = pathLessons.find(item => item.id === 'ja.path.trains')!;
  const oldAttempt = { ...event(lesson, 0), activity: 'exercise' };
  const entry = lesson.vocabulary[1];
  const note = { id: `notebook.${entry.id}`, sourceEntryId: entry.id, target: entry.target,
    meaning: entry.meaning, example: entry.example, updatedAt: oldAttempt.occurredAt };
  const personalId = `ja.personal.${crypto.randomUUID()}`;
  const backup = { format: 'smartlingo-learning-backup', version: 2, createdAt: oldAttempt.occurredAt,
    events: [oldAttempt], publishedLessons: [], reviewEvents: [],
    notebook: [note, { ...note, id: personalId, sourceEntryId: personalId }] };
  const restored = parseBackupText(JSON.stringify(backup));
  assert.deepEqual(restored.events, [{ ...oldAttempt, activity: 'practice' }]);
  assert.deepEqual(completedLessonPracticeIds(lesson, restored.events, getLessonPractice(lesson)), [oldAttempt.itemId]);
  assert.deepEqual(restored.notebook.map(notebookLanguage), ['ja-JP', 'ja-JP']);
  assert.throws(() => parseBackupText(JSON.stringify({ ...backup,
    events: [{ ...oldAttempt, lessonId: 'fr.restaurant.customer' }] })));
});

test('each new example differs from the original catalogue and Japanese sentences include readings', () => {
  const originals = new Set([...originalFrenchLessons, ...japaneseLessons].flatMap(item => item.vocabulary.map(word => word.example)));
  for (const lesson of pathLessons) {
    for (const word of lesson.vocabulary) {
      assert.ok(!originals.has(word.example), word.id);
      if (lesson.language === 'ja-JP') assert.ok(word.exampleReading, word.id);
    }
    if (lesson.language === 'ja-JP') assert.ok(lesson.dialogue.every(line => line.reading), lesson.id);
  }
});
