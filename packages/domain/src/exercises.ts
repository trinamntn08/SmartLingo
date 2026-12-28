import type { Lesson, Vocabulary, Exercise } from './content';
import { languageNames, type TargetLanguage } from './languages';
import type { LessonPracticeSet, LessonPracticeTask } from './japanese-practice';

// Authoring order is stable. Vary positions reproducibly between lessons and questions.
export function choices(answer: string, options: string[], seed: number) {
  const others = [...new Set(options)].filter(value => value !== answer);
  if (!others.length) return [answer];
  const start = seed % others.length;
  const result = [...others.slice(start), ...others.slice(0, start)].slice(0, 3);
  result.splice(seed % (result.length + 1), 0, answer);
  return result;
}

function clozeForm(entry: Vocabulary) {
  return entry.target.replace(/^(un|une|le|la|les|des) /, '');
}

// Only blank a form actually present in the authored example. A conjugated verb
// must never be replaced with its dictionary form.
function clozeItems(words: Vocabulary[], seed: number): Exercise[] {
  const items: Exercise[] = [];
  for (const word of words) {
    const form = clozeForm(word);
    const at = word.example.toLowerCase().indexOf(form.toLowerCase());
    if (at < 0 || !form || word.example.length <= form.length + 2) continue;
    const before = word.example.slice(0, at);
    const after = word.example.slice(at + form.length);
    if (/\p{Script=Latin}/u.test(form) && (/\p{L}$/u.test(before) || /^\p{L}/u.test(after))) continue;
    items.push({
      kind: 'cloze', prompt: before + '____' + after, context: word.exampleMeaning,
      answer: form, choices: choices(form, words.map(clozeForm), seed + items.length),
      explanation: word.example,
      // Kana alternatives retain written particles. Phonetic readings such as
      // こんにちわ are pronunciation help only, never spelling keys.
      kana: kanaSpelling(word),
    });
    if (items.length === 2) break;
  }
  return items;
}

function kanaSpelling(word: Vocabulary) {
  if (!word.reading || !/\p{Script=Han}/u.test(word.target)) return undefined;
  const kana = word.reading.split(' ').map(part => {
    if (part === 'お' && word.target.includes('を')) return 'を';
    if (part === 'わ' && word.target.includes('は')) return 'は';
    if (part === 'え' && word.target.includes('へ')) return 'へ';
    return part;
  });
  return kana.join('');
}

export function buildExercises(words: Vocabulary[], dialogue: Lesson['dialogue'], seed: number, language: TargetLanguage) {
  const blanks = clozeItems([...words.slice(1), words[0]], seed);
  const review = words.slice(-3).map((word, i): Exercise => {
    const reverse = i === 1;
    const field = reverse ? 'target' : 'meaning';
    return {
      kind: 'review', prompt: reverse ? word.meaning : word.target,
      context: reverse ? `Choose the ${languageNames[language]} expression.` : 'Choose the English meaning.',
      answer: word[field], choices: choices(word[field], words.map(item => item[field]), seed + 5 + i),
      explanation: `${word.example} · ${word.exampleMeaning}`,
    };
  });
  const line = dialogue[2];
  const translation: Exercise = {
    kind: 'translation', prompt: line.target, context: 'Which English translation matches this line?',
    answer: line.meaning, choices: choices(line.meaning, dialogue.map(item => item.meaning), seed + 3),
    explanation: `${line.target} · ${line.meaning}`,
  };
  return [...blanks, translation, ...review];
}

/** Only rebuild dependent answers on explicit draft saves. Never rewrite a
 * cached publication or an older lesson revision when reading it. */
export function refreshScenePractice(lesson: Lesson): Lesson {
  if (!lesson.exercises || lesson.dialogue.length < 3) return lesson;
  const language = lesson.language === 'ja-JP' ? 'ja-JP' : 'fr-FR';
  const seed = exerciseSeed(lesson.id);
  return {
    ...lesson, exercises: buildExercises(lesson.vocabulary, lesson.dialogue, seed, language),
    sentenceActivity: { ...lesson.sentenceActivity, prompt: sentencePrompt(lesson.dialogue[1].meaning) },
  };
}

export function exerciseSeed(lessonId: string) {
  return [...lessonId].reduce((sum, char) => sum + char.charCodeAt(0), 0);
}

export function sentencePrompt(meaning: string) {
  return `Rebuild the dialogue line for “${meaning}”`;
}

/** Project saved answer keys onto the same practice controls and events as guided study. */
export function scenePractice(lesson: Lesson): LessonPracticeSet | undefined {
  if (!lesson.exercises) return undefined;
  const tasks = lesson.exercises.map((item, index): LessonPracticeTask => {
    const id = `${lesson.id}.exercise.${index}`;
    const feedback = item.explanation;
    if (item.kind === 'cloze') {
      return {
        id, mode: 'text', focus: 'verbatim', skill: 'writing',
        prompt: `Fill in the blank · ${item.context}`, source: { text: item.prompt },
        wordBank: item.choices, answers: item.kana ? [item.answer, item.kana] : [item.answer],
        feedback, retry: 'Look for the missing expression in the example.',
      };
    }
    const label = item.kind === 'review' ? 'Review quiz' : 'Translation';
    return {
      id, mode: 'choice', skill: 'reading', prompt: `${label} · ${item.context}`,
      source: { text: item.prompt }, choices: item.choices, answer: item.answer,
      feedback, retry: 'Compare your choice with the example.',
    };
  });
  return { tasks };
}
