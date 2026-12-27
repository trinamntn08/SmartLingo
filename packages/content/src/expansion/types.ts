import type { WordDraft } from '../build-topic';

export type ExpansionListening = [turnIndex: number, prompt: string, answer: string, distractorA: string, distractorB: string];

export interface ExpansionLesson {
  slug: string;
  title: string;
  outcome: string;
  words: (string | WordDraft)[];
  dialogue: [role: string, target: string, meaning: string][];
  listening?: ExpansionListening;
  grammar: [title: string, explanation: string];
  sentence: [target: string, meaning: string, hint: string, explanation: string];
  alternatives?: string[];
  task: [prompt: string, modelFrench: string, modelEnglish: string, check: string];
}

export interface ExpansionUnit {
  title: string;
  outcome: string;
  topicId: string;
  topicTitle: string;
  role: string;
  lessons: ExpansionLesson[];
}
