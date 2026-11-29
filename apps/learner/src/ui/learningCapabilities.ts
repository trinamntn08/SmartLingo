import type { LearningEvent, NotebookEntry } from '@smartlingo/domain';

export interface VocabularyLearning {
  notebook: readonly NotebookEntry[];
  blocked: boolean;
  captureEntry(entry: NotebookEntry, after?: () => void): void;
  removeEntries(entries: readonly NotebookEntry[], after?: () => void): void;
}

export interface LessonLearning extends VocabularyLearning {
  events: LearningEvent[];
  loading: boolean;
  loadError: string;
  busy: boolean;
  saveError: string;
  record(event: LearningEvent, after?: () => void): void;
  recordMany(events: readonly LearningEvent[], after?: () => void): void;
}
