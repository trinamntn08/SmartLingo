import { useState } from 'react';
import { Text, View, useWindowDimensions } from 'react-native';
import type { Vocabulary } from '@smartlingo/domain';
import { Button, Speak } from './controls';
import { colors, styles as s } from './theme';
import type { LearningModel } from './useLearning';
import { WordIllustration } from './WordIllustration';
import { genderLabels, vocabularyPresentation } from '../content/vocabularyPresentation';

export function VocabularyCard({ entry, model }: { entry: Vocabulary; model: LearningModel }) {
  const [message, setMessage] = useState('');
  const [voiceError, setVoiceError] = useState('');
  const compact = useWindowDimensions().width < 600;
  const saved = model.notebook.some(note => note.sourceEntryId === entry.id || note.id === `notebook.${entry.id}`);
  const presentation = vocabularyPresentation(entry);
  const gender = presentation.gender ? genderLabels[presentation.gender] : undefined;

  function saveWord() {
    setMessage('');
    model.captureEntry({ id: `notebook.${entry.id}`, sourceEntryId: entry.id, target: entry.target,
      meaning: entry.meaning, example: entry.example, updatedAt: new Date().toISOString() },
    () => setMessage(`Saved ${entry.target} to your notebook.`));
  }

  return <View testID={`vocabulary-${entry.id}`} style={[s.card, { width: '100%', minWidth: 0, flexGrow: 1, padding: compact ? 16 : 20, gap: 16 }]}>
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
      <WordIllustration entry={entry} size={compact ? 64 : 80} />
      <View style={{ flex: 1, minWidth: 0, gap: 5 }}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'baseline', gap: 6 }}>
          <Text accessibilityRole="header" style={[s.heading, { fontSize: 22, lineHeight: 28, flexShrink: 1, minWidth: 0 }]}>{entry.target}</Text>
          {gender && <Text accessibilityLabel={gender.accessible} style={[s.muted, { fontSize: 12 }]}>{gender.short}</Text>}
        </View>
        <Text style={[s.body, { fontSize: 15, lineHeight: 22 }]}>{entry.meaning}</Text>
      </View>
    </View>
    {!!voiceError && <Text accessibilityRole="alert" style={[s.muted, { color: colors.danger }]}>{voiceError}</Text>}
    <View style={{ gap: 5, padding: 12, borderRadius: 10, backgroundColor: colors.paper }}>
      <Text style={[s.body, { fontSize: 15, lineHeight: 23 }]}>{entry.example}</Text>
      <Text style={[s.muted, { fontSize: 13, lineHeight: 20 }]}>{entry.exampleMeaning}</Text>
    </View>
    {!!presentation.note && <Text style={[s.muted, { fontSize: 13, lineHeight: 20 }]}>{presentation.note}</Text>}
    <View style={[s.row, { marginTop: 'auto', gap: 8, justifyContent: 'space-between', paddingTop: 10, borderTopWidth: 1, borderTopColor: colors.line }]}>
      <Button label={`Save ${entry.target}`} icon={saved ? 'check' : 'bookmark'} disabled={model.blocked || saved} onPress={saveWord}>
        {saved ? 'In notebook' : 'Save word'}
      </Button>
      <Speak text={entry.target} onError={setVoiceError} />
    </View>
    {!!message && <Text accessibilityLiveRegion="polite" style={s.muted}>{message}</Text>}
  </View>;
}
