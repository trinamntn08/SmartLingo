import { useState } from 'react';
import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import type { LessonTopic, TargetLanguage } from '@smartlingo/domain';
import { useNavigation } from '../app/WebNavigation';
import { routeHref, topicRouteKey } from '../app/routes';
import { Icon } from '../ui/Icon';
import { routePress } from '../ui/routePress';
import { colors, designTokens as tokens, styles as s } from '../ui/theme';
import { Button } from '../ui/controls';

interface TopicsProps {
  topics: LessonTopic[];
  language: TargetLanguage;
  disabled: boolean;
  onExplore: () => void;
}

export function TodayTopics({ topics, language, disabled, onExplore }: TopicsProps) {
  const compact = useWindowDimensions().width < 760;
  if (!topics.length) return null;
  return <View style={layout.section}>
    <View style={[s.row, layout.header]}>
      <Text accessibilityRole="header" aria-level={2} style={layout.title}>Explore topics</Text>
      <Button compact quiet trailingIcon="arrow-right" disabled={disabled}
        href={routeHref({ kind: 'topics', language })} onPress={onExplore}>View all</Button>
    </View>
    <View role="navigation" accessibilityLabel="Featured topics" style={[layout.group, !compact && layout.columns]}>
      {topics.slice(0, 3).map((topic, index) => <TopicLink key={topic.name}
        {...{ topic, index, language, disabled, compact }} />)}
    </View>
  </View>;
}

const symbols = [
  { icon: 'book', backgroundColor: colors.brandTint, color: colors.primary },
  { icon: 'layers', backgroundColor: colors.goldTint, color: '#895315' },
  { icon: 'folder', backgroundColor: '#E4EDFC', color: '#395D9B' },
] as const;

function TopicLink({ topic, index, language, disabled, compact }: {
  topic: LessonTopic; index: number; language: TargetLanguage; disabled: boolean; compact: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const { navigate } = useNavigation();
  const destination = { kind: 'topics', language, topic: topicRouteKey(topic.name) } as const;
  const symbol = symbols[index]!;
  return <Pressable accessibilityRole="link" accessibilityLabel={topic.name} disabled={disabled}
    {...routePress(disabled ? undefined : routeHref(destination), () => navigate(destination))}
    onHoverIn={() => setHovered(true)} onHoverOut={() => setHovered(false)}
    onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
    style={({ pressed }) => [s.card, layout.tile, compact ? layout.row : layout.column, (pressed || hovered) && layout.hover,
      focused && s.buttonFocus, disabled && layout.disabled]}>
    <View style={[layout.symbol, { backgroundColor: symbol.backgroundColor }]}><Icon name={symbol.icon} color={symbol.color} size={22} /></View>
    <View style={layout.copy}>
      <Text style={layout.name}>{topic.name}</Text>
      <Text style={layout.detail}>{topic.vocabulary.length} words · {topic.lessons.length} {topic.lessons.length === 1 ? 'lesson' : 'lessons'}</Text>
    </View>
    <View style={!compact && layout.corner}><Icon name="arrow-right" color={colors.primary} /></View>
  </Pressable>;
}

const layout = StyleSheet.create({
  section: { gap: 10 },
  header: { gap: 4, justifyContent: 'space-between' },
  title: { ...tokens.typography.sectionHeading, color: colors.ink },
  group: { gap: 12 },
  columns: { flexDirection: 'row', gap: 16 },
  tile: { padding: 18, gap: 12, minWidth: 0 },
  column: { flex: 1 },
  row: { flexDirection: 'row', alignItems: 'center', padding: 14 },
  corner: { position: 'absolute', top: 24, right: 20 },
  symbol: { width: 40, height: 40, borderRadius: tokens.radius.md, alignItems: 'center', justifyContent: 'center' },
  copy: { gap: 4, flexShrink: 1, flexGrow: 1, minWidth: 0 },
  name: { ...tokens.typography.compactHeading, fontSize: 19, lineHeight: 25, color: colors.ink },
  detail: { ...tokens.typography.caption, color: colors.muted },
  hover: { backgroundColor: colors.soft, borderColor: colors.brandBorder },
  disabled: { opacity: tokens.opacity.disabled },
});
