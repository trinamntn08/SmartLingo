import type { LearningEvent, Lesson } from '@smartlingo/domain';

function fractionalSeconds(instant: string): string {
  return (instant.match(/\.(\d+)[Z+-]/u)?.[1] ?? '').replace(/0+$/u, '');
}

export function selectSuggestedLesson(lessons: readonly Lesson[], events: readonly LearningEvent[]): Lesson | undefined {
  if (!events.length) return lessons[0];
  const byId = new Map(lessons.map(lesson => [lesson.id, lesson]));
  let suggested = lessons[0];
  let latest: { milliseconds: number; instant: string } | undefined;
  for (const event of events) {
    const lesson = byId.get(event.lessonId);
    if (!lesson) continue;
    const instant = event.occurredAt;
    const milliseconds = Date.parse(instant);
    // Imported timestamps can carry more precision than Date.parse retains.
    if (!latest || milliseconds > latest.milliseconds || (
      milliseconds === latest.milliseconds && instant !== latest.instant
      && fractionalSeconds(instant) > fractionalSeconds(latest.instant)
    )) {
      suggested = lesson;
      latest = { milliseconds, instant };
    }
  }
  return suggested;
}
