import { Pressable, ScrollView, Text, View } from 'react-native';
import type { LessonTopic } from '@smartlingo/domain';
import { Icon } from './Icon';
import { colors, styles as s } from './theme';
import { topicDesign } from './topicDesign';

type Props = { topics: LessonTopic[]; selected: string | null; onSelect: (name: string | null) => void; compact: boolean };

export function TopicSidebar({ topics, selected, onSelect, compact }: Props) {
  return <View testID="topic-navigation" role="navigation" accessibilityLabel="Topics"
    style={[{ flexShrink: 0, backgroundColor: colors.card, borderColor: colors.line },
      compact ? { borderBottomWidth: 1 } : { width: 272, borderRightWidth: 1, minHeight: 0 }]}>
    {!compact && <View style={[s.row, { paddingHorizontal: 28, paddingTop: 28, paddingBottom: 16, justifyContent: 'space-between' }]}>
      <Text accessibilityRole="header" style={[s.eyebrow, { color: colors.muted }]}>Topics</Text>
      <Text style={[s.muted, { fontWeight: '600', fontSize: 13 }]}>{topics.length}</Text>
    </View>}
    <ScrollView horizontal={compact} showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled"
      contentContainerStyle={compact ? { paddingHorizontal: 14, gap: 8, paddingVertical: 6 } : { paddingHorizontal: 14, gap: 3, paddingBottom: 28 }}>
      {[null, ...topics].map(topic => {
        const name = topic?.name ?? null;
        const active = selected === name;
        const color = active ? colors.ink : '#505A57';
        return <Pressable key={name ?? 'all'} accessibilityRole="button" accessibilityLabel={topic ? `Topic ${name}` : 'All topics'}
          aria-selected={active} onPress={() => onSelect(name)}
          style={({ pressed }) => [{ flexDirection: 'row', alignItems: 'center', gap: compact ? 7 : 13,
            borderRadius: 10, paddingHorizontal: 13, paddingVertical: 10, minHeight: compact ? 44 : 46,
            backgroundColor: active ? colors.cream : pressed ? colors.sand : compact ? colors.paper : 'transparent' }]}>
          <Icon name={topic ? topicDesign(topic).icon : 'grid'} size={compact ? 17 : 19} color={color} />
          <Text style={{ color, fontSize: compact ? 14 : 14.5, lineHeight: 20, fontWeight: active ? '700' : '500', flexShrink: compact ? 0 : 1 }}>
            {name ?? 'All topics'}
          </Text>
        </Pressable>;
      })}
    </ScrollView>
  </View>;
}
