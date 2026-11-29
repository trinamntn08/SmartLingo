import { useState } from 'react';
import type { LearningEvent, NotebookEntry } from '@smartlingo/domain';
import type { LessonLearning } from '../ui/learningCapabilities';

// Editor practice is deliberately temporary and never opens learner storage.
export function usePreviewLearning(): LessonLearning {
  const [events, setEvents] = useState<LearningEvent[]>([]);
  const [notebook, setNotebook] = useState<NotebookEntry[]>([]);
  function recordMany(batch: readonly LearningEvent[], after?: () => void) {
    setEvents(current => [...current, ...batch]);
    after?.();
  }
  return {
    events, notebook, loading: false, loadError: '', saveError: '', busy: false, blocked: false,
    record: (event, after) => recordMany([event], after), recordMany,
    captureEntry: (entry, after) => {
      setNotebook(current => current.some(saved => saved.id === entry.id) ? current : [...current, entry]);
      after?.();
    },
    removeEntries: (entries, after) => {
      const removed = new Set(entries.map(entry => entry.id));
      setNotebook(current => current.filter(saved => !removed.has(saved.id)));
      after?.();
    },
  };
}
