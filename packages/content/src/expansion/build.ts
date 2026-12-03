import type { Lesson, Vocabulary } from '@smartlingo/domain';
import { buildShortLesson, buildWord } from '../build-topic';
import type { FrenchTransferTask } from '../french-practice/types';
import type { LearnerGrammarNote } from '../grammar-note';
import type { ExpansionListening, ExpansionUnit } from './types';

export interface FrenchCourseUnit {
  title: string;
  outcome: string;
  lessons: Lesson[];
}

const provenance = {
  author: 'SmartLingo, original AI-assisted editorial drafts, 3 December 2026.',
  rights: 'Original fictional exchanges, study notes and exercises. Reused SmartLingo vocabulary retains its existing examples and media.',
  review: 'Draft for owner and French-language review. Level estimates describe the task. French voice playback depends on device support.',
};

export function buildExpansion(level: 'A1' | 'A2' | 'B1', units: ExpansionUnit[], existing: readonly Vocabulary[]) {
  const cards = new Map(existing.map(card => [card.id, card]));
  const tasks: Record<string, FrenchTransferTask> = {};
  const questions: Partial<Record<string, ExpansionListening>> = {};
  const notes: Record<string, LearnerGrammarNote> = {};
  const courseUnits = units.map(unit => {
    const topic = { slug: unit.topicId, title: unit.topicTitle, role: unit.role, provenance };
    const lessons = unit.lessons.map(draft => {
      const vocabulary = draft.words.map(word => {
        if (typeof word === 'string') {
          const card = cards.get(word);
          if (!card) throw new Error(`Unknown French vocabulary ${word} in ${draft.slug}`);
          return card;
        }
        const card = buildWord(`fr.${unit.topicId}`, word);
        if (cards.has(card.id)) throw new Error(`Use the existing French vocabulary ID ${card.id} in ${draft.slug}`);
        cards.set(card.id, card);
        return card;
      });
      const [answer, meaning, hint, explanation] = draft.sentence;
      // Distribute neighbouring words across the tile bank while keeping contractions intact.
      // When phrases can move, keep sentence-final punctuation off the movable tiles.
      const tileText = draft.alternatives?.length ? answer.replace(/[.!?]+$/u, '').trimEnd() : answer;
      const words = tileText.split(/\s+/u);
      const tokens = [...words.filter((_, i) => i % 2 === 1), ...words.filter((_, i) => i % 2 === 0)];
      const [title, rule] = draft.grammar;
      const lesson = buildShortLesson(topic, {
        slug: draft.slug, title: draft.title, outcome: draft.outcome, level,
        dialogue: draft.dialogue.map(([role, target, meaning]) => ({ role, target, meaning })),
        grammar: { title, explanation: `${rule} ${answer} ${meaning}` },
        sentence: { answer, meaning, tokens, hint, explanation, alternatives: draft.alternatives },
      }, vocabulary);
      notes[`${lesson.id}@${lesson.revision}`] = {
        title, example: { target: answer, meaning }, detail: rule, explanation: rule,
      };
      const [prompt, modelTarget, modelMeaning, check] = draft.task;
      tasks[lesson.id] = { prompt, modelTarget, modelMeaning, check };
      if (draft.listening) {
        const [turnIndex, question, ...choices] = draft.listening;
        if (!lesson.dialogue[turnIndex] || !question.trim() || choices.some(choice => !choice.trim()) || new Set(choices).size !== 3) {
          throw new Error(`Invalid French listening question in ${lesson.id}`);
        }
        questions[lesson.id] = draft.listening;
      }
      return lesson;
    });
    return { title: unit.title, outcome: unit.outcome, lessons };
  });
  return { units: courseUnits, tasks, notes, questions };
}
