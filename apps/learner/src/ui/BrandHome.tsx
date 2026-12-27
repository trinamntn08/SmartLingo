import { useState } from 'react';
import { Image, Platform, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { colors, designTokens } from './theme';

// The wordmark has its own fixed type and ink, independent of the interface theme.
const brand = StyleSheet.create({
  wordmark: {
    fontFamily: Platform.select({ web: 'Inter, system-ui, "Segoe UI", "Yu Gothic UI", Meiryo, sans-serif' }),
    fontSize: 22, lineHeight: 28, fontWeight: '600', letterSpacing: -0.45, color: '#242722',
  },
  compactWordmark: { fontSize: 20 },
});

export function BrandHome({ onPress }: { onPress: () => void }) {
  const [focused, setFocused] = useState(false);
  const compact = useWindowDimensions().width < designTokens.layout.compactBreakpoint;
  return <Pressable accessibilityRole="button" accessibilityLabel="SmartLingo home" onPress={onPress}
    onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
    style={({ pressed }) => ({ minHeight: 44, justifyContent: 'center', borderRadius: 10,
      outlineWidth: focused ? 3 : 0, outlineStyle: 'solid', outlineColor: colors.focusRing, outlineOffset: 3,
      opacity: pressed ? designTokens.opacity.pressed : 1 })}>
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
      <Image accessible={false} aria-hidden source={{ uri: '/icon.svg' }} style={{ width: compact ? 28 : 32, height: compact ? 28 : 32 }} />
      <Text style={[brand.wordmark, compact && brand.compactWordmark]}>SmartLingo</Text>
    </View>
  </Pressable>;
}
