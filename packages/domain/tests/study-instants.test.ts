import assert from 'node:assert/strict';
import { test } from 'node:test';
import { compareStudyInstants, studyInstantMilliseconds } from '../src/study-instants';
import { learningEventSchema } from '../src/learning';

test('study chronology compares long accepted fractional timestamps without rounding or losing ties', () => {
  const zeros = '0'.repeat(64_000);
  const equal = `2026-11-22T11:00:00.0002${zeros}+02:00`;
  const newer = `2026-11-22T11:00:00.0002${zeros}1+02:00`;
  const earlier = '2026-11-22T09:00:00.0002Z';
  for (const occurredAt of [equal, newer, earlier]) {
    assert.equal(learningEventSchema.parse({
      id: '11111111-1111-4111-8111-111111111111', lessonId: 'fr.lesson', revision: 1,
      itemId: 'fr.lesson', activity: 'vocabulary', result: 'viewed', hints: 0, occurredAt,
    }).occurredAt, occurredAt);
  }
  assert.equal(compareStudyInstants(equal, earlier), 0);
  assert.equal(Math.sign(compareStudyInstants(newer, earlier)), 1);
  assert.equal(Math.sign(compareStudyInstants(earlier, newer)), -1);
  assert.equal(studyInstantMilliseconds(equal), Date.parse('2026-11-22T09:00:00Z'));
  assert.equal(studyInstantMilliseconds(newer), studyInstantMilliseconds(earlier));
});
