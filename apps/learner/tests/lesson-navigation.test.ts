import assert from 'node:assert/strict';
import { test } from 'node:test';
import { lessons } from '@smartlingo/content';
import type { LearningEvent, Lesson } from '@smartlingo/domain';
import { nextInTopic } from '../src/ui/lessonNavigation';

const greetings = lessons.filter(lesson => lesson.id.startsWith('fr.greetings.'));
const [first, second, third] = greetings;

function complete(lesson: Lesson): LearningEvent {
  return { id: lesson.id, lessonId: lesson.id, itemId: lesson.id, revision: lesson.revision,
    occurredAt: '2026-12-01T10:00:00Z', activity: 'completion', result: 'completed', hints: 0 };
}

test('topic continuation skips completed lessons and respects the currently published revision', () => {
  const events = [complete(first), complete(second)];
  assert.equal(nextInTopic(first, greetings, []), undefined);
  assert.equal(nextInTopic(first, greetings, events), third);
  const updated = { ...second, revision: second.revision + 1 };
  assert.equal(nextInTopic(first, [first, updated, third], events), updated);
  assert.equal(nextInTopic(first, greetings, [...events, complete(third)]), undefined);
});

test('topic continuation does not wrap, switch languages or leave the active topic', () => {
  const variants = [{ ...second, language: 'ja-JP' as const }, { ...third, topic: 'Other topic' }];
  assert.equal(nextInTopic(first, [first, ...variants], [complete(first)]), undefined);
  assert.equal(nextInTopic(third, greetings, [complete(third)]), undefined);
});
