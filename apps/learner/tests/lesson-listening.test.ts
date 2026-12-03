import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { frenchCourses, frenchCourseLessonsByDay, japaneseCourse, japaneseLessons, lessons, openCoursePilot } from '@smartlingo/content';
import { buildCourseListeningQuestion, buildLessonListeningQuestion } from '../src/listening/lessonQuestions';

test('every bundled short lesson has a deterministic, contextual listening item', () => {
  for (const lesson of [...lessons, ...japaneseLessons]) {
    const question = buildLessonListeningQuestion(lesson);
    assert.ok(question, lesson.id);
    assert.deepEqual(question, buildLessonListeningQuestion(lesson), lesson.id);
    assert.equal(question.lessonId, lesson.id);
    assert.equal(question.language, lesson.language);
    assert.equal(new Set(question.choices).size, 3, lesson.id);
    if (!question.recording) assert.ok(lesson.dialogue.some(line => line.target === question.sentence && line.meaning === question.meaning), lesson.id);
    if (lesson.language === 'ja-JP') assert.ok(question.reading, lesson.id);
    if (!question.prompt) {
      assert.equal(question.choices[question.correctIndex], question.meaning);
      const localMeanings = new Set([...lesson.dialogue.map(line => line.meaning), ...lesson.vocabulary.map(word => word.exampleMeaning)]);
      assert.ok(question.choices.every(choice => localMeanings.has(choice)), lesson.id);
    }
  }
});

test('repair lessons use the four reviewed MP3s for a separate, bilingual voicemail task', () => {
  const hashes = [
    '813916ec52d94db45636311820695ac826dc4b3ddfc90d09a1019bc2720edc85',
    '564a20f1e1a1053dd63dd5aa0c664e28c6330e4a46be9ea54d8b10abfd119820',
    '313c41a89d16e9d80879ebacbe96c2480b995b9f5db33bfab873e1703c81139e',
    '82694b878e51a4d51516f56ccee17847236a04a04fc89df358840116e08e4441',
  ];
  const repairCourse = frenchCourses.find(course => course.id === 'fr.course-a2')!;
  const days = repairCourse.days.slice(4, 8);
  assert.equal(days.length, hashes.length);
  for (const [index, day] of days.entries()) {
    const lesson = frenchCourseLessonsByDay.get(day.id)!;
    const guided = buildCourseListeningQuestion(repairCourse, day)!;
    const topic = buildLessonListeningQuestion(lesson)!;
    assert.ok(guided.recording && guided.feedback && guided.prompt, day.id);
    assert.deepEqual(guided.recording, topic.recording);
    assert.ok(!lesson.dialogue.some(line => line.target === guided.sentence), day.id);
    assert.ok(guided.meaning && guided.sentence && guided.choices[guided.correctIndex]);
    const file = readFileSync(new URL(`../public${guided.recording.url}`, import.meta.url));
    assert.equal(createHash('sha256').update(file).digest('hex'), hashes[index]);
    assert.equal(buildLessonListeningQuestion({ ...lesson, status: 'published' })?.recording, undefined);
    assert.equal(buildLessonListeningQuestion({ ...lesson, revision: 2 })?.recording, undefined);
  }
});

test('the original French and Japanese guided days retain their tailored intent or detail checks', () => {
  const frenchAnswers = ['Saying goodbye and wishing you a good day', 'Claire', 'N – O – R – A', 'Repeat more slowly', 'Ten o’clock'];
  const japaneseAnswers = ['Hear it again, more slowly', 'Tokyo', 'They don’t need one', '9 a.m.', 'Seven o’clock', 'Took lots of photos',
    'No eating or drinking', 'One blanket', 'Saturday at noon', 'They found the stop and caught the last bus',
    'Meet at the office on meeting days', 'Thursday at 6 p.m.', 'Everyone can attend'];

  for (const [course, answers] of [[openCoursePilot, frenchAnswers], [japaneseCourse, japaneseAnswers]] as const) {
    assert.deepEqual(course.days.slice(0, answers.length).map(day => {
      const question = buildCourseListeningQuestion(course, day);
      assert.ok(question?.prompt, day.id);
      assert.equal(question.language, course.language);
      assert.equal(new Set(question.choices).size, 3, day.id);
      assert.ok(day.blocks.some(block => block.kind === 'dialogue'
        && block.lines.some(line => line.target === question.sentence && line.meaning === question.meaning)), day.id);
      if (course.language === 'ja-JP') assert.ok(question.reading, day.id);
      return question.choices[question.correctIndex];
    }), answers);
  }
});

