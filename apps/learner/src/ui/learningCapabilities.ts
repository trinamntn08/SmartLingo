import type { LearningEvent, NotebookEntry } from '@smartlingo/domain';

export interface VocabularyLearning {
  notebook: readonly NotebookEntry[];
  blocked: boolean;
  captureEntry(entry: NotebookEntry, after?: () => void): void;
}

export interface LessonLearning extends VocabularyLearning {
  events: LearningEvent[];
  record(event: LearningEvent, after?: () => void): void;
}
