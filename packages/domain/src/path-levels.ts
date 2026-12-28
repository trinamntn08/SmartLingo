import { compareStudyInstants } from './study-instants';
import type { Lesson } from './content';
import type { LearningEvent } from './learning';

export const frenchLevels = ['foundation', 'A1', 'A2', 'B1', 'B2', 'C1'] as const;
export const japaneseLevels = ['foundation', 'N5', 'N4', 'N3', 'N2', 'N1'] as const;
export const stageNames = ['Absolute Beginner', 'Beginner', 'Elementary', 'Intermediate', 'Upper Intermediate', 'Advanced'] as const;
// The original Japanese lessons retain their published level codes.
export const lessonLevels = [...frenchLevels, 'N5', 'N4', 'N3', 'N2', 'N1'] as const;
export function languageLevels(language: string) {
  return language === 'ja-JP' ? [...japaneseLevels, 'A1', 'A2', 'B1'] as const : frenchLevels;
}

export function pathLevels(language: string) {
  return language === 'ja-JP' ? japaneseLevels : frenchLevels;
}

export function stageLabel(level: Lesson['level'], language: string) {
  const index = pathLevels(language).findIndex(code => code === level);
  if (index < 0) return level;
  return level === 'foundation' ? stageNames[0] : `${stageNames[index]} · ${level}`;
}

/** Preserve authored order within a difficulty band. Free exploration can start anywhere. */
export function pathProgress(lessons: readonly Lesson[], events: readonly LearningEvent[]) {
  const current = new Map(lessons.map(lesson => [lesson.id, lesson]));
  const completed = new Set<string>();
  let latest: LearningEvent | undefined;
  for (const event of events) {
    const lesson = current.get(event.lessonId);
    if (!lesson || lesson.revision !== event.revision) continue;
    if (event.activity === 'completion' && event.result === 'completed') completed.add(event.lessonId);
    if (!latest || compareStudyInstants(event.occurredAt, latest.occurredAt) >= 0) latest = event;
  }
  const last = latest && current.get(latest.lessonId);
  const levels = pathLevels(lessons[0]?.language);
  const ordered = levels.flatMap(level => lessons.filter(item => item.level === level));
  const start = last ? ordered.indexOf(last) : 0;
  const next = [...ordered.slice(start), ...ordered.slice(0, start)].find(item => !completed.has(item.id));
  return { last, next, completed };
}
