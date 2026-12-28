import { useContext } from 'react';
import { RomajiContext } from './RomajiPreference';
import { Text, View } from 'react-native';
import { japanesePronunciation } from '../content/japanesePronunciation';
import { styles as s } from './theme';

export function JapaneseWordReading({ target, reading, ruby }: { target: string; reading?: string; ruby?: boolean }) {
  const pronunciation = useContext(RomajiContext).visible && japanesePronunciation(reading);
  if (!reading || ((reading === target || ruby) && !pronunciation)) return null;
  return <View style={[s.row, { minWidth: 0, maxWidth: '100%', flexShrink: 1, columnGap: 6, rowGap: 0 }]}>
    {!ruby && reading !== target && <Text style={[s.muted, { flexShrink: 1 }]}>{reading}</Text>}
    {!!pronunciation && <Text testID="word-pronunciation" style={[s.body, { flexShrink: 1, fontWeight: '600' }]}>{pronunciation}</Text>}
  </View>;
}
