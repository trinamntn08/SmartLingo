import { lessonProgress, type Lesson, type LearningEvent } from '@smartlingo/domain';

// Follow the catalogue's order and keep the learner in their chosen topic.
export function nextInTopic(current: Lesson, lessons: Lesson[], events: LearningEvent[]) {
  const index = lessons.findIndex(lesson => lesson.id === current.id);
  if (index < 0 || !lessonProgress(current, events).completed) return;
  return lessons.slice(index + 1).find(lesson => lesson.topic === current.topic && !lessonProgress(lesson, events).completed);
}
