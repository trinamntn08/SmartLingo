import { z } from 'zod';
import type { Lesson } from './content';
import type { LearningBackup, RestoreReport } from './backup';
import type { ReviewEvent } from './review-schema';
import type { CourseEvent } from './course';
import { targetLanguages, type TargetLanguage } from './languages';
import { checkJapaneseAnswer, normalizeJapaneseAnswer, type LessonPracticeSet, type LessonPracticeTask } from './japanese-practice';

// The first topic-library build saved quiz attempts under a different activity name.
// Normalize only its known item keys, for both IndexedDB reads and imported backups.
export const learningEventSchema = z.preprocess(value => {
  if (value && typeof value === 'object' && 'activity' in value && value.activity === 'exercise'
    && 'lessonId' in value && typeof value.lessonId === 'string' && /^(fr|ja)\.path\.[a-z0-9-]+$/.test(value.lessonId)
    && 'itemId' in value && typeof value.itemId === 'string' && value.itemId.startsWith(value.lessonId + '.exercise.')
    && /^[0-5]$/.test(value.itemId.slice(value.lessonId.length + '.exercise.'.length))) {
    return { ...value, activity: 'practice' };
  }
  return value;
}, z.object({
  id: z.string().uuid(), lessonId: z.string().min(1), revision: z.number().int().positive(),
  itemId: z.string().min(1), activity: z.enum(['vocabulary', 'picture', 'sentence', 'completion', 'practice']),
  result: z.enum(['viewed', 'correct', 'almost', 'incorrect', 'completed']),
  hints: z.number().int().min(0), occurredAt: z.string().datetime({ offset: true }),
  automaticCompletion: z.literal(true).optional(),
}));
export type LearningEvent = z.infer<typeof learningEventSchema>;
export const notebookEntrySchema = z.object({
  id: z.string().min(1).max(160), sourceEntryId: z.string().min(1),
  // Missing language preserves legacy French notes without rewriting their payloads.
  language: z.enum(targetLanguages).optional(),
  reading: z.string().trim().min(1).max(300).optional(),
  exampleReading: z.string().trim().min(1).max(1000).optional(),
  target: z.string().trim().min(1).max(300), meaning: z.string().trim().min(1).max(500),
  example: z.string().trim().max(1000), updatedAt: z.string().datetime({ offset: true }),
});
export type NotebookEntry = z.infer<typeof notebookEntrySchema>;
export interface LearningRepository {
  listEvents(): Promise<LearningEvent[]>;
  recordEvent(event: LearningEvent): Promise<void>;
  recordEvents(events: readonly LearningEvent[]): Promise<void>;
  listNotebook(): Promise<NotebookEntry[]>;
  captureNotebook(entry: NotebookEntry): Promise<NotebookEntry>;
  saveNotebook(entry: NotebookEntry): Promise<void>;
  removeNotebookEntries(entries: readonly NotebookEntry[]): Promise<void>;
  listPublishedLessons(): Promise<Lesson[]>;
  cachePublishedLessons(lessons: Lesson[]): Promise<Lesson[]>;
  exportBackup(): Promise<LearningBackup>;
  restoreBackup(backup: LearningBackup): Promise<RestoreReport>;
  listReviewEvents(): Promise<ReviewEvent[]>;
  recordReview(event: ReviewEvent): Promise<void>;
  listCourseEvents(): Promise<CourseEvent[]>;
  recordCourseEvent(event: CourseEvent): Promise<void>;
  close(): void;
}

export function normalizeAnswer(answer: string): string {
  return answer.normalize('NFC').toLocaleLowerCase('fr-FR').replace(/[’‘]/g, "'")
    .replace(/\s+/g, ' ').trim().replace(/[.!?]+$/, '').trim();
}

function normalizePracticeAnswer(answer: string): string {
  const normalized = normalizeAnswer(answer);
  if (/[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u.test(normalized)) {
    // Japanese token controls add teaching spaces. Kana voicing and internal punctuation still matter.
    return normalizeJapaneseAnswer(answer, 'verbatim');
  }
  return normalized;
}
export function checkAnswer(answer: string, exercise: Lesson['sentenceActivity']): 'correct' | 'almost' | 'incorrect' {
  const normalized = normalizePracticeAnswer(answer);
  if (exercise.answers.some(valid => normalizePracticeAnswer(valid) === normalized)) return 'correct';
  if (exercise.almostAnswers.some(valid => normalizePracticeAnswer(valid) === normalized)) return 'almost';
  return 'incorrect';
}
export function checkLessonPracticeAnswer(answer: string, task: Extract<LessonPracticeTask, { mode: 'text' }>, language: TargetLanguage): boolean {
  if (language === 'ja-JP' || task.focus === 'hiragana' || task.focus === 'katakana' || task.focus === 'kanji') {
    return checkJapaneseAnswer(answer, task);
  }
  const normalized = normalizeAnswer(answer);
  return task.answers.some(valid => normalizeAnswer(valid) === normalized);
}
export function lessonProgress(lesson: Lesson, events: LearningEvent[]) {
  const relevant = events.filter(event => event.lessonId === lesson.id && event.revision === lesson.revision);
  // A deliberate overview review covers the displayed set; older per-word events
  // still count. Opening a grid alone never creates either kind of event.
  const overviewReviewed = relevant.some(event => event.activity === 'vocabulary' && event.result === 'viewed' && event.itemId === lesson.id);
  const viewedIds = new Set(overviewReviewed ? lesson.vocabulary.map(entry => entry.id)
    : relevant.filter(event => event.activity === 'vocabulary' && event.result === 'viewed').map(event => event.itemId));
  return {
    viewedIds,
    pictureDone: relevant.some(event => event.activity === 'picture' && event.result === 'correct'),
    sentenceDone: relevant.some(event => event.activity === 'sentence' && event.result === 'correct'),
    completed: relevant.some(event => event.activity === 'completion' && event.result === 'completed'),
  };
}

export function completedLessonPracticeIds(lesson: Lesson, events: readonly LearningEvent[], practice: LessonPracticeSet | undefined): string[] {
  if (!practice) return [];
  const successfulAttempts = events.filter(event => event.lessonId === lesson.id && event.revision === lesson.revision
    && event.activity === 'practice' && (event.result === 'correct' || event.result === 'viewed'));
  return practice.tasks.filter(task => successfulAttempts.some(event => event.itemId === task.id
    && event.result === (task.mode === 'self' ? 'viewed' : 'correct'))).map(task => task.id);
}

export function completedJapanesePracticeIds(lesson: Lesson, events: readonly LearningEvent[]): string[] {
  return completedLessonPracticeIds(lesson, events, lesson.japanesePractice);
}