test('new French topic and guided listening select the same contextual line', () => {
  for (const course of frenchCourses) for (const day of course.days) {
    const lesson = frenchCourseLessonsByDay.get(day.id);
    if (!lesson) continue;
    const topicQuestion = buildLessonListeningQuestion(lesson);
    const courseQuestion = buildCourseListeningQuestion(course, day);
    assert.ok(topicQuestion && courseQuestion, day.id);
    assert.equal(courseQuestion.sentence, topicQuestion.sentence, day.id);
    assert.equal(courseQuestion.meaning, topicQuestion.meaning, day.id);
  }
});

test('a revised dialogue regenerates the question instead of serving a stale tailored answer', () => {
  const opening = lessons.find(lesson => lesson.id === 'fr.greetings.hello-goodbye')!;
  const question = buildLessonListeningQuestion(opening)!;
  assert.equal(question.choices[question.correctIndex], 'A good day');

  const revised = { ...opening, revision: opening.revision + 1, dialogue: opening.dialogue.map(line => line.target === question.sentence
    ? { ...line, target: 'Au revoir et bonne soirée !', meaning: 'Goodbye and have a good evening!' } : line) };
  const updated = buildLessonListeningQuestion(revised)!;
  assert.ok(updated);
  assert.equal(updated.prompt, undefined);
  assert.equal(updated.choices[updated.correctIndex], updated.meaning);
  assert.notEqual(updated.sentence, question.sentence);
});

test('expanded listening tasks use authored details on both routes and only for the matching draft', () => {
  const offsets = [9, 8, 4];
  for (const [index, course] of frenchCourses.entries()) {
    const days = course.days.slice(offsets[index]);
    assert.equal(days.length, 12, course.title);
    for (const day of days) {
      const lesson = frenchCourseLessonsByDay.get(day.id)!;
      const topic = buildLessonListeningQuestion(lesson)!;
      const guided = buildCourseListeningQuestion(course, day)!;
      assert.equal(topic.responseMode, 'choose-detail', lesson.id);
      assert.equal(guided.responseMode, 'choose-detail', day.id);
      assert.ok(topic.prompt, lesson.id);
      assert.equal(guided.prompt, topic.prompt);
      assert.equal(guided.choices[guided.correctIndex], topic.choices[topic.correctIndex]);
      assert.equal(buildLessonListeningQuestion({ ...lesson, status: 'published' })?.responseMode, undefined);
      assert.equal(buildLessonListeningQuestion({ ...lesson, revision: lesson.revision + 1 })?.responseMode, undefined);
      const edited = { ...lesson, dialogue: lesson.dialogue.map(line => ({ ...line, role: 'Changed speaker' })) };
      assert.equal(buildLessonListeningQuestion(edited)?.responseMode, undefined);
    }
  }
});

test('a changed speaker role invalidates a tailored prompt even when their words stay the same', () => {
  const lesson = lessons.find(item => item.id === 'fr.greetings.politeness')!;
  const original = buildLessonListeningQuestion(lesson)!;
  assert.match(original.prompt!, /receptionist/);
  const dialogue = lesson.dialogue.map(line => line.target === original.sentence ? { ...line, role: 'Learner' } : line);
  const updated = buildLessonListeningQuestion({ ...lesson, dialogue, revision: lesson.revision + 1 });
  assert.ok(updated);
  assert.equal(updated.prompt, undefined);
  assert.equal(updated.choices[updated.correctIndex], updated.meaning);
});

test('duplicate readings with conflicting meanings cannot become a question or an alternative', () => {
  const lesson = japaneseLessons[0]!;
  const dialogue = [
    { role: 'Speaker', target: '今日です。', reading: 'きょうです。', meaning: 'Today.' },
    { role: 'Speaker', target: 'キョウです。', reading: 'キョウです。', meaning: 'This is Kyo.' },
    { role: 'Speaker', target: '八時に帰ります。', reading: 'はちじにかえります。', meaning: 'I will go home at eight.' },
    { role: 'Speaker', target: '明日にします。', reading: 'あしたにします。', meaning: 'I will do it tomorrow.' },
  ];
  const question = buildLessonListeningQuestion({ ...lesson, dialogue, vocabulary: [] });
  assert.equal(question?.sentence, dialogue[2]!.target);
  assert.deepEqual(new Set(question.choices), new Set(['I will go home at eight.', 'I will do it tomorrow.']));
  assert.equal(buildLessonListeningQuestion({ ...lesson, dialogue: dialogue.slice(0, 2), vocabulary: [] }), undefined);
});
