import type { Lesson } from '@smartlingo/domain';
import type { ListeningQuestion } from './comprehension';

type Voicemail = Pick<ListeningQuestion, 'sentence' | 'meaning' | 'prompt' | 'choices' | 'correctIndex'> & {
  file: string;
  feedback: string;
};

const voicemails: Readonly<Record<string, Voicemail>> = {
  'fr.housing.describe-an-ongoing-fault': {
    file: 'repair-01.mp3',
    sentence: 'Bonjour, je vous appelle pour une fuite. Le robinet de la cuisine goutte depuis lundi. Vous pouvez faire venir quelqu’un ? Merci.',
    meaning: 'Hello, I’m calling about a leak. The kitchen tap has been dripping since Monday. Can you arrange for someone to come? Thank you.',
    prompt: 'The agency noted “Kitchen tap, Tuesday, resident will fix it.” What should they change?',
    choices: ['Monday. The resident asks the agency to send someone.', 'Monday. The resident will repair it.', 'Tuesday. The agency should send someone.'],
    correctIndex: 0,
    feedback: 'Depuis lundi gives the start day. Faire venir quelqu’un asks the agency to arrange a visit.',
  },
  'fr.appointment-changes.respond-to-a-repair-callback': {
    file: 'repair-02.mp3',
    sentence: 'Bonjour, je peux passer jeudi entre dix heures et midi. Si vous travaillez le matin, je peux aussi venir vendredi après quinze heures. Vous pouvez me rappeler ?',
    meaning: 'Hello, I can come round on Thursday between ten and noon. If you work in the mornings, I can also come on Friday after three p.m. Can you call me back?',
    prompt: 'You work Thursday from nine until one. Which offer could you take?',
    choices: ['Thursday between ten and noon.', 'Friday after three. Call back to agree a time.', 'Friday at exactly three. The time is confirmed.'],
    correctIndex: 1,
    feedback: 'Thursday’s visit overlaps your shift. Après quinze heures gives a starting boundary. The technician asks you to call back.',
  },
  'fr.housing.give-access-instructions': {
    file: 'repair-03.mp3',
    sentence: 'Bonjour, pour la visite de demain, entrez par la cour. C’est le bâtiment de gauche. La sonnette ne marche pas. Appelez-moi quand vous êtes en bas.',
    meaning: 'Hello, for tomorrow’s visit, come in through the courtyard. It’s the building on the left. The doorbell doesn’t work. Call me when you’re down at the entrance.',
    prompt: 'There are two buildings across the courtyard. Where do you go, and what do you do there?',
    choices: ['Go to the left-hand building and ring the doorbell.', 'Go to the right-hand building and call the resident.', 'Go to the left-hand building and phone the resident.'],
    correctIndex: 2,
    feedback: 'De gauche identifies the building on the left. Appelez-moi asks for a phone call because the doorbell is broken.',
  },
  'fr.housing.follow-up-after-a-repair': {
    file: 'repair-04.mp3',
    sentence: 'Bonjour, je vous rappelle pour la fenêtre du salon. Elle ferme mieux depuis votre passage, mais il y a toujours un courant d’air. Est-ce que quelqu’un peut revenir ?',
    meaning: 'Hello, I’m calling you back about the living-room window. It closes better since you came round, but there’s still a draught. Can someone come back?',
    prompt: 'The agency is ready to close the request. What does the resident report?',
    choices: ['The draught is gone and the request can be closed.', 'A draught remains and someone should come back.', 'The window is stuck open and the resident wants a new handle.'],
    correctIndex: 1,
    feedback: 'Elle ferme mieux reports an improvement. Toujours un courant d’air identifies the remaining draught. Revenir asks for another visit.',
  },
};

export function repairVoicemail(lesson: Lesson, routeId: string): ListeningQuestion | undefined {
  const message = voicemails[lesson.id];
  if (!message || lesson.language !== 'fr-FR' || lesson.status !== 'draft' || lesson.revision !== 1) return;
  const { file, ...question } = message;
  return { ...question, id: `${routeId}:listen`, lessonId: routeId, language: lesson.language,
    recording: { url: `/french-repairs/${file}`, credit: 'Synthetic voice · Kyutai Pocket TTS, Estelle · CC BY 4.0 model' } };
}
