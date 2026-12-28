import { Text, View, useWindowDimensions } from 'react-native';
import type { Lesson } from '@smartlingo/domain';
import { LessonScreen } from '../ui/LessonScreen';
import { colors, designTokens, styles as s } from '../ui/theme';
import { EditorHeading } from './EditorPanels';
import { usePreviewLearning } from './usePreviewLearning';
import { curriculumLanguageName } from './languageFields';

export function SavedPreview({ lesson, onClose }: { lesson: Lesson; onClose: () => void }) {
  const model = usePreviewLearning();
  const compact = useWindowDimensions().width < 600;
  const pictureAnswer = lesson.vocabulary.find(entry => entry.id === lesson.pictureActivity.entryId)!;
  const meaningActivity = lesson.pictureActivity.mode === 'meaning';

  return <View style={{ gap: 20 }}>
    <View style={[s.notice, { backgroundColor: colors.goldTint, borderLeftWidth: 3, borderColor: colors.yellow }]}>
      <Text style={s.heading}>Saved revision {lesson.revision} · temporary practice</Text>
      <Text style={s.body}>This is the real lesson interface. Attempts, word saves, and completion here exist only in this preview and do not touch your learner notebook or progress.</Text>
    </View>
    <LessonScreen lesson={lesson} model={model} onExit={onClose} />
    <View style={{ gap: 16, padding: compact ? 16 : 24, backgroundColor: colors.card, borderWidth: 1, borderRadius: designTokens.radius.lg, borderColor: colors.line, minWidth: 0 }}>
      <EditorHeading icon="book" title="Author review details" />
      <Text style={s.muted}>Answer keys are shown here for curriculum review. These details are separate from learner practice.</Text>
      <Text style={s.body}>Level: {lesson.level === 'foundation' ? 'Foundations' : lesson.level} · Target language: {curriculumLanguageName(lesson.language)} · Explanation language: {curriculumLanguageName(lesson.explanationLanguage)}</Text>
      <Text style={s.body}>Estimated duration: {lesson.durationMinutes} minutes</Text>
      <Text style={s.eyebrow}>{meaningActivity ? 'Meaning answer' : 'Picture answer'}</Text>
      <Text style={s.body}>{pictureAnswer.target} ({pictureAnswer.id})</Text>
      <Text style={s.body}>{meaningActivity ? `Meaning prompt: ${pictureAnswer.meaning}` : `Picture description: ${pictureAnswer.pictureAlt}`}</Text>
      <Text style={s.eyebrow}>Accepted sentence answers</Text>
      {lesson.sentenceActivity.answers.map((answer, index) => <Text key={index} style={s.body}>{index + 1}. {answer}</Text>)}
      <Text style={s.eyebrow}>Answers marked “almost”</Text>
      {lesson.sentenceActivity.almostAnswers.length
        ? lesson.sentenceActivity.almostAnswers.map((answer, index) => <Text key={index} style={s.body}>{index + 1}. {answer}</Text>)
        : <Text style={s.body}>None defined.</Text>}
      <Text style={s.eyebrow}>Source and rights</Text>
      <Text style={s.body}>{lesson.provenance.author}</Text>
      <Text style={s.body}>{lesson.provenance.rights}</Text>
      <Text style={s.body}>{lesson.provenance.review}</Text>
    </View>
  </View>;
}
