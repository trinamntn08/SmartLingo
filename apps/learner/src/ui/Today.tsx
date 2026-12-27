import { Image, Platform, Text, View, useWindowDimensions } from 'react-native';
import { currentReviewEvents, groupLessonTopics, lessonProgress, reviewStates, type Lesson } from '@smartlingo/domain';
import { useRecognitionReview } from '../review/useRecognitionReview';
import { Button } from './controls';
import { Icon, type IconName } from './Icon';
import { colors, styles as s } from './theme';
import { nextInTopic } from './lessonNavigation';
import { levelLabel } from './topicDesign';
import { TopicTile } from './TopicTile';
import type { LearningModel } from './useLearning';

type Props = {
  lessons: Lesson[]; model: LearningModel; onOpen: (lesson: Lesson) => void;
  onExplore: () => void; onReview: () => void; onTopic: (name: string) => void;
};

export function Today({ lessons, model, onOpen, onExplore, onReview, onTopic }: Props) {
  const width = useWindowDimensions().width;
  const compact = width < 700;
  const topics = groupLessonTopics(lessons);
  const twoColumns = (width >= 572 && width < 870) || (width >= 1050 && width < 1142);
  const latest = [...model.events].sort((a, b) => b.occurredAt.localeCompare(a.occurredAt)).find(event => lessons.some(lesson => lesson.id === event.lessonId));
  const suggested = lessons.find(lesson => lesson.id === latest?.lessonId) ?? lessons[0];
  const review = useRecognitionReview();
  const due = review.loading || review.loadError ? null : reviewStates(model.notebook.map(entry => entry.id),
    currentReviewEvents(model.notebook, review.events), review.today).filter(state => state.dueDate <= review.today).length;
  const sessions = model.events.filter(event => event.activity === 'completion' && event.result === 'completed').length;
  const date = new Date(`${review.today}T12:00:00`).toLocaleDateString('en-GB',
    { weekday: compact ? 'short' : 'long', month: compact ? 'short' : 'long', day: 'numeric' });
  return <View style={{ gap: compact ? 20 : 26 }}>
    <View style={[s.row, { justifyContent: 'space-between' }]}>
      <View style={[s.row, { gap: 12 }]}>
        <Text accessibilityRole="header" style={[s.title, compact && { fontSize: 28, lineHeight: 34 }]}>Bonjour !</Text>
        <Icon name="today" size={compact ? 25 : 31} color="#E7A517" />
      </View>
      <View style={[s.row, { gap: 8 }]}>
        {!compact && <Icon name="calendar" size={17} color={colors.muted} />}
        <Text style={[s.muted, { fontWeight: '500' }]}>{date}</Text>
      </View>
    </View>
    {suggested && <NextLesson lessons={lessons} lesson={suggested} model={model} onOpen={onOpen} />}
    {!model.loadError && <View style={{ gap: 12 }}>
      <View style={[s.row, { justifyContent: 'space-between' }]}>
        <Text accessibilityRole="header" style={s.heading}>Your progress</Text>
        <Button quiet trailingIcon="arrowRight" onPress={onReview}>{due ? 'Start review' : 'My notebook'}</Button>
      </View>
      <View style={[s.card, { paddingHorizontal: compact ? 4 : 12, paddingVertical: compact ? 14 : 22,
        flexDirection: 'row', alignItems: 'center', gap: 0 }]}>
        <Metric icon="lesson" tint={colors.mint} ink={colors.forest} value={sessions} label={compact ? 'Sessions' : 'Sessions completed'} compact={compact} />
        <View style={{ height: 42, width: 1, backgroundColor: colors.line }} />
        <Metric icon="bookmark" tint="#E4EDFC" ink="#395D9B" value={model.notebook.length} label="Words saved" compact={compact} />
        <View style={{ height: 42, width: 1, backgroundColor: colors.line }} />
        <Metric icon="layers" tint="#FBE8D9" ink="#A34C25" value={due} label="Reviews due" compact={compact} />
      </View>
    </View>}
    <View style={{ gap: 12 }}>
      <View style={[s.row, { justifyContent: 'space-between' }]}>
        <Text accessibilityRole="header" style={s.heading}>Explore topics</Text>
        <Button quiet trailingIcon="arrowRight" onPress={onExplore}>Explore lessons</Button>
      </View>
      <View style={[s.split, { gap: 16 }]}>{topics.slice(0, twoColumns ? 2 : 3).map(topic =>
        <TopicTile key={topic.name} topic={topic} summary onSelect={onTopic} />)}</View>
    </View>
  </View>;
}

