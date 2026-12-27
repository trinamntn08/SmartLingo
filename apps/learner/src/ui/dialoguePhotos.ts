import type { Lesson } from '@smartlingo/domain';
import type { ContextPhoto } from './contextPhotos';

const bistro: ContextPhoto = {
  uri: '/learning-scenes/french-bistro-dialogue.jpg',
  alt: 'A server talking with a customer at a French bistro table',
};
const neighbours: ContextPhoto = {
  uri: '/learning-scenes/french-neighbour-dialogue.jpg',
  alt: 'Two neighbours greeting each other at an apartment entrance',
};
const workshop: ContextPhoto = {
  uri: '/learning-scenes/french-workshop-dialogue.jpg',
  alt: 'Adults speaking at a neighbourhood workshop reception',
};

export function getLessonDialoguePhoto(lesson: Lesson): ContextPhoto | undefined {
  const { id, status, revision } = lesson;
  if (id.startsWith('fr.restaurant.')) return bistro;
  if (id.startsWith('fr.greetings.')) return neighbours;
  if (status !== 'draft' || revision !== 1) return;
  if (id === 'fr.housing.describe-an-ongoing-fault') return {
    uri: '/french-repairs/repair-context.jpg',
    alt: 'A resident points to a dripping pipe under the kitchen sink while a maintenance worker looks on.',
  };
  if (id === 'fr.housing.give-access-instructions') return {
    uri: '/french-repairs/courtyard-entry.jpg',
    alt: 'An open wooden gate leads across a paved courtyard to a green door straight ahead.',
  };
  return undefined;
}

export function getDailyDialoguePhoto(dayId: string): ContextPhoto | undefined {
  switch (dayId) {
    case 'fr.open-course-pilot.day-1': return neighbours;
    case 'fr.open-course-pilot.day-2':
    case 'fr.open-course-pilot.day-3':
    case 'fr.open-course-pilot.day-4':
    case 'fr.open-course-pilot.day-5': return workshop;
    default: return undefined;
  }
}
