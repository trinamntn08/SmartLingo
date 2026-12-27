import { useState } from 'react';
import { Platform, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import type { TargetLanguage } from '@smartlingo/domain';
import { Speak } from '../audio/Speak';
import { getJapaneseDialoguePronunciation } from '../content/japaneseDialoguePronunciation';
import { colors, designTokens as tokens, styles as s } from './theme';

interface DialogueTurn {
  role: string;
  target: string;
  meaning: string;
  reading?: string;
}

export function BilingualDialogue({ turns, highlightedRole, language }: {
  turns: readonly DialogueTurn[]; highlightedRole?: string; language: TargetLanguage;
}) {
  const compact = useWindowDimensions().width < tokens.layout.compactBreakpoint;
  return <View testID="bilingual-dialogue" style={layout.transcript}>
    {turns.map((turn, index) => <View key={index} testID="dialogue-turn"
      style={[layout.turn, compact && layout.compactTurn, index > 0 && layout.rule]}>
      <View style={layout.speaker}>
        <View aria-hidden style={[layout.cue, turn.role === highlightedRole && layout.ownCue]} />
        <Text style={layout.role}>{turn.role}</Text>
      </View>
      <SpokenTurn turn={turn} language={language} compact={compact} />
    </View>)}
  </View>;
}

function SpokenTurn({ turn, language, compact }: { turn: DialogueTurn; language: TargetLanguage; compact: boolean }) {
  const [voiceError, setVoiceError] = useState('');
  const pronunciation = language === 'ja-JP' ? getJapaneseDialoguePronunciation(turn.target, turn.reading) : undefined;
  const reading = pronunciation ?? turn.reading;
  const readingLanguage = pronunciation ? 'ja-Latn' : language;
  const readingProps = Platform.OS === 'web' ? { lang: readingLanguage } : { accessibilityLanguage: readingLanguage };
  const englishProps = Platform.OS === 'web' ? { lang: 'en' } : { accessibilityLanguage: 'en' };
  return <View style={layout.line}>
    <Speak language={language} text={turn.target} onError={setVoiceError} courseClip={language === 'ja-JP'}
      wordStyle={[layout.target, compact && layout.compactTarget]} />
    {!!reading && <Text {...readingProps} style={layout.reading}>{reading}</Text>}
    <Text {...englishProps} style={layout.meaning}>{turn.meaning}</Text>
    {!!voiceError && <Text accessibilityRole="alert" style={[s.muted, layout.voiceError]}>{voiceError}</Text>}
  </View>;
}

const layout = StyleSheet.create({
  transcript: { minWidth: 0, backgroundColor: colors.card, borderTopWidth: 2, borderBottomWidth: 1, borderColor: colors.brandBorder },
  turn: { minWidth: 0, paddingVertical: 18, paddingHorizontal: 20, gap: 4 },
  compactTurn: { paddingVertical: 12, paddingHorizontal: 14 },
  rule: { borderTopWidth: 1, borderTopColor: colors.line },
  speaker: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  cue: { height: 8, width: 8, borderRadius: 4, backgroundColor: colors.brandBorder },
  ownCue: { backgroundColor: colors.primary },
  role: { ...tokens.typography.smallLabel, color: colors.accent },
  line: { minWidth: 0, gap: 2 },
  target: { ...tokens.typography.heading, color: colors.ink, fontSize: 24, lineHeight: 34 },
  compactTarget: { fontSize: 21, lineHeight: 30 },
  reading: { ...tokens.typography.muted, color: colors.accent },
  meaning: { ...tokens.typography.body, color: colors.muted },
  voiceError: { color: colors.danger },
});
