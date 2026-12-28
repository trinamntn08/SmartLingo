import { StyleSheet, Text, TextInput, View, useWindowDimensions } from 'react-native';
import { pathLevels, type Lesson, type Vocabulary } from '@smartlingo/domain';
import { colors, designTokens, styles as s } from '../ui/theme';
import { EditorHeading, FieldRow } from './EditorPanels';
import { Button } from '../ui/controls';
import { vocabularyPresentation } from '../content/vocabularyPresentation';
import { curriculumLanguageFields, curriculumLanguageName } from './languageFields';

function Field({ label, value, onChange, disabled, multiline = true, maxLength = 2000, inputMode }: {
  label: string; value: string; onChange: (value: string) => void; disabled: boolean; multiline?: boolean; maxLength?: number; inputMode?: 'numeric';
}) {
  return <View style={{ gap: 8, minWidth: 0 }}><Text style={[s.body, { ...designTokens.typography.button, textAlign: 'left' }]}>{label}</Text>
    <TextInput accessibilityLabel={label} editable={!disabled} value={value} onChangeText={onChange} maxLength={maxLength}
      multiline={multiline} inputMode={inputMode} style={[s.input, { backgroundColor: disabled ? colors.soft : colors.card, color: disabled ? colors.muted : colors.ink }, multiline && { minHeight: 92, textAlignVertical: 'top' }]} />
  </View>;
}

