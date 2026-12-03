import type { ExpansionUnit } from './types';

export const trainingUnit: ExpansionUnit = {
  topicId: 'training-handover', topicTitle: 'Training days and handovers', role: 'Participant',
  title: 'Manage a change to your training day',
  outcome: 'Use a revised schedule to agree a session and tell a colleague what is ready and what still needs doing.',
  lessons: [
    {
      slug: 'choose-a-session', title: 'Choose a session you can attend',
      outcome: 'Pick the course format and time that fit your circumstances.',
      words: [
        ['at-a-distance', 'à distance', 'remotely', 'Le groupe de jeudi travaille à distance.', 'The Thursday group works remotely.', 'Describes participation away from the training site.'],
        'fr.education.en-presentiel', 'fr.education.seance', 'fr.education.inscription', 'fr.education.emploi-du-temps', 'fr.health.disponible',
      ],
      dialogue: [
        ['Trainer', 'Mardi, la séance a lieu ici. Jeudi, elle a lieu à distance.', 'On Tuesday the session takes place here. On Thursday it takes place remotely.'],
        ['Participant', 'Je ne peux pas me déplacer jeudi. Je peux suivre la séance de chez moi ?', 'I can’t travel on Thursday. Can I attend the session from home?'],
        ['Trainer', 'Oui. On vous envoie le lien le matin.', 'Yes. We’ll send you the link in the morning.'],
        ['Participant', 'Alors je m’inscris pour jeudi.', 'Then I’ll sign up for Thursday.'],
      ],
      listening: [0, "Which session can you attend from home?", "Thursday’s session.", "Tuesday’s session.", "Both sessions."],
      grammar: ['De chez moi', 'Chez moi is at my home. Add de to express where you are joining from. Je m’inscris is the form for signing yourself up.'],
      sentence: ['Je suis la séance de chez moi.', 'I attend the session from home.', 'Begin with Je suis la séance.', 'Here suis is the first-person form of suivre, to follow or attend.'],
      task: ['Wednesday is remote and Friday is on site. You need to use the equipment on site. Tell the organiser which session you choose and why.', 'Je choisis vendredi parce que j’ai besoin du matériel sur place.', 'I’m choosing Friday because I need the equipment on site.', 'Give the on-site day and a reason. Sur place means at the site.'],
    },
    {
      slug: 'pack-for-the-workshop', title: 'Check the equipment list',
      outcome: 'Distinguish what participants bring from what the trainer supplies.',
      words: [
        ['provided', 'le matériel est fourni', 'the equipment is provided', 'Pour cet atelier, le matériel est fourni.', 'For this workshop, the equipment is provided.', 'Fourni agrees with masculine singular matériel.'],
        'fr.work.ordinateur', 'fr.work.cahier', 'fr.work.stylo', 'fr.restaurant.bring', 'fr.work.verifier',
      ],
      dialogue: [
        ['Participant', 'Le message dit « matériel fourni ». Même les ordinateurs ?', 'The message says “equipment provided”. Even the computers?'],
        ['Trainer', 'Oui. Apportez juste un cahier pour vos notes.', 'Yes. Just bring a notebook for your notes.'],
        ['Participant', 'Donc je laisse mon ordinateur à la maison ?', 'So I leave my computer at home?'],
        ['Trainer', 'Oui, il y en a un pour chaque personne.', 'Yes, there’s one for each person.'],
      ],
      listening: [1, "What should the participant bring?", "A notebook.", "A computer.", "A printed programme."],
      grammar: ['Un pour chaque personne', 'Chaque comes before a singular noun. Pair it with un or une to say one item is available per person.'],
      sentence: ['Il y a un ordinateur pour chaque personne.', 'There is a computer for each person.', 'Start with Il y a and name the item.', 'Use singular personne after chaque.'],
      task: ['For a different workshop the notice reads « Papier fourni. Apportez un stylo. » Text a classmate who thinks they need to buy paper.', 'Le papier est fourni. Apporte juste un stylo.', 'The paper is provided. Just bring a pen.', 'Your classmate knows which item to bring and which is already there.'],
    },
    {
      slug: 'sequence-the-instructions', title: 'Check which step comes first',
      outcome: 'Put two instructions in order and check before handing in a form.',
      words: [
        ['before-handing-in', 'avant de rendre la fiche', 'before handing in the form', 'Signez ici avant de rendre la fiche.', 'Sign here before handing in the form.', 'Avant de takes an infinitive when the same person does both actions.'],
        'fr.routine.d-abord', 'fr.routine.ensuite', 'fr.administration.remplir', 'fr.administration.signature', 'fr.work.consigne',
      ],
      dialogue: [
        ['Trainer', 'Remplissez la fiche, puis montrez-la à votre voisine.', 'Fill in the form, then show it to the person next to you.'],
        ['Participant', 'Je signe avant de lui montrer la fiche ?', 'Do I sign before showing her the form?'],
        ['Trainer', 'Non. Vérifiez vos réponses ensemble, puis signez.', 'No. Check your answers together, then sign.'],
        ['Participant', 'Compris. D’abord on vérifie, ensuite je signe.', 'Got it. First we check, then I sign.'],
      ],
      listening: [2, "When should the participant sign?", "After checking the answers together.", "Before filling in the form.", "Before showing the form to anyone."],
      grammar: ['Avant de + infinitive', 'Use avant de and an infinitive to place one action before another when both have the same subject.'],
      sentence: ['Je vérifie avant de signer.', 'I check before signing.', 'Put the first action before avant de.', 'Signer stays in the infinitive after de.'],
      task: ['A new instruction says « Écrivez votre nom avant de fermer le dossier. » Explain the two steps to your partner in the right order.', 'D’abord, on écrit son nom. Ensuite, on ferme le dossier.', 'First, we write our names. Then we close the file.', 'The name goes on the file while it is still open.'],
    },
    {
      slug: 'switch-a-group', title: 'Ask to switch training groups',
      outcome: 'Explain a clash and request the one group you can attend.',
      words: [
        ['change-groups', 'changer de groupe', 'to switch groups', 'Est-ce que je peux changer de groupe ?', 'Can I switch groups?', 'Use changer de followed by the type of thing you are changing.'],
        'fr.work.reunion', 'fr.health.empechement', 'fr.appointment-changes.work-until', 'fr.education.prevenir', 'fr.appointment-changes.from-time',
      ],
      dialogue: [
        ['Participant', 'J’ai une réunion mardi à neuf heures. Est-ce que je peux changer de groupe ?', 'I have a meeting on Tuesday at nine. Can I switch groups?'],
        ['Trainer', 'Il reste une place mardi à quatorze heures ou mercredi à neuf heures.', 'There is a place left on Tuesday at two or Wednesday at nine.'],
        ['Participant', 'Mercredi, je travaille toute la journée. Je prends mardi après-midi.', 'On Wednesday I work all day. I’ll take Tuesday afternoon.'],
        ['Trainer', 'D’accord, je vous mets dans le groupe de quatorze heures.', 'All right, I’ll put you in the two o’clock group.'],
      ],
      listening: [2, "Which group does the participant choose?", "Tuesday afternoon.", "Wednesday morning.", "Tuesday morning."],
      grammar: ['Changer de groupe', 'Use de without an article in changer de groupe. Use dans le groupe de… to identify the particular group you are joining.'],
      sentence: ['Je voudrais changer de groupe.', 'I would like to switch groups.', 'Begin with Je voudrais.', 'Changer stays in the infinitive. De introduces groupe.'],
      task: ['Your Thursday 10:00 session clashes with work until noon. The trainer offers Thursday 11:00 or Friday 10:00. Reply with a reason and a feasible request.', 'Je travaille jusqu’à midi jeudi. Je peux venir dans le groupe de vendredi à dix heures ?', 'I work until noon on Thursday. Could I join the Friday group at ten?', 'Friday at ten fits. Thursday at eleven still overlaps with work.'],
    },
    {
      slug: 'leave-a-progress-note', title: 'Leave a progress note',
      outcome: 'Tell your partner which task is finished and which is outstanding.',
      words: [
        ['still-to-do', 'il me reste à', 'I still have to', 'Il me reste à imprimer la liste.', 'I still have to print the list.', 'Follow à with an infinitive naming the unfinished task.'],
        'fr.work.terminer', 'fr.work.tache', 'fr.work.imprimer', 'fr.work.envoyer', 'fr.digital.save',
      ],
      dialogue: [
        ['Partner', 'Où en es-tu avec les documents ?', 'How are you getting on with the documents?'],
        ['Participant', 'J’ai déjà envoyé le programme. Il me reste à imprimer la liste.', 'I’ve already sent the programme. I still have to print the list.'],
        ['Partner', 'Tu veux que je l’imprime ?', 'Would you like me to print it?'],
        ['Participant', 'Oui, merci. Je l’ai enregistrée dans le dossier du groupe.', 'Yes, thanks. I’ve saved it in the group folder.'],
      ],
      listening: [1, "Which task still needs doing?", "Printing the list.", "Sending the programme.", "Booking a room."],
      grammar: ['J’ai déjà… / Il me reste à…', 'Use the passé composé with déjà for a finished action. Use il me reste à followed by an infinitive for an outstanding action.'],
      sentence: ['Il me reste à imprimer la liste.', 'I still have to print the list.', 'Start with Il me reste à.', 'Imprimer names the action still to be done.'],
      task: ['The room is ready, but the invitations still need sending. Write a two-part handover for another organiser.', 'J’ai déjà préparé la salle. Il me reste à envoyer les invitations.', 'I’ve already prepared the room. I still have to send the invitations.', 'Your colleague can tell what is ready and what needs doing.'],
    },
    {
      slug: 'hand-over-the-revised-day', title: 'Hand over a changed training day',
      outcome: 'Combine a room change, a handover and a timed request in one short message.',
      words: [
        ['take-over', 'prendre le relais', 'to take over from someone', 'Nora prend le relais à midi.', 'Nora takes over at noon.', 'Use for taking responsibility for an activity someone else has started.'],
        'fr.work.collegue', 'fr.work.salle', 'fr.education.pause', 'fr.work.urgent', 'fr.digital.forward',
      ],
      dialogue: [
        ['Trainer', 'Après la pause, on passe en salle six. Tu peux prévenir Lila ?', 'After the break we’re moving to room six. Can you let Lila know?'],
        ['Participant', 'Oui. J’ai installé les chaises, mais je dois partir à midi.', 'Yes. I’ve set up the chairs, but I have to leave at noon.'],
        ['Trainer', 'Elle peut prendre le relais et apporter la liste à midi ?', 'Can she take over and bring the list at noon?'],
        ['Participant', 'Je lui écris. Je précise la salle et l’heure.', 'I’ll write to her. I’ll give her the room and the time.'],
      ],
      listening: [2, "What does the trainer want Lila to do?", "Take over at noon and bring the list.", "Send the list before the break.", "Move the chairs at noon."],
      grammar: ['Lui + verb', 'Place lui before the verb to show the person receiving a message. Je lui écris can mean I write to him or to her.'],
      sentence: ['Je lui écris après la pause.', 'I’ll write to her after the break.', 'Put the recipient before écris.', 'Lui replaces à Lila. The present tense can describe what you plan to do.'],
      alternatives: ['Après la pause je lui écris.'],
      task: ['You finish at 15:00. A notice moves the activity from room 3 to room 8. The slides are ready but the sign-in sheet is missing. Text your colleague with the room, handover time and one request. A sign-in sheet is une feuille de présence.', 'On passe en salle huit. Les diapositives sont prêtes. Tu peux prendre le relais à quinze heures et apporter la feuille de présence ?', 'We’re moving to room eight. The slides are ready. Can you take over at three and bring the sign-in sheet?', 'Your colleague should be able to arrive in the right place on time with the missing sheet.'],
    },
  ],
};
