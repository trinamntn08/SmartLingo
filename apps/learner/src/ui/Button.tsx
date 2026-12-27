import type { ReactNode } from 'react';
import { Pressable, Text } from 'react-native';
import { Icon, type IconName } from './Icon';
import { colors, styles as s } from './theme';

export function Button({ children, onPress, primary, selected, disabled, label, icon, trailingIcon, quiet }: {
  children: ReactNode; onPress: () => void; primary?: boolean; selected?: boolean; disabled?: boolean; label?: string;
  icon?: IconName; trailingIcon?: IconName; quiet?: boolean;
}) {
  return <Pressable accessibilityRole="button" accessibilityLabel={label} aria-selected={!!selected} aria-disabled={!!disabled} accessibilityState={{ disabled: !!disabled, selected: !!selected }}
    disabled={disabled} onPress={onPress}
    style={({ pressed }) => [s.button, { maxWidth: '100%', minWidth: 0, flexShrink: 1 }, quiet && s.buttonQuiet,
      primary && s.buttonPrimary, selected && s.buttonSelected,
      { opacity: disabled ? (selected ? 0.88 : 0.58) : pressed ? 0.75 : 1 }]}>
    {icon && <Icon name={icon} size={18} color={selected ? colors.card : quiet ? colors.forest : colors.ink} />}
    <Text style={[s.buttonText, quiet && { color: colors.forest }, { maxWidth: '100%', flexShrink: 1 }, selected && { color: colors.card }]}>{children}</Text>
    {trailingIcon && <Icon name={trailingIcon} size={18} color={selected ? colors.card : quiet ? colors.forest : colors.ink} />}
  </Pressable>;
}
