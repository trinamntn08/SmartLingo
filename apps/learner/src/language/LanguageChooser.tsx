import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { languageNames, targetLanguages, type TargetLanguage } from '@smartlingo/domain';
import { Button } from '../ui/controls';
import { ContextImage } from '../ui/ContextImage';
import { getContextPhoto } from '../ui/contextPhotos';
import { colors, designTokens as tokens, styles as s } from '../ui/theme';

const introductions = {
  'fr-FR': 'Greetings, errands and conversations in France',
  'ja-JP': 'Hiragana, katakana and everyday conversation',
};

export function LanguageChooser({ onChoose }: { onChoose: (language: TargetLanguage) => void }) {
  const compact = useWindowDimensions().width < tokens.layout.compactBreakpoint;
  return <View testID="language-chooser" style={[chooser.page, compact && chooser.compactPage]}>
    <View style={chooser.intro}>
      <Text accessibilityRole="header" aria-level={1} style={[s.hero, compact && s.compactTitle]}>Choose your language</Text>
      <Text style={chooser.description}>Study everyday conversations in French or Japanese.</Text>
    </View>
    <View style={[chooser.grid, compact && chooser.compactGrid]}>
      {targetLanguages.map(language => <View key={language} style={[chooser.edition, compact && chooser.compactEdition]}>
        <ContextImage photo={getContextPhoto(language)} style={compact ? chooser.compactPhoto : chooser.photo} />
        <View style={[chooser.content, compact && chooser.compactContent]}>
          <View style={chooser.language}>
            <Text accessibilityRole="header" aria-level={2} style={[s.title, compact && s.compactTitle]}>{languageNames[language]}</Text>
            <Text style={chooser.details}>{introductions[language]}</Text>
          </View>
          <View style={chooser.action}>
            <Button compact={compact} accent trailingIcon="arrow-right" onPress={() => onChoose(language)}>Learn {languageNames[language]}</Button>
          </View>
        </View>
      </View>)}
    </View>
  </View>;
}

const chooser = StyleSheet.create({
  page: { width: '100%', maxWidth: 1112, alignSelf: 'center', gap: 32, minWidth: 0, paddingVertical: 28 },
  compactPage: { gap: 20, paddingVertical: 8 },
  intro: { minWidth: 0, gap: 6 },
  description: { ...tokens.typography.body, color: colors.muted },
  grid: { flexDirection: 'row', gap: 24 },
  compactGrid: { flexDirection: 'column', gap: 16 },
  edition: { flex: 1, minWidth: 0, gap: 16, paddingBottom: 20, borderBottomWidth: 2, borderColor: colors.brandBorder },
  compactEdition: { flex: undefined, flexDirection: 'row', gap: 14, paddingBottom: 16 },
  photo: { aspectRatio: 1.94, borderRadius: tokens.radius.md },
  compactPhoto: { width: '32%', minHeight: 144, borderRadius: tokens.radius.sm },
  content: { flexGrow: 1, minWidth: 0, alignItems: 'flex-start', justifyContent: 'space-between', gap: 16 },
  compactContent: { flex: 1, justifyContent: 'center', gap: 12 },
  language: { gap: 4, minWidth: 0 },
  action: { maxWidth: '100%' },
  details: { ...tokens.typography.muted, color: colors.muted },
});
