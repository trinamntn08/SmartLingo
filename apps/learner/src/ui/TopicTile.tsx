import { Pressable, Text, View } from 'react-native';
import type { LessonTopic } from '@smartlingo/domain';
import { Icon } from './Icon';
import { colors, styles as s } from './theme';
import { levelLabel, topicDesign } from './topicDesign';

type Props = {
  topic: LessonTopic; onSelect: (name: string) => void; summary?: boolean; completed?: number;
};

export function TopicTile({ topic, onSelect, summary, completed = 0 }: Props) {
  const { icon, tint, ink } = topicDesign(topic);
  const levels = [...new Set(topic.lessons.map(lesson => levelLabel(lesson.level)))];
  const published = topic.lessons.filter(lesson => lesson.status === 'published').length;
  return <Pressable accessibilityRole="button" accessibilityLabel={`Explore ${topic.name} →`}
    onPress={() => onSelect(topic.name)}
    style={({ pressed }) => [s.card, { flexGrow: 1, flexShrink: 1, flexBasis: 262, gap: 12, padding: 20,
      backgroundColor: pressed ? colors.sand : colors.card }]}>
    <View style={[s.row, { justifyContent: 'space-between' }]}>
      <View style={{ width: 46, height: 46, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: tint }}>
        <Icon name={icon} color={ink} size={25} />
      </View>
      <Icon name="arrowRight" color={colors.muted} />
    </View>
    <View style={{ gap: 5 }}>
      <Text accessibilityRole="header" style={[s.heading, { fontSize: 19, lineHeight: 25 }]}>{topic.name}</Text>
      <Text style={s.muted}>{topic.vocabulary.length} words · {topic.lessons.length} {topic.lessons.length === 1 ? 'lesson' : 'lessons'}</Text>
    </View>
    {!summary && <>
      <Text style={[s.body, { fontSize: 15 }]}>{topic.vocabulary.slice(0, 3).map(entry => entry.target).join(' · ')}</Text>
      <View style={[s.row, { marginTop: 'auto', paddingTop: 12, borderTopColor: colors.line, borderTopWidth: 1, justifyContent: 'space-between' }]}>
        <Text style={[s.muted, { fontWeight: '700', color: colors.forest }]}>{levels.join(' · ')}</Text>
        <Text style={s.muted}>{published === topic.lessons.length ? 'Published' : published ? 'Includes drafts' : 'Draft'}</Text>
      </View>
    </>}
    {completed > 0 && <View style={{ gap: 6 }}>
      <Text style={[s.muted, { color: colors.forest }]}>{completed} of {topic.lessons.length} lessons completed</Text>
      <View style={s.progressTrack}><View style={[s.progressFill, { width: `${100 * completed / topic.lessons.length}%` }]} /></View>
    </View>}
  </Pressable>;
}
