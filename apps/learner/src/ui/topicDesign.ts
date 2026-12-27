import type { LessonTopic } from '@smartlingo/domain';
import type { IconName } from './Icon';

// Match the displayed topic, since local publications can rename or regroup lessons.
const symbols = new Map<string, IconName>([
  ['Everyday greetings and politeness', 'hand'], ['Essential conversation tools', 'chat'],
  ['Numbers and quantities', 'numbers'], ['People and introductions', 'people'],
  ['Dates and availability', 'calendar'], ['Time and daily routine', 'clock'],
  ['Finding your way on foot', 'route'], ['Transport', 'transport'], ['Bakery', 'bakery'],
  ['Groceries', 'groceries'], ['Restaurant', 'restaurant'], ['Clothes and shopping', 'clothes'],
  ['Home and housing', 'home'], ['Leisure and weather', 'leisure'], ['Invitations and shared plans', 'social'],
  ['Health and appointments', 'health'], ['Cooking', 'cooking'], ['Phone and digital communication', 'phone'],
  ['Accommodation', 'hotel'], ['Education and learning', 'education'], ['Work and study', 'work'],
  ['Services and paperwork', 'files'], ['Finding a job', 'job'], ['Talking about recent experiences', 'past'],
  ['Preferences and simple comparisons', 'opinions'],
]);

const accents = [
  { tint: '#FFF0C3', ink: '#925C09' }, { tint: '#DDF1E8', ink: '#246B54' },
  { tint: '#E4ECFC', ink: '#365D99' }, { tint: '#FCE6DB', ink: '#A04D31' },
  { tint: '#ECE8F9', ink: '#665295' },
];

export function topicDesign(topic: LessonTopic) {
  const icon = symbols.get(topic.name) ?? 'book';
  const index = [...symbols.keys()].indexOf(topic.name);
  return { icon, ...accents[Math.max(index, 0) % accents.length] };
}

export const levelLabel = (level: string) => level === 'foundation' ? 'Foundations' : level;
