import { compareStudyInstants, type LearningEvent } from '@smartlingo/domain';
import { isAlphabetLessonId } from '../alphabet/progress';

/** A first visit or recent kana work leads to letters; more recent guided or topic study leads to the course. */
export function preferJapaneseLetters(events: readonly LearningEvent[], courseStudiedAt?: string): boolean {
  let latest: LearningEvent | undefined;
  for (const event of events) {
    if (!latest || compareStudyInstants(event.occurredAt, latest.occurredAt) > 0) latest = event;
  }
  if (!latest) return !courseStudiedAt;
  return isAlphabetLessonId(latest.lessonId)
    && (!courseStudiedAt || compareStudyInstants(latest.occurredAt, courseStudiedAt) > 0);
}
