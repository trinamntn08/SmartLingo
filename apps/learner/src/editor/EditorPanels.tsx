import { Children, type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, styles as s } from '../ui/theme';
import { Icon } from '../ui/Icon';

type EditorIcon = 'pen' | 'book' | 'chat' | 'lightbulb' | 'check' | 'layers';

export function SectionHeading({ title, description, icon }: { title: string; description?: string; icon: EditorIcon }) {
  return <View style={{ gap: 8 }}><View style={[s.row, { flexWrap: 'nowrap', alignItems: 'flex-start' }]}>
    <View style={editorStyles.iconTile}><Icon name={icon} size={20} color={colors.forest} /></View>
    <Text accessibilityRole="header" style={[s.heading, { flex: 1, paddingTop: 4 }]}>{title}</Text>
  </View>{description && <Text style={s.muted}>{description}</Text>}</View>;
}

export function FieldRow({ children }: { children: ReactNode }) {
  return <View style={editorStyles.fieldRow}>{Children.map(children, child => <View style={editorStyles.field}>{child}</View>)}</View>;
}

export function WorkflowSteps({ saved, previewed, reviewed }: { saved: boolean; previewed: boolean; reviewed: boolean }) {
  return <View style={editorStyles.steps}>{[
    { title: 'Save a draft', detail: 'Keep a revision', complete: saved },
    { title: 'Try the lesson', detail: 'Preview saved content', complete: previewed },
    { title: 'Review & publish', detail: 'Your approval comes first', complete: reviewed },
  ].map((step, index) => <View key={step.title} style={editorStyles.step}>
    <View style={[editorStyles.stepNumber, step.complete && { backgroundColor: colors.forest }]}>
      {step.complete ? <Icon name="check" size={16} color="#FFFFFF" /> : <Text style={{ color: colors.forest, fontWeight: '700' }}>{index + 1}</Text>}
    </View><View style={{ gap: 3, flex: 1, minWidth: 0 }}><Text style={editorStyles.stepTitle}>{step.title}</Text><Text style={s.muted}>{step.detail}</Text></View>
  </View>)}</View>;
}

export const editorStyles = StyleSheet.create({
  workspace: { flexDirection: 'row', alignItems: 'flex-start', gap: 24 },
  sidebar: { width: 280, minWidth: 0, gap: 16 },
  content: { flex: 1, minWidth: 0, gap: 24 },
  iconTile: { width: 36, height: 36, borderRadius: 10, backgroundColor: colors.mint, alignItems: 'center', justifyContent: 'center' },
  steps: { flexDirection: 'row', flexWrap: 'wrap', borderWidth: 1, borderColor: colors.line, backgroundColor: colors.card, borderRadius: 16, padding: 18, gap: 20 },
  step: { flexDirection: 'row', gap: 12, flexGrow: 1, flexShrink: 1, flexBasis: 210, alignItems: 'center' },
  stepNumber: { width: 32, height: 32, borderRadius: 16, backgroundColor: colors.mint, justifyContent: 'center', alignItems: 'center' },
  stepTitle: { fontSize: 14, fontWeight: '700', color: colors.ink },
  fieldRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 20 },
  field: { gap: 8, flexGrow: 1, flexShrink: 1, flexBasis: 250, minWidth: 0 },
  fieldLabel: { fontSize: 14, fontWeight: '600', lineHeight: 21, color: colors.ink },
  fieldInput: { fontSize: 16, borderRadius: 10, backgroundColor: '#FFFFFF', paddingVertical: 12 },
  itemHeader: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12, paddingBottom: 14, borderBottomWidth: 1, borderColor: colors.line },
});
