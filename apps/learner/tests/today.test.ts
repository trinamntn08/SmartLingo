import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { lessons, restaurantLesson } from '@smartlingo/content';
import { learningEventSchema, type Lesson } from '@smartlingo/domain';
import { selectSuggestedLesson } from '../src/ui/selectSuggestedLesson';

function event(lesson: Lesson, occurredAt: string, id: string) {
  return learningEventSchema.parse({
    id, lessonId: lesson.id, revision: lesson.revision, itemId: lesson.id,
    activity: 'vocabulary', result: 'viewed', hints: 0, occurredAt,
  });
}

test('Today resumes the most recent available lesson by instant and uses its current publication', () => {
  const greeting = lessons[0];
  const published: Lesson = { ...restaurantLesson, revision: restaurantLesson.revision + 1, status: 'published' };
  const unavailable: Lesson = { ...greeting, id: 'fr.unavailable' };
  const history = [
    event(greeting, '2026-11-16T12:10:00+02:00', '10000000-0000-4000-8000-000000000001'),
    event(restaurantLesson, '2026-11-16T10:20:00Z', '10000000-0000-4000-8000-000000000002'),
    event(unavailable, '2026-11-17T00:00:00Z', '10000000-0000-4000-8000-000000000003'),
  ];

  assert.equal(selectSuggestedLesson([greeting, published], history), published);
  assert.equal(selectSuggestedLesson([greeting, published], []), greeting);
  assert.equal(selectSuggestedLesson([], history), undefined);
});

test('Today preserves sub-millisecond order and keeps the first event on an exact tie', () => {
  const greeting = lessons[0];
  const earlier = event(greeting, '2026-11-16T10:20:00.0001Z', '10000000-0000-4000-8000-000000000001');
  const later = event(restaurantLesson, '2026-11-16T12:20:00.0002+02:00', '10000000-0000-4000-8000-000000000002');
  const tie = event(greeting, '2026-11-16T10:20:00.00020Z', '10000000-0000-4000-8000-000000000003');

  assert.equal(selectSuggestedLesson(lessons, [earlier, later, tie]), restaurantLesson);
});
