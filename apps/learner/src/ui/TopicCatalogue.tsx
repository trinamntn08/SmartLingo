import { useEffect, useState } from 'react';
import { Platform, Text, TextInput, useWindowDimensions, View } from 'react-native';
import { lessonCategory } from '@smartlingo/content';
import { ReadingToggle } from './CourseControls';
import { courseLevels, courseProgress, stageLabel, type Course, groupLessonTopics, lessonProgress, matchesLesson, matchesVocabulary, normalizeSearch,
  type CatalogueLevel, type Lesson } from '@smartlingo/domain';
import { Badge, Button } from './controls';
import { colors, styles as s } from './theme';
import type { LearningModel } from './useLearning';
import { VocabularyCard } from './VocabularyCard';

export function TopicCatalogue({ course, lessons, model, onOpen, practice, selectedTopic, onSelectTopic }: {
  course: Course; lessons: Lesson[]; model: LearningModel; onOpen: (lesson: Lesson) => void; practice: boolean;
  selectedTopic: string | null; onSelectTopic: (name: string | null) => void;
}) {
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState<CatalogueLevel>('All');
  const [category, setCategory] = useState('');
  const [newOnly, setNewOnly] = useState(false);
  const compact = useWindowDimensions().width < 600;
  const [limit, setLimit] = useState(24);
  function clear() { setQuery(''); setLevel('All'); setCategory(''); setNewOnly(false); }
  useEffect(clear, [selectedTopic]);
  useEffect(() => setLimit(24), [query, level, category, newOnly]);
  const japanese = course === 'ja-JP';
  const levels = courseLevels(course);
  const categories = [...new Set(lessons.map(lessonCategory))].sort();
  const { completed } = courseProgress(lessons, model.events);
  const topics = groupLessonTopics(lessons);
  const selected = topics.find(topic => topic.name === selectedTopic);
  const visibleTopics = topics.filter(topic => topic.lessons.some(lesson =>
    (!newOnly || lesson.exercises) && (!category || lessonCategory(lesson) === category) && matchesLesson(lesson, query, level)));
  const topicLessons = selected?.lessons.filter(lesson => matchesLesson(lesson, query, level)) ?? [];
  const topicQuery = selected && normalizeSearch(selected.name).includes(normalizeSearch(query));
  const words = groupLessonTopics(topicLessons).flatMap(topic => topic.vocabulary)
    .filter(entry => topicQuery || matchesVocabulary(entry, query));

  return <View style={{ gap: 20, minWidth: 0 }}>
    {selected && <View style={s.row}><Button onPress={() => onSelectTopic(null)}>← All topics</Button></View>}
    <View style={{ gap: 6 }}>
      <Text accessibilityRole="header" style={s.title}>{selected?.name ?? (practice ? 'Choose your practice.' : 'Explore topics')}</Text>
      <Text style={s.muted}>{selected ? `${selected.vocabulary.length} words · ${selected.lessons.length} short lesson${selected.lessons.length === 1 ? '' : 's'}`
        : `${topics.length} everyday topics · ${japanese ? 'Japanese · N5–N1' : 'French · A1–C1'}`}</Text>
    </View>
    <View style={[s.row, { alignItems: 'stretch' }]}>
      <TextInput accessibilityLabel="Search lessons" placeholder={japanese ? 'Topic, English, kana or romaji' : 'Topic, French or English'}
        value={query} onChangeText={setQuery} style={[s.input, { flexBasis: 240, flexGrow: 1, minWidth: 0 }]} clearButtonMode="while-editing" />
      {!selected && (Platform.OS === 'web' ?
        <select aria-label="Topic category" value={category} onChange={event => setCategory(event.target.value)}
          style={{ ...s.input, minWidth: 175, fontFamily: 'system-ui, sans-serif', borderStyle: 'solid' }}>
          <option value="">All categories</option>
          {categories.map(name => <option key={name}>{name}</option>)}
        </select> :
        <View style={s.row}>{['', ...categories].map(name =>
          <Button key={name} onPress={() => setCategory(name)} selected={category === name}>{name || 'All categories'}</Button>)}</View>)}
      {!selected && !japanese && <Button selected={newOnly} onPress={() => setNewOnly(!newOnly)}>New topics</Button>}
    </View>
    {(!selected || selected.lessons.length > 1 || !selected.lessons[0].exercises) && <View style={{ gap: 10 }}>
      <View style={[s.row, { gap: compact ? 6 : 8 }]}>{(['All', ...levels] as const).map(value => <Button compact={compact} key={value} selected={level === value}
        label={value === 'All' ? 'All levels' : value === 'foundation' ? 'Foundations level' : `${value} level`}
        onPress={() => setLevel(value)}>{value === 'All' ? 'All levels' : value === 'foundation' ? 'Absolute Beginner' : value}</Button>)}</View>
      <Text style={s.muted} accessibilityLiveRegion="polite">
        {level === 'All' ? 'Six stages from Absolute Beginner to Advanced' : stageLabel(level, course)}
        {!selected && ` · ${visibleTopics.length} topic${visibleTopics.length === 1 ? '' : 's'} · ${completed.size}/${lessons.length} lessons complete`}
      </Text>
    </View>}
    {selected && japanese && <ReadingToggle />}
    {selected?.lessons.length === 1 && selected.lessons[0].exercises && <View style={s.row}>
      <Badge>{stageLabel(selected.lessons[0].level, course)}</Badge>
      <Text style={s.muted}>{selected.lessons[0].subtitle}</Text>
    </View>}
    {!selected ? <>
      {!topics.length ? <View style={s.card}><Text style={s.heading}>No topics available.</Text>
        <Text style={s.body}>Your lesson catalogue is empty. Try loading the published catalogue from Profile.</Text></View>
        : !visibleTopics.length && <EmptyResults onClear={clear} />}
      <View style={s.split}>{visibleTopics.slice(0, limit).map(topic => {
        const done = topic.lessons.filter(item => completed.has(item.id)).length;
        return <View key={topic.name} style={[s.card, s.column, { gap: 14, flexBasis: 270, padding: 20 }]}>
          <Text style={s.eyebrow}>{lessonCategory(topic.lessons[0])}</Text>
          <Text accessibilityRole="header" style={s.heading}>{topic.name}</Text>
          <Text style={s.body}>{topic.vocabulary.length} words · {topic.lessons.length} lesson{topic.lessons.length === 1 ? '' : 's'}</Text>
          <Text style={s.muted}>{topic.vocabulary.slice(0, 3).map(entry => entry.target).join(' · ')}</Text>
          <View style={s.row}><Badge>{[...new Set(topic.lessons.map(lesson => lesson.level === 'foundation' ? 'Absolute Beginner' : lesson.level))].join(' · ')}</Badge>
            <Text style={s.muted}>{done ? `✓ ${done}/${topic.lessons.length} complete · ` : ''}{topic.lessons.every(lesson => lesson.status === 'published') ? 'Published' : topic.lessons.some(lesson => lesson.status === 'published') ? 'Includes drafts' : 'Draft'}</Text></View>
          <View style={{ marginTop: 'auto' }}><Button primary onPress={() => onSelectTopic(topic.name)}>Explore {topic.name} →</Button></View>
        </View>;
      })}</View>
      {visibleTopics.length > limit && <Button onPress={() => setLimit(limit + 24)}>Show more topics · {visibleTopics.length - limit} remaining</Button>}
    </> : <>
      <Text accessibilityRole="header" style={s.heading}>Vocabulary · {words.length}</Text>
      {!topicLessons.length ? <EmptyResults onClear={clear} />
        : !words.length && <Text style={s.muted}>No word matches this search. The lesson matches its title or situation.</Text>}
      <View style={[s.split, { gap: 18 }]}>{words.map(entry =>
        <View key={`${selected.name}:${entry.id}`} style={{ flexGrow: 1, flexShrink: 1, flexBasis: 300, minWidth: 0 }}>
          <VocabularyCard entry={entry} model={model} />
        </View>)}</View>
      {!!topicLessons.length && <View style={{ gap: 12 }}>
        {selected.lessons.length > 1 && <Text accessibilityRole="header" style={s.heading}>Short lessons</Text>}
        <View style={{ borderWidth: 1, borderColor: colors.line, borderRadius: 16, backgroundColor: colors.card, overflow: 'hidden' }}>
          {topicLessons.map((lesson, index) => {
            const progress = lessonProgress(lesson, model.events);
            return <View key={lesson.id} style={{ padding: 14, gap: 8, borderTopWidth: index ? 1 : 0, borderColor: colors.line }}>
              <View style={[s.row, { justifyContent: 'space-between' }]}>
                <View style={{ flexGrow: 1, flexShrink: 1, flexBasis: 200, minWidth: 0, gap: 4 }}>
                  <Text style={[s.body, { fontWeight: '700' }]}>{lesson.subtitle}</Text>
                  <Text style={s.muted}>{stageLabel(lesson.level, course)} · {lesson.vocabulary.length} words · {lesson.durationMinutes} min · {lesson.status === 'published' ? 'Published' : 'Draft'}</Text>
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
      </View>}
    </>}
  </View>;
}

function EmptyResults({ onClear }: { onClear: () => void }) {
  return <View style={s.card}><Text style={s.heading}>No matches.</Text><Text style={s.body}>Try a different topic, word or meaning.</Text><Button onPress={onClear}>Clear search and filters</Button></View>;
}
