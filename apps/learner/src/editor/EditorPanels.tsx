import { Children, type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Icon, type IconName } from '../ui/Icon';
import { colors, designTokens, styles as s } from '../ui/theme';

export function EditorHeading({ title, icon }: { title: string; icon: IconName }) {
  return <View style={panels.heading}><View style={panels.icon}><Icon name={icon} size={20} color={colors.primary} /></View>
    <Text accessibilityRole="header" style={[s.heading, { flex: 1, minWidth: 0 }]}>{title}</Text>
  </View>;
}

export function FieldRow({ children }: { children: ReactNode }) {
  return <View style={panels.fields}>{Children.map(children, child => <View style={panels.field}>{child}</View>)}</View>;
}

export function EditorWorkflow({ saved, previewed, reviewed }: { saved: boolean; previewed: boolean; reviewed: boolean }) {
  const steps = [
    { title: 'Save a draft', detail: 'Keep a revision', complete: saved },
    { title: 'Try the lesson', detail: 'Preview saved content', complete: previewed },
    { title: 'Review & publish', detail: 'Approve the saved revision', complete: reviewed },
  ];
  return <View style={panels.workflow}>{steps.map((step, index) => <View key={step.title} style={panels.step}>
    <View style={[panels.number, step.complete && { backgroundColor: colors.primary }]}>
      {step.complete ? <Icon name="check" size={16} color={colors.onPrimary} /> : <Text style={[s.eyebrow, { color: colors.primary }]}>{index + 1}</Text>}
    </View><View style={{ flex: 1, minWidth: 0, gap: 2 }}><Text style={[s.body, designTokens.typography.label]}>{step.title}</Text><Text style={s.muted}>{step.detail}</Text></View>
  </View>)}</View>;
}

const panels = StyleSheet.create({
  heading: { flexDirection: 'row', gap: 12, alignItems: 'center', minWidth: 0 },
  icon: { width: 36, height: 36, flexShrink: 0, borderRadius: designTokens.radius.sm, backgroundColor: colors.brandTint, alignItems: 'center', justifyContent: 'center' },
  fields: { flexDirection: 'row', flexWrap: 'wrap', gap: 18, minWidth: 0 },
  field: { flexBasis: 250, flexGrow: 1, flexShrink: 1, minWidth: 0 },
  workflow: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.line, borderRadius: designTokens.radius.lg, padding: 18, flexDirection: 'row', flexWrap: 'wrap', gap: 18 },
  step: { flexDirection: 'row', gap: 12, alignItems: 'center', flexGrow: 1, flexShrink: 1, flexBasis: 240, minWidth: 0 },
  number: { width: 32, height: 32, flexShrink: 0, borderRadius: designTokens.radius.pill, backgroundColor: colors.brandTint, alignItems: 'center', justifyContent: 'center' },
});
