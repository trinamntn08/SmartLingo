import type { ReactNode } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import type { TargetLanguage } from '@smartlingo/domain';
import { Icon } from './Icon';
import { colors, styles as s } from './theme';

/** A checked answer, a correction, and a revealed model have distinct labels. */
export function PracticeFeedback({ tone, title, target, language, children, nativeID, testID }: {
  tone: 'success' | 'correction' | 'model'; title: string; target?: ReactNode;
  language?: TargetLanguage; children?: ReactNode; nativeID?: string; testID?: string;
}) {
  const correction = tone === 'correction';
  const model = tone === 'model';
  const color = correction ? colors.danger : model ? colors.ink : colors.success;
  const languageProps = language && (Platform.OS === 'web' ? { lang: language } : { accessibilityLanguage: language });
  return <View accessibilityLiveRegion="polite" testID={testID}
    style={[layout.card, correction ? layout.correction : model ? layout.model : layout.positive]}>
    <View style={layout.header}>
      <Icon name={correction ? 'review' : tone === 'model' ? 'book' : 'check'} size={20} color={color} />
      <Text nativeID={nativeID} accessibilityRole="header" aria-level={3} style={[layout.title, { color }]}>{title}</Text>
    </View>
    {target != null && <Text {...languageProps} style={layout.target}>{target}</Text>}
    {children && <View style={layout.explanation}>{children}</View>}
  </View>;
}

const layout = StyleSheet.create({
  card: { minWidth: 0, padding: 16, gap: 8, borderRadius: 12, borderWidth: 1 },
  positive: { backgroundColor: colors.green, borderColor: colors.successBorder },
  model: { backgroundColor: colors.goldTint, borderColor: colors.yellow },
  correction: { backgroundColor: colors.softDanger, borderColor: colors.errorBorder },
  header: { flexDirection: 'row', alignItems: 'center', gap: 8, minWidth: 0 },
  title: { ...s.body, fontSize: 17, lineHeight: 25, fontWeight: '700', flexShrink: 1 },
  target: { ...s.heading, fontSize: 24, lineHeight: 34, color: colors.ink },
  explanation: { gap: 6, minWidth: 0 },
});
