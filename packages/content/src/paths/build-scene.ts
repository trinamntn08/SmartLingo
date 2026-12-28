import { buildExercises, choices, pathLevels, languageNames, exerciseSeed, lessonSchema, sentencePrompt, type TargetLanguage, type Lesson, type Vocabulary } from '@smartlingo/domain';
import type { Scene } from './scene';

function rows(source: string, count: number, columns: number, id: string) {
  const values = source.trim().split('\n').map(line => line.split('|').map(field => field.trim()));
  if (values.length !== count || values.some(row => row.length !== columns || row.some(value => !value))) {
    throw new Error(`${id} requires ${count} rows of ${columns} fields`);
  }
  return values;
}

function readWord(row: string[], id: string, language: TargetLanguage): Vocabulary {
  const [target, meaning, reading, example, exampleMeaning, exampleReading] = row;
  const gender = language === 'ja-JP' ? undefined : /^(un|le) /.test(target) ? 'masculine'
    : /^(une|la) /.test(target) ? 'feminine' : undefined;
  return { id, target, meaning, reading, example, exampleReading, exampleMeaning, gender,
    note: '', picture: 'context', pictureAlt: 'An open vocabulary notebook' };
}

export function buildScene(scene: Scene, language: TargetLanguage): Lesson {
  const id = `${language.slice(0, 2)}.path.${scene.slug}`;
  const seed = exerciseSeed(id);
  const vocabulary = rows(scene.words, 10, language === 'ja-JP' ? 6 : 5, id).map((row, i) => readWord(row, `${id}.w${i + 1}`, language));
  const lines = rows(scene.dialogue, 4, language === 'ja-JP' ? 3 : 2, id);
  const joiner = language === 'ja-JP' ? '' : ' ';
  const dialogue = lines.map(([target, meaning, reading], i) => ({
    role: scene.roles[i % 2], reading, target: target.split('/').map(part => part.trim()).join(joiner), meaning,
  }));
  const pieces = lines[1][0].split('/').map(part => part.trim());
  const split = 1 + seed % (pieces.length - 1);
  const tokens = [...pieces.slice(split), ...pieces.slice(0, split)];
  const exercises = buildExercises(vocabulary, dialogue, seed, language);
  return lessonSchema.parse({
    id, revision: 1, status: 'draft', language, explanationLanguage: 'en', level: pathLevels(language)[scene.level],
    category: scene.category, title: scene.title, subtitle: scene.title, topic: scene.topic, role: scene.roles[1],
    outcome: `Practise with a partner. ${scene.title}.`, durationMinutes: 10 + scene.level,
    vocabulary, dialogue, grammar: { title: 'How it works', explanation: scene.grammar }, tip: scene.tip,
    pictureActivity: {
      mode: 'meaning', prompt: `Choose the ${languageNames[language]} for this meaning.`,
      entryId: vocabulary[0].id, choices: choices(vocabulary[0].id, vocabulary.map(word => word.id), seed + 2),
    },
    sentenceActivity: {
      id: `${id}.sentence`, prompt: sentencePrompt(dialogue[1].meaning),
      tokens, answers: [dialogue[1].target], almostAnswers: [],
      hint: `Start with “${pieces[0]}”.`, explanation: dialogue[1].target,
    },
    exercises,
    provenance: {
      author: 'SmartLingo · original AI-assisted lesson draft',
      rights: 'Original vocabulary support, examples and conversations. No third-party course text or media.',
      review: 'Owner review required for language, pronunciation, cultural notes, estimated level and answers.',
    },
  });
}
