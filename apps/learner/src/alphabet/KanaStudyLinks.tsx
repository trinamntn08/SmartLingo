import { Text, View } from 'react-native';
import { routeHref } from '../app/routes';
import { useNavigation } from '../app/WebNavigation';
import { Button } from '../ui/controls';
import { styles as s } from '../ui/theme';
import { alphabetLearningPath } from './progress';

const scripts = [
  { id: 'hiragana', title: 'Hiragana' },
  { id: 'katakana', title: 'Katakana' },
] as const;

export function KanaStudyLinks({ disabled }: { disabled: boolean }) {
  const { navigate } = useNavigation();
  return <View accessibilityLabel="Japanese writing" role="navigation" style={{ gap: 8 }}>
    <Text accessibilityRole="header" style={s.heading}>Japanese writing</Text>
    <View style={s.row}>{scripts.map(script => {
      const firstRow = alphabetLearningPath.find(row => row.script === script.id);
      if (!firstRow) return null;
      const route = { kind: 'letters', language: 'ja-JP', rowId: firstRow.id, mode: 'study' } as const;
      return <Button key={script.id} compact icon="book" disabled={disabled}
        href={routeHref(route)} onPress={() => navigate(route)}>{script.title}</Button>;
    })}</View>
  </View>;
}
