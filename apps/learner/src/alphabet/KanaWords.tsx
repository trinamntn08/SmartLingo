import { Platform, Text, View } from 'react-native';
import type { JapaneseAlphabetLesson } from '@smartlingo/content';
import type { JapanesePracticeTask } from '@smartlingo/domain';
import { PracticeTasks } from '../ui/PracticeTasks';
import { Speak } from '../audio/Speak';
import { colors, designTokens, styles as s } from '../ui/theme';
import type { LearningModel } from '../ui/useLearning';

export function KanaExamples({ lesson }: { lesson: JapaneseAlphabetLesson }) {
  return <View style={{ gap: 8, minWidth: 0 }}>
    {!!lesson.characters.length && <Text accessibilityRole="header" style={s.heading}>Words</Text>}
    {lesson.examples?.map(example => <View key={example.text} style={{ gap: 8, paddingVertical: 16, borderBottomWidth: 1, borderColor: colors.line, minWidth: 0 }}>
      <Speak courseClip text={example.text} language="ja-JP" wordStyle={[s.target, { fontSize: 28, lineHeight: 38 }]} />
      {example.reading !== example.text && <Text {...(Platform.OS === 'web' ? { lang: 'ja-JP' } : { accessibilityLanguage: 'ja-JP' })} style={[s.muted, designTokens.typography.muted]}>{example.reading}</Text>}
      <Text style={s.body}>{example.meaning}</Text>
      {!!example.note && <Text style={s.muted}>{example.note}</Text>}
    </View>)}
  </View>;
}

export function KanaWordPractice({ lesson, model, completedIds, headingId }: {
  lesson: JapaneseAlphabetLesson; model: LearningModel; completedIds: readonly string[]; headingId: string;
}) {
  function record(task: JapanesePracticeTask, result: 'correct' | 'incorrect' | 'self-reviewed', assisted: boolean) {
    if (model.blocked) return;
    model.record({ id: crypto.randomUUID(), lessonId: lesson.id, revision: lesson.revision, itemId: task.id,
      activity: 'sentence', result: result === 'self-reviewed' ? 'correct' : result, hints: assisted ? 1 : 0, occurredAt: new Date().toISOString() });
  }
  return <View style={{ gap: 16 }}>
    <View style={{ gap: 8 }}>
      <Text style={s.eyebrow}>Practise with words</Text>
      <Text nativeID={headingId} accessibilityRole="header" aria-level={2} style={s.heading}>Word recall</Text>
      <Text style={s.muted}>Use the characters you studied to answer each prompt. Reading support and model answers are available when you need them.</Text>
    </View>
    <PracticeTasks language="ja-JP" tasks={lesson.practice ?? []} completedIds={completedIds} onResult={record} disabled={model.blocked} />
    <Text accessibilityLiveRegion="polite" style={s.muted}>{completedIds.length} of {lesson.practice?.length ?? 0} tasks saved.</Text>
  </View>;
}
