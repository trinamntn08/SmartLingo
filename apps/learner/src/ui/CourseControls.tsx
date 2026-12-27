import { createContext, useContext, useState, type ReactNode } from 'react';
import { Platform, Pressable, Text, View } from 'react-native';
import { courseNames, romaji, type Course, type Vocabulary } from '@smartlingo/domain';
import { colors, styles as s } from './theme';
import { Button } from './controls';

function usePreference<T extends string>(key: string, initial: T, valid: readonly T[]) {
  const [value, setValue] = useState<T>(() => {
    try {
      const current = globalThis.localStorage?.getItem(key) as T;
      if (valid.includes(current)) return current;
    } catch { /* Storage is optional for browsing. */ }
    return initial;
  });
  return [value, (next: T) => {
    setValue(next);
    try { globalThis.localStorage?.setItem(key, next); } catch { /* Keep the choice in memory. */ }
  }] as const;
}

export function useCourse() {
  return usePreference<Course>('smartlingo.course.v1', 'fr-FR', ['fr-FR', 'ja-JP']);
}

export function CourseSwitch({ course, onChange, compact }: { compact?: boolean; course: Course; onChange: (value: Course) => void }) {
  return <View style={{ flexDirection: 'row', backgroundColor: colors.sand, borderRadius: 14, padding: 3 }}>
    {(['fr-FR', 'ja-JP'] as const).map(value => <Pressable key={value} accessibilityRole="button"
      aria-selected={value === course} accessibilityState={{ selected: value === course }} onPress={() => onChange(value)}
      style={{ backgroundColor: value === course ? colors.ink : 'transparent', borderRadius: 12, justifyContent: 'center', minHeight: 40, paddingHorizontal: compact ? 8 : 12 }}>
      <Text style={[s.buttonText, compact && { fontSize: 14 }, value === course && { color: colors.card }]}>{courseNames[value]}</Text>
    </Pressable>)}
  </View>;
}

const ReadingContext = createContext({ visible: false, toggle: () => {} });
export function ReadingPreferences({ children }: { children: ReactNode }) {
  const [show, setShow] = usePreference<'on' | 'off'>('smartlingo.romaji.v1', 'off', ['on', 'off']);
  return <ReadingContext.Provider value={{ visible: show === 'on', toggle: () => setShow(show === 'on' ? 'off' : 'on') }}>
    {children}
  </ReadingContext.Provider>;
}

export function ReadingToggle() {
  const { visible, toggle } = useContext(ReadingContext);
  return <View style={s.row}>
    <Button onPress={toggle} selected={visible}>{visible ? 'Hide romaji' : 'Show romaji'}</Button>
    <Text style={[s.muted, { flexBasis: 210, flexGrow: 1 }]}>Small kana show how to read kanji. Romaji gives the sounds in Latin letters.</Text>
  </View>;
}

export function WordHeading({ entry }: { entry: Vocabulary }) {
  const { visible } = useContext(ReadingContext);
  const reading = entry.reading;
  const japanese = entry.id.startsWith('ja.');
  // Group ruby is unbreakable. Put long readings on their own line so the
  // target and the speaker control remain readable in narrow cards.
  const ruby = entry.target.length <= 7 && Platform.OS === 'web' && japanese && reading && /\p{Script=Han}/u.test(entry.target);
  return <View style={{ flexShrink: 1, minWidth: 0, gap: 3 }}>
    <Text accessibilityRole="header" accessibilityLabel={entry.target} style={[s.heading, ruby && { lineHeight: 44 }]}>
      {ruby ? <ruby lang="ja">{entry.target}<rt style={{ fontSize: 14, fontWeight: 500 }}>{reading}</rt></ruby> : entry.target}
    </Text>
    {!!reading && !japanese && <Text style={s.muted}>/{reading}/</Text>}
    {!!reading && japanese && <>
      {!ruby && reading !== entry.target && <Text style={s.muted}>Pronunciation · {reading}</Text>}
      {visible && <Text style={s.muted}>{romaji(reading)}</Text>}
    </>}
  </View>;
}
