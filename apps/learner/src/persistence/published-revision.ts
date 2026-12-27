import type { Lesson } from '@smartlingo/domain';

/** Compare validated publications for the same lesson ID. */
export function publishedRevisionDecision(current: Lesson | undefined, incoming: Lesson): 'write' | 'keep' | 'conflict' {
  if (!current || incoming.revision > current.revision) return 'write';
  if (incoming.revision === current.revision && JSON.stringify(current) !== JSON.stringify(incoming)) return 'conflict';
  return 'keep';
}
