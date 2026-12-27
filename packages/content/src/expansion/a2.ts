import type { ExpansionUnit } from './types';
import { trainingUnit } from './a2-training';

const followUp: ExpansionUnit = {
  topicId: 'health-follow-up', topicTitle: 'A routine health follow-up', role: 'Patient',
  title: 'Arrange a follow-up visit',
  outcome: 'Describe a change, check visit arrangements and pass the agreed details to someone coming with you.',
  lessons: [
    {
      slug: 'locate-discomfort', title: 'Show exactly where it hurts',
      outcome: 'Identify a body part and side when someone has misunderstood.',
      words: [
        ['wrist', 'le poignet', 'the wrist', 'J’ai mal au poignet gauche.', 'My left wrist hurts.', 'Masculine. The final t is silent.', { gender: 'masculine' }],
        'fr.health.mal', 'fr.health.douleur', 'fr.health.dos', 'fr.health.expliquer',
        ['left-side', 'du côté gauche', 'on the left side', 'La douleur est du côté gauche.', 'The pain is on the left side.', 'Du is de + le. Use droit for the right side.'],
      ],
      dialogue: [
        ['Clinician', 'Vous avez mal à la main ?', 'Does your hand hurt?'],
        ['Patient', 'C’est un peu plus bas, au poignet.', 'It’s a little lower down, at the wrist.'],
        ['Clinician', 'Au poignet droit ?', 'In your right wrist?'],
        ['Patient', 'Non, au poignet gauche. Ici.', 'No, my left wrist. Here.'],
      ],
      listening: [3, "Which part does the patient point to?", "The left wrist.", "The right wrist.", "The left hand."],
      grammar: ['Au poignet gauche', 'After avoir mal, use au with a masculine body part. Put gauche or droit after the body part.'],
      sentence: ['J’ai mal au poignet gauche.', 'My left wrist hurts.', 'Start with J’ai mal, then locate the pain.', 'Au combines à and le. Gauche follows poignet.'],
      task: ['At another visit, the clinician points to your left wrist. Explain that the right wrist hurts instead.', 'Non, c’est le poignet droit qui me fait mal.', 'No, it’s my right wrist that hurts.', 'Would the clinician know which wrist you mean? A short correction such as Au poignet droit also works.'],
    },
    {
      slug: 'when-it-started', title: 'Explain when a symptom started',
      outcome: 'Give a starting point and say whether the symptom continues.',
      words: [
        ['still-coughing', 'je tousse encore', 'I’m still coughing', 'Je tousse encore ce matin.', 'I’m still coughing this morning.', 'Encore signals that the cough continues.'],
        'fr.health.depuis', 'fr.health.tousser', 'fr.health.commencer', 'fr.health.matin', 'fr.past.day-before-yesterday',
      ],
      dialogue: [
        ['Clinician', 'Depuis quand est-ce que vous toussez ?', 'How long have you been coughing?'],
        ['Patient', 'Ça a commencé dimanche soir.', 'It started on Sunday evening.'],
        ['Clinician', 'Et aujourd’hui, ça continue ?', 'And is it still going on today?'],
        ['Patient', 'Oui, je tousse encore ce matin.', 'Yes, I’m still coughing this morning.'],
      ],
      listening: [1, "When did the cough start?", "On Sunday evening.", "On Sunday morning.", "This morning."],
      grammar: ['Depuis and the present', 'Use the present tense with depuis when the symptom continues. Ça a commencé introduces the moment it began.'],
      sentence: ['Je tousse depuis dimanche soir.', 'I’ve been coughing since Sunday evening.', 'Begin with the symptom in the present.', 'Depuis connects a continuing symptom to the time it started.'],
      alternatives: ['Depuis dimanche soir je tousse.'],
      task: ['In a new conversation, say that your back started hurting on Monday morning and still hurts today.', 'J’ai mal au dos depuis lundi matin.', 'My back has hurt since Monday morning.', 'Give both the symptom and the starting point. The present tense tells your listener it continues.'],
    },
    {
      slug: 'compare-yesterday', title: 'Say what has improved',
      outcome: 'Compare how you feel today with yesterday and mention one thing that continues.',
      words: [
        ['less-pain', 'j’ai moins mal', 'it hurts less', 'Aujourd’hui, j’ai moins mal.', 'Today it hurts less.', 'Compare intensity with moins before mal.'],
        'fr.health.fatigue', 'fr.health.tete', 'fr.health.fievre', 'fr.health.souvent', 'fr.opinions.but',
      ],
      dialogue: [
        ['Clinician', 'Comment ça va depuis hier ?', 'How have you been since yesterday?'],
        ['Patient', 'J’ai moins mal à la tête, mais je suis encore fatiguée.', 'My head hurts less, but I’m still tired.'],
        ['Clinician', 'Vous avez encore de la fièvre ?', 'Do you still have a fever?'],
        ['Patient', 'Non, aujourd’hui je n’ai plus de fièvre.', 'No, today I no longer have a fever.'],
      ],
      listening: [1, "What has improved since yesterday?", "The headache is less painful.", "The tiredness has gone.", "The patient is coughing less."],
      grammar: ['Encore and ne… plus', 'Encore describes something that continues. Put ne and plus around the verb to say something has stopped.'],
      sentence: ['Je n’ai plus de fièvre.', 'I no longer have a fever.', 'Begin with Je n’ai, then mark the change.', 'After this negation, de replaces de la before fièvre.'],
      task: ['Yesterday you felt tired and your back hurt. Today the tiredness has gone but your back still hurts. Give that update.', 'Je ne suis plus fatiguée, mais j’ai encore mal au dos.', 'I’m no longer tired, but my back still hurts.', 'Keep the two changes distinct. Fatigué and fatiguée fit different speakers.'],
    },
    {
      slug: 'check-arrival', title: 'Check when to arrive',
      outcome: 'Distinguish the arrival time from the actual appointment.',
      words: [
        ['early-arrival', 'en avance', 'early / ahead of time', 'Je dois arriver dix minutes en avance.', 'I need to arrive ten minutes early.', 'Use en avance for arriving before the expected time.'],
        'fr.health.rendez-vous', 'fr.routine.minute', 'fr.administration.accueil', 'fr.health.repeter', 'fr.health.en-retard',
      ],
      dialogue: [
        ['Receptionist', 'Votre rendez-vous est à onze heures. Venez dix minutes en avance.', 'Your appointment is at eleven. Come ten minutes early.'],
        ['Patient', 'Donc je passe à l’accueil à dix heures cinquante ?', 'So I come to reception at ten fifty?'],
        ['Receptionist', 'Oui, pour vérifier vos coordonnées.', 'Yes, so we can check your contact details.'],
        ['Patient', 'D’accord, dix heures cinquante à l’accueil.', 'All right, ten fifty at reception.'],
      ],
      listening: [1, "When will the patient go to reception?", "At 10:50.", "At 11:00.", "At 11:10."],
      grammar: ['A duration before the appointment', 'Place the number of minutes before en avance. À followed by a clock time gives the actual arrival time.'],
      sentence: ['Je viens dix minutes en avance.', 'I’m coming ten minutes early.', 'Give the number of minutes before en avance.', 'Dix minutes tells your listener how much earlier to expect you.'],
      task: ['Your visit is at 14:30. Reception asks you to come fifteen minutes early. Say exactly when you will arrive.', 'D’accord, je serai à l’accueil à quatorze heures quinze.', 'All right, I’ll be at reception at 2:15 p.m.', 'Check the arithmetic: 14:15 is the arrival time. A present-tense reply such as Je viens à… is also natural.'],
    },
    {
      slug: 'ask-what-to-bring', title: 'Check what to bring back',
      outcome: 'Ask which of two documents the receptionist needs for a return visit.',
      words: [
        ['last-visit', 'la dernière visite', 'the last visit', 'J’ai la lettre de la dernière visite.', 'I have the letter from the last visit.', 'Dernière agrees with feminine visite.', { gender: 'feminine' }],
        'fr.health.ordonnance', 'fr.work.document', 'fr.restaurant.bring', 'fr.administration.lettre', 'fr.administration.copie',
      ],
      dialogue: [
        ['Patient', 'Pour vendredi, j’apporte mon ordonnance ou la lettre de la dernière visite ?', 'For Friday, do I bring my prescription or the letter from my last visit?'],
        ['Receptionist', 'La lettre, s’il vous plaît.', 'The letter, please.'],
        ['Patient', 'J’ai une copie. Ça vous va ?', 'I have a copy. Will that do?'],
        ['Receptionist', 'Oui, pour ce rendez-vous, une copie suffit.', 'Yes, for this appointment a copy is enough.'],
      ],
      listening: [3, "What will this desk accept for the appointment?", "A copy of the letter.", "Only the original letter.", "A copy of the prescription."],
      grammar: ['Which document?', 'Quel goes with masculine document. Use quelle with a feminine noun, as in quelle lettre. To offer two choices, connect them with ou.'],
      sentence: ['Quel document est-ce que j’apporte ?', 'Which document do I bring?', 'Start with Quel document.', 'Quel agrees with document, and est-ce que introduces the question.'],
      task: ['A different desk asks for a letter. You have the original at home and a copy in your bag. Ask whether the copy will do today.', 'J’ai une copie de la lettre avec moi. Une copie suffit pour aujourd’hui ?', 'I have a copy of the letter with me. Is a copy enough for today?', 'Identify the document and ask the person at this desk to confirm.'],
    },
    {
      slug: 'relay-the-follow-up', title: 'Pass on the corrected visit details',
      outcome: 'Reconcile a written reminder with a later call and text the person meeting you.',
      words: [
        ['instead-of', 'au lieu de', 'instead of', 'On entre par la cour au lieu de passer par la rue.', 'We go in through the courtyard instead of from the street.', 'Follow au lieu de with a noun or an infinitive.'],
        'fr.digital.voicemail', 'fr.digital.text-message', 'fr.health.confirmer', 'fr.appointment-changes.room-error', 'fr.social.meeting-place',
      ],
      dialogue: [
        ['Patient', 'Le SMS dit mardi à quinze heures, entrée rue Verte.', 'The text says Tuesday at three, entrance on Rue Verte.'],
        ['Receptionist', 'L’heure reste la même. Mais entrez par la cour, au lieu de passer par la rue.', 'The time stays the same. But go in through the courtyard instead of from the street.'],
        ['Patient', 'Donc mardi à quinze heures, côté cour ?', 'So Tuesday at three, courtyard side?'],
        ['Receptionist', 'Oui. La porte sur rue sera fermée.', 'Yes. The street door will be closed.'],
      ],
      listening: [1, "Which detail has changed?", "The entrance to use.", "The appointment time.", "The day of the visit."],
      grammar: ['Change just one detail', 'Au lieu de introduces the detail being replaced. To make a correction clear, give the new information first.'],
      sentence: ['Entre par la cour au lieu de passer par la rue.', 'Go in through the courtyard instead of from the street.', 'Give the new route before au lieu de.', 'Entre is the familiar instruction to one person. Passer stays in the infinitive.'],
      task: ['Your brother has the old reminder: Thursday 16:00, entrance B. A later message keeps the entrance but moves the appointment to 16:30. Ask him to meet you ten minutes beforehand and give the place.', 'Le rendez-vous est à seize heures trente. Retrouve-moi à seize heures vingt devant l’entrée B.', 'The appointment is at 4:30. Meet me at 4:20 in front of entrance B.', 'Your brother needs the unchanged entrance and the meeting time of 16:20. Distinguish that from the visit itself.'],
    },
  ],
};

export const a2Expansion: ExpansionUnit[] = [followUp, trainingUnit];
