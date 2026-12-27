import { lessonProgress, type Lesson, type LearningEvent } from '@smartlingo/domain';

// Keep the catalogue order when a learner has studied some lessons out of order.
export function nextInTopic(current: Lesson, lessons: readonly Lesson[], events: LearningEvent[]) {
  const index = lessons.findIndex(lesson => lesson.id === current.id);
  if (index < 0 || !lessonProgress(current, events).completed) return;
  return lessons.slice(index + 1).find(lesson => lesson.language === current.language
    && lesson.topic === current.topic && !lessonProgress(lesson, events).completed);
}