export function DraftFields({ draft, onChange, disabled, durationText, onDurationChange }: {
  draft: Lesson; onChange: (draft: Lesson) => void; disabled: boolean; durationText: string; onDurationChange: (value: string) => void;
}) {
  const targetLanguage = curriculumLanguageName(draft.language);
  const explanationLanguage = curriculumLanguageName(draft.explanationLanguage);
  const languageFields = curriculumLanguageFields(draft.language);
  const compact = useWindowDimensions().width < 600;

  function changeWord(index: number, fields: Partial<Vocabulary>) {
    onChange({ ...draft, vocabulary: draft.vocabulary.map((word, at) => at === index ? { ...word, ...fields } : word) });
  }
  function changeGender(index: number, gender: Vocabulary['gender']) {
    onChange({ ...draft, vocabulary: draft.vocabulary.map((word, at) => at === index ? { ...word, gender, note: vocabularyPresentation(word).note } : word) });
  }
  function changeDialogue(index: number, fields: Partial<Lesson['dialogue'][number]>) {
    onChange({ ...draft, dialogue: draft.dialogue.map((line, at) => at === index ? { ...line, ...fields } : line) });
  }
  return <View style={[fields.surface, compact && { padding: 16 }]}>
    <View style={fields.section}><Text style={s.eyebrow}>Lesson details</Text><EditorHeading icon="edit" title="Lesson introduction" />
      <Text style={s.muted}>Set the scene and the practical outcome learners will work towards.</Text>
      <FieldRow><Field label="Lesson title" value={draft.title} disabled={disabled} multiline={false} onChange={title => onChange({ ...draft, title })} />
      <Field label="Lesson subtitle" value={draft.subtitle} disabled={disabled} multiline={false} onChange={subtitle => onChange({ ...draft, subtitle })} /></FieldRow>
      <Field label="Practical outcome" value={draft.outcome} disabled={disabled} onChange={outcome => onChange({ ...draft, outcome })} />
      <Field label="Estimated duration in minutes" value={durationText} disabled={disabled} multiline={false} maxLength={10} inputMode="numeric" onChange={onDurationChange} />
      <Text style={s.muted}>Choose a whole number from 1 to 60. This is a suggested study time, not a timer or completion requirement.</Text>
      <View style={[s.split, { gap: 16 }]}><View style={[s.column, { flexBasis: 220 }]}><Field label="Lesson topic" value={draft.topic} disabled={disabled} multiline={false} onChange={topic => onChange({ ...draft, topic })} /></View>
      <View style={[s.column, { flexBasis: 220 }]}><Field label="Learner role" value={draft.role} disabled={disabled} multiline={false} onChange={role => onChange({ ...draft, role })} /></View></View>
      <Text style={s.muted}>Use the same role name in the dialogue for the learner’s lines. Dialogue speaker labels can be edited below.</Text>
      <Text style={s.body}>Estimated lesson level</Text>
      <View style={s.row}>{(draft.exercises ? pathLevels(draft.language) : ['foundation', 'A1', 'A2', 'B1'] as const).map(level => <Button key={level} selected={draft.level === level} disabled={disabled}
        label={`Lesson level ${level === 'foundation' ? 'Foundations' : level}`} onPress={() => onChange({ ...draft, level })}>{level === 'foundation' ? 'Foundations' : level}</Button>)}</View>
      <Text style={s.muted}>Level labels describe lesson content. They do not measure a learner’s proficiency.</Text>
    </View>
    <Text style={s.muted}>Edit lesson details, vocabulary support, dialogue text and grammar help. Vocabulary target words, pictures, exercise answers and the order of dialogue lines stay fixed in this editor.</Text>
    <View style={fields.sectionHeading}><Text style={s.eyebrow}>Vocabulary support</Text><EditorHeading icon="book" title="Words in context" /><Text style={s.muted}>{draft.vocabulary.length} entries · {explanationLanguage} meanings, examples and useful notes</Text></View>
    {draft.vocabulary.map((word, index) => <View key={word.id} style={fields.entry}><Text style={s.eyebrow}>Vocabulary {index + 1}</Text><Text accessibilityRole="header" style={[s.heading, { fontSize: 30, lineHeight: 40 }]}>{word.target}</Text>
      {languageFields.gender && <View style={s.row}>{([
        [undefined, 'No gender'], ['masculine', 'm.'], ['feminine', 'f.'], ['both', 'm./f.'],
      ] as const).map(([gender, label]) => <Button key={label} selected={vocabularyPresentation(word).gender === gender} disabled={disabled}
        label={`${word.target} — ${label}`} onPress={() => changeGender(index, gender)}>{label}</Button>)}</View>}
      {languageFields.readings && <Field label={`${word.target} — ${languageFields.readings}`} value={word.reading ?? ''} disabled={disabled}
        maxLength={300} multiline={false} onChange={reading => changeWord(index, { reading: reading.trim() ? reading : undefined })} />}
      <Field label={`${word.target} — ${explanationLanguage} meaning`} value={word.meaning} disabled={disabled} maxLength={500} onChange={meaning => changeWord(index, { meaning })} />
      <View style={[s.split, { gap: 16 }]}><View style={[s.column, { flexBasis: 220 }]}><Field label={`${word.target} — ${targetLanguage} example`} value={word.example} disabled={disabled} maxLength={1000} onChange={example => changeWord(index, { example })} /></View>
      <View style={[s.column, { flexBasis: 220 }]}><Field label={`${word.target} — Example translation`} value={word.exampleMeaning} disabled={disabled} onChange={exampleMeaning => changeWord(index, { exampleMeaning })} /></View></View>
      {languageFields.readings && <Field label={`${word.target} — Example ${languageFields.readings.toLowerCase()}`} value={word.exampleReading ?? ''} disabled={disabled}
        maxLength={1000} onChange={exampleReading => changeWord(index, { exampleReading: exampleReading.trim() ? exampleReading : undefined })} />}
      <Field label={`${word.target} — Word note`} value={word.note} disabled={disabled} onChange={note => changeWord(index, { note })} />
    </View>)}
    <View style={fields.sectionHeading}><Text style={s.eyebrow}>Conversation</Text><EditorHeading icon="layers" title="Dialogue" />
      <Text style={s.body}>Edit each speaker role, {targetLanguage} line and {explanationLanguage} translation. Save a draft, then use the lesson preview to review the conversation.</Text>
      {languageFields.readings && <Text style={s.muted}>When editing an example or dialogue line, update its {languageFields.readings.toLowerCase()} too.</Text>}
      {draft.dialogue.map((line, index) => <View key={index} style={fields.entry}>
        <Text style={s.eyebrow}>Dialogue line {index + 1}</Text>
        <Field label={`Dialogue line ${index + 1} — Speaker role`} value={line.role} disabled={disabled} multiline={false} onChange={role => changeDialogue(index, { role })} />
        <View style={[s.split, { gap: 16 }]}><View style={[s.column, { flexBasis: 220 }]}><Field label={`Dialogue line ${index + 1} — ${targetLanguage} text`} value={line.target} disabled={disabled || (!!draft.exercises && index === 1)} onChange={target => changeDialogue(index, { target })} /></View>
        <View style={[s.column, { flexBasis: 220 }]}><Field label={`Dialogue line ${index + 1} — ${explanationLanguage} translation`} value={line.meaning} disabled={disabled} onChange={meaning => changeDialogue(index, { meaning })} /></View></View>
        {languageFields.readings && <Field label={`Dialogue line ${index + 1} — ${languageFields.readings}`} value={line.reading ?? ''} disabled={disabled}
          onChange={reading => changeDialogue(index, { reading: reading.trim() ? reading : undefined })} />}
      </View>)}
    </View>
    <View style={fields.entry}><Text style={s.eyebrow}>Language notes</Text><EditorHeading icon="book" title="Optional grammar help" />
      <Field label="Grammar title" value={draft.grammar.title} disabled={disabled} multiline={false} onChange={title => onChange({ ...draft, grammar: { ...draft.grammar, title } })} />
      {draft.tip !== undefined && <Field label="Usage tip" value={draft.tip} disabled={disabled} onChange={tip => onChange({ ...draft, tip })} />}
      <Field label="Grammar explanation" value={draft.grammar.explanation} disabled={disabled} onChange={explanation => onChange({ ...draft, grammar: { ...draft.grammar, explanation } })} />
    </View>
  </View>;
}

const fields = StyleSheet.create({
  surface: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.line, borderRadius: designTokens.radius.lg, padding: 24, gap: 24, minWidth: 0 },
  section: { gap: 18, minWidth: 0 },
  sectionHeading: { gap: 12, paddingTop: 16, minWidth: 0 },
  entry: { borderTopWidth: 1, borderColor: colors.line, paddingTop: 24, gap: 18, minWidth: 0 },
});
