import { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View, type StyleProp, type TextStyle } from 'react-native';
import type { TargetLanguage } from '@smartlingo/domain';
import { Icon } from '../ui/Icon';
import { colors, designTokens, styles as s } from '../ui/theme';

export function WordPlaybackButton({ text, ruby, language, playing, onPress, textStyle, label, testID, heading = false, headingLevel }: {
  text: string; ruby?: string; language: TargetLanguage; playing: boolean; onPress: () => void;
  textStyle?: StyleProp<TextStyle>; label?: string; testID?: string; heading?: boolean; headingLevel?: 2 | 3;
}) {
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const languageProps = Platform.OS === 'web' ? { lang: language } : { accessibilityLanguage: language };
  const isHeading = heading || !!headingLevel;
  return <View {...languageProps} accessibilityRole={isHeading ? 'header' : undefined} aria-level={headingLevel}
    accessibilityLabel={isHeading ? text : undefined} style={layout.container}>
    <Pressable accessibilityRole="button" accessibilityLabel={playing ? `Stop audio for ${text}` : label ?? `Listen to ${text}`}
      onPress={onPress} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
      onHoverIn={() => setHovered(true)} onHoverOut={() => setHovered(false)}
      style={layout.button}>
      <Text testID={testID} style={[s.body, textStyle, layout.word, (hovered || focused) && layout.underline]}>
        {ruby && Platform.OS === 'web' ? <ruby>{text}<rt>{ruby}</rt></ruby> : text}
      </Text>
      <View style={[layout.icon, focused && layout.focus, playing && layout.playing]}>
        <Icon name={playing ? 'stop' : 'speaker'} color={colors.audioIcon} size={designTokens.control.audioIconSize} />
      </View>
    </Pressable>
  </View>;
}

const layout = StyleSheet.create({
  container: { minWidth: 0, maxWidth: '100%', flexShrink: 1 },
  button: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: 6, minWidth: 0, maxWidth: '100%' },
  word: { flexShrink: 1, minWidth: 0 },
  underline: { textDecorationLine: 'underline' },
  icon: { alignItems: 'center', justifyContent: 'center', borderRadius: designTokens.radius.sm, borderWidth: 2,
    borderColor: 'transparent', backgroundColor: colors.brandTint,
    minWidth: designTokens.control.minimumTarget, minHeight: designTokens.control.minimumTarget },
  focus: { borderColor: colors.focusRing },
  playing: { backgroundColor: colors.sand },
});
