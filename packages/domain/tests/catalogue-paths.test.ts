import { test } from 'node:test';
import assert from 'node:assert/strict';
import { japaneseLessons, lessonCategory, lessons, restaurantLesson } from '@smartlingo/content';
import { matchesLesson, matchesVocabulary } from '../src/topics';

const word = { ...restaurantLesson.vocabulary[0], id: 'ja.path.day.w1',
  target: '学校に行く', reading: 'がっこう に いく', meaning: 'go to school' };

test('reading search keeps voiced kana distinct and accepts spaced or compact kana and romaji', () => {
  assert.ok(matchesVocabulary(word, 'がっこう に いく'));
  assert.ok(!matchesVocabulary(word, 'かっこう'));
  assert.ok(!matchesVocabulary(word, 'kakkou'));
  assert.ok(matchesVocabulary(word, 'がっこうにいく'));
  assert.ok(matchesVocabulary(word, 'Gakkou ni iku'));
  assert.ok(matchesVocabulary(word, 'gakkouniiku'));
});

test('lesson search combines category and reading matches with the selected level', () => {
  const lesson = { ...restaurantLesson, language: 'ja-JP', category: 'Travel', vocabulary: [word] };
  assert.ok(matchesLesson(lesson, 'school', 'A1'));
  assert.ok(!matchesLesson(lesson, 'travel', 'A2'));
  assert.ok(matchesLesson(lesson, 'travel', 'A1'));
  assert.ok(matchesLesson(lesson, 'gakkou', 'A1'));
});

test('category filters include both original catalogues and prefer authored categories', () => {
  assert.equal(lessonCategory(restaurantLesson), 'Food');
  const edited = { ...restaurantLesson, category: 'Work' };
  assert.equal(lessonCategory(edited), 'Work');
  assert.equal(lessonCategory({ ...restaurantLesson, id: 'fr.custom.future' }), 'Other');
  for (const lesson of [...lessons, ...japaneseLessons]) {
    assert.notEqual(lessonCategory(lesson), 'Other', lesson.id);
  }
});
