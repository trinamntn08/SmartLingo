import { romaji } from './romaji';
import type { Lesson, Vocabulary } from './content';

export type LessonTopic = { name: string; lessons: Lesson[]; vocabulary: Vocabulary[] };
export type CatalogueLevel = 'All' | Lesson['level'];

export function normalizeSearch(value: string): string {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC').toLocaleLowerCase('fr-FR')
    .replace(/[’‘]/g, "'").trim();
}

export function matchesVocabulary(entry: Vocabulary, query: string): boolean {
  const reading = entry.reading && entry.id.startsWith('ja.') ? entry.reading : '';
  const text = normalizeSearch(`${entry.target} ${entry.meaning} ${reading} ${romaji(reading)}`);
  const needle = normalizeSearch(query);
  return text.includes(needle) || (!!reading && reading.replace(/\s/g, '').includes(needle));
}

export function matchesLesson(lesson: Lesson, query: string, level: CatalogueLevel = 'All'): boolean {
  if (level !== 'All' && lesson.level !== level) return false;
  return normalizeSearch(`${lesson.title} ${lesson.subtitle} ${lesson.topic} ${lesson.role} ${lesson.outcome} ${lesson.language === 'ja-JP' ? 'Japanese' : 'French'} ${lesson.category ?? ''}`).includes(normalizeSearch(query))
    || lesson.vocabulary.some(entry => matchesVocabulary(entry, query));
}

/** Group the actual merged catalogue, including published replacements. */
export function groupLessonTopics(lessons: readonly Lesson[]): LessonTopic[] {
  const grouped = new Map<string, Lesson[]>();
  for (const lesson of lessons) {
    const key = JSON.stringify([lesson.language, lesson.topic]);
    const items = grouped.get(key) ?? [];
    items.push(lesson);
    grouped.set(key, items);
  }
  return [...grouped.values()].map(items => ({
    name: items[0].topic, lessons: items,
    vocabulary: [...new Map(items.flatMap(lesson => lesson.vocabulary).map(entry => [entry.id, entry])).values()],
  }));
}
