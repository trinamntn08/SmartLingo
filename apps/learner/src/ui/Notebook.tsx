import { useState } from 'react';
import { Text, TextInput, View, useWindowDimensions } from 'react-native';
import { normalizeSearch, notebookEntrySchema, type NotebookEntry } from '@smartlingo/domain';
import { Button, Speak } from './controls';
import { Icon } from './Icon';
import { colors, styles as s } from './theme';
import type { LearningModel } from './useLearning';
import { ReviewPanel } from '../review/ReviewPanel';
import { PersonalWordForm } from './PersonalWordForm';

export function Notebook({ model, onExplore }: { model: LearningModel; onExplore: () => void }) {
  const compact = useWindowDimensions().width < 600;
  const [query, setQuery] = useState('');
  const normalized = normalizeSearch(query);
  const matches = new Set(model.notebook.filter(entry => normalizeSearch(`${entry.target} ${entry.meaning} ${entry.example}`).includes(normalized)).map(entry => entry.id));
  return <View style={{ gap: 28 }}>
    <View style={{ gap: 12 }}><Text accessibilityRole="header" style={[s.title, compact && { fontSize: 28, lineHeight: 34 }]}>Review & notebook</Text><Text style={[s.body, { maxWidth: 650 }]}>Practise recalling meanings or add something new to your notebook.</Text></View>
    <ReviewPanel notebook={model.notebook} />
    <View style={{ gap: 18 }}>
      <View style={[s.row, { justifyContent: 'space-between' }]}><View style={s.row}><Icon name="bookmark" color={colors.forest} size={22} /><Text accessibilityRole="header" style={s.heading}>Your notebook</Text></View><Text style={s.muted}>{model.notebook.length} saved {model.notebook.length === 1 ? 'entry' : 'entries'}</Text></View>
      <PersonalWordForm model={model} />
      {!!model.notebook.length && <View style={{ gap: 12 }}>
        <Text accessibilityRole="header" style={[s.eyebrow, { marginTop: 6 }]}>Find a saved word</Text>
        <View style={[s.row, { alignItems: 'stretch' }]}><View style={{ flex: 1, minWidth: 160 }}><TextInput accessibilityLabel="Search notebook" placeholder="Search French, English or a personal note" value={query} onChangeText={setQuery} style={s.input} /></View>{!!query && <Button onPress={() => setQuery('')}>Clear notebook search</Button>}</View>
        <Text accessibilityLiveRegion="polite" style={s.muted}>{matches.size} of {model.notebook.length} saved entries</Text>
        {!matches.size && <View style={[s.notice, { backgroundColor: colors.card }]}><Text style={s.body}>No saved words match. Try a different word or clear the search.</Text></View>}
      </View>}
      {!model.notebook.length ? <View style={[s.card, { paddingVertical: 32, alignItems: 'flex-start' }]}><View style={{ width: 48, height: 48, backgroundColor: colors.mint, borderRadius: 14, alignItems: 'center', justifyContent: 'center' }}><Icon name="book" color={colors.forest} size={24} /></View><Text style={s.heading}>A fresh page.</Text><Text style={s.body}>Your saved words will appear here. Add a personal word above, or save something useful from a lesson.</Text><Button primary onPress={onExplore}>Find a lesson →</Button></View>
        : <View testID="notebook-entries" style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-start', gap: 18 }}>{model.notebook.map(entry => <NotebookCard key={entry.id} entry={entry} model={model} visible={matches.has(entry.id)} />)}</View>}
    </View>
  </View>;
}

function NotebookCard({ entry, model, visible }: { entry: NotebookEntry; model: LearningModel; visible: boolean }) {
  const [editing, setEditing] = useState(false);
  const [target, setTarget] = useState(entry.target);
  const [meaning, setMeaning] = useState(entry.meaning);
  const [example, setExample] = useState(entry.example);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);
  const [voiceError, setVoiceError] = useState('');
  const locked = model.busy || !!model.saveError;
  function edit() { setTarget(entry.target); setMeaning(entry.meaning); setExample(entry.example); setError(''); setEditing(true); setSaved(false); }
  function save() {
    const result = notebookEntrySchema.safeParse({ ...entry, target, meaning, example, updatedAt: new Date().toISOString() });
    if (!result.success) { setError('Add a French word (up to 300 characters) and a meaning (up to 500). Examples can be up to 1,000 characters.'); return; }
    setError(''); model.saveEntry(result.data, () => { setEditing(false); setSaved(true); });
  }
  // Keep filtered cards mounted so a search never discards an unsaved edit.
  return <View style={[s.card, { flexBasis: 290, flexGrow: 1, flexShrink: 1, minWidth: 0, gap: 18 }, !visible && { display: 'none' }]}>{editing ? <>
    <View style={s.row}><Icon name="pen" size={20} color={colors.forest} /><Text accessibilityRole="header" style={s.heading}>Edit your note</Text></View>
    <View style={{ gap: 8 }}><Text style={s.body}>French word or phrase</Text><TextInput accessibilityLabel="French word or phrase" value={target} onChangeText={setTarget} maxLength={300} editable={!locked} autoFocus style={s.input} /></View>
    <View style={{ gap: 8 }}><Text style={s.body}>English meaning</Text><TextInput accessibilityLabel="English meaning" value={meaning} onChangeText={setMeaning} maxLength={500} editable={!locked} style={s.input} /></View>
    <View style={{ gap: 8 }}><Text style={s.body}>Example or personal note</Text><TextInput accessibilityLabel="Example or personal note" value={example} onChangeText={setExample} maxLength={1000} editable={!locked} multiline style={[s.input, { minHeight: 100, textAlignVertical: 'top' }]} /></View>
    {!!error && <View style={s.error}><Text accessibilityRole="alert" style={s.body}>{error}</Text></View>}<View style={s.row}><Button primary icon="check" disabled={model.blocked} onPress={save}>Save changes</Button><Button disabled={locked} onPress={() => setEditing(false)}>Cancel</Button></View>
    {!!model.saveError && <Text style={s.muted}>Your edits are kept. Use Retry save above to retry this same note, or Dismiss and continue before editing.</Text>}
  </> : <>
    <View style={[s.row, { justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }]}><Text accessibilityRole="header" style={[s.heading, { flex: 1, minWidth: 0 }]}>{entry.target}</Text><Speak text={entry.target} onError={setVoiceError} /></View>
    <Text style={s.body}>{entry.meaning}</Text>
    {!!voiceError && <Text accessibilityRole="alert" style={[s.muted, { color: colors.danger }]}>{voiceError}</Text>}
    {!!entry.example && <View style={[s.notice, { backgroundColor: colors.paper, padding: 14, gap: 6 }]}><Text style={s.eyebrow}>Example / personal note</Text><Text style={s.body}>{entry.example}</Text></View>}
    <View style={{ gap: 10, alignItems: 'flex-start', paddingTop: 4 }}><Button icon="pen" disabled={model.blocked} onPress={edit}>Edit note</Button>{saved && <Text accessibilityLiveRegion="polite" style={[s.muted, { color: colors.forest }]}>Changes saved in this browser.</Text>}</View>
  </>}</View>;
}
