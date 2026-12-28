import type { Scene } from './scene';

// Original SmartLingo drafts for owner review. Pronunciation uses broad metropolitan French IPA.
export const french: Scene[] = [
  {
    slug: "album", topic: "The family album", title: "Name relatives in a photo",
    level: 0, category: "People", roles: ["Friend", "You"],
    words: `une mère|mother|yn mɛʁ|Voici ma mère.|Here is my mother.
un père|father|œ̃ pɛʁ|C’est mon père.|That’s my father.
une fille|daughter|yn fij|C’est ma fille.|That’s my daughter.
un fils|son|œ̃ fis|Où est ton fils ?|Where’s your son?
une grand-mère|grandmother|yn ɡʁɑ̃ mɛʁ|Ma grand-mère rit.|My grandmother is laughing.
un grand-père|grandfather|œ̃ ɡʁɑ̃ pɛʁ|Voici son grand-père.|Here’s his grandfather.
une tante|aunt|yn tɑ̃t|Voilà ma tante.|There’s my aunt.
un oncle|uncle|œ̃ nɔ̃kl|Mon oncle est là.|My uncle is here.
une cousine|female cousin|yn kuzin|Léa est ma cousine.|Léa is my cousin.
un cousin|male cousin|œ̃ kuzɛ̃|Tu connais mon cousin ?|Do you know my cousin?`,
    dialogue: `C’est qui ?|Who’s that?
C’est/ma tante/Julie.|That’s my aunt Julie.
Et là, c’est ton père ?|And there, is that your father?
Oui, avec mon oncle.|Yes, with my uncle.`,
    grammar: "Use mon with a masculine noun and ma with a feminine noun. Match the relative you name, regardless of your own gender.",
    tip: "In fils, meaning son, pronounce the final s and skip the l.",
  },
  {
    slug: "pets", topic: "Pets", title: "Ask about someone’s pets",
    level: 0, category: "Nature", roles: ["Neighbour", "You"],
    words: `un chat|cat|œ̃ ʃa|J’ai un chat.|I have a cat.
un chien|dog|œ̃ ʃjɛ̃|Le chien dort.|The dog is sleeping.
un lapin|rabbit|œ̃ lapɛ̃|Mon lapin mange.|My rabbit is eating.
un poisson rouge|goldfish|œ̃ pwasɔ̃ ʁuʒ|Voici mon poisson rouge.|Here is my goldfish.
un oiseau|bird|œ̃ nwazo|Un oiseau chante.|A bird is singing.
une tortue|turtle or tortoise|yn tɔʁty|La tortue marche.|The tortoise is walking.
un animal|animal|œ̃ nanimal|Tu as un animal ?|Do you have a pet?
un chiot|puppy|œ̃ ʃjo|C’est un chiot.|It’s a puppy.
un chaton|kitten|œ̃ ʃatɔ̃|Le chaton joue.|The kitten is playing.
une laisse|leash|yn lɛs|Voilà sa laisse.|There’s his leash.`,
    dialogue: `Vous avez un animal ?|Do you have a pet?
J’ai/un chat/et un chien.|I have a cat and a dog.
C’est un chiot ?|Is it a puppy?
Oui, il a trois mois.|Yes, he’s three months old.`,
    grammar: "Avoir means to have. J’ai means I have, tu as and vous avez mean you have. Use avoir for age too.",
    tip: "Link the n of un to the following vowel in un animal and un oiseau.",
  },
  {
    slug: "paint", topic: "Paint colours", title: "Pick a colour for a wall",
    level: 0, category: "Home", roles: ["Decorator", "You"],
    words: `blanc|white|blɑ̃|Le mur est blanc.|The wall is white.
rouge|red|ʁuʒ|La porte est rouge.|The door is red.
vert|green|vɛʁ|J’aime le vert.|I like green.
jaune|yellow|ʒon|C’est jaune.|It’s yellow.
rose|pink|ʁoz|La lampe est rose.|The lamp is pink.
gris|grey|ɡʁi|Le sol est gris.|The floor is grey.
violet|purple|vjɔlɛ|Le tapis est violet.|The rug is purple.
clair|light|klɛʁ|C’est un gris clair.|It’s a light grey.
foncé|dark|fɔ̃se|Ce vert est foncé.|This green is dark.
un mur|wall|œ̃ myʁ|Voici le mur.|Here’s the wall.`,
    dialogue: `Quelle couleur pour le mur ?|What colour for the wall?
Je voudrais/du vert/clair.|I’d like light green.
Et la porte ?|And the door?
Blanche, merci.|White, thanks.`,
    grammar: "For a feminine noun, blanc becomes blanche and vert becomes verte. Rouge already ends in e and stays the same.",
    tip: "The final consonant is silent in vert and blanc. Listen for it in verte and blanche.",
  },
  {
    slug: "drinks", topic: "Cold drinks", title: "Ask for a drink at a kiosk",
    level: 0, category: "Food", roles: ["Vendor", "You"],
    words: `un jus|juice|œ̃ ʒy|Un jus, merci.|A glass of juice, thanks.
une orange|orange|y nɔʁɑ̃ʒ|Je presse une orange.|I’m squeezing an orange.
un citron|lemon|œ̃ sitʁɔ̃|Voici un citron.|Here’s a lemon.
une limonade|sparkling lemonade|yn limɔnad|Une limonade, s’il vous plaît.|A lemonade, please.
un thé glacé|iced tea|œ̃ te ɡlase|Je prends un thé glacé.|I’ll have an iced tea.
une bouteille|bottle|yn butɛj|Une petite bouteille, merci.|A small bottle, thanks.
un verre|glass|œ̃ vɛʁ|Voilà votre verre.|Here’s your glass.
un glaçon|ice cube|œ̃ ɡlasɔ̃|Un seul glaçon, merci.|Just one ice cube, thanks.
de l’eau gazeuse|sparkling water|də lo ɡazøz|Vous avez de l’eau gazeuse ?|Do you have sparkling water?
de l’eau plate|still water|də lo plat|Je préfère l’eau plate.|I prefer still water.`,
    dialogue: `Vous prenez quoi ?|What will you have?
Un jus/d’orange,/s’il vous plaît.|An orange juice, please.
Avec des glaçons ?|With ice?
Non, merci.|No, thank you.`,
    grammar: "De names the fruit in un jus de citron. Before a vowel, de becomes d’ as in un jus d’orange.",
    tip: "In France, limonade usually means a fizzy drink. Ask for a citron pressé for freshly squeezed lemon served with water.",
  },
  {
    slug: "breakfast", topic: "Breakfast at home", title: "Offer a guest breakfast",
    level: 1, category: "Food", roles: ["Guest", "Host"],
    words: `une tartine|slice of bread with a topping|yn taʁtin|Voilà ta tartine au miel.|Here’s your bread with honey.
de la confiture|jam|də la kɔ̃fityʁ|Tu veux de la confiture ?|Do you want jam?
du miel|honey|dy mjɛl|Je mets du miel.|I add honey.
des céréales|breakfast cereal|de seʁeal|Je mange des céréales.|I eat cereal.
du pain grillé|toast|dy pɛ̃ ɡʁije|Il reste du pain grillé.|There’s some toast left.
une tasse|cup|yn tas|Je prends une tasse.|I’ll take a cup.
un chocolat chaud|hot chocolate|œ̃ ʃɔkɔla ʃo|Je bois un chocolat chaud.|I’m drinking hot chocolate.
une théière|teapot|yn tejɛʁ|La théière est pleine.|The teapot is full.
boire|to drink|bwaʁ|Tu veux boire quoi ?|What would you like to drink?
encore un peu|a little more|ɑ̃kɔʁ œ̃ pø|Encore un peu de thé ?|A little more tea?`,
    dialogue: `Tu as du miel ?|Do you have honey?
Oui,/il est/sur la table.|Yes, it’s on the table.
Je peux prendre une tartine ?|May I have a slice of bread?
Bien sûr. Tu veux aussi un chocolat chaud ?|Of course. Would you like a hot chocolate too?`,
    grammar: "For an unspecified amount, use du with masculine nouns, de la with feminine nouns and des for plural items. Before a vowel, use de l’ as in de l’eau.",
    tip: "Tu veux… ? is an easy offer among friends. With a guest you address formally, ask Vous voulez… ?",
  },
  {
    slug: "seasons", topic: "The four seasons", title: "Choose a season for a visit",
    level: 1, category: "Nature", roles: ["Visitor", "Local"],
    words: `une saison|season|yn sɛzɔ̃|Quelle est ta saison préférée ?|What’s your favourite season?
le printemps|spring|lə pʁɛ̃tɑ̃|Le printemps arrive.|Spring is coming.
un été|summer|œ̃ nete|C’est un été sec.|It’s a dry summer.
un automne|autumn|œ̃ notɔn|Quel bel automne !|What a lovely autumn!
un hiver|winter|œ̃ nivɛʁ|C’est un hiver doux.|It’s a mild winter.
la neige|snow|la nɛʒ|Il y a de la neige.|There’s snow.
une fleur|flower|yn flœʁ|Les fleurs sont belles.|The flowers are beautiful.
une feuille|leaf|yn fœj|Les feuilles tombent.|The leaves are falling.
un arbre|tree|œ̃ naʁbʁ|Regarde cet arbre !|Look at that tree!
il fait doux|it’s mild|il fɛ du|Il fait doux en mars.|It’s mild in March.`,
    dialogue: `Quand est-ce que je peux venir ?|When can I visit?
Viens/au printemps !|Come in spring!
Il fait doux en avril ?|Is it mild in April?
Oui, et les arbres sont en fleurs.|Yes, and the trees are in bloom.`,
    grammar: "Say au printemps but en été, en automne and en hiver. All four season names are masculine.",
    tip: "The m in automne is silent. Say the last syllable like tonne.",
  },
  {
    slug: "farm", topic: "Farm animals", title: "Identify animals on a farm visit",
    level: 1, category: "Nature", roles: ["Guide", "Visitor"],
    words: `une ferme|farm|yn fɛʁm|On visite la ferme.|We’re visiting the farm.
une vache|cow|yn vaʃ|La vache mange.|The cow is eating.
un cheval|horse|œ̃ ʃəval|Le cheval est grand.|The horse is big.
un mouton|sheep|œ̃ mutɔ̃|Je vois un mouton.|I see a sheep.
une chèvre|goat|yn ʃɛvʁ|La chèvre est blanche.|The goat is white.
une poule|hen|yn pul|La poule dort.|The hen is asleep.
un canard|duck|œ̃ kanaʁ|Un canard nage.|A duck is swimming.
un cochon|pig|œ̃ kɔʃɔ̃|Voici un petit cochon.|Here’s a little pig.
un âne|donkey|œ̃ nan|Cet âne est gris.|This donkey is grey.
un pré|meadow|œ̃ pʁe|Ils sont dans le pré.|They’re in the meadow.`,
    dialogue: `Tu vois les animaux ?|Can you see the animals?
Je vois/deux chevaux/dans le pré.|I see two horses in the meadow.
Et près des chevaux ?|And near the horses?
Il y a une chèvre !|There’s a goat!`,
    grammar: "Some nouns ending in -al form the plural in -aux. Compare un cheval with deux chevaux and un animal with des animaux.",
    tip: "The plural ending -aux sounds like eau. Keep the final x silent in chevaux.",
  },
  {
    slug: "laundry", topic: "Laundry day", title: "Use a self-service laundrette",
    level: 1, category: "Home", roles: ["Customer", "You"],
    words: `une laverie|laundrette|yn lavʁi|La laverie est ouverte.|The laundrette is open.
le linge|laundry|lə lɛ̃ʒ|Je trie le linge.|I’m sorting the laundry.
la lessive|laundry detergent|la lesiv|Tu as de la lessive ?|Do you have detergent?
un sèche-linge|tumble dryer|œ̃ sɛʃ lɛ̃ʒ|Le sèche-linge est libre.|The dryer is free.
une machine|washing machine|yn maʃin|Cette machine est vide.|This machine is empty.
un bouton|button|œ̃ butɔ̃|Appuyez sur ce bouton.|Press this button.
un programme|wash cycle|œ̃ pʁɔɡʁam|Quel programme choisissez-vous ?|Which cycle are you choosing?
mouillé|wet|muje|Mon pull est mouillé.|My sweater is wet.
sec|dry|sɛk|Le linge est sec.|The laundry is dry.
trente degrés|thirty degrees|tʁɑ̃t dəɡʁe|Je lave tout à trente degrés.|I wash everything at thirty degrees.`,
    dialogue: `Vous utilisez cette machine ?|Are you using this machine?
Non,/je prends/le sèche-linge.|No, I’m using the dryer.
Où est la lessive ?|Where’s the detergent?
Dans le distributeur à droite.|In the dispenser on the right.`,
    grammar: "Use ce before a masculine noun like bouton and cette before a feminine noun like machine. Both mean this or that.",
    tip: "In a laundrette, lessive can mean detergent. At home, faire la lessive means doing the laundry.",
  },
  {
    slug: "beach", topic: "A beach day", title: "Pack for a day by the sea",
    level: 1, category: "Leisure", roles: ["Friend", "You"],
    words: `la mer|sea|la mɛʁ|On va à la mer.|We’re going to the seaside.
une plage|beach|yn plaʒ|La plage est grande.|The beach is big.
le sable|sand|lə sɑbl|Le sable est chaud.|The sand is hot.
une vague|wave|yn vaɡ|Regarde la vague !|Look at the wave!
un maillot de bain|swimsuit|œ̃ majo də bɛ̃|J’ai mon maillot de bain.|I have my swimsuit.
un parasol|beach umbrella|œ̃ paʁasɔl|Prends le parasol.|Take the beach umbrella.
la crème solaire|sunscreen|la kʁɛm sɔlɛʁ|Où est la crème solaire ?|Where’s the sunscreen?
des lunettes de soleil|sunglasses|de lynɛt də sɔlɛj|Je mets mes lunettes de soleil.|I put on my sunglasses.
une casquette|cap|yn kaskɛt|Tu as ta casquette ?|Do you have your cap?
se baigner|to go for a dip|sə bɛɲe|On va se baigner.|We’re going for a dip.`,
    dialogue: `Tu prends le parasol ?|Are you bringing the beach umbrella?
Oui,/et je prends/la crème solaire.|Yes, and I’m bringing the sunscreen.
On va se baigner ?|Shall we go for a dip?
Oui, j’ai mon maillot !|Yes, I have my swimsuit!`,
    grammar: "Prendre changes with the subject. Say je prends, tu prends and on prend. These three verb forms sound alike.",
    tip: "At the seaside, le maillot often means swimsuit. In a sports shop it can mean jersey.",
  },
  {
    slug: "instruments", topic: "Musical instruments", title: "Talk about playing music",
    level: 1, category: "Leisure", roles: ["Classmate", "You"],
    words: `une guitare|guitar|yn ɡitaʁ|J’ai une guitare.|I have a guitar.
un piano|piano|œ̃ pjano|Il joue du piano.|He plays the piano.
un violon|violin|œ̃ vjɔlɔ̃|Tu joues du violon ?|Do you play violin?
une flûte|flute|yn flyt|Elle joue de la flûte.|She plays the flute.
la batterie|drums|la batʁi|Il aime la batterie.|He likes drums.
une chanson|song|yn ʃɑ̃sɔ̃|Je connais cette chanson.|I know this song.
chanter|to sing|ʃɑ̃te|Nous aimons chanter.|We like singing.
un groupe|band|œ̃ ɡʁup|J’ai un groupe.|I have a band.
jouer de|to play an instrument|ʒwe də|Tu sais jouer de la guitare ?|Can you play guitar?
un concert|concert|œ̃ kɔ̃sɛʁ|Le concert est samedi.|The concert is on Saturday.`,
    dialogue: `Tu joues d’un instrument ?|Do you play an instrument?
Je joue/de la guitare.|I play guitar.
Tu chantes aussi ?|Do you sing too?
Oui, dans un groupe.|Yes, in a band.`,
    grammar: "Use jouer de for instruments. De plus le contracts to du in jouer du piano. Keep de la with guitare.",
    tip: "Batterie means drums here. The same word can mean a rechargeable battery, for example in a phone.",
  },
  {
    slug: "airport", topic: "Airport check-in", title: "Check a bag and find the gate",
    level: 2, category: "Travel", roles: ["Agent", "Passenger"],
    words: `un aéroport|airport|œ̃ naeʁɔpɔʁ|On arrive à l’aéroport.|We’re arriving at the airport.
un vol|flight|œ̃ vɔl|Mon vol part à huit heures.|My flight leaves at eight.
un avion|plane|œ̃ navjɔ̃|Je prends l’avion demain.|I’m flying tomorrow.
un comptoir|counter|œ̃ kɔ̃twaʁ|Le comptoir ouvre bientôt.|The counter opens soon.
une valise|suitcase|yn valiz|Je voyage avec une valise.|I’m travelling with one suitcase.
en soute|in the hold|ɑ̃ sut|Ce sac va en soute.|This bag goes in the hold.
en cabine|in the cabin|ɑ̃ kabin|Je garde mon sac en cabine.|I’ll keep my bag in the cabin.
une carte d’embarquement|boarding pass|yn kaʁt dɑ̃baʁkəmɑ̃|Voici votre carte d’embarquement.|Here’s your boarding pass.
une porte d’embarquement|boarding gate|yn pɔʁt dɑ̃baʁkəmɑ̃|Où est la porte d’embarquement ?|Where’s the boarding gate?
un hublot|plane window|œ̃ yblo|Je préfère le côté hublot.|I prefer the window side.`,
    dialogue: `Vous avez un bagage en soute ?|Do you have a bag to check?
Oui,/je voudrais/enregistrer cette valise.|Yes, I’d like to check this suitcase.
Vous gardez le sac en cabine ?|Will you keep the bag in the cabin?
Oui. Quelle est la porte d’embarquement ?|Yes. Which gate is it?`,
    grammar: "Je voudrais plus an infinitive makes a polite request. Je voudrais enregistrer means I’d like to check in, while j’enregistre describes the action.",
    tip: "Ask for côté hublot for a window seat or côté couloir for an aisle seat.",
  },
  {
    slug: "chores", topic: "Household chores", title: "Divide chores with a housemate",
    level: 2, category: "Home", roles: ["Housemate", "You"],
    words: `faire le ménage|to do the housework|fɛʁ lə menaʒ|On fait le ménage le samedi.|We do the housework on Saturdays.
passer l’aspirateur|to vacuum|pɑse laspiʁatœʁ|Je passe l’aspirateur ici.|I vacuum here.
faire la vaisselle|to wash the dishes|fɛʁ la vɛsɛl|Tu fais la vaisselle ?|Will you wash the dishes?
sortir la poubelle|to take out the rubbish bin|sɔʁtiʁ la pubɛl|Je sors la poubelle.|I take the bin out.
ranger|to tidy|ʁɑ̃ʒe|Range ta chambre.|Tidy your room.
balayer|to sweep|baleje|Je balaie la cuisine.|I sweep the kitchen.
un balai|broom|œ̃ balɛ|Où est le balai ?|Where’s the broom?
une éponge|sponge|y nepɔ̃ʒ|Il faut une éponge propre.|We need a clean sponge.
un chiffon|cleaning cloth|œ̃ ʃifɔ̃|J’utilise un chiffon humide.|I use a damp cloth.
à tour de rôle|in turns|a tuʁ də ʁol|On cuisine à tour de rôle.|We take turns cooking.`,
    dialogue: `On fait le ménage ce soir ?|Shall we clean up tonight?
Je vais/faire la vaisselle/après le dîner.|I’m going to wash the dishes after dinner.
Et moi, je vais passer l’aspirateur.|And I’m going to vacuum.
Super, on commence à huit heures ?|Great, shall we start at eight?`,
    grammar: "Express an intention with aller and the infinitive. Je vais faire, tu vas faire and on va faire all keep faire unchanged.",
    tip: "In casual speech, et moi highlights your share when dividing up the work.",
  },
  {
    slug: "haircut", topic: "At the hair salon", title: "Explain the haircut you want",
    level: 2, category: "Services", roles: ["Stylist", "Client"],
    words: `un salon de coiffure|hair salon|œ̃ salɔ̃ də kwafyʁ|Le salon de coiffure est fermé.|The hair salon is closed.
une coupe|haircut|yn kup|Je voudrais une coupe.|I’d like a haircut.
les cheveux|hair|le ʃəvø|J’ai les cheveux longs.|I have long hair.
une frange|fringe|yn fʁɑ̃ʒ|Je garde ma frange.|I’m keeping my fringe.
les pointes|ends of the hair|le pwɛ̃t|Coupez juste les pointes.|Trim just the ends.
une mèche|lock of hair|yn mɛʃ|Cette mèche est plus courte.|This lock is shorter.
court|short|kuʁ|Je veux les cheveux courts.|I want short hair.
bouclé|curly|bukle|Ses cheveux sont bouclés.|Her hair is curly.
un shampoing|hair wash|œ̃ ʃɑ̃pwɛ̃|On commence par un shampoing.|We’ll start with a hair wash.
un brushing|blow-dry|œ̃ bʁœʃiŋ|Vous voulez un brushing ?|Would you like a blow-dry?`,
    dialogue: `On coupe combien ?|How much shall we take off?
Coupez/juste les pointes,/s’il vous plaît.|Just trim the ends, please.
On touche à la frange ?|Shall we do anything to the fringe?
Non, je veux la garder longue.|No, I’d like to keep it long.`,
    grammar: "Cheveux is plural, so use les cheveux courts. Frange is feminine singular, so use une frange courte.",
    tip: "Coupez is the vous command. S’il vous plaît softens a direct instruction to a stylist.",
  },
  {
    slug: "emergency", topic: "Emergency calls", title: "Tell a dispatcher what happened",
    level: 2, category: "Health", roles: ["Dispatcher", "Caller"],
    words: `un accident|accident|œ̃ naksidɑ̃|Il y a eu un accident.|There’s been an accident.
une ambulance|ambulance|y nɑ̃bylɑ̃s|Une ambulance arrive.|An ambulance is coming.
les secours|emergency services|le səkuʁ|Appelez les secours !|Call the emergency services!
les pompiers|firefighters|le pɔ̃pje|Les pompiers sont là.|The firefighters are here.
tomber|to fall|tɔ̃be|Elle est tombée.|She fell.
blessé|injured|blese|Un homme est blessé.|A man is injured.
respirer|to breathe|ʁɛspiʁe|Elle respire.|She’s breathing.
conscient|conscious|kɔ̃sjɑ̃|Il est conscient.|He’s conscious.
saigner|to bleed|seɲe|Je saigne du nez.|My nose is bleeding.
rester en ligne|to stay on the line|ʁɛste ɑ̃ liɲ|Je reste en ligne.|I’ll stay on the line.`,
    dialogue: `Que se passe-t-il ?|What’s happening?
Une femme/est tombée/devant la gare.|A woman fell outside the station.
Elle est consciente ?|Is she conscious?
Oui, elle me parle.|Yes, she’s speaking to me.`,
    grammar: "Tomber forms its passé composé with être. Write il est tombé but elle est tombée. The extra e is silent.",
    tip: "A dispatcher may use the formal question Que se passe-t-il ? In conversation you also hear Qu’est-ce qui se passe ?",
  },
  {
    slug: "mood", topic: "Emotions", title: "Check in on a worried friend",
    level: 2, category: "People", roles: ["Friend", "You"],
    words: `inquiet|worried|ɛ̃kjɛ|Je suis inquiet pour lui.|I’m worried about him.
triste|sad|tʁist|Pourquoi es-tu triste ?|Why are you sad?
en colère|angry|ɑ̃ kɔlɛʁ|Je suis en colère.|I’m angry.
heureux|happy|øʁø|Il a l’air heureux.|He looks happy.
soulagé|relieved|sulaʒe|Je suis enfin soulagé.|I’m finally relieved.
déçu|disappointed|desy|Tu es déçu ?|Are you disappointed?
nerveux|nervous|nɛʁvø|Je deviens nerveux.|I’m getting nervous.
avoir peur|to be afraid|avwaʁ pœʁ|J’ai peur de partir.|I’m afraid to leave.
se sentir|to feel|sə sɑ̃tiʁ|Je me sens mieux.|I feel better.
se faire du souci|to worry|sə fɛʁ dy susi|Elle se fait du souci.|She’s worried.`,
    dialogue: `Je me fais du souci pour mon père.|I’m worried about my father.
Tu veux/en parler/un peu ?|Would you like to talk about it a little?
Oui, j’ai peur pour lui.|Yes, I’m afraid for him.
Je t’écoute.|I’m listening.`,
    grammar: "Use être with inquiet or nerveux, but avoir with peur. For a woman, use inquiète and nerveuse.",
    tip: "Je t’écoute gives a friend the floor. Je vous écoute works in a more formal exchange.",
  },
  {
    slug: "training", topic: "Fitness at the gym", title: "Follow a warm-up",
    level: 2, category: "Health", roles: ["Coach", "Member"],
    words: `une salle de sport|gym|yn sal də spɔʁ|Je vais à la salle de sport.|I go to the gym.
un tapis|exercise mat|œ̃ tapi|Prenez un tapis.|Grab a mat.
un haltère|dumbbell|œ̃ naltɛʁ|Cet haltère est lourd.|This dumbbell is heavy.
une série|set of exercises|yn seʁi|On fait trois séries.|We do three sets.
une répétition|repetition|yn ʁepetisjɔ̃|Encore deux répétitions !|Two more repetitions!
s’échauffer|to warm up|seʃofe|On s’échauffe ensemble.|We warm up together.
s’étirer|to stretch|setiʁe|Je m’étire à la fin.|I stretch at the end.
plier|to bend|plije|Pliez les genoux.|Bend your knees.
un genou|knee|œ̃ ʒənu|Je plie le genou.|I bend my knee.
un bras|arm|œ̃ bʁa|Levez les bras.|Raise your arms.`,
    dialogue: `Pour commencer, prenez un tapis.|To start, grab a mat.
On va/s’échauffer/au sol ?|Are we going to warm up on the floor?
Oui, asseyez-vous et pliez les genoux.|Yes, sit down and bend your knees.
Comme ça ?|Like this?`,
    grammar: "An instruction to a group often ends in -ez. Compare vous pliez with pliez. Reflexive commands place vous after the verb, as in asseyez-vous.",
    tip: "In a class the teacher may use on to include everyone, as in on s’échauffe.",
  },
  {
    slug: "birthday", topic: "Birthday celebrations", title: "Prepare a surprise party",
    level: 2, category: "Culture", roles: ["Brother", "You"],
    words: `un anniversaire|birthday|œ̃ nanivɛʁsɛʁ|C’est l’anniversaire de Léa.|It’s Léa’s birthday.
un cadeau|present|œ̃ kado|J’ai trouvé un cadeau.|I found a present.
une bougie|candle|yn buʒi|Il faut vingt bougies.|We need twenty candles.
une surprise|surprise|yn syʁpʁiz|C’est une surprise.|It’s a surprise.
un ballon|balloon|œ̃ balɔ̃|Je gonfle les ballons.|I’m blowing up the balloons.
une guirlande|garland|yn ɡiʁlɑ̃d|On accroche la guirlande.|We hang up the garland.
un invité|guest|œ̃ nɛ̃vite|Le premier invité arrive.|The first guest is arriving.
souffler|to blow out|sufle|Elle souffle les bougies.|She blows out the candles.
un vœu|wish|œ̃ vø|Fais un vœu !|Make a wish!
joyeux anniversaire !|happy birthday!|ʒwajø zanivɛʁsɛʁ|Joyeux anniversaire, Luc !|Happy birthday, Luc!`,
    dialogue: `Tu as acheté les bougies ?|Did you buy the candles?
Oui,/j’ai aussi acheté/des ballons.|Yes, I also bought balloons.
On les gonfle maintenant ?|Shall we blow them up now?
Vite, elle arrive bientôt !|Quick, she’ll be here soon!`,
    grammar: "In j’ai aussi acheté, aussi sits between the auxiliary ai and the past participle acheté. The pronoun les before gonfle replaces les ballons.",
    tip: "Birthday guests often say Bon anniversaire ! as an alternative to Joyeux anniversaire !",
  },
  {
    slug: "picnic", topic: "A picnic in the park", title: "Share out picnic supplies",
    level: 2, category: "Food", roles: ["Friend", "You"],
    words: `un pique-nique|picnic|œ̃ piknik|On organise un pique-nique.|We’re organising a picnic.
une nappe|tablecloth|yn nap|Je pose la nappe ici.|I’ll put the cloth here.
une glacière|cool box|yn ɡlasjɛʁ|La glacière est pleine.|The cool box is full.
un gobelet|drinking cup|œ̃ ɡɔblɛ|Il reste un gobelet.|There’s one cup left.
une assiette|plate|y nasjɛt|Tu veux une assiette ?|Would you like a plate?
une gourde|refillable water bottle|yn ɡuʁd|Je remplis ma gourde.|I’m filling my water bottle.
une salade composée|mixed salad|yn salad kɔ̃poze|J’apporte une salade composée.|I’ll bring a mixed salad.
des chips|potato crisps|de ʃips|On partage les chips.|We share the crisps.
du raisin|grapes|dy ʁɛzɛ̃|Tu veux du raisin ?|Would you like grapes?
de l’ombre|shade|də lɔ̃bʁ|Il y a de l’ombre ici.|There’s shade here.`,
    dialogue: `Qui apporte les assiettes ?|Who’s bringing the plates?
Je peux/prendre les assiettes/et les gobelets.|I can bring the plates and cups.
Tu as aussi une glacière ?|Do you have a cool box too?
Oui, mais elle est petite.|Yes, but it’s small.`,
    grammar: "Use qui as the subject to ask who will do something. In Qui apporte les assiettes ?, the verb stays singular.",
    tip: "Du raisin refers to grapes as food. Une grappe de raisin is one bunch.",
  },
  {
    slug: "museum", topic: "Museum tours", title: "Join a guided visit",
    level: 2, category: "Culture", roles: ["Guide", "Visitor"],
    words: `une exposition|exhibition|y nɛkspozisjɔ̃|L’exposition finit dimanche.|The exhibition ends on Sunday.
une visite guidée|guided tour|yn vizit ɡide|La visite guidée dure une heure.|The guided tour lasts an hour.
un audioguide|audio guide|œ̃ nodjoɡid|Je voudrais un audioguide.|I’d like an audio guide.
un tarif réduit|discounted rate|œ̃ taʁif ʁedɥi|Il y a un tarif réduit ?|Is there a discounted rate?
une œuvre|work of art|y nœvʁ|J’admire cette œuvre.|I admire this work.
un tableau|painting|œ̃ tablo|Quel beau tableau !|What a lovely painting!
une sculpture|sculpture|yn skyltyʁ|La sculpture est en bois.|The sculpture is made of wood.
une collection|collection|yn kɔlɛksjɔ̃|La collection est immense.|The collection is huge.
un vestiaire|cloakroom|œ̃ vɛstjɛʁ|Déposez votre manteau au vestiaire.|Leave your coat in the cloakroom.
une entrée gratuite|free admission|y nɑ̃tʁe ɡʁatɥit|Ce billet donne droit à une entrée gratuite.|This ticket entitles you to free admission.`,
    dialogue: `Vous venez pour l’exposition ?|Are you here for the exhibition?
Je voudrais/suivre la visite guidée.|I’d like to join the guided tour.
Vous avez déjà un billet ?|Do you already have a ticket?
Oui, le voici.|Yes, here it is.`,
    grammar: "In le voici, le stands for a masculine object such as un billet. For a feminine object like une carte, say la voici.",
    tip: "A reduced admission price is often labelled tarif réduit. Ask Quel justificatif faut-il ? to find out which proof is accepted.",
  },
  {
    slug: "library", topic: "Library loans", title: "Borrow and return a book",
    level: 2, category: "Services", roles: ["Librarian", "Reader"],
    words: `un livre|book|œ̃ livʁ|Je cherche ce livre.|I’m looking for this book.
un roman|novel|œ̃ ʁɔmɑ̃|J’ai fini mon roman.|I’ve finished my novel.
une bande dessinée|comic book|yn bɑ̃d desine|Elle lit une bande dessinée.|She’s reading a comic book.
une revue|magazine|yn ʁəvy|Je consulte une revue.|I’m looking through a magazine.
une étagère|shelf|y netaʒɛʁ|Regarde sur cette étagère.|Look on this shelf.
une carte de lecteur|library card|yn kaʁt də lɛktœʁ|Voici ma carte de lecteur.|Here’s my library card.
emprunter|to borrow|ɑ̃pʁœ̃te|Je peux emprunter cette revue ?|May I borrow this magazine?
rendre|to return a borrowed item|ʁɑ̃dʁ|Je dois rendre ce livre.|I must return this book.
prolonger|to extend|pʁolɔ̃ʒe|Peut-on prolonger le prêt ?|Can the loan be extended?
un prêt|loan|œ̃ pʁɛ|Le prêt dure deux semaines.|The loan lasts two weeks.`,
    dialogue: `Vous empruntez ces deux romans ?|Are you borrowing both novels?
Oui,/quand dois-je/les rendre ?|Yes, when must I return them?
Dans trois semaines, le quinze.|In three weeks, on the fifteenth.
Merci, je note la date.|Thanks, I’ll write down the date.`,
    grammar: "In je dois les rendre, les replaces ces romans. Put the object pronoun before the infinitive that takes the object.",
    tip: "A bibliothèque lends books. A librairie sells them. A section marked BD houses bandes dessinées.",
  },
  {
    slug: "banking", topic: "A bank account", title: "Ask about transfers and bank fees",
    level: 3, category: "Services", roles: ["Adviser", "Customer"],
    words: `un compte courant|current account|œ̃ kɔ̃t kuʁɑ̃|Je voudrais ouvrir un compte courant.|I’d like to open a current account.
un virement|bank transfer|œ̃ viʁəmɑ̃|Le virement est parti hier.|The transfer was sent yesterday.
un prélèvement|direct debit|œ̃ pʁelɛvmɑ̃|Mon abonnement est payé par prélèvement.|My subscription is paid by direct debit.
un relevé de compte|account statement|œ̃ ʁəlve də kɔ̃t|J’ai consulté mon relevé de compte.|I checked my account statement.
un solde|balance|œ̃ sɔld|Mon solde est positif.|My balance is positive.
un retrait|cash withdrawal|œ̃ ʁətʁɛ|Ce retrait date de lundi.|This withdrawal was on Monday.
un plafond|transaction limit|œ̃ plafɔ̃|J’ai atteint mon plafond de paiement.|I’ve reached my spending limit.
des frais bancaires|bank charges|de fʁɛ bɑ̃kɛʁ|Quels sont les frais bancaires ?|What are the bank charges?
un découvert|overdraft|œ̃ dekuvɛʁ|Je souhaite éviter un découvert.|I’d like to avoid an overdraft.
verser|to pay into an account|vɛʁse|Mon salaire est versé ici.|My salary is paid in here.`,
    dialogue: `Vous voulez effectuer un paiement régulier ?|Do you want to make a regular payment?
Oui,/je voudrais/faire un virement/chaque mois.|Yes, I’d like to make a transfer every month.
C’est pour régler votre loyer ?|Is it to pay your rent?
Exactement. Est-ce qu’il y a des frais ?|Exactly. Are there any fees?`,
    grammar: "Chaque takes a singular noun. Chaque mois and tous les mois both mean every month. Use le quinze de chaque mois to specify the day.",
    tip: "At a French bank, un RIB means a document containing bank account details. Say the abbreviation as one word, like rib.",
  },
  {
    slug: "date", topic: "Dating and boundaries", title: "Tell a date how you feel",
    level: 3, category: "People", roles: ["Date", "You"],
    words: `un rendez-vous amoureux|romantic date|œ̃ ʁɑ̃de vu amuʁø|C’était notre premier rendez-vous amoureux.|It was our first date.
une rencontre|encounter|yn ʁɑ̃kɔ̃tʁ|Je me souviens de notre rencontre.|I remember when we met.
un couple|couple|œ̃ kupl|Ils sont en couple depuis mai.|They’ve been together since May.
célibataire|single|selibatɛʁ|Je suis célibataire depuis peu.|I’ve been single for a short time.
attiré par|attracted to|atiʁe paʁ|Je suis attiré par elle.|I’m attracted to her.
se revoir|to meet again|sə ʁəvwaʁ|On pourrait se revoir samedi.|We could meet again on Saturday.
prendre son temps|to take one’s time|pʁɑ̃dʁ sɔ̃ tɑ̃|Je préfère prendre mon temps.|I’d rather take my time.
à l’aise|comfortable with a situation|a lɛz|Je me sens à l’aise avec toi.|I feel comfortable with you.
rester amis|to stay friends|ʁɛste ami|On peut rester amis.|We can stay friends.
une limite|boundary|yn limit|Elle respecte mes limites.|She respects my boundaries.`,
    dialogue: `J’ai passé une très bonne soirée. On se revoit ?|I had a really nice evening. Shall we meet again?
Oui,/mais je préfère/prendre mon temps.|Yes, but I’d rather take my time.
Bien sûr, rien ne presse.|Of course, there’s no rush.
Merci, ça me rassure.|Thanks, that’s reassuring.`,
    grammar: "For a reciprocal action, use se with on or nous with nous. On se revoit and nous nous revoyons both mean we see each other again.",
    tip: "Un rendez-vous on its own can be any appointment. Add amoureux to make the romantic context explicit.",
  },
  {
    slug: "personality", topic: "Personality and friendship", title: "Describe a friend’s strengths",
    level: 3, category: "People", roles: ["Colleague", "You"],
    words: `la confiance|trust|la kɔ̃fjɑ̃s|Elle a toute ma confiance.|I trust her completely.
fiable|reliable|fjabl|Tu peux compter sur lui, il est fiable.|You can count on him, he’s reliable.
généreux|generous|ʒeneʁø|Il est généreux avec ses amis.|He’s generous with his friends.
timide|shy|timid|Elle était timide à l’école.|She was shy at school.
bavard|chatty|bavaʁ|Mon voisin est assez bavard.|My neighbour is quite chatty.
patient|patient|pasjɑ̃|Tu es plus patient que moi.|You’re more patient than I am.
têtu|stubborn|tety|Il peut être très têtu.|He can be very stubborn.
drôle|funny|dʁol|Je la trouve vraiment drôle.|I find her really funny.
s’entendre avec|to get along with|sɑ̃tɑ̃dʁ avɛk|Je m’entends bien avec Zoé.|I get along well with Zoé.
être à l’écoute|to be a good listener|ɛtʁ a lekut|Son amie est toujours à l’écoute.|Her friend is always a good listener.`,
    dialogue: `Comment tu trouves Samira ?|What do you think of Samira?
Je la trouve/patiente/et très à l’écoute.|I find her patient and a very good listener.
Vous vous connaissez depuis longtemps ?|Have you known each other for long?
Oui, on était voisines à Lille.|Yes, we were neighbours in Lille.`,
    grammar: "In je la trouve patiente, la refers to Samira, so the adjective is feminine. For Paul, say je le trouve patient.",
    tip: "Depending on tone, c’est drôle can mean that’s funny or that’s odd. Context helps tell the two apart.",
  },
  {
    slug: "trails", topic: "Hiking trails", title: "Choose a hike to suit the group",
    level: 3, category: "Nature", roles: ["Friend", "You"],
    words: `une randonnée|hike|yn ʁɑ̃dɔne|Cette randonnée dure quatre heures.|This hike takes four hours.
un sentier|trail|œ̃ sɑ̃tje|Le sentier longe la rivière.|The trail follows the river.
un sommet|summit|œ̃ sɔmɛ|On voit le sommet d’ici.|We can see the summit from here.
un dénivelé|elevation difference|œ̃ denivle|Quel est le dénivelé ?|What’s the elevation difference?
une montée|uphill stretch|yn mɔ̃te|La montée est assez courte.|The climb is quite short.
une descente|descent|yn desɑ̃t|La descente prend une heure.|The descent takes an hour.
une boucle|circular route|yn bukl|On peut faire une boucle.|We can do a loop.
balisé|waymarked|balize|Le chemin est bien balisé.|The path is well marked.
raide|steep|ʁɛd|La pente est trop raide.|The slope is too steep.
un point de vue|viewpoint|œ̃ pwɛ̃ də vy|Le point de vue vaut le détour.|The viewpoint is worth the detour.`,
    dialogue: `On prend le sentier qui monte au sommet ?|Shall we take the trail up to the summit?
Je préfère/la boucle/qui passe/par le lac.|I prefer the loop that goes past the lake.
Elle est moins raide ?|Is it less steep?
Oui, et la vue est superbe.|Yes, and the view is wonderful.`,
    grammar: "Qui introduces a relative clause when it acts as the subject. In la boucle qui passe par le lac, qui stands for la boucle.",
    tip: "On hiking maps, D+ generally indicates total elevation gain, adding up the climbs on the route.",
  },
  {
    slug: "garage", topic: "Car trouble", title: "Describe a breakdown to a mechanic",
    level: 3, category: "Travel", roles: ["Mechanic", "Driver"],
    words: `une panne|breakdown|yn pan|La panne a eu lieu hier.|The breakdown happened yesterday.
un garage|repair shop|œ̃ ɡaʁaʒ|J’ai appelé le garage.|I called the repair shop.
un moteur|engine|œ̃ mɔtœʁ|Le moteur fait un bruit étrange.|The engine is making a strange noise.
un pneu|tyre|œ̃ pnø|Le pneu avant est crevé.|The front tyre is flat.
un voyant|warning light|œ̃ vwajɑ̃|Un voyant rouge s’est allumé.|A red warning light came on.
un capot|bonnet of a car|œ̃ kapo|Le mécanicien ouvre le capot.|The mechanic opens the bonnet.
un frein|brake|œ̃ fʁɛ̃|Les freins font du bruit.|The brakes are noisy.
démarrer|to start up|demaʁe|La voiture refuse de démarrer.|The car won’t start.
remorquer|to tow|ʁəmɔʁke|On a dû remorquer la voiture.|We had to tow the car.
un devis|cost estimate|œ̃ dəvi|Pourriez-vous préparer un devis ?|Could you prepare an estimate?`,
    dialogue: `Le moteur faisait déjà du bruit ?|Was the engine already making a noise?
Oui,/il faisait du bruit/quand un voyant rouge/s’est allumé.|Yes, it was making a noise when a red warning light came on.
Et ensuite, vous avez pu redémarrer ?|And then were you able to start it again?
Non, j’ai dû appeler une dépanneuse.|No, I had to call a tow truck.`,
    grammar: "Use the imparfait faisait for the background noise and the passé composé s’est allumé for the event that interrupted it. Compare il faisait du bruit with le voyant s’est allumé.",
    tip: "A devis is a cost estimate you can request before work begins. A facture lists the amount billed.",
  },
  {
    slug: "festival", topic: "Street festivals", title: "Plan a route through a festival",
    level: 3, category: "Culture", roles: ["Friend", "You"],
    words: `un festival|festival|œ̃ fɛstival|Ce festival attire du monde.|This festival attracts crowds.
un défilé|parade|œ̃ defile|Le défilé passe ici.|The parade comes this way.
un char|parade float|œ̃ ʃaʁ|Les enfants décorent le char.|The children decorate the float.
un feu d’artifice|firework display|œ̃ fø daʁtifis|On ira voir le feu d’artifice.|We’ll go and see the fireworks.
un stand|stall|œ̃ stɑ̃d|Je tiens un stand ce soir.|I’m running a stall tonight.
une scène|stage|yn sɛn|Le groupe monte sur scène.|The band is going on stage.
une fanfare|brass band|yn fɑ̃faʁ|La fanfare ouvre le défilé.|The brass band leads the parade.
la foule|crowd|la ful|J’ai perdu mes amis dans la foule.|I lost my friends in the crowd.
en plein air|outdoors|ɑ̃ plɛ̃ nɛʁ|Le spectacle a lieu en plein air.|The show is held outdoors.
se dérouler|to take place|sə deʁule|Où se déroule la fête ?|Where does the celebration take place?`,
    dialogue: `On va directement devant la scène ?|Shall we go straight to the front of the stage?
On ira/après le défilé,/quand la foule/se dispersera.|We’ll go after the parade, when the crowd disperses.
D’accord. Et pour le feu d’artifice ?|Okay. And for the fireworks?
On le verra mieux depuis le pont.|We’ll see them better from the bridge.`,
    grammar: "For future events after quand, French uses a future verb where English often uses the present. Compare quand la foule se dispersera with when the crowd disperses.",
    tip: "Around France’s Fête de la musique in June you may hear free concerts in streets and squares. Check the local programme for venues.",
  },
  {
    slug: "sharing", topic: "Flatshare agreements", title: "Agree on shared living rules",
    level: 3, category: "Home", roles: ["Housemate", "You"],
    words: `une colocation|flatshare|yn kɔlokasjɔ̃|Je vis en colocation.|I live in a flatshare.
un colocataire|housemate|œ̃ kɔlɔkatɛʁ|Mon colocataire travaille de nuit.|My housemate works nights.
les espaces communs|shared spaces|lez ɛspas kɔmœ̃|Gardons les espaces communs propres.|Let’s keep the shared spaces clean.
un planning|rota|œ̃ planiŋ|J’affiche le planning sur le frigo.|I put the rota on the fridge.
une règle|rule|yn ʁɛɡl|La règle vaut pour tout le monde.|The rule applies to everyone.
une dépense|expense|yn depɑ̃s|On note les dépenses ici.|We record our expenses here.
répartir|to divide up|ʁepaʁtiʁ|Comment répartir les tâches ?|How should we divide up the tasks?
partager|to share|paʁtaʒe|On partage les frais.|We share the costs.
à parts égales|equally|a paʁ eɡal|On paie à parts égales.|We pay equal shares.
se mettre d’accord|to reach agreement|sə mɛtʁ dakɔʁ|Il faut se mettre d’accord.|We need to agree.`,
    dialogue: `Comment on répartit les dépenses communes ?|How do we split shared expenses?
Si ça te va,/on les partage/à parts égales.|If that’s fine with you, we’ll split them equally.
Même les courses pour les repas ?|Even groceries for meals?
Seulement si on mange ensemble.|Only if we eat together.`,
    grammar: "For an open condition, use si with the present. Si ça te va means if that works for you. The main clause can use present or future.",
    tip: "Coloc is an informal abbreviation for either a flatshare or a housemate. Ma coloc travaille refers to a person.",
  },
  {
    slug: "network", topic: "Social media", title: "Ask before posting a group photo",
    level: 3, category: "Technology", roles: ["Friend", "You"],
    words: `une publication|post|yn pyblikasjɔ̃|J’ai vu ta publication hier.|I saw your post yesterday.
un réseau social|social network|œ̃ ʁezo sɔsjal|Je quitte ce réseau social.|I’m leaving this social network.
un abonné|follower|œ̃ nabɔne|Mes abonnés voient cette photo.|My followers can see this photo.
un commentaire|comment|œ̃ kɔmɑ̃tɛʁ|Elle a laissé un commentaire.|She left a comment.
une légende|caption|yn leʒɑ̃d|La légende précise le lieu.|The caption specifies the location.
une notification|notification|yn nɔtifikasjɔ̃|Je coupe les notifications.|I’m turning off notifications.
identifier quelqu’un|to tag someone|idɑ̃tifje kɛlkœ̃|Tu veux identifier quelqu’un ?|Do you want to tag someone?
publier|to publish or post|pyblije|Je vais publier la photo.|I’ll post the photo.
supprimer|to delete|sypʁime|J’ai supprimé le commentaire.|I deleted the comment.
en privé|privately|ɑ̃ pʁive|Je te réponds en privé.|I’ll reply privately.`,
    dialogue: `Je peux publier la photo du groupe ?|Can I post the group photo?
Oui,/mais ne m’identifie pas,/s’il te plaît.|Yes, but please don’t tag me.
Tu préfères que je te l’envoie en privé ?|Would you prefer me to send it to you privately?
Oui, ce serait encore mieux.|Yes, that would be even better.`,
    grammar: "In a negative command, keep the object pronoun before the verb. Identifie-moi becomes ne m’identifie pas.",
    tip: "You may hear taguer in casual speech. French-language apps often use identifier for tagging people.",
  },
  {
    slug: "volunteer", topic: "Community volunteering", title: "Offer help with a food drive",
    level: 3, category: "People", roles: ["Coordinator", "Volunteer"],
    words: `une association|nonprofit group|y nasɔsjasjɔ̃|Je fais partie d’une association.|I belong to a nonprofit group.
un bénévole|volunteer|œ̃ benevɔl|On cherche encore un bénévole.|We still need a volunteer.
une collecte|collection drive|yn kɔlɛkt|La collecte commence vendredi.|The collection drive starts Friday.
un don|donation|œ̃ dɔ̃|Merci pour votre don.|Thank you for your donation.
un carton|cardboard box|œ̃ kaʁtɔ̃|Le carton est presque plein.|The box is almost full.
une conserve|tin of food|yn kɔ̃sɛʁv|Nous cherchons surtout des conserves.|We mainly need tinned food.
trier|to sort|tʁije|Aidez-nous à trier les dons.|Help us sort the donations.
distribuer|to hand out|distʁibɥe|Nous distribuons des repas.|We hand out meals.
donner un coup de main|to lend a hand|dɔne œ̃ ku də mɛ̃|Je peux donner un coup de main.|I can lend a hand.
se rendre utile|to make oneself useful|sə ʁɑ̃dʁ ytil|Chacun peut se rendre utile.|Everyone can make themselves useful.`,
    dialogue: `Vous pourriez venir à la collecte samedi ?|Could you come to the food drive on Saturday?
Je pourrais/venir le matin/pour trier les dons.|I could come in the morning to sort donations.
Ça nous aiderait beaucoup. Vers neuf heures ?|That would really help us. Around nine?
Oui, comptez sur moi.|Yes, count me in.`,
    grammar: "The conditional je pourrais offers a possibility. Add pour with an infinitive to give the purpose, as in pour trier les dons.",
    tip: "Un bénévole contributes time without pay. Un volontaire can also refer to someone in a structured service programme.",
  },
  {
    slug: "school", topic: "A parent-teacher meeting", title: "Discuss your child’s progress",
    level: 3, category: "Work", roles: ["Teacher", "Parent"],
    words: `un bulletin scolaire|school report|œ̃ byltɛ̃ skɔlɛʁ|J’ai lu son bulletin scolaire.|I read her school report.
une matière|school subject|yn matjɛʁ|Quelle est sa matière préférée ?|What’s her favourite subject?
une note|grade|yn nɔt|Sa note a augmenté.|Her grade went up.
une moyenne|average mark|yn mwajɛn|Il a douze de moyenne.|His average mark is twelve.
un trimestre|school term|œ̃ tʁimɛstʁ|Ce trimestre a été difficile.|This term has been difficult.
les mathématiques|mathematics|le matematik|Elle aime les mathématiques.|She likes maths.
la lecture|reading|la lɛktyʁ|La lecture lui plaît.|She enjoys reading.
participer|to participate|paʁtisipe|Il participe davantage en classe.|He participates more in class.
s’améliorer|to improve|sameljɔʁe|Ses résultats se sont améliorés.|Her results have improved.
encourager|to encourage|ɑ̃kuʁaʒe|Nous l’encourageons à lire.|We encourage her to read.`,
    dialogue: `Lina participe beaucoup plus ce trimestre.|Lina is participating much more this term.
Est-ce que/ses notes/se sont améliorées/aussi ?|Have her grades improved too?
Oui, surtout en mathématiques.|Yes, especially in maths.
Comment peut-on l’encourager à la maison ?|How can we encourage her at home?`,
    grammar: "In ses notes se sont améliorées, the participle agrees with the feminine plural subject notes. With résultats, write améliorés.",
    tip: "Many French schools give marks out of twenty. Ask Sur combien ? to check the scale.",
  },
  {
    slug: "slang", topic: "Everyday slang", title: "Catch up with a friend after work",
    level: 4, category: "People", roles: ["Friend", "You"],
    words: `le boulot|work, informally|lə bulo|Je sors du boulot.|I’m leaving work.
laisser tomber|to drop the idea|lese tɔ̃be|On devrait laisser tomber, il est tard.|We should drop the idea, it’s late.
avoir la flemme|to feel too lazy|avwaʁ la flɛm|On peut avoir la flemme de sortir après le boulot.|It’s easy to feel too lazy to go out after work.
une galère|a real hassle|yn ɡalɛʁ|Quelle galère pour rentrer !|Getting home was such a hassle!
crevé|exhausted|kʁəve|Je suis complètement crevé.|I’m absolutely shattered.
bosser|to work, informally|bɔse|Tu bosses demain ?|Are you working tomorrow?
traîner|to hang out|tʁene|On a traîné en ville.|We hung out in town.
ça roule|sounds good|sa ʁul|Ça roule, à demain !|Sounds good, see you tomorrow!
le fric|money, slang|lə fʁik|Ça coûte un fric fou !|It costs a fortune!
un pote|mate|œ̃ pɔt|C’est un pote de fac.|He’s a mate from university.`,
    dialogue: `On rejoint les potes en ville ?|Shall we meet the gang in town?
Je suis crevé,/j’ai la flemme/de ressortir.|I’m wiped out, I can’t be bothered to go out again.
On laisse tomber et on se voit demain ?|Shall we forget it and meet tomorrow?
Ça roule. Je bosse jusqu’à six heures.|Sounds good. I work until six.`,
    grammar: "Avoir la flemme takes de before an infinitive. In casual speech, j’ai pas envie often drops the ne from je n’ai pas envie.",
    tip: "Reserve fric and crevé for familiar company. Argent and très fatigué work in more formal settings.",
  },
  {
    slug: "idioms", topic: "Idioms for tricky situations", title: "Describe a dilemma without giving offence",
    level: 4, category: "Culture", roles: ["Friend", "You"],
    words: `tourner autour du pot|to beat around the bush|tuʁne otuʁ dy po|Arrête de tourner autour du pot.|Stop beating around the bush.
mettre les pieds dans le plat|to put one’s foot in it|mɛtʁ le pje dɑ̃ lə pla|Je crains de mettre les pieds dans le plat.|I’m afraid of putting my foot in it.
jeter l’éponge|to throw in the towel|ʒəte lepɔ̃ʒ|Malgré cet échec, il refuse de jeter l’éponge.|Despite this setback, he refuses to throw in the towel.
donner sa langue au chat|to give up guessing|dɔne sa lɑ̃ɡ o ʃa|Je donne ma langue au chat.|I give up. Tell me the answer.
tomber des nues|to be astonished|tɔ̃be de ny|Je suis tombée des nues.|I was stunned.
avoir du pain sur la planche|to have plenty to do|avwaʁ dy pɛ̃ syʁ la plɑ̃ʃ|On a du pain sur la planche.|We’ve got our work cut out.
avoir le cœur sur la main|to be very generous|avwaʁ lə kœʁ syʁ la mɛ̃|Elle a le cœur sur la main.|She’s very generous.
prendre sur soi|to control oneself|pʁɑ̃dʁ syʁ swa|J’ai pris sur moi pour rester calme.|I made an effort to stay calm.
faire la sourde oreille|to turn a deaf ear|fɛʁ la suʁd ɔʁɛj|La direction fait la sourde oreille.|Management is turning a deaf ear.
couper la poire en deux|to meet halfway|kupe la pwaʁ ɑ̃ dø|Coupons la poire en deux.|Let’s meet halfway.`,
    dialogue: `Tu lui as demandé pourquoi il partait ?|Did you ask him why he was leaving?
Non,/j’avais peur/de mettre les pieds/dans le plat.|No, I was afraid of putting my foot in it.
Tu aurais pu lui en parler en privé.|You could have spoken to him privately.
J’aurais dû, au lieu de tourner autour du pot.|I should have, instead of beating around the bush.`,
    grammar: "J’aurais dû plus an infinitive expresses regret about a missed action. Tu aurais pu suggests a possible alternative in the past.",
    tip: "Mettre les pieds dans le plat often means bringing up a sensitive subject bluntly, even unintentionally.",
  },
  {
    slug: "remote", topic: "Remote teamwork", title: "Negotiate a hybrid working week",
    level: 4, category: "Work", roles: ["Manager", "Employee"],
    words: `le télétravail|remote work|lə teletʁavaj|Le télétravail réduit mes trajets.|Remote work cuts my travel time.
à condition que|provided that|a kɔ̃disjɔ̃ kə|D’accord, à condition que tu sois là.|Fine, provided you’re there.
sur site|on site|syʁ sit|Je serai sur site mardi.|I’ll be on site on Tuesday.
un fuseau horaire|time zone|œ̃ fyzo ɔʁɛʁ|Nous changeons de fuseau horaire.|We’re changing time zones.
une plage horaire|time window|yn plaʒ ɔʁɛʁ|Gardons une plage horaire commune.|Let’s keep a shared time window.
la souplesse|flexibility|la suplɛs|J’apprécie la souplesse de ce nouvel accord.|I appreciate the flexibility of this new agreement.
joignable|reachable|ʒwaɲabl|Je reste joignable par téléphone.|I remain reachable by phone.
décaler|to shift the time of|dekale|Pourrait-on décaler la réunion ?|Could we move the meeting?
à distance|remotely|a distɑ̃s|Je travaille à distance le lundi.|I work remotely on Mondays.
une visioconférence|video conference|yn vizjokɔ̃feʁɑ̃s|La visioconférence vient de finir.|The video conference has just ended.`,
    dialogue: `Vous souhaitez passer à deux jours de télétravail ?|Would you like to move to two days of remote work?
Oui,/à condition que/cela convienne/à toute l’équipe.|Yes, provided that suits the whole team.
Il faudrait que vous soyez sur site le jeudi.|We’d need you on site on Thursdays.
Cela me convient, je resterai joignable les autres jours.|That suits me, I’ll remain reachable on the other days.`,
    grammar: "À condition que and il faut que both call for the subjunctive. Compare cela convient with que cela convienne and vous êtes with que vous soyez.",
    tip: "In office conversation, une visio is a common short form of une visioconférence.",
  },
  {
    slug: "quote", topic: "Supplier negotiations", title: "Negotiate price and delivery terms",
    level: 4, category: "Work", roles: ["Supplier", "Buyer"],
    words: `un fournisseur|supplier|œ̃ fuʁnisœʁ|Le fournisseur a confirmé le prix.|The supplier confirmed the price.
en contrepartie|in return|ɑ̃ kɔ̃tʁəpaʁti|Que proposez-vous en contrepartie ?|What do you offer in return?
hors taxes|excluding tax|ɔʁ taks|C’est le montant hors taxes.|That’s the amount before tax.
un acompte|deposit towards a purchase|œ̃ nakɔ̃t|Nous avons versé un acompte.|We paid a deposit.
une échéance|due date|y neʃeɑ̃s|L’échéance approche.|The due date is approaching.
un tarif unitaire|unit price|œ̃ taʁif ynitɛʁ|Quel est le tarif unitaire ?|What’s the unit price?
la livraison|delivery|la livʁɛzɔ̃|La livraison est comprise.|Delivery is included.
revoir à la baisse|to revise downwards|ʁəvwaʁ a la bɛs|Ils ont revu le prix à la baisse.|They revised the price downwards.
un lot|batch|œ̃ lo|Le premier lot arrive lundi.|The first batch arrives Monday.
une remise|discount|yn ʁəmiz|Pouvez-vous accorder une remise ?|Could you offer a discount?`,
    dialogue: `Notre tarif dépend du volume commandé.|Our price depends on the volume ordered.
Si nous doublions/la commande,/quelle remise/pourriez-vous accorder ?|If we doubled the order, what discount could you offer?
Nous pourrions baisser le tarif de cinq pour cent.|We could lower the price by five percent.
À ce tarif, la livraison serait-elle comprise ?|At that price, would delivery be included?`,
    grammar: "For a hypothetical bargain, use si with the imperfect, then the conditional in the main clause. Say si nous doublions and vous pourriez.",
    tip: "A quotation may show HT for hors taxes and TTC for toutes taxes comprises. The latter includes taxes.",
  },
  {
    slug: "privacy", topic: "Privacy settings", title: "Limit how an app uses your data",
    level: 4, category: "Technology", roles: ["Support agent", "User"],
    words: `les données personnelles|personal data|le dɔne pɛʁsɔnɛl|Qui traite mes données personnelles ?|Who processes my personal data?
à mon insu|without my knowledge|a mɔ̃ nɛ̃sy|L’option a été activée à mon insu.|The option was enabled without my knowledge.
le consentement|consent|lə kɔ̃sɑ̃tmɑ̃|Je retire mon consentement.|I withdraw my consent.
la géolocalisation|location tracking|la ʒeolokalizasjɔ̃|Je désactive la géolocalisation.|I’m disabling location tracking.
un historique|history log|œ̃ nistɔʁik|Comment effacer mon historique ?|How do I clear my history?
une autorisation|permission|y notoʁizasjɔ̃|Cette application demande une autorisation.|This app requests permission.
la confidentialité|privacy|la kɔ̃fidɑ̃sjalite|Vérifiez les options de confidentialité.|Check the privacy options.
conserver|to retain|kɔ̃sɛʁve|Combien de temps les conservez-vous ?|How long do you retain them?
restreindre|to restrict|ʁɛstʁɛ̃dʁ|Je souhaite restreindre cet accès.|I want to restrict this access.
un paramètre|setting|œ̃ paʁamɛtʁ|J’ai modifié ce paramètre.|I changed this setting.`,
    dialogue: `Avez-vous vérifié vos paramètres de confidentialité ?|Have you checked your privacy settings?
Oui,/je voudrais savoir/si vous conservez/mon historique.|Yes, I’d like to know whether you retain my history.
Vous parlez de l’historique des recherches ?|Do you mean search history?
Oui. Comment puis-je en demander la suppression ?|Yes. How can I request its deletion?`,
    grammar: "Use si for an indirect yes-or-no question. Conservez-vous… ? becomes je voudrais savoir si vous conservez… with normal subject–verb order.",
    tip: "In a French app, Tout refuser usually means reject all optional choices. Gérer mes préférences opens individual settings.",
  },
  {
    slug: "energy", topic: "Energy renovation", title: "Prioritise upgrades to a flat",
    level: 4, category: "Home", roles: ["Contractor", "Resident"],
    words: `une rénovation|renovation|yn ʁenɔvasjɔ̃|La rénovation prendra deux mois.|The renovation will take two months.
à long terme|in the long run|a lɔ̃ tɛʁm|On économisera à long terme.|We’ll save money in the long run.
une déperdition|heat loss|yn depɛʁdisjɔ̃|On constate une déperdition de chaleur par le toit.|We’re seeing heat loss through the roof.
le double vitrage|double glazing|lə dubl vitʁaʒ|Nous avons choisi le double vitrage.|We chose double glazing.
un courant d’air|draught|œ̃ kuʁɑ̃ dɛʁ|Je sens un courant d’air.|I can feel a draught.
une chaudière|boiler|yn ʃodjɛʁ|La chaudière consomme trop depuis la panne.|The boiler has used too much energy since the breakdown.
un chantier|construction site|œ̃ ʃɑ̃tje|Le chantier sera fermé demain.|The site will be closed tomorrow.
réduire|to reduce|ʁedɥiʁ|Comment réduire notre consommation ?|How can we reduce our consumption?
rentable|cost-effective|ʁɑ̃tabl|Ces travaux seront-ils rentables ?|Will this work be cost-effective?
une isolation|insulation|y nizɔlasjɔ̃|Il faut une meilleure isolation.|We need better insulation.`,
    dialogue: `Vous envisagez de changer la chaudière ?|Are you considering replacing the boiler?
Avant de/la remplacer,/j’aimerais/améliorer l’isolation.|Before replacing it, I’d like to improve the insulation.
C’est justement par là que je commencerais.|That’s exactly where I’d start.
Pourriez-vous chiffrer les deux options séparément ?|Could you price the two options separately?`,
    grammar: "Use avant de plus an infinitive when both actions have the same subject. In avant de la remplacer, la refers to la chaudière.",
    tip: "In a building context, les travaux means building work. For a price breakdown, ask for un devis détaillé.",
  },
  {
    slug: "budget", topic: "Budgeting and savings", title: "Set a monthly savings target",
    level: 4, category: "Services", roles: ["Partner", "You"],
    words: `un budget|budget|œ̃ bydʒɛ|Notre budget est serré.|Our budget is tight.
joindre les deux bouts|to make ends meet|ʒwɛ̃dʁ le dø bu|On arrive à joindre les deux bouts.|We manage to make ends meet.
les charges fixes|fixed costs|le ʃaʁʒ fiks|Les charges fixes ont augmenté.|Fixed costs have risen.
une épargne|savings reserve|y nepaʁɲ|Nous constituons une épargne de précaution.|We’re building emergency savings.
un imprévu|unexpected event|œ̃ nɛ̃pʁevy|Gardons une marge pour les imprévus.|Let’s leave room for unexpected events.
une mensualité|monthly instalment|yn mɑ̃sɥalite|Il reste trois mensualités.|There are three instalments left.
mettre de côté|to set aside|mɛtʁ də kote|Je mets cinquante euros de côté.|I set aside fifty euros.
dépasser|to exceed|depase|On a dépassé le budget.|We went over budget.
se priver de|to go without|sə pʁive də|Je ne veux pas me priver de sorties.|I don’t want to give up going out.
les revenus|income|le ʁəvny|Nos revenus varient chaque mois.|Our income varies each month.`,
    dialogue: `Combien pourrait-on mettre de côté ce mois-ci ?|How much could we set aside this month?
Une fois/les charges fixes/déduites,/il restera/deux cents euros.|Once fixed costs are deducted, two hundred euros will remain.
On en garde la moitié pour les imprévus ?|Shall we keep half for unexpected expenses?
Oui, et on épargne le reste.|Yes, and we’ll save the rest.`,
    grammar: "In une fois les charges déduites, the past participle agrees with charges, feminine plural. Compare une fois le loyer déduit.",
    tip: "Use cent with an s in deux cents euros. Drop the s before a following number, as in deux cent dix euros.",
  },
  {
    slug: "cinema", topic: "Film criticism", title: "Defend an unconventional film",
    level: 4, category: "Culture", roles: ["Friend", "You"],
    words: `un scénario|screenplay|œ̃ senaʁjo|Le scénario manque de rythme.|The screenplay lacks pace.
tenir en haleine|to keep in suspense|təniʁ ɑ̃ alɛn|Le réalisateur sait tenir en haleine son public.|The director knows how to keep his audience in suspense.
une intrigue|plot|y nɛ̃tʁiɡ|L’intrigue se déroule à Lyon.|The plot unfolds in Lyon.
la mise en scène|direction|la miz ɑ̃ sɛn|J’admire la mise en scène.|I admire the direction.
une bande originale|soundtrack|yn bɑ̃d ɔʁiʒinal|La bande originale crée une tension.|The soundtrack builds tension.
un dénouement|ending|œ̃ denumɑ̃|Le dénouement m’a surpris.|The ending surprised me.
un sous-titre|subtitle|œ̃ su titʁ|Les sous-titres défilent trop vite.|The subtitles go by too quickly.
captivant|gripping|kaptivɑ̃|Le récit reste captivant.|The story remains gripping.
prévisible|predictable|pʁevizibl|La fin était prévisible.|The ending was predictable.
un personnage|character|œ̃ pɛʁsɔnaʒ|Ce personnage me touche.|This character moves me.`,
    dialogue: `Tu n’as pas trouvé le scénario un peu lent ?|Didn’t you find the screenplay a little slow?
Bien que/le début/soit lent,/l’intrigue/reste captivante.|Although the start is slow, the plot stays gripping.
Même si on devine le dénouement ?|Even if you can guess the ending?
Justement, on se demande comment ils vont en arriver là.|Exactly, you wonder how they’ll get there.`,
    grammar: "Bien que calls for the subjunctive, as in bien que le début soit lent. Même si takes the indicative, as in même si le début est lent.",
    tip: "At a cinema, VO means version originale, VF means version française and VOSTFR signals French subtitles on the original version.",
  },
  {
    slug: "conflict", topic: "Neighbour disputes", title: "Negotiate an end to a disturbance",
    level: 4, category: "Home", roles: ["Neighbour", "You"],
    words: `une nuisance sonore|noise nuisance|yn nɥizɑ̃s sɔnɔʁ|Les nuisances sonores persistent.|The noise problem continues.
tenir compte de|to take into account|təniʁ kɔ̃t də|Nous tâcherons de tenir compte de vos horaires.|We’ll try to take your hours into account.
à l’amiable|amicably|a lamjabl|Réglons cela à l’amiable.|Let’s settle this amicably.
un compromis|compromise|œ̃ kɔ̃pʁɔmi|Cherchons un compromis.|Let’s find a compromise.
la gêne|inconvenience|la ʒɛn|Excusez-moi pour la gêne occasionnée.|I’m sorry for the inconvenience caused.
baisser le son|to turn down the volume|bese lə sɔ̃|Pourriez-vous baisser le son ?|Could you turn the volume down?
une cloison|partition wall|yn klwazɔ̃|La cloison est très mince.|The partition wall is very thin.
s’engager à|to commit to|sɑ̃ɡaʒe a|Je m’engage à vous prévenir.|I commit to giving you notice.
un malentendu|misunderstanding|œ̃ malɑ̃tɑ̃dy|Il y a eu un malentendu.|There’s been a misunderstanding.
dorénavant|from now on|dɔʁenavɑ̃|Dorénavant, je mettrai un casque.|From now on, I’ll wear headphones.`,
    dialogue: `J’ignorais qu’on entendait la musique chez vous.|I didn’t realise you could hear the music in your flat.
Serait-il possible/de baisser le son/après vingt-deux heures ?|Would it be possible to turn the volume down after ten?
Bien sûr, je mettrai un casque dorénavant.|Of course, I’ll wear headphones from now on.
Merci, ça va vraiment m’aider à dormir.|Thank you, that’ll really help me sleep.`,
    grammar: "Serait-il possible de uses the conditional to soften a request. Add an infinitive to focus on the desired action.",
    tip: "Je me permets de vous en parler is a polite way to introduce a sensitive point with a neighbour.",
  },
  {
    slug: "news", topic: "Checking news reports", title: "Separate claims from confirmed facts",
    level: 4, category: "Technology", roles: ["Editor", "Reporter"],
    words: `une source|source|yn suʁs|La source reste anonyme.|The source remains anonymous.
sous réserve de confirmation|subject to confirmation|su ʁezɛʁv də kɔ̃fiʁmasjɔ̃|La séance est prévue mardi, sous réserve de confirmation.|The session is planned for Tuesday, subject to confirmation.
recouper|to cross-check|ʁəkupe|Il faut recouper ces informations.|We must cross-check this information.
un communiqué|official statement|œ̃ kɔmynike|La mairie prépare un communiqué.|The town hall is preparing a statement.
un démenti|denial|œ̃ demɑ̃ti|L’entreprise publie un démenti.|The company is issuing a denial.
un témoignage|witness account|œ̃ temwaɲaʒ|Nous avons recueilli deux témoignages.|We gathered two witness accounts.
démentir|to deny a report|demɑ̃tiʁ|Le maire dément la rumeur.|The mayor denies the rumour.
fiable en apparence|seemingly reliable|fjabl ɑ̃ napaʁɑ̃s|Le site est fiable en apparence.|The site appears reliable.
selon|according to|səlɔ̃|Selon la presse, il a démissionné.|According to the press, he resigned.
une rumeur|rumour|yn ʁymœʁ|Une rumeur circule en ligne.|A rumour is circulating online.`,
    dialogue: `La fermeture de l’usine est confirmée ?|Has the factory closure been confirmed?
Selon/deux témoins,/la direction/aurait annoncé/la fermeture.|According to two witnesses, management reportedly announced the closure.
Avez-vous pu recouper leurs témoignages ?|Have you been able to cross-check their accounts?
Pas encore. Attendons le communiqué avant de publier.|Not yet. Let’s wait for the statement before publishing.`,
    grammar: "The past conditional aurait annoncé can distance the speaker from an unverified report. Compare the more definite a annoncé.",
    tip: "In headlines, a conditional can flag uncertainty. Check who is quoted before treating the claim as established.",
  },
  {
    slug: "tailoring", topic: "Clothing alterations", title: "Discuss fabric and adjustments",
    level: 4, category: "Services", roles: ["Tailor", "Client"],
    words: `une retouche|alteration|yn ʁətuʃ|Cette veste nécessite une retouche.|This jacket needs an alteration.
sur mesure|made to measure|syʁ məzyʁ|Le costume est fait sur mesure.|The suit is made to measure.
un ourlet|hem|œ̃ nuʁlɛ|L’ourlet s’est défait.|The hem has come undone.
une manche|sleeve|yn mɑ̃ʃ|La manche droite est plus longue.|The right sleeve is longer.
une couture|seam|yn kutyʁ|La couture a lâché.|The seam has split.
un tissu|fabric|œ̃ tisy|Ce tissu se froisse facilement.|This fabric creases easily.
du lin|linen|dy lɛ̃|C’est du lin pur.|It’s pure linen.
raccourcir|to shorten|ʁakuʁsiʁ|Pouvez-vous raccourcir les manches ?|Can you shorten the sleeves?
reprendre|to take in|ʁəpʁɑ̃dʁ|Il faut reprendre la taille.|The waist needs taking in.
une doublure|lining|yn dublyʁ|La doublure est déchirée.|The lining is torn.`,
    dialogue: `Que souhaitez-vous faire retoucher ?|What would you like altered?
J’aimerais/faire reprendre/la taille/sans toucher/à la doublure.|I’d like to have the waist taken in without touching the lining.
Il faudra pourtant la découdre en partie.|We’ll have to unpick part of it, though.
Dans ce cas, pourriez-vous m’expliquer pourquoi ?|In that case, could you explain why?`,
    grammar: "Faire followed by an infinitive means arranging for someone else to do the work. Je fais raccourcir les manches means I have the sleeves shortened.",
    tip: "A shop sign reading retouches indicates alterations. Sur mesure describes something made to your measurements.",
  },
  {
    slug: "tradition", topic: "Traditions around the galette", title: "Explain a custom without overgeneralising",
    level: 5, category: "Culture", roles: ["Guest", "Host"],
    words: `une coutume|custom|yn kutym|Cette coutume perdure dans ma famille.|This custom endures in my family.
selon les régions|depending on the region|səlɔ̃ le ʁeʒjɔ̃|La recette varie selon les régions.|The recipe varies by region.
il est d’usage de|it is customary to|il ɛ dyzaʒ də|Il est d’usage de partager la galette.|It’s customary to share the cake.
une couronne|crown|yn kuʁɔn|La couronne est en carton doré.|The crown is made of gold-coloured card.
la frangipane|almond-based filling|la fʁɑ̃ʒipan|Je préfère la galette à la frangipane.|I prefer the cake with almond filling.
tirer les rois|to share a cake to choose a king or queen|tiʁe le ʁwa|Nous allons tirer les rois au bureau.|We’ll share the traditional cake at work to choose a king or queen.
désigner|to designate|deziɲe|Qui désigne le prochain convive ?|Who chooses the next diner?
à l’aveugle|without looking|a lavœɡl|Les parts sont attribuées à l’aveugle.|The slices are assigned blindly.
une galette des rois|Epiphany cake|yn ɡalɛt de ʁwa|Nous partageons une galette des rois.|We’re sharing an Epiphany cake.
une fève|hidden token in a cake|yn fɛv|La fève représente un chat.|The token depicts a cat.`,
    dialogue: `Pourquoi votre fils se cache-t-il sous la table ?|Why is your son hiding under the table?
Chez nous,/la coutume veut/que le plus jeune/attribue les parts/à l’aveugle.|In our family, tradition has the youngest assign the slices without looking.
Ainsi, personne ne peut favoriser un convive en particulier ?|So no one can favour a particular guest?
Voilà. Cela dit, chaque famille fait à sa façon.|Exactly. That said, every family has its own way.`,
    grammar: "La coutume veut que calls for the subjunctive. The form attribue looks like the indicative, but the difference is audible in la coutume veut que ce soit lui.",
    tip: "In January, some families in France share a puff-pastry galette. In parts of the south, a ring-shaped brioche is also traditional.",
  },
  {
    slug: "irony", topic: "Irony and understatement", title: "Interpret a colleague’s indirect criticism",
    level: 5, category: "People", roles: ["Colleague", "You"],
    words: `une allusion|indirect reference|y nalyzjɔ̃|À quoi faisait-elle allusion ?|What was she alluding to?
prendre au pied de la lettre|to take literally|pʁɑ̃dʁ o pje də la lɛtʁ|C’est une blague à ne pas prendre au pied de la lettre.|It’s a joke you shouldn’t take literally.
une pointe d’ironie|a hint of irony|yn pwɛ̃t diʁɔni|J’ai perçu une pointe d’ironie.|I sensed a hint of irony.
le second degré|nonliteral humour|lə səɡɔ̃ dəɡʁe|C’était du second degré.|It was a joke.
une litote|understatement by negation|yn litɔt|Cette litote renforce son propos.|This understatement strengthens her point.
pince-sans-rire|deadpan|pɛ̃s sɑ̃ ʁiʁ|Son humour pince-sans-rire me plaît.|I like her deadpan humour.
un sous-entendu|implication|œ̃ su zɑ̃tɑ̃dy|Son commentaire était lourd de sous-entendus.|His comment was loaded with implications.
c’est le moins qu’on puisse dire|that’s putting it mildly|sɛ lə mwɛ̃ kɔ̃ pɥis diʁ|Surpris ? C’est le moins qu’on puisse dire.|Surprised? That’s putting it mildly.
ne pas être dupe|to see through it|nə pa ɛtʁ dyp|Je ne suis pas dupe de sa flatterie.|I see through his flattery.
faire fausse route|to be on the wrong track|fɛʁ fos ʁut|Je crains qu’on fasse fausse route.|I’m afraid we’re on the wrong track.`,
    dialogue: `Elle a trouvé notre séance de trois heures « remarquablement concise ».|She found our three-hour session “remarkably concise”.
À mon sens,/il ne fallait pas/prendre sa remarque/au pied de la lettre.|In my view, her comment wasn’t meant to be taken literally.
Tu y as décelé une pointe d’ironie ?|Did you detect a hint of irony in it?
Disons que la prochaine réunion gagnerait à être plus courte.|Let’s say the next meeting would benefit from being shorter.`,
    grammar: "Gagner à with an infinitive describes a beneficial change. The conditional gagnerait à makes an indirect recommendation less confrontational.",
    tip: "Calling something du second degré signals that its literal wording hides a joke. Tone and shared context matter.",
  },
  {
    slug: "planning", topic: "City planning hearings", title: "Argue for a change to a redevelopment plan",
    level: 5, category: "Home", roles: ["Chair", "Resident"],
    words: `un aménagement|development project|œ̃ namenaʒmɑ̃|Cet aménagement divisera le quartier.|This development will divide the neighbourhood.
pour peu que|provided only that|puʁ pø kə|Le projet peut aboutir pour peu que chacun fasse un effort.|The project can succeed if only everyone makes an effort.
au détriment de|at the expense of|o detʁimɑ̃ də|Le parking serait agrandi au détriment de la place publique.|The car park would be expanded at the expense of the public square.
une voie cyclable|cycle lane|yn vwa siklabl|La voie cyclable longe le canal.|The cycle lane runs along the canal.
la voirie|road network|la vwaʁi|La commune entretient la voirie.|The municipality maintains the road network.
une emprise au sol|building footprint|y nɑ̃pʁiz o sɔl|L’emprise au sol serait réduite.|The building footprint would be reduced.
désenclaver|to improve access to an isolated place|dezɑ̃klave|Cette passerelle désenclaverait la cité.|This footbridge would open up access to the estate.
préserver|to preserve|pʁezɛʁve|Nous souhaitons préserver le square.|We want to preserve the public garden.
un riverain|local resident|œ̃ ʁivʁɛ̃|Les riverains ont déposé une pétition.|Local residents filed a petition.
une concertation|public consultation|yn kɔ̃sɛʁtasjɔ̃|Les élus ouvrent une concertation.|The elected officials are opening a consultation.`,
    dialogue: `Les riverains s’opposent-ils à toute forme d’aménagement ?|Are residents opposed to any form of development?
Nous y sommes/favorables,/pour peu que/le square/soit préservé.|We support it, provided the public garden is preserved.
Un déplacement de la voie cyclable suffirait-il ?|Would moving the cycle lane be enough?
Encore faudrait-il que la nouvelle voie reste accessible aux enfants.|The new lane would still have to remain accessible to children.`,
    grammar: "Pour peu que introduces a minimal condition and takes the subjunctive. In encore faudrait-il que, inversion highlights a remaining reservation.",
    tip: "At a public meeting, je me fais ici le porte-parole de… means I am speaking here on behalf of…. Use it when you have been asked to represent others.",
  },
  {
    slug: "biodiversity", topic: "Biodiversity and conservation", title: "Weigh the impact of a conservation proposal",
    level: 5, category: "Nature", roles: ["Councillor", "Ecologist"],
    words: `la biodiversité|biodiversity|la bjodivɛʁsite|Comment mesurer la biodiversité locale ?|How can we measure local biodiversity?
faute de|for lack of|fot də|Faute de moyens, le suivi a cessé.|Monitoring stopped for lack of resources.
porter atteinte à|to harm|pɔʁte atɛ̃t a|La route risque de porter atteinte à cet écosystème.|The road risks harming this ecosystem.
une zone humide|wetland|yn zon ymid|Une zone humide borde le fleuve.|A wetland borders the river.
un pollinisateur|pollinator|œ̃ pɔlinizatœʁ|Ces haies attirent les pollinisateurs.|These hedges attract pollinators.
la nidification|nesting|la nidifikasjɔ̃|La nidification vient de commencer.|Nesting has just begun.
un recensement|population survey|œ̃ ʁəsɑ̃smɑ̃|Le recensement aura lieu au printemps.|The survey will take place in spring.
enrayer|to halt a trend|ɑ̃ʁeje|Peut-on enrayer ce déclin ?|Can this decline be halted?
un habitat naturel|natural habitat|œ̃ nabita natyʁɛl|Son habitat naturel se fragmente.|Its natural habitat is fragmenting.
une espèce menacée|threatened species|y nɛspɛs mənase|Cette zone abrite une espèce menacée.|This area shelters a threatened species.`,
    dialogue: `Ces travaux risquent-ils de perturber la nidification ?|Could this work disrupt nesting?
Faute de/données récentes,/nous ne saurions/écarter ce risque.|Without recent data, we cannot rule out that risk.
Préconisez-vous de suspendre l’ensemble du chantier ?|Do you recommend suspending all the work?
Je suggère qu’on reporte les travaux à proximité de la zone humide.|I suggest postponing work near the wetland.`,
    grammar: "In formal French, ne saurions plus an infinitive expresses a strong reservation or inability. Pas is often absent. Nous ne saurions exclure means we cannot rule out.",
    tip: "Préconiser is a formal way to recommend action in a report. In ordinary conversation, conseiller usually feels more natural.",
  },
  {
    slug: "arbitration", topic: "Commercial mediation", title: "Propose a settlement without admitting liability",
    level: 5, category: "Work", roles: ["Mediator", "Representative"],
    words: `un litige|dispute|œ̃ litiʒ|Le litige porte sur la livraison.|The dispute concerns delivery.
quitte à|even if it means|kit a|Il faut avancer, quitte à revoir le calendrier.|We must move forward, even if it means revising the schedule.
sous toutes réserves|with all rights reserved|su tut ʁezɛʁv|Nous vous répondons sous toutes réserves.|We reply with all rights reserved.
une concession|concession|yn kɔ̃sesjɔ̃|Chaque partie a fait une concession.|Each side made a concession.
une clause|contractual clause|yn kloz|Cette clause prête à confusion.|This clause is confusing.
une partie prenante|stakeholder|yn paʁti pʁənɑ̃t|Consultons les parties prenantes.|Let’s consult the stakeholders.
contester|to dispute a claim|kɔ̃tɛste|Nous contestons le montant réclamé.|We dispute the amount claimed.
une indemnisation|compensation|y nɛ̃dɛmnizasjɔ̃|Le client réclame une indemnisation.|The client is seeking compensation.
parvenir à un accord|to reach a settlement|paʁvəniʁ a œ̃ nakɔʁ|Les parties sont parvenues à un accord.|The parties reached a settlement.
un préjudice|harm or loss|œ̃ pʁeʒydis|Le retard nous a causé un préjudice.|The delay caused us a loss.`,
    dialogue: `Seriez-vous disposés à reconnaître votre part de responsabilité ?|Would you be willing to acknowledge your share of responsibility?
Sans reconnaître/de faute,/nous sommes prêts/à proposer/un geste commercial.|Without admitting fault, we’re prepared to offer a goodwill gesture.
S’agirait-il d’une remise sur la prochaine commande ?|Would that be a discount on the next order?
Oui, quitte à en négocier le montant dès aujourd’hui.|Yes, even if that means negotiating the amount today.`,
    grammar: "Sans plus an infinitive excludes an action by the same subject. Sans que introduces a separate subject with the subjunctive, as in sans que cela implique un aveu.",
    tip: "Un geste commercial is a common customer-service expression for a goodwill offer. Ask what it covers before assuming a refund.",
  },
  {
    slug: "fiction", topic: "Literary perspectives", title: "Distinguish a narrator from an author",
    level: 5, category: "Culture", roles: ["Reader", "Critic"],
    words: `un narrateur|narrator|œ̃ naʁatœʁ|Le narrateur dissimule son passé.|The narrator conceals his past.
laisser entendre|to imply|lese ɑ̃tɑ̃dʁ|Que veut-il laisser entendre par cette remarque ?|What does he mean to imply by that remark?
à rebours|backwards|a ʁəbuʁ|Le récit progresse à rebours.|The narrative moves backwards.
une ellipse|omission in the narrative|y nelips|Une ellipse sépare les deux épisodes.|A narrative gap separates the two episodes.
un retour en arrière|flashback|œ̃ ʁətuʁ ɑ̃ naʁjɛʁ|Ce retour en arrière éclaire sa décision.|This flashback sheds light on his decision.
un indice|clue|œ̃ nɛ̃dis|Un indice trahit le mensonge.|A clue gives away the lie.
une ambiguïté|ambiguity|y nɑ̃biɡɥite|L’auteur entretient cette ambiguïté.|The author sustains this ambiguity.
une voix narrative|narrative voice|yn vwa naʁativ|La voix narrative change brusquement.|The narrative voice changes abruptly.
se fier à|to trust in|sə fje a|Peut-on se fier au narrateur ?|Can we trust the narrator?
un récit|narrative|œ̃ ʁesi|Le récit s’ouvre sur une fugue.|The narrative opens with someone running away.`,
    dialogue: `Peut-on attribuer à l’auteur les jugements du narrateur ?|Can we attribute the narrator’s judgements to the author?
Rien ne permet/d’affirmer/que l’auteur/partage/ces jugements.|There are no grounds for claiming that the author shares those judgements.
Comment interprétez-vous alors les dernières pages ?|How do you interpret the last few pages, then?
J’y vois des indices qui nous invitent à douter du récit.|I see clues there that invite us to doubt the narrative.`,
    grammar: "In j’y vois, y refers back to dans les dernières pages. J’y vois également… is a useful way to introduce another reading of the same passage.",
    tip: "In French discussion groups, a roman is a novel and a nouvelle is a short story. Un roman policier is often shortened to un polar.",
  },
  {
    slug: "evidence", topic: "Interpreting research", title: "Explain the limits of a survey",
    level: 5, category: "Work", roles: ["Journalist", "Analyst"],
    words: `un échantillon|sample|œ̃ neʃɑ̃tijɔ̃|L’échantillon comprend mille adultes.|The sample includes a thousand adults.
en l’état|as things stand|ɑ̃ leta|En l’état, l’étude reste incomplète.|As things stand, the study remains incomplete.
nuancer|to qualify a statement|nɥɑ̃se|Il convient de nuancer ces propos.|These statements need qualification.
une marge d’erreur|margin of error|yn maʁʒ dɛʁœʁ|Précisons la marge d’erreur.|Let’s specify the margin of error.
une corrélation|correlation|yn kɔʁelasjɔ̃|On observe une corrélation positive.|We observe a positive correlation.
un lien de causalité|causal link|œ̃ ljɛ̃ də kozalite|Le lien de causalité reste à établir.|A causal link has yet to be established.
représentatif|representative|ʁəpʁezɑ̃tatif|Ce groupe est-il représentatif ?|Is this group representative?
un biais|bias|œ̃ bjɛ|Ce choix introduit un biais.|This choice introduces bias.
extrapoler|to extrapolate|ɛkstʁapɔle|Évitons d’extrapoler ces résultats.|Let’s avoid extrapolating these findings.
un sondage|poll|œ̃ sɔ̃daʒ|Qui a commandé ce sondage ?|Who commissioned this poll?`,
    dialogue: `La hausse des prix explique-t-elle à elle seule cette évolution ?|Does the price increase alone explain this trend?
Encore faut-il/démontrer/qu’il existe/un lien/de causalité.|It still needs to be shown that a causal link exists.
Pourtant, les deux courbes évoluent en parallèle.|Yet the two curves move in parallel.
Certes, mais une corrélation ne suffit pas à prouver la cause.|Granted, but a correlation is insufficient to prove causation.`,
    grammar: "Encore faut-il plus an infinitive signals an outstanding requirement. Certes introduces a concession that often leads into a qualification with mais.",
    tip: "In French data tables, a comma usually marks decimals. Read 2,5 % as deux virgule cinq pour cent.",
  },
  {
    slug: "crisis", topic: "Public apologies", title: "Acknowledge a service failure precisely",
    level: 5, category: "Services", roles: ["Interviewer", "Spokesperson"],
    words: `un dysfonctionnement|malfunction|œ̃ disfɔ̃ksjɔnmɑ̃|Un dysfonctionnement a paralysé le service.|A malfunction brought the service to a halt.
quoi qu’il en soit|in any case|kwa kil ɑ̃ swa|Quoi qu’il en soit, nous agirons.|In any case, we’ll act.
rendre des comptes|to be held accountable|ʁɑ̃dʁ de kɔ̃t|Nous devons rendre des comptes aux usagers.|We must answer to service users.
la transparence|transparency|la tʁɑ̃spaʁɑ̃s|Les clients réclament davantage de transparence.|Customers are asking for greater transparency.
un manquement|failure to fulfil a duty|œ̃ mɑ̃kmɑ̃|Nous reconnaissons ce manquement.|We acknowledge this failure.
un retour à la normale|return to normal|œ̃ ʁətuʁ a la nɔʁmal|Le retour à la normale sera progressif.|The return to normal will be gradual.
présenter ses excuses|to offer an apology|pʁezɑ̃te se zɛkskyz|La direction a présenté ses excuses.|Management apologised.
remédier à|to remedy|ʁəmedje a|Comment comptez-vous y remédier ?|How do you intend to remedy it?
un usager|service user|œ̃ nyzaʒe|Les usagers attendent des réponses.|Service users expect answers.
une interruption|outage|y nɛ̃tɛʁypsjɔ̃|L’interruption a duré six heures.|The outage lasted six hours.`,
    dialogue: `Pourquoi les usagers n’ont-ils été avertis que ce matin ?|Why were users informed only this morning?
Nous aurions dû/les prévenir/dès les premiers/signes/de dysfonctionnement.|We should have informed them at the first signs of a malfunction.
Qu’avez-vous mis en place pour y remédier ?|What measures have you put in place to remedy it?
Désormais, une alerte sera envoyée dès qu’un incident sera détecté.|From now on, an alert will be sent as soon as an incident is detected.`,
    grammar: "Ne… que restricts the meaning to only. In n’ont été avertis que ce matin, the negative-looking n’ belongs to that restriction, while ont été avertis is the past passive.",
    tip: "Veuillez nous excuser pour la gêne occasionnée is a familiar service announcement. An explicit nous aurions dû… acknowledges what should have happened.",
  },
  {
    slug: "debate", topic: "Persuasive public speaking", title: "Concede a point and refocus a debate",
    level: 5, category: "People", roles: ["Moderator", "Speaker"],
    words: `une objection|objection|y nɔbʒɛksjɔ̃|Votre objection mérite réflexion.|Your objection deserves consideration.
cela étant|that being said|səla etɑ̃|Cela étant, il reste un obstacle.|That being said, one obstacle remains.
il n’en demeure pas moins que|the fact remains that|il nɑ̃ dəmœʁ pa mwɛ̃ kə|Il n’en demeure pas moins que le temps presse.|The fact remains that time is short.
une prémisse|premise|yn pʁemis|Cette prémisse reste discutable.|This premise is debatable.
une réfutation|rebuttal|yn ʁefytasjɔ̃|Sa réfutation repose sur des chiffres.|Her rebuttal relies on figures.
concéder|to concede|kɔ̃sede|Je vous concède ce point.|I concede that point.
mettre en cause|to call into question|mɛtʁ ɑ̃ koz|Personne ne met votre sincérité en cause.|No one questions your sincerity.
faire abstraction de|to disregard|fɛʁ abstʁaksjɔ̃ də|Peut-on faire abstraction du coût ?|Can we disregard the cost?
un enjeu|issue at stake|œ̃ nɑ̃ʒø|L’enjeu dépasse le seul coût.|There’s more at stake than cost alone.
un raisonnement|line of reasoning|œ̃ ʁɛzɔnmɑ̃|Je suis votre raisonnement.|I follow your reasoning.`,
    dialogue: `Votre proposition ne risque-t-elle pas de coûter trop cher ?|Might your proposal prove too expensive?
Je vous concède/que le coût initial/est élevé.|I concede that the initial cost is high.
Sur quoi fondez-vous alors votre optimisme ?|What grounds do you have for optimism, then?
Il n’en demeure pas moins que les économies prévues couvriront la dépense.|The fact remains that the projected savings will cover the expense.`,
    grammar: "Il n’en demeure pas moins que reasserts a point despite an objection. Use the indicative for a fact or confident prediction, as in couvriront.",
    tip: "Je vous concède ce point sounds formal and can feel combative. In a friendly discussion, là-dessus, je suis d’accord is warmer.",
  },
];
