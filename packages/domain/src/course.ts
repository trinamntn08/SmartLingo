import type { Lesson } from './content';
import type { LearningEvent } from './learning';

export const frenchLevels = ['foundation', 'A1', 'A2', 'B1', 'B2', 'C1'] as const;
export const japaneseLevels = ['foundation', 'N5', 'N4', 'N3', 'N2', 'N1'] as const;
export const stageNames = ['Absolute Beginner', 'Beginner', 'Elementary', 'Intermediate', 'Upper Intermediate', 'Advanced'] as const;
export const courseNames = { 'fr-FR': 'French', 'ja-JP': 'Japanese' } as const;
export type Course = keyof typeof courseNames;

export function courseLevels(language: string) {
  return language === 'ja-JP' ? japaneseLevels : frenchLevels;
}

export function stageLabel(level: Lesson['level'], language: string) {
  const index = courseLevels(language).findIndex(code => code === level);
  return level === 'foundation' ? stageNames[0] : `${stageNames[index]} · ${level}`;
}

/** Preserve authored order within a difficulty band. Free exploration can start anywhere. */
export function courseProgress(lessons: Lesson[], events: LearningEvent[]) {
  const current = new Map(lessons.map(lesson => [lesson.id, lesson]));
  const completed = new Set<string>();
  let latest: LearningEvent | undefined;
  for (const event of events) {
    const lesson = current.get(event.lessonId);
    if (!lesson) continue;
    if (lesson.revision === event.revision && event.activity === 'completion' && event.result === 'completed') completed.add(event.lessonId);
    if (!latest || event.occurredAt >= latest.occurredAt) latest = event;
  }
  const last = latest && current.get(latest.lessonId);
  const levels = courseLevels(lessons[0]?.language);
  const ordered = levels.flatMap(level => lessons.filter(item => item.level === level));
  const start = last ? ordered.indexOf(last) : 0;
  const next = [...ordered.slice(start), ...ordered.slice(0, start)].find(item => !completed.has(item.id));
  return { last, next, completed };
}
