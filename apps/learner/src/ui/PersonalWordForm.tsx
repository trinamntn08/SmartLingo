import { useEffect, useRef, useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { notebookEntrySchema } from '@smartlingo/domain';
import { Button } from './controls';
import { Icon } from './Icon';
import { colors, styles as s } from './theme';
import type { LearningModel } from './useLearning';

export function PersonalWordForm({ model }: { model: LearningModel }) {
  const [open, setOpen] = useState(false);
  const [target, setTarget] = useState('');
  const [meaning, setMeaning] = useState('');
  const [example, setExample] = useState('');
  const [error, setError] = useState('');
  const [saved, setSaved] = useState('');
  const writing = useRef(false);
  const locked = model.busy || !!model.saveError;
  useEffect(() => { if (!model.busy) writing.current = false; }, [model.busy]);

  function clear() { setTarget(''); setMeaning(''); setExample(''); setError(''); setOpen(false); }
  function save() {
    if (writing.current || model.blocked) return;
    const id = `personal.${globalThis.crypto.randomUUID()}`;
    const parsed = notebookEntrySchema.safeParse({ id, sourceEntryId: id, target, meaning, example, updatedAt: new Date().toISOString() });
    if (!parsed.success) { setError('Add a French word or phrase and an English meaning. The example is optional.'); return; }
    writing.current = true; setError('');
    model.saveEntry(parsed.data, () => { writing.current = false; setSaved(parsed.data.target); clear(); });
  }

  return <View style={s.card} testID="personal-word-form">
    <View style={[s.row, { alignItems: 'center', justifyContent: 'space-between', gap: 18 }]}>
      <View style={{ flexGrow: 1, flexShrink: 1, flexBasis: 260, minWidth: 0, gap: 6 }}><View style={s.row}><Icon name="pen" size={20} color={colors.forest} /><Text accessibilityRole="header" style={s.heading}>Your own vocabulary</Text></View><Text style={s.muted}>Keep a word or phrase from everyday life, with your own meaning and example.</Text></View>
      {!open && <Button icon="plus" disabled={model.blocked} onPress={() => { setSaved(''); setOpen(true); }}>Add personal word</Button>}
    </View>
    {open && <View style={{ gap: 20, borderTopWidth: 1, borderTopColor: colors.line, paddingTop: 22 }}>
      <Text style={s.eyebrow}>Add to your notebook</Text>
      <View style={{ gap: 8 }}><Text style={s.body}>French word or phrase</Text><TextInput accessibilityLabel="New French word or phrase" placeholder="e.g. à tout à l’heure" value={target} onChangeText={setTarget} maxLength={300} editable={!locked} autoFocus style={s.input} /></View>
      <View style={{ gap: 8 }}><Text style={s.body}>English meaning</Text><TextInput accessibilityLabel="New English meaning" placeholder="What does it mean?" value={meaning} onChangeText={setMeaning} maxLength={500} editable={!locked} style={s.input} /></View>
      <View style={{ gap: 8 }}><Text style={s.body}>Example or personal note (optional)</Text><TextInput accessibilityLabel="New example or personal note" placeholder="A sentence or a reminder to make it yours" value={example} onChangeText={setExample} maxLength={1000} editable={!locked} multiline style={[s.input, { minHeight: 100, textAlignVertical: 'top' }]} /></View>
      {!!error && <View style={s.error}><Text accessibilityRole="alert" style={s.body}>{error}</Text></View>}
      <View style={s.row}><Button primary icon="check" disabled={model.blocked} onPress={save}>Save personal word</Button><Button disabled={locked} onPress={clear}>Cancel personal word</Button></View>
      {!!model.saveError && <Text style={s.muted}>Your form is kept. Use Retry save above to retry this same entry, or Dismiss and continue before editing it.</Text>}
    </View>}
    {!!saved && <View style={[s.notice, { backgroundColor: colors.mint }]}><Text accessibilityLiveRegion="polite" style={s.body}>Saved {saved} to your notebook.</Text></View>}
    <Text style={s.muted}>Personal entries stay in this browser and are included in learning backups. They do not change lesson content.</Text>
  </View>;
}
