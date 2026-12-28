import type { Lesson } from '@smartlingo/domain';
import type { Scene } from './paths/scene';

// Categorise original banks without altering their revision payloads.
const banks: Record<string, Scene['category']> = {
  greetings: 'Essentials', essentials: 'Essentials', numbers: 'Essentials', people: 'People',
  calendar: 'Essentials', routine: 'Home', directions: 'Travel', transport: 'Travel', bakery: 'Food',
  groceries: 'Food', restaurant: 'Food', shopping: 'Services', housing: 'Home', leisure: 'Leisure',
  social: 'People', health: 'Health', cooking: 'Food', digital: 'Technology', accommodation: 'Travel',
  education: 'Work', work: 'Work', administration: 'Services', jobsearch: 'Work', past: 'People', opinions: 'People',
  cycling: 'Travel', 'household-waste': 'Home', 'workshop-check-in': 'Work', 'neighbourhood-wayfinding': 'Travel',
  'appointment-changes': 'Services', 'travel-disruptions': 'Travel', 'market-morning': 'Food',
  'health-follow-up': 'Health', 'training-handover': 'Work', 'service-complaints': 'Services',
  'neighbourhood-projects': 'People', introductions: 'People', cafe: 'Food',
  'day-1': 'Essentials', 'day-2': 'People', 'day-3': 'Services', 'day-4': 'Travel', 'day-5': 'Home',
  'day-6': 'Essentials', 'day-7': 'People', 'day-8': 'Services', 'day-9': 'Leisure', 'day-10': 'People',
  'day-11': 'People', 'day-12': 'Work', 'day-13': 'Services',
};

export function lessonCategory(lesson: Lesson): string {
  const [, bank, day] = lesson.id.split('.');
  const slug = bank === 'lesson' ? day : bank;
  return lesson.category ?? (Object.hasOwn(banks, slug) ? banks[slug] : 'Other');
}
