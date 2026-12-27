import { useEffect, useState } from 'react';
import { Platform, Pressable, Text, TextInput, View, useWindowDimensions } from 'react-native';
import { groupLessonTopics, lessonProgress, matchesLesson, matchesVocabulary, normalizeSearch,
  type CatalogueLevel, type Lesson } from '@smartlingo/domain';
import { Icon } from './Icon';
import { TopicTile } from './TopicTile';
import { levelLabel } from './topicDesign';
import { SectionLink } from './SectionLink';
import { Button } from './controls';
import { colors, styles as s } from './theme';
import type { LearningModel } from './useLearning';
import { VocabularyCard } from './VocabularyCard';

export function TopicCatalogue({ lessons, model, onOpen, practice, selectedTopic, onSelectTopic }: {
  lessons: Lesson[]; model: LearningModel; onOpen: (lesson: Lesson) => void; practice: boolean;
  selectedTopic: string | null; onSelectTopic: (name: string | null) => void;
}) {
  const compact = useWindowDimensions().width < 700;
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState<CatalogueLevel>('All');
  useEffect(() => { setQuery(''); setLevel('All'); }, [selectedTopic]);
  const topics = groupLessonTopics(lessons);
  const selected = topics.find(topic => topic.name === selectedTopic);
  const visibleTopics = topics.filter(topic => topic.lessons.some(lesson => matchesLesson(lesson, query, level)));
  const topicLessons = selected?.lessons.filter(lesson => matchesLesson(lesson, query, level)) ?? [];
  const topicQuery = selected && normalizeSearch(selected.name).includes(normalizeSearch(query));
  const words = groupLessonTopics(topicLessons).flatMap(topic => topic.vocabulary)
    .filter(entry => topicQuery || matchesVocabulary(entry, query));

  return <View nativeID="topic-catalogue" style={{ gap: compact ? 16 : 22, minWidth: 0 }}>
    {selected && <View style={[s.row, { justifyContent: 'space-between' }]}>
      <Button quiet icon="arrowLeft" label="Back to all topics" onPress={() => onSelectTopic(null)}>All topics</Button>
      {!!topicLessons.length && Platform.OS === 'web' && <SectionLink target="short-lessons" icon="down" title="Jump to lessons" />}
    </View>}
    <View style={{ gap: 6 }}>
      <Text accessibilityRole="header" style={[s.title, compact && { fontSize: 28, lineHeight: 34 }]}>{selected?.name ?? (practice ? 'Lesson practice' : 'Explore topics')}</Text>
      <Text style={s.muted}>{selected ? `${selected.vocabulary.length} words · ${selected.lessons.length} short lessons`
        : `${topics.length} everyday topics · ${lessons.some(lesson => lesson.level === 'foundation') ? 'Foundations, A1–A2' : 'A1–A2'}`}</Text>
    </View>
    <View style={[s.row, { gap: 14 }]}>
      <View style={{ flexGrow: 1, flexShrink: 1, flexBasis: 330, minWidth: 0, justifyContent: 'center' }}>
        <TextInput accessibilityLabel="Search lessons" placeholder={compact ? 'Search French or English' : 'Search topics or words in French or English'}
          value={query} onChangeText={setQuery} style={[s.input, { paddingHorizontal: 44, borderColor: '#828B85' }]} />
        <View pointerEvents="none" style={{ position: 'absolute', left: 14 }}><Icon name="search" color={colors.muted} /></View>
        {!!query && <Pressable accessibilityRole="button" accessibilityLabel="Clear search" onPress={() => setQuery('')}
          style={{ position: 'absolute', right: 2, width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="close" color={colors.muted} size={18} />
        </Pressable>}
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 3, backgroundColor: colors.sand, borderRadius: 12, padding: 3, maxWidth: '100%' }}>
        {(['All', 'foundation', 'A1', 'A2'] as const).map(value => <Pressable key={value} aria-selected={level === value}
          accessibilityRole="button" accessibilityLabel={value === 'All' ? 'All levels' : `${levelLabel(value)} level`}
          onPress={() => setLevel(value)} style={({ pressed }) => ({ justifyContent: 'center', alignItems: 'center', minHeight: 44,
            minWidth: 44, borderRadius: 10, paddingHorizontal: compact ? 8 : 16, opacity: pressed ? 0.75 : 1,
            backgroundColor: level === value ? colors.forest : 'transparent' })}>
          <Text style={[s.buttonText, { color: level === value ? colors.card : colors.ink, fontSize: compact ? 13 : 14 }]}>
            {value === 'All' ? 'All levels' : levelLabel(value)}
          </Text>
        </Pressable>)}
      </View>
    </View>
    {!selected ? <>
      {!topics.length ? <View style={s.card}><Text style={s.heading}>No topics available.</Text>
        <Text style={s.body}>Your lesson catalogue is empty. Try loading the published catalogue from Profile.</Text></View>
        : !visibleTopics.length && <EmptyResults onClear={() => { setQuery(''); setLevel('All'); }} />}
      <View style={[s.split, { gap: 16 }]}>{visibleTopics.map(topic =>
        <TopicTile key={topic.name} topic={topic} onSelect={onSelectTopic}
          completed={topic.lessons.filter(lesson => lessonProgress(lesson, model.events).completed).length} />
      )}</View>
    </> : <>
      <Text accessibilityRole="header" style={s.heading}>Vocabulary · {words.length}</Text>
      {!topicLessons.length ? <EmptyResults onClear={() => { setQuery(''); setLevel('All'); }} />
        : !words.length && <Text style={s.muted}>No word matches this search. The lesson matches its title or situation.</Text>}
      <View style={[s.split, { gap: 18 }]}>{words.map(entry =>
        <View key={`${selected.name}:${entry.id}`} style={{ flexGrow: 1, flexShrink: 1, flexBasis: 300, minWidth: 0 }}>
          <VocabularyCard entry={entry} model={model} />
        </View>)}</View>
      {!!topicLessons.length && <View nativeID="short-lessons" style={{ gap: 12 }}>
        <Text accessibilityRole="header" style={s.heading}>Short lessons</Text>
        <View style={{ borderWidth: 1, borderColor: colors.line, borderRadius: 16, backgroundColor: colors.card, overflow: 'hidden' }}>
          {topicLessons.map((lesson, index) => {
            const progress = lessonProgress(lesson, model.events);
            return <View key={lesson.id} style={{ padding: 18, gap: 10, borderTopWidth: index ? 1 : 0, borderColor: colors.line }}>
              <View style={[s.row, { justifyContent: 'space-between' }]}>
                <View style={{ flexGrow: 1, flexShrink: 1, flexBasis: 200, minWidth: 0, gap: 4 }}>
                  <Text style={[s.body, { fontWeight: '700' }]}>{lesson.subtitle}</Text>
                  <Text style={s.muted}>{levelLabel(lesson.level)} · {lesson.vocabulary.length} words · {lesson.durationMinutes} min · {lesson.status === 'published' ? 'Published' : 'Draft'}</Text>
                </View>
                <Button label={`Open ${lesson.subtitle}`} onPress={() => onOpen(lesson)}>
                  {progress.completed ? 'Revisit →' : progress.viewedIds.size ? 'Continue →' : 'Practise →'}
                </Button>
              </View>
              {(progress.completed || !!progress.viewedIds.size) && <Text style={s.muted}>
                {progress.completed ? 'Session saved' : `${progress.viewedIds.size} words explored`}</Text>}
            </View>;
          })}
        </View>
        {Platform.OS === 'web' && <View style={s.row}><SectionLink target="topic-catalogue" icon="book" title="Back to vocabulary" /></View>}
      </View>}
    </>}
  </View>;
}

function EmptyResults({ onClear }: { onClear: () => void }) {
  return <View style={s.card}><Text style={s.heading}>No matches.</Text><Text style={s.body}>Try a topic, French word or English meaning.</Text><Button onPress={onClear}>Clear search and filters</Button></View>;
}
