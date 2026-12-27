import { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import type { TargetLanguage } from '@smartlingo/domain';
import { isAndroidApp } from '../platform/runtime';
import { Icon, type IconName } from '../ui/Icon';
import { colors, designTokens } from '../ui/theme';
import { routePress } from '../ui/routePress';

export const learnerTabs = ['Today', 'Learn', 'Slang', 'Review', 'Report', 'Profile'] as const;
export type LearnerTab = typeof learnerTabs[number];
const japaneseTabs = learnerTabs.filter(tab => tab !== 'Slang');
const icons: Record<LearnerTab, IconName> = { Today: 'home', Learn: 'book', Slang: 'grid', Review: 'bookmark', Report: 'chart', Profile: 'person' };
export const learnerContentId = 'learner-main';
const learnerNavigationId = 'learner-navigation';

export function LearnerSkipLinks({ mobileNavigation }: { mobileNavigation: boolean }) {
  if (Platform.OS !== 'web') return null;
  return <View style={navigation.skipLinks}>
    <SkipLink target={learnerContentId} label="Skip to learner content" />
    {mobileNavigation && <SkipLink target={learnerNavigationId} label="Skip to learning navigation" />}
  </View>;
}

function SkipLink({ target, label }: { target: string; label: string }) {
  const [focused, setFocused] = useState(false);
  return <Pressable accessibilityRole="button" accessibilityLabel={label}
    onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
    onPress={() => document.getElementById(target)?.focus({ preventScroll: true })}
    style={focused ? navigation.skipFocused : navigation.skipHidden}>
    <Text style={navigation.skipLabel}>{label}</Text>
  </Pressable>;
}

export function LearnerNavigation({ language, selected, disabled, onSelect, hrefFor, mobile }: {
  language: TargetLanguage; selected: LearnerTab; disabled: boolean; onSelect: (tab: LearnerTab) => void; hrefFor?: (tab: LearnerTab) => string; mobile: boolean;
}) {
  const compactAndroid = mobile && isAndroidApp();
  const tabs = language === 'fr-FR' && !compactAndroid ? learnerTabs : japaneseTabs;
  return <View role="navigation" accessibilityLabel="Learning navigation" nativeID={learnerNavigationId} tabIndex={-1}
    style={{ flexDirection: 'row', gap: mobile ? 2 : 6, maxWidth: '100%', minWidth: 0, ...(mobile ? { width: '100%' } : {}) }}>
    {tabs.map(tab => <NavigationItem key={tab} tab={tab} selected={selected === tab || (compactAndroid && tab === 'Learn' && selected === 'Slang')} disabled={disabled} onPress={() => onSelect(tab)} href={hrefFor?.(tab)} mobile={mobile} />)}
  </View>;
}

function NavigationItem({ tab, selected, disabled, onPress, href, mobile }: {
  tab: LearnerTab; selected: boolean; disabled: boolean; onPress: () => void; href?: string; mobile: boolean;
}) {
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);
  return <Pressable accessibilityRole="button" accessibilityLabel={tab} accessibilityState={{ selected, disabled }}
    aria-selected={selected} aria-current={selected ? 'page' : undefined} disabled={disabled}
    {...routePress(disabled ? undefined : href, onPress)} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
    onHoverIn={() => setHovered(true)} onHoverOut={() => setHovered(false)}
    style={({ pressed }) => ({ flexDirection: mobile ? 'column' : 'row', gap: mobile ? 2 : 8, alignItems: 'center', justifyContent: 'center',
      minHeight: mobile ? 56 : designTokens.control.minimumTarget, paddingVertical: 5, paddingHorizontal: mobile ? 2 : 11,
      ...(mobile ? { flex: 1, minWidth: designTokens.control.minimumTarget } : {}),
      borderRadius: mobile ? designTokens.radius.sm : designTokens.radius.pill,
      borderBottomWidth: mobile ? 2 : 0, borderBottomColor: selected && mobile ? colors.primary : 'transparent',
      backgroundColor: selected ? mobile ? colors.brandTint : colors.primary : pressed || hovered ? colors.brandTint : 'transparent', opacity: disabled ? designTokens.opacity.disabled : 1,
      outlineWidth: focused ? designTokens.focus.outlineWidth : 0, outlineStyle: 'solid', outlineOffset: mobile ? -3 : 2, outlineColor: colors.focusRing })}>
    <View style={{ width: mobile ? 38 : 27, height: mobile ? 25 : 27, borderRadius: 9, alignItems: 'center', justifyContent: 'center',
      backgroundColor: 'transparent' }}>
      <Icon name={icons[tab]} size={mobile ? 20 : 17} color={selected ? mobile ? colors.primary : colors.yellow : colors.ink} />
    </View>
    <Text style={{ ...(mobile ? { ...designTokens.typography.caption, fontSize: 12, lineHeight: 16, width: '100%', minWidth: 0 } : designTokens.typography.muted), textAlign: 'center', flexShrink: 1, color: selected ? mobile ? colors.primary : colors.onPrimary : colors.muted,
      fontWeight: selected ? '700' : '600' }}>{tab}</Text>
  </Pressable>;
}

const navigation = StyleSheet.create({
  skipLinks: { position: 'absolute', top: 8, left: 12, gap: 7, zIndex: 2 },
  skipFocused: { minHeight: designTokens.control.minimumTarget, justifyContent: 'center', paddingHorizontal: 14,
    borderRadius: 9, backgroundColor: colors.primary, outlineColor: colors.focusRing,
    outlineStyle: 'solid', outlineWidth: designTokens.focus.outlineWidth },
  skipHidden: { position: 'absolute', width: 1, height: 1, opacity: 0, overflow: 'hidden' },
  skipLabel: { ...designTokens.typography.button, color: colors.onPrimary },
});
