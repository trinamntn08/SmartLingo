import { buildScene } from './build-scene';
import { french } from './french';
import { japaneseBasics } from './japanese-basics';
import { japaneseAdvanced } from './japanese-advanced';

export const pathLessons = [
  ...french.map(scene => buildScene(scene, 'fr-FR')),
  ...[...japaneseBasics, ...japaneseAdvanced].map(scene => buildScene(scene, 'ja-JP')),
];
