import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lessonCategory, lessons, originalFrenchLessons, pathLessons } from '@smartlingo/content';
import { acceptsExerciseAnswer, checkAnswer, courseLevels, courseProgress, draftSaveSchema, groupLessonTopics,
  lessonProgress, lessonSchema, matchesVocabulary, normalizeSearch, parseBackupText, romaji, serializeBackup,
  type LearningEvent, type Lesson } from '../src/index';

test('both courses add 50 new ten-item topics, without reintroducing old targets or merging topic names', () => {
  assert.equal(originalFrenchLessons.length, 123);
  assert.equal(groupLessonTopics(lessons).length, 25 + pathLessons.length);
  assert.equal(new Set(lessons.map(item => item.id)).size, lessons.length);
  for (const language of ['fr-FR', 'ja-JP']) {
    const course = lessons.filter(item => item.language === language);
    const additions = pathLessons.filter(item => item.language === language);
    assert.ok(additions.length >= 50);
    assert.equal(groupLessonTopics(course).length, additions.length + (language === 'fr-FR' ? 25 : 0));
    assert.deepEqual([...new Set(additions.map(item => item.level))], courseLevels(language));
    const forms = new Set(originalFrenchLessons.flatMap(item => item.vocabulary.map(word => normalizeSearch(word.target))));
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
    for (const item of exercises) {
      assert.equal(new Set(item.choices).size, 4, lesson.id);
      assert.deepEqual(item.choices.filter(value => acceptsExerciseAnswer(item, value)), [item.answer]);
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
  const blank = (answer: string) => pathLessons.flatMap(item => item.exercises ?? []).find(item => item.answer === answer && item.kind === 'cloze')!;
  assert.ok(acceptsExerciseAnswer(blank('切符'), 'きっぷ'));
  assert.ok(acceptsExerciseAnswer(blank('顔を洗います'), 'かおをあらいます'));
  assert.ok(!acceptsExerciseAnswer(blank('顔を洗います'), 'かおおあらいます'));
  assert.ok(!acceptsExerciseAnswer(blank('こんにちは'), 'こんにちわ'));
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
    activity: completed ? 'completion' : 'exercise', result: completed ? 'completed' : 'correct', hints: 0,
    occurredAt: new Date(1700000000000 + index).toISOString() };
}

test('resume, next, and completion count use course and revision, including after publication', () => {
  const course = pathLessons.filter(lesson => lesson.language === 'ja-JP');
  const first = course[0];
  const started = [event(first, 0), event(first, 1), event(first, 1), event(originalFrenchLessons[0], 5)];
  assert.equal(lessonProgress(first, started).nextExercise, 2);
  assert.equal(lessonProgress(first, started).solvedCount, 2);
  assert.equal(courseProgress(course, started).next, first);
  const completed = [...started, event(first, 6, true), event(first, 7, true)];
  assert.equal(courseProgress(course, completed).completed.size, 1);
  assert.equal(courseProgress(course, completed).next, course[1]);
  const revised = { ...first, revision: first.revision + 1 };
  assert.equal(courseProgress([revised, ...course.slice(1)], completed).next, revised);
  assert.equal(lessonProgress(revised, completed).nextExercise, 0);
});

test('a learner backup can round-trip the entire published catalogue and exercise history', () => {
  const events = pathLessons.map(item => event(item, 1));
  const publishedLessons = lessons.map(item => ({ ...item, status: 'published' as const }));
  const restored = parseBackupText(serializeBackup({ format: 'smartlingo-learning-backup', version: 2,
    createdAt: new Date().toISOString(), events, publishedLessons, notebook: [], reviewEvents: [] }));
  assert.equal(restored.publishedLessons.length, lessons.length);
  assert.deepEqual(restored.events, events);
  assert.deepEqual(restored.publishedLessons.at(-1)?.exercises, publishedLessons.at(-1)?.exercises);
});
