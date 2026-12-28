export type Scene = {
  slug: string;
  topic: string;
  title: string;
  level: 0 | 1 | 2 | 3 | 4 | 5;
  category: 'Essentials' | 'People' | 'Food' | 'Travel' | 'Home' | 'Health' | 'Leisure' | 'Culture' | 'Work' | 'Services' | 'Technology' | 'Nature';
  roles: [string, string];
  // Ten lines of target|English|reading|example|example translation|Japanese example reading
  words: string;
  // Four alternating lines of target|English|Japanese reading. French omits the final reading field. Use slash to separate buildable chunks on line 2.
  dialogue: string;
  grammar: string;
  tip: string;
};