function Metric({ icon, tint, ink, value, label, compact }: {
  icon: IconName; tint: string; ink: string; value: number | null; label: string; compact: boolean;
}) {
  return <View style={{ flex: 1, minWidth: 0, flexDirection: compact ? 'column' : 'row', alignItems: 'center',
    justifyContent: 'center', gap: compact ? 5 : 14 }}>
    <View style={{ width: compact ? 34 : 48, height: compact ? 34 : 48, alignItems: 'center', justifyContent: 'center', borderRadius: 24, backgroundColor: tint }}>
      <Icon name={icon} color={ink} size={compact ? 18 : 24} />
    </View>
    <View style={{ flexShrink: 1, alignItems: compact ? 'center' : 'flex-start' }}>
      <Text style={[s.heading, { fontSize: compact ? 21 : 25, lineHeight: 30 }]}>{value ?? '—'}</Text>
      <Text style={[s.muted, { fontSize: compact ? 12 : 14, fontWeight: '500', textAlign: 'center' }]}>{label}</Text>
    </View>
  </View>;
}

function NextLesson({ lessons, lesson, model, onOpen }: Pick<Props, 'model' | 'onOpen' | 'lessons'> & { lesson: Lesson }) {
  const width = useWindowDimensions().width;
  const compact = width < 700;
  const medium = width < 950 || (width >= 1050 && width < 1210);
  const progress = lessonProgress(lesson, model.events);
  const next = nextInTopic(lesson, lessons, model.events);
  const started = model.events.some(event => event.lessonId === lesson.id && event.revision === lesson.revision);
  const action = progress.completed ? 'Revisit your lesson' : started ? 'Continue your lesson'
    : lesson.id.startsWith('fr.greetings.') ? 'Start greetings practice' : lesson.id === 'fr.restaurant.customer' ? 'Start restaurant practice' : 'Start lesson';
  return <View style={{ overflow: 'hidden', borderRadius: 20, backgroundColor: '#FFF0CE', minHeight: compact ? 0 : medium ? 290 : 340 }}>
    {Platform.OS === 'web' ?
      <img alt="" src="/paris-cafe.webp" style={compact
        ? { width: '100%', height: width < 360 ? 129 : 154, objectFit: 'cover', objectPosition: 'center 8%', maskImage: 'linear-gradient(black 74%,transparent)' }
        : { position: 'absolute', right: 0, top: 0, height: '100%', width: '55%', objectFit: 'cover',
          objectPosition: 'center 14%', maskImage: 'linear-gradient(to right,transparent,black 28%)' }} />
      : <Image accessible={false} source={{ uri: '/paris-cafe.webp' }} style={{ height: 150 }} />}
    <View style={{ width: compact ? '100%' : '57%', flexGrow: 1, padding: compact ? 20 : medium ? 26 : 36,
      paddingTop: compact ? 0 : undefined, gap: compact ? 11 : 17, justifyContent: 'center', alignItems: 'flex-start' }}>
      <View style={[s.row, { gap: 7 }]}>
        <Icon name="book" color={colors.forest} size={17} />
        <Text style={s.eyebrow}>{progress.completed ? 'Last lesson' : started ? 'Continue learning' : 'Today’s lesson'}</Text>
        <Text style={[s.muted, { fontSize: 12, color: '#676048' }]}>· {lesson.status === 'published' ? `Published revision ${lesson.revision}` : 'Draft preview'}</Text>
      </View>
      <View style={{ gap: 9 }}>
        <Text accessibilityRole="header" style={[s.hero, medium && { fontSize: 32, lineHeight: 37 }, compact && { fontSize: 27, lineHeight: 33 }]}>{lesson.subtitle}</Text>
        <Text style={[s.body, { maxWidth: 450, color: '#474939' }]}>{lesson.outcome}</Text>
      </View>
      <View style={[s.row, { columnGap: 16, rowGap: 6 }]}>
        <View style={[s.row, { gap: 6 }]}><Icon name="level" size={17} /><Text style={[s.muted, { color: colors.ink, fontWeight: '600' }]}>{levelLabel(lesson.level)}</Text></View>
        <View style={[s.row, { gap: 6 }]}><Icon name="clock" size={16} /><Text style={[s.muted, { color: colors.ink, fontWeight: '500' }]}>{lesson.durationMinutes} min · {lesson.vocabulary.length} useful words</Text></View>
        {lesson.status === 'published' && <Text style={s.muted}>{lesson.role}</Text>}
      </View>
      {started && <Text style={[s.muted, { color: colors.forest, fontWeight: '600' }]}>{progress.completed ? '✓ Session completed and saved' : `${progress.viewedIds.size} of ${lesson.vocabulary.length} words explored`}</Text>}
      <View style={{ marginTop: 4, maxWidth: '100%', alignSelf: compact ? 'stretch' : 'flex-start', gap: 8 }}>
        {next && <Button primary trailingIcon="arrowRight" onPress={() => onOpen(next)}>Next lesson · {next.subtitle}</Button>}
        <Button primary={!next} quiet={!!next} trailingIcon="arrowRight" onPress={() => onOpen(lesson)}>{action}</Button>
      </View>
    </View>
  </View>;
}
