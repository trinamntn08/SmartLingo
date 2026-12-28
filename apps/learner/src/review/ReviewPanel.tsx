import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { notebookLanguage, reviewStates, reviewIntervals, currentReviewEvents, type NotebookEntry, type ReviewEvent } from '@smartlingo/domain';
import { Button } from '../ui/controls';
import { Icon } from '../ui/Icon';
import { Disclosure } from '../ui/Disclosure';
import { colors, designTokens, styles as s } from '../ui/theme';
import { useRecognitionReview } from './useRecognitionReview';
import { JapaneseWordReading } from '../ui/JapaneseWordReading';
import { toolsStyles as t } from '../ui/learnerToolsStyles';

const ratingLabels: Record<ReviewEvent['rating'], string> = { again: 'Again', helped: 'Needed help', remembered: 'Remembered' };

export function ReviewPanel({ notebook, onWriteBlocked }: { notebook: NotebookEntry[]; onWriteBlocked?: (blocked: boolean) => void }) {
  const compact = useWindowDimensions().width < designTokens.layout.compactBreakpoint;
  const model = useRecognitionReview();
  useEffect(() => { onWriteBlocked?.(model.busy || !!model.saveError); }, [model.busy, model.saveError, onWriteBlocked]);
  useEffect(() => () => onWriteBlocked?.(false), [onWriteBlocked]);
  const states = model.loading || model.loadError ? [] : reviewStates(notebook.map(entry => entry.id), currentReviewEvents(notebook, model.events), model.today);
  const dueIds = states.filter(state => state.dueDate <= model.today).map(state => state.notebookId);
  const current = notebook.find(entry => entry.id === dueIds[0]);
  const nextDue = notebook.length && !dueIds.length && !model.loading && !model.loadError
    ? states.map(state => state.dueDate).sort()[0] : null;
  return <View style={[review.panel, compact && review.compactPanel]}>
    <View style={t.panelHeader}>
      <View style={[s.row, { flexShrink: 1, minWidth: 0, flexWrap: 'nowrap' }]}><View style={review.icon}><Icon name="layers" color={colors.primary} size={22} /></View><Text accessibilityRole="header" style={[t.sectionTitle, { flexShrink: 1 }]}>Recall practice</Text></View>
      {!!current && <Text style={review.due}>{dueIds.length} {dueIds.length === 1 ? 'card' : 'cards'} due</Text>}
    </View>
    {!notebook.length ? <Text style={s.body}>Save a word in a lesson or add one to your notebook to start practising.</Text>
      : model.loading ? <View style={s.row}><ActivityIndicator color={colors.ink} /><Text accessibilityLiveRegion="polite" style={s.body}>Loading review cards…</Text></View>
        : model.loadError ? <View style={s.error}><Text accessibilityRole="alert" style={s.body}>{model.loadError}</Text><Button onPress={() => void model.load()}>Retry loading review</Button></View>
          : <>
            {model.lastSaved && <View style={[s.notice, { backgroundColor: colors.green }]}><Text accessibilityLiveRegion="polite" style={s.muted}>Saved “{model.lastSaved.target}” as {ratingLabels[model.lastSaved.rating]}. Next review: {model.lastSaved.dueDate}.</Text></View>}
            {!!model.saveError && <View style={s.error}><Text accessibilityRole="alert" style={s.body}>{model.saveError}</Text><Text style={s.muted}>Retry to save this rating, or dismiss to reopen your saved review history.</Text><View style={s.row}><Button primary compact disabled={model.busy} onPress={model.retry}>Retry rating save</Button><Button compact disabled={model.busy} onPress={model.dismissSave}>Dismiss rating save</Button></View></View>}
            {model.busy && <Text accessibilityLiveRegion="polite" style={s.muted}>Saving your rating…</Text>}
            {current ? <RecognitionCard key={`${current.id}.${current.updatedAt}`} entry={current} disabled={model.busy || !!model.saveError} onRate={rating => model.rate(current, rating)} />
              : <View style={review.complete}><Icon name="check" size={26} color={colors.success} /><Text accessibilityRole="header" style={s.heading}>You’re up to date for today.</Text>{nextDue && <Text style={s.muted}>Next scheduled review: {nextDue}.</Text>}</View>}
          </>}
    <Disclosure title="How review works">
      <Text style={s.muted}>Think of the meaning before revealing it. Then choose Remembered, Needed help or Again.</Text>
      <Text style={s.muted}>Remembered words return after {reviewIntervals.join(', ')} days as you progress. Again and Needed help bring a word back tomorrow.</Text>
      <Text style={s.muted}>Editing a note resets its review schedule. Earlier ratings stay in your history and backup.</Text>
    </Disclosure>
  </View>;
}

function RecognitionCard({ entry, disabled, onRate }: {
  entry: NotebookEntry; disabled: boolean; onRate: (rating: ReviewEvent['rating']) => void;
}) {
  const japanese = notebookLanguage(entry) === 'ja-JP';
  const [revealed, setRevealed] = useState(false);
  return <View style={review.card}>
    <View style={review.prompt}>
      <Text style={t.detail}>{japanese ? 'Japanese' : 'French'} → meaning</Text>
      <View style={t.stack}>
        <Text accessibilityRole="header" style={[s.target, review.target]}>{entry.target}</Text>
        {revealed && japanese && <JapaneseWordReading target={entry.target} reading={entry.reading} />}
      </View>
      <View style={s.row}>
        <Button compact primary={!revealed} quiet={revealed} expanded={revealed} disabled={disabled} onPress={() => setRevealed(!revealed)}>{revealed ? 'Hide meaning' : 'Reveal meaning'}</Button>
      </View>
    </View>
    {revealed && <>
      <View style={review.meaning}>
        <Text style={t.label}>Your saved meaning</Text>
        <Text style={s.heading}>{entry.meaning}</Text>
        {!japanese && !!entry.reading && <Text style={s.body}>{entry.reading}</Text>}
        {!!entry.example && <Text style={s.body}>{entry.example}</Text>}
        {!!entry.exampleReading && <Text style={s.muted}>{entry.exampleReading}</Text>}
      </View>
      <Text style={t.label}>Did you recall the meaning before revealing it?</Text>
      <View style={s.row}>
        <Button compact icon="review" disabled={disabled} onPress={() => onRate('again')}>Again</Button>
        <Button compact disabled={disabled} onPress={() => onRate('helped')}>Needed help</Button>
        <Button compact primary icon="check" disabled={disabled} onPress={() => onRate('remembered')}>Remembered</Button>
      </View>
    </>}
  </View>;
}

const review = StyleSheet.create({
  panel: { padding: 20, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.line, borderRadius: designTokens.radius.lg, boxShadow: designTokens.shadow.card, gap: 20, minWidth: 0 },
  icon: { width: 40, height: 40, borderRadius: designTokens.radius.md, backgroundColor: colors.brandTint, alignItems: 'center', justifyContent: 'center' },
  complete: { padding: 20, borderRadius: designTokens.radius.md, backgroundColor: colors.green, gap: 12 },
  meaning: { padding: 16, borderRadius: designTokens.radius.md, backgroundColor: colors.soft, gap: 10, minWidth: 0 },
  compactPanel: { padding: 16 },
  card: { gap: 12 },
  due: { ...designTokens.typography.smallLabel, color: colors.primary },
  prompt: { backgroundColor: colors.brandTint, borderRadius: designTokens.radius.lg, padding: 20, paddingVertical: 28, gap: 20 },
  target: { flexShrink: 1, maxWidth: '100%' },
});
