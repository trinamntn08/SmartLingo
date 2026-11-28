import { Text, View } from 'react-native';
import { lessonProgress, type LearningEvent, type Lesson } from '@smartlingo/domain';
import { selectSuggestedLesson } from './selectSuggestedLesson';
import { Badge, Button } from './controls';
import { styles as s } from './theme';
import { WordIllustration } from './WordIllustration';

export function Today({ lessons, events, topicCount, onOpen, onExplore }: {
  lessons: readonly Lesson[];
  events: LearningEvent[];
  topicCount: number;
  onOpen: (lesson: Lesson) => void;
  onExplore: () => void;
}) {
  const suggested = selectSuggestedLesson(lessons, events);
  if (!suggested) return <View style={s.card}>
    <Text style={s.heading}>No topics available.</Text>
    <Button onPress={onExplore}>Explore lessons</Button>
  </View>;

  const progress = lessonProgress(suggested, events);
  const started = events.some(event => event.lessonId === suggested.id && event.revision === suggested.revision);
  const startLabel = suggested.id.startsWith('fr.greetings.') ? 'Start greetings practice →'
    : suggested.id === 'fr.restaurant.customer' ? 'Start restaurant practice →' : 'Start lesson →';
  const actionLabel = progress.completed ? 'Revisit your lesson →' : started ? 'Continue your lesson →' : startLabel;

  return <View style={{ gap: 32 }}>
    <View style={s.split}>
      <View style={[s.column, { justifyContent: 'center', paddingVertical: 18 }]}>
        <Text style={s.eyebrow}>Small steps. Real conversations.</Text>
        <Text accessibilityRole="header" style={[s.hero, { fontSize: 52, lineHeight: 57 }]}>A little French.{ '\n' }A little more{ '\n' }at home.</Text>
        <Text style={[s.body, { maxWidth: 430 }]}>Explore {topicCount} everyday topics, with short A1–A2 lessons and useful vocabulary.</Text>
        <View style={s.row}>
          <Button primary onPress={() => onOpen(suggested)}>{actionLabel}</Button>
          <Button onPress={onExplore}>Explore lessons</Button>
        </View>
      </View>
      <View style={[s.card, s.column, { backgroundColor: '#E8ECD9', padding: 28 }]}>
        <View style={s.row}><Badge>YOUR NEXT EVERYDAY MOMENT</Badge><Badge>{suggested.level}</Badge></View>
        <WordIllustration entry={suggested.vocabulary[1]} size={290} />
        <Text style={s.heading}>{suggested.subtitle}</Text>
        <Text style={s.body}>{suggested.outcome}</Text>
        <View style={s.row}>
          <Badge>{suggested.role}</Badge>
          <Text style={s.muted}>{suggested.durationMinutes} min · {suggested.vocabulary.length} useful words</Text>
        </View>
        <View style={s.divider} />
        <Text style={s.muted}>{progress.completed ? '✓ Session completed and saved' : `${progress.viewedIds.size} of ${suggested.vocabulary.length} words explored`} · {suggested.status === 'published' ? `Published revision ${suggested.revision}` : 'Draft preview'}</Text>
      </View>
    </View>
  </View>;
}
