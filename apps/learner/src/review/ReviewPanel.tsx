import { useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { reviewStates, reviewIntervals, currentReviewEvents, type NotebookEntry, type ReviewEvent } from '@smartlingo/domain';
import { Badge, Button } from '../ui/controls';
import { Icon } from '../ui/Icon';
import { colors, styles as s } from '../ui/theme';
import { useRecognitionReview } from './useRecognitionReview';

const ratingLabels: Record<ReviewEvent['rating'], string> = { again: 'Again', helped: 'Needed help', remembered: 'Remembered' };

export function ReviewPanel({ notebook }: { notebook: NotebookEntry[] }) {
  const model = useRecognitionReview();
  const [details, setDetails] = useState(false);
  const states = model.loading || model.loadError ? [] : reviewStates(notebook.map(entry => entry.id), currentReviewEvents(notebook, model.events), model.today);
  const dueIds = states.filter(state => state.dueDate <= model.today).map(state => state.notebookId);
  const current = notebook.find(entry => entry.id === dueIds[0]);
  const nextDue = notebook.length && !dueIds.length && !model.loading && !model.loadError
    ? states.map(state => state.dueDate).sort()[0] : null;
  return <View style={[s.card, { gap: 24 }]}>
    <View style={[s.row, { alignItems: 'flex-start', gap: 14 }]}>
      <View style={{ width: 44, height: 44, borderRadius: 12, backgroundColor: colors.mint, alignItems: 'center', justifyContent: 'center' }}><Icon name="layers" color={colors.forest} size={22} /></View>
      <View style={{ flex: 1, minWidth: 0, gap: 6 }}><Text accessibilityRole="header" style={s.heading}>Flashcards</Text><Text style={s.muted}>Recall the meaning, then check your answer and rate how it went.</Text></View>
    </View>
    {!notebook.length ? <View style={[s.notice, { backgroundColor: colors.paper }]}><Text style={s.heading}>Your first review starts with a saved word.</Text><Text style={s.body}>Open a lesson and save a useful word or phrase. It will be ready to review here.</Text></View>
      : model.loading ? <View style={[s.row, { paddingVertical: 24 }]}><ActivityIndicator color={colors.forest} /><Text accessibilityLiveRegion="polite" style={s.body}>Opening your review cards…</Text></View>
        : model.loadError ? <View style={s.error}><Text accessibilityRole="alert" style={s.body}>{model.loadError}</Text><Button icon="refresh" onPress={() => void model.load()}>Retry loading review</Button></View>
          : <>
            {model.lastSaved && <View style={[s.notice, { backgroundColor: colors.mint }]}><Text accessibilityLiveRegion="polite" style={s.body}>Saved “{model.lastSaved.target}” as {ratingLabels[model.lastSaved.rating]}. Next review: {model.lastSaved.dueDate}.</Text></View>}
            {!!model.saveError && <View style={s.error}><Text accessibilityRole="alert" style={s.body}>{model.saveError}</Text><Text style={s.muted}>This rating has not been confirmed as saved. Retry keeps the same rating and timestamp, without counting it twice.</Text><Button primary icon="refresh" disabled={model.busy} onPress={model.retry}>Retry rating save</Button></View>}
            {model.busy && <Text accessibilityLiveRegion="polite" style={s.muted}>Saving your rating…</Text>}
            {current ? <RecognitionCard key={`${current.id}.${current.updatedAt}`} entry={current} remaining={dueIds.length} disabled={model.busy || !!model.saveError} onRate={rating => model.rate(current, rating)} />
              : <View style={[s.notice, { backgroundColor: colors.mint, paddingVertical: 28, gap: 12 }]}><Icon name="check" size={28} color={colors.forest} /><Text accessibilityRole="header" style={s.heading}>You’re up to date for today.</Text><Text style={s.body}>There’s nothing else due. You can explore a lesson or revisit your notebook whenever you like.</Text>{nextDue && <Text style={s.muted}>Next scheduled review: {nextDue}.</Text>}</View>}
          </>}
    <View style={{ gap: 14 }}>
      <View style={s.divider} />
      <View style={[s.row, { justifyContent: 'space-between' }]}><Text style={[s.muted, { flexBasis: 240, flexGrow: 1, flexShrink: 1, minWidth: 0 }]}>Your ratings set the next review date.</Text><Button quiet onPress={() => setDetails(!details)}>{details ? 'Hide review details' : 'How review works'}</Button></View>
      {details && <View style={{ gap: 12 }}><Text style={s.muted}>These are manual recognition ratings, not a proficiency assessment. “Remembered” means you recalled the meaning before checking; “Needed help” records supported recall; “Again” means it didn’t come back yet. Revealing a meaning doesn’t choose a rating for you.</Text>
        <Text style={s.muted}>Review intervals are {reviewIntervals.join(' / ')} days. Remembered items move gradually farther apart, at most once per study day. Again or Needed help brings the next review to tomorrow. There are no streaks or penalties for taking a break.</Text>
        <Text style={s.muted}>Editing a saved note starts fresh recognition practice for that revision. Earlier ratings stay in your history and backup.</Text></View>}
    </View>
  </View>;
}

function RecognitionCard({ entry, remaining, disabled, onRate }: {
  entry: NotebookEntry; remaining: number; disabled: boolean; onRate: (rating: ReviewEvent['rating']) => void;
}) {
  const [revealed, setRevealed] = useState(false);
  return <View style={{ gap: 20 }}>
    <View style={[s.row, { justifyContent: 'space-between' }]}><Badge>{remaining} {remaining === 1 ? 'card' : 'cards'} due</Badge><Text style={s.muted}>French → meaning</Text></View>
    <View style={{ padding: 28, paddingVertical: 40, backgroundColor: colors.mint, borderRadius: 16, alignItems: 'center', gap: 18 }}><Text style={s.eyebrow}>What does this mean?</Text><Text accessibilityRole="header" style={[s.title, { textAlign: 'center' }]}>{entry.target}</Text><Text style={[s.muted, { textAlign: 'center' }]}>Try recalling the meaning before you check.</Text></View>
    <View style={{ alignItems: 'center' }}><Button primary={!revealed} disabled={disabled} onPress={() => setRevealed(!revealed)}>{revealed ? 'Hide meaning' : 'Reveal meaning'}</Button></View>
    {revealed && <><View style={[s.notice, { backgroundColor: colors.paper, gap: 12 }]}><Text style={s.eyebrow}>Your saved meaning</Text><Text style={s.heading}>{entry.meaning}</Text>{!!entry.example && <Text style={s.body}>{entry.example}</Text>}</View>
      <Text style={s.body}>Thinking back to before you revealed the meaning, how did it go?</Text>
      <View style={s.row}><Button icon="refresh" disabled={disabled} onPress={() => onRate('again')}>Again</Button><Button icon="lightbulb" disabled={disabled} onPress={() => onRate('helped')}>Needed help</Button><Button primary icon="check" disabled={disabled} onPress={() => onRate('remembered')}>Remembered</Button></View>
    </>}
  </View>;
}
