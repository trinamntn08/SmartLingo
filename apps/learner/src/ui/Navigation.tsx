import { Pressable, Text, View, useWindowDimensions } from 'react-native';
import { BrandHome } from './BrandHome';
import { Icon, type IconName } from './Icon';
import { colors, styles as s } from './theme';

const tabs = ['Today', 'Explore', 'Practice', 'Review', 'Profile'] as const;
export type Tab = typeof tabs[number];
const icons: Record<Tab, IconName> = {
  Today: 'home', Explore: 'explore', Practice: 'target', Review: 'layers', Profile: 'user',
};

type Props = { tab: Tab; onSelect: (name: Tab) => void };

function TabLink({ name, tab, onSelect, mobile }: Props & { name: Tab; mobile?: boolean }) {
  const active = name === tab;
  const color = active ? colors.ink : '#535C59';
  const avatar = !mobile && name === 'Profile';
  return <Pressable accessibilityRole="button" aria-selected={active} accessibilityLabel={name}
    onPress={() => onSelect(name)} style={({ pressed }) => [{
      alignItems: 'center', justifyContent: 'center', minHeight: 44, gap: mobile ? 3 : 8,
      flexDirection: mobile ? 'column' : 'row', opacity: pressed ? 0.65 : 1,
    }, mobile ? { flex: 1, paddingVertical: 8 } : { paddingHorizontal: 9 },
    avatar && { width: 44, height: 44, borderRadius: 22, backgroundColor: active ? colors.yellow : colors.mint }]}>
    <Icon name={icons[name]} color={avatar ? colors.forest : color} size={mobile || avatar ? 22 : 19} />
    {!avatar && <Text style={{ color, fontSize: mobile ? 12 : 15, fontWeight: active ? '800' : '600' }}>{name}</Text>}
    {active && !avatar && <View style={[{ position: 'absolute', backgroundColor: colors.yellow, borderRadius: 3, height: 4 },
      mobile ? { top: 0, width: 36 } : { bottom: 0, left: 3, right: 3 }]} />}
  </Pressable>;
}

export function Header({ onHome, mobile, ...props }: Props & { onHome: () => void; mobile: boolean }) {
  const width = useWindowDimensions().width;
  return <View style={[s.header, { paddingVertical: 0, paddingHorizontal: width < 1000 ? 14 : 32 }]}>
    <View style={[s.headerInner, { minHeight: mobile ? 60 : 74, flexWrap: 'nowrap' }]}>
      <BrandHome onPress={onHome} />
      {!mobile && <View role="navigation" accessibilityLabel="Main" style={{ flexDirection: 'row', gap: width < 1000 ? 5 : 20, alignSelf: 'stretch' }}>
        {tabs.slice(0, -1).map(name => <TabLink key={name} name={name} {...props} />)}
      </View>}
      <View style={[s.row, { flexWrap: 'nowrap' }]}>
        <View style={{ flexDirection: 'row', width: 24, height: 17, borderRadius: 4, overflow: 'hidden', backgroundColor: 'white', boxShadow: '0px 0px 0px 1px #E6E5DD' }}>
          <View style={{ flex: 1, backgroundColor: '#2455A1' }} /><View style={{ flex: 1 }} /><View style={{ flex: 1, backgroundColor: '#EA5145' }} />
        </View>
        {(mobile || width > 930) && <Text style={[s.body, { fontSize: 15, fontWeight: '600' }]}>French</Text>}
        {!mobile && <><View style={{ height: 25, width: 1, backgroundColor: colors.line, marginHorizontal: 10 }} />
          <TabLink name="Profile" {...props} /></>}
      </View>
    </View>
  </View>;
}

export function BottomNavigation(props: Props) {
  return <View testID="mobile-tabs" role="navigation" accessibilityLabel="Main" style={{ flexDirection: 'row', borderTopWidth: 1, borderColor: colors.line, backgroundColor: colors.card }}>
    {tabs.map(name => <TabLink key={name} name={name} mobile {...props} />)}
  </View>;
}
