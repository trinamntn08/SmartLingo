import { lessonSchema, type Lesson } from '@smartlingo/domain';
import type { FrenchTransferTask } from '../french-practice/types';
import draft from './repair-lessons.json';

export function buildRepairLessons(originalLessons: readonly Lesson[]): Lesson[] {
  const cards = new Map(originalLessons.flatMap(lesson => lesson.vocabulary).map(card => [card.id, card]));
  return draft.lessons.map(payload => {
    const lesson = lessonSchema.parse(payload);
    lesson.vocabulary = lesson.vocabulary.map(card => cards.get(card.id) ?? card);
    return lesson;
  });
}

export const repairCapstone: FrenchTransferTask = {
  prompt: 'You look after an association kitchen. Send three short messages. First, tell reception the tap has dripped since Wednesday and ask for help. The technician offers Tuesday at nine or Wednesday at two. A class uses the room on Tuesday. Accept Wednesday and give the garden entrance and a way to reach you when the bell is broken. After the visit, the tap no longer drips but you find water under the sink. Follow up.',
  modelTarget: 'Bonjour, dans la cuisine de l’association, le robinet goutte depuis mercredi. Est-ce que vous pouvez faire venir quelqu’un ?\n\nMercredi à quatorze heures, cela me convient. Entrez par le jardin. La sonnette ne marche pas. Appelez-moi devant la porte.\n\nMerci pour votre passage mercredi. Le robinet ne goutte plus, mais il y a de l’eau sous l’évier ce matin. Vous pouvez revenir ?',
  modelMeaning: 'Hello, the tap in the association’s kitchen has been dripping since Wednesday. Can you arrange for someone to come?\n\nWednesday at two works for me. Come in through the garden. The doorbell doesn’t work. Call me at the door.\n\nThank you for coming by on Wednesday. The tap no longer drips, but there’s water under the sink this morning. Can you come back?',
  check: 'Can reception locate and date the fault? Can the technician tell when and where to meet you? Does the final message distinguish the fixed tap from the water under the sink?',
};

export const repairTasks: Record<string, FrenchTransferTask> = {
  'fr.housing.describe-an-ongoing-fault': {
    prompt: 'The agency asks you to specify the room and the fault. Water has been leaking under the bathroom washbasin (sous le lavabo) since yesterday. Ask them to arrange help.',
    modelTarget: 'Bonjour, il y a une fuite sous le lavabo de la salle de bains depuis hier. Vous pouvez faire venir quelqu’un ? Merci.',
    modelMeaning: 'Hello, there’s been a leak under the bathroom washbasin since yesterday. Can you arrange for someone to come? Thank you.',
    check: 'Can the agency locate the leak and tell when it started? Depuis hier shows the fault is still there.',
  },
  'fr.appointment-changes.respond-to-a-repair-callback': {
    prompt: 'A technician offers Saturday 10–12 or Sunday 9–11. You work Saturday until 1 p.m. and are free Sunday from 10 a.m. Suggest a time and ask them to confirm.',
    modelTarget: 'Bonjour, samedi je travaille jusqu’à treize heures. Dimanche à dix heures trente, c’est possible pour vous ?',
    modelMeaning: 'Hello, on Saturday I work until one. Is Sunday at half past ten possible for you?',
    check: 'Does your time fit both diaries? Sunday at ten or half past ten works. Ask if the technician agrees.',
  },
  'fr.housing.give-access-instructions': {
    prompt: 'A visitor reads “Entrée sur rue fermée. Accès par le jardin. Bâtiment de droite. Sonnette en panne.” The street entrance is closed and the bell is broken. Text a route and a way to announce their arrival.',
    modelTarget: 'Bonjour, entrez par le jardin et allez au bâtiment de droite. La sonnette est en panne. Appelez-moi devant la porte.',
    modelMeaning: 'Hello, come in through the garden and go to the right-hand building. The doorbell is out of order. Call me at the door.',
    check: 'Send the visitor through the garden to the right-hand building. Give them a way to reach you without ringing the bell.',
  },
  'fr.housing.follow-up-after-a-repair': {
    prompt: 'Yesterday the washing machine door was repaired. It now closes properly, but you still see water under the machine. The agency asks “Tout va bien maintenant ?” Explain and ask for another visit.',
    modelTarget: 'La porte du lave-linge ferme bien maintenant, merci. Mais il y a toujours de l’eau sous la machine. Est-ce que quelqu’un peut revenir ?',
    modelMeaning: 'The washing machine door closes properly now, thank you. But there’s still water under the machine. Can someone come back?',
    check: 'Name what improved and what you still see. Can the agency tell why you want another visit?',
  },
};
