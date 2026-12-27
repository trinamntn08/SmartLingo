import type { Lesson } from '@smartlingo/domain';
import type { Scene } from './paths/scene';

// Categorise original banks without altering their revision payloads.
const banks: Record<string, Scene['category']> = {
  greetings: 'Essentials', essentials: 'Essentials', numbers: 'Essentials', people: 'People',
  calendar: 'Essentials', routine: 'Home', directions: 'Travel', transport: 'Travel', bakery: 'Food',
  groceries: 'Food', restaurant: 'Food', shopping: 'Services', housing: 'Home', leisure: 'Leisure',
  social: 'People', health: 'Health', cooking: 'Food', digital: 'Technology', accommodation: 'Travel',
  education: 'Work', work: 'Work', administration: 'Services', jobsearch: 'Work', past: 'People', opinions: 'People',
};

export function lessonCategory(lesson: Lesson): string {
  const slug = lesson.id.split('.')[1];
  return lesson.category ?? (Object.hasOwn(banks, slug) ? banks[slug] : 'Other');
}
