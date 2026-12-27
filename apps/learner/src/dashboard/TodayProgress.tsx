import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { currentReviewEvents, reviewStates, type NotebookEntry, type TargetLanguage } from '@smartlingo/domain';
import { useNavigation } from '../app/WebNavigation';
import { routeHref } from '../app/routes';
import { useRecognitionReview } from '../review/useRecognitionReview';
import { Icon, type IconName } from '../ui/Icon';
import { Button } from '../ui/controls';
import { colors, designTokens as tokens, styles as s } from '../ui/theme';

interface ProgressProps {
  language: TargetLanguage;
  notebook: NotebookEntry[];
  completed: number | null;
  disabled: boolean;
}

export function TodayProgress({ language, notebook, completed, disabled }: ProgressProps) {
  const review = useRecognitionReview();
  const { navigate } = useNavigation();
  const compact = useWindowDimensions().width < 700;
  const due = review.loading || review.loadError ? null : reviewStates(notebook.map(entry => entry.id),
    currentReviewEvents(notebook, review.events), review.today).filter(state => state.dueDate <= review.today).length;
  const destination = { kind: 'review', language, view: due ? 'practice' : 'notebook' } as const;

  return <View testID="today-progress" style={progress.section}>
    <View style={[s.row, progress.head]}>
      <Text accessibilityRole="header" aria-level={2} style={progress.heading}>Your progress</Text>
      {!!notebook.length && !review.loading && <Button compact quiet trailingIcon="arrow-right" disabled={disabled}
        href={routeHref(destination)} onPress={() => navigate(destination)}>{due ? 'Start review' : 'My notebook'}</Button>}
    </View>
    <View style={[s.card, progress.strip, compact && progress.narrow]}>
      <Metric icon="book" tint={colors.brandTint} color={colors.primary} value={completed} label="Lessons finished" compact={compact} />
      <View style={progress.divider} />
      <Metric icon="bookmark" tint="#E4EDFC" color="#395D9B" value={notebook.length} label="Words saved" compact={compact} />
      <View style={progress.divider} />
      <Metric icon="layers" tint={colors.goldTint} color="#895315" value={due} label="Reviews due" compact={compact} />
    </View>
    {!!review.loadError && <Text style={s.muted}>Review counts are unavailable. Open your notebook to retry.</Text>}
  </View>;
}

function Metric({ icon, tint, color, value, label, compact }: {
  icon: IconName; tint: string; color: string; value: number | null; label: string; compact: boolean;
}) {
  return <View style={[progress.metric, compact && progress.vertical]}>
    <View style={[progress.symbol, compact && progress.smallSymbol, { backgroundColor: tint }]}>
      <Icon name={icon} color={color} size={compact ? 17 : 22} />
    </View>
    <View style={[progress.text, compact && progress.center]}>
      <Text style={progress.number}>{value ?? '—'}</Text>
      <Text style={[progress.label, compact && progress.shortLabel]}>{label}</Text>
    </View>
  </View>;
}

const progress = StyleSheet.create({
  section: { gap: 10, paddingTop: 6 },
  head: { justifyContent: 'space-between', gap: 4 },
  heading: { ...tokens.typography.sectionHeading, color: colors.ink },
  strip: { flexDirection: 'row', gap: 0, paddingVertical: 18, paddingHorizontal: 8 },
  narrow: { paddingVertical: 12, paddingHorizontal: 0 },
  divider: { width: 1, backgroundColor: colors.line, marginVertical: 6 },
  metric: { flex: 1, minWidth: 0, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 12 },
  vertical: { flexDirection: 'column', justifyContent: 'flex-start', gap: 4 },
  symbol: { width: 46, height: 46, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  smallSymbol: { width: 32, height: 32 },
  text: { flexShrink: 1, minWidth: 0 },
  center: { alignItems: 'center' },
  number: { ...tokens.typography.heading, fontVariant: ['tabular-nums'], color: colors.ink },
  label: { ...tokens.typography.caption, color: colors.muted },
  shortLabel: { textAlign: 'center', fontSize: 13, lineHeight: 18 },
});
