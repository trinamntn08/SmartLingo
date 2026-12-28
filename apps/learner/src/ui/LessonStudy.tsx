import { RomajiToggle } from './RomajiPreference';
import { StyleSheet, View } from 'react-native';
import type { Lesson } from '@smartlingo/domain';
import { BilingualDialogue } from './BilingualDialogue';
import { VocabularyCard } from './VocabularyCard';
import { colors } from './theme';
import type { VocabularyLearning } from './learningCapabilities';

export function LessonWords({ lesson, model, guided }: { lesson: Lesson; model: VocabularyLearning; guided?: boolean }) {
  const language = lesson.language === 'ja-JP' ? 'ja-JP' : 'fr-FR';
  return <View style={layout.wordList}>
    {language === 'ja-JP' && <View style={{ padding: 12, alignItems: 'flex-start' }}>
      <RomajiToggle />
    </View>}
    {lesson.vocabulary.map((entry, index) => <View key={entry.id} style={index > 0 && layout.rule}>
      <VocabularyCard entry={entry} model={model} language={language} study courseClip={guided && language === 'ja-JP'} />
    </View>)}
  </View>;
}

export function LessonConversation({ lesson }: { lesson: Lesson }) {
  const language = lesson.language === 'ja-JP' ? 'ja-JP' : 'fr-FR';
  return <BilingualDialogue turns={lesson.dialogue} language={language} highlightedRole={lesson.role} />;
}

const layout = StyleSheet.create({
  wordList: { minWidth: 0, backgroundColor: colors.card, borderTopWidth: 2, borderTopColor: colors.brandBorder, borderBottomWidth: 1, borderBottomColor: colors.line },
  rule: { borderTopWidth: 1, borderTopColor: colors.line },
});
