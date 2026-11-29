import { courseDayProgressRevision, lessonSchema, type CourseDay, type Lesson, type OpenCourse,
  type LessonPracticeSet, type LessonPracticeTask } from '@smartlingo/domain';
import type { GrammarExample, LearnerGrammarNote } from './grammar-note';

export interface CourseStudyMaterial extends Pick<Lesson, 'durationMinutes' | 'role' | 'vocabulary'
  | 'dialogue' | 'pictureActivity' | 'sentenceActivity' | 'provenance' | 'japanesePractice'> {
  grammarNote: LearnerGrammarNote;
  practice?: LessonPracticeSet;
  checkpointIds?: readonly string[];
  guide?: CourseStudyGuide;
  relatedLessonIds?: readonly string[];
  preferredListeningTurn?: GrammarExample;
}

export interface CourseStudyGuide {
  objectives: readonly string[];
  details?: { label: string; text: string }[];
  preparation?: string;
  review?: string;
}

export function projectCourseStudy(course: OpenCourse, day: CourseDay, material: CourseStudyMaterial) {
  const { grammarNote, practice, checkpointIds, guide, relatedLessonIds, preferredListeningTurn, ...content } = material;
  const lesson = lessonSchema.parse({
    ...content,
    id: day.id, revision: courseDayProgressRevision(course, day), status: 'draft',
    language: course.language, explanationLanguage: course.explanationLanguage,
    title: day.title, subtitle: `Lesson ${day.dayNumber}: ${day.title}`, topic: course.title,
    outcome: day.outcome, level: day.level, grammar: grammarNote,
  });
  return { lesson, grammarNote, practice, checkpointIds, guide, relatedLessonIds, preferredListeningTurn };
}

export function selfReviewTask(id: string, prompt: string, model: string, modelMeaning: string,
  criteria: readonly string[]): LessonPracticeTask {
  return { id, mode: 'self', prompt, model, modelMeaning, criteria: [...criteria],
    feedback: 'Compare your own response with the example and try it again.', retry: 'Try another response.' };
}

export function reflectionPractice(day: CourseDay): LessonPracticeSet | undefined {
  const tasks = day.blocks.flatMap(block => block.kind === 'reflection'
    ? [selfReviewTask(block.id, block.prompt, block.modelTarget, block.modelMeaning, block.checklist)] : []);
  return tasks.length ? { tasks } : undefined;
}
