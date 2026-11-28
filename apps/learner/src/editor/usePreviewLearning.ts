import { useState } from 'react';
import type { LearningEvent, NotebookEntry } from '@smartlingo/domain';
import type { LessonLearning } from '../ui/learningCapabilities';

// Editor practice is deliberately temporary and never opens learner storage.
export function usePreviewLearning(): LessonLearning {
  const [events, setEvents] = useState<LearningEvent[]>([]);
  const [notebook, setNotebook] = useState<NotebookEntry[]>([]);
  return {
    events, notebook, blocked: false,
    record: (event, after) => { setEvents(current => [...current, event]); after?.(); },
    captureEntry: (entry, after) => {
      setNotebook(current => current.some(saved => saved.id === entry.id) ? current : [...current, entry]);
      after?.();
    },
  };
}
