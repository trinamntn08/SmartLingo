/** Shared visual values. Feature-specific layouts stay with their components. */
import { Platform } from 'react-native';

export const colors = {
  paper: '#FCFAF5', card: '#FFFEFB', ink: '#241E53', muted: '#625D71',
  primary: '#282057', onPrimary: '#FFFFFF', dark: '#1E1948',
  accent: '#6244B8', lavenderTint: '#EFEBFA', lavenderBorder: '#CFC4EE',
  yellow: '#FFB52C', goldTint: '#FFF1CF',
  green: '#EAF9EF', success: '#176740', successBorder: '#A3D7B5',
  danger: '#9C343E', softDanger: '#FDEEEF', errorBorder: '#E8B7BC',
  line: '#E2DEDA', sand: '#F1EEF0', soft: '#F6F3EF',
  inputBorder: '#8D859A', focusRing: '#6844C0',
  audioIcon: '#4C3887', modalScrim: 'rgba(32,26,65,0.38)',
} as const;

const textStack = 'Inter, system-ui, "Hiragino Kaku Gothic ProN", "Yu Gothic UI", Meiryo, sans-serif';
const fontFamily = Platform.select({ web: textStack });
const displayFamily = Platform.select({ web: `"DM Sans", ${textStack}` });

export const designTokens = {
  colors,
  space: { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 24, xxxl: 32 },
  radius: { sm: 10, md: 12, input: 10, lg: 16, card: 18, pill: 999 },
  layout: {
    compactBreakpoint: 600, desktopNavBreakpoint: 1000, fullNavBreakpoint: 1100, sidebarBreakpoint: 1050,
    shellMaxWidth: 1536, contentMaxWidth: 1240, libraryMaxWidth: 1320, sidebarWidth: 250,
  },
  control: { minimumTarget: 44, buttonHeight: 48, inputHeight: 48, audioIconSize: 20 },
  focus: { outlineWidth: 3, outlineOffset: 3 },
  opacity: { disabled: 0.5, pressed: 0.75 },
  shadow: { card: '0 3px 0 rgba(40,32,87,0.045)' },
  typography: {
    brand: { fontFamily: displayFamily, fontSize: 22, lineHeight: 28, fontWeight: '800', letterSpacing: -0.6 },
    compactBrand: { fontSize: 20, lineHeight: 28 },
    title: { fontFamily: displayFamily, fontSize: 40, lineHeight: 48, fontWeight: '800', letterSpacing: -1.2 },
    compactTitle: { fontSize: 32, lineHeight: 40, letterSpacing: -0.5 },
    hero: { fontFamily: displayFamily, fontSize: 56, lineHeight: 62, fontWeight: '800', letterSpacing: -1.7 },
    heading: { fontFamily: displayFamily, fontSize: 26, lineHeight: 34, fontWeight: '700', letterSpacing: -0.45 },
    compactHeading: { fontFamily: displayFamily, fontSize: 22, lineHeight: 29, fontWeight: '700' },
    sectionHeading: { fontFamily: displayFamily, fontSize: 22, lineHeight: 29, fontWeight: '700' },
    target: { fontFamily: displayFamily, fontSize: 36, lineHeight: 48, fontWeight: '700' },
    body: { fontFamily, fontSize: 18, lineHeight: 28 },
    muted: { fontFamily, fontSize: 16, lineHeight: 24 },
    eyebrow: { fontFamily, fontSize: 13, lineHeight: 20, fontWeight: '700', letterSpacing: 0.65 },
    label: { fontFamily, fontSize: 16, lineHeight: 24, fontWeight: '600' },
    smallLabel: { fontFamily, fontSize: 14, lineHeight: 20, fontWeight: '600' },
    caption: { fontFamily, fontSize: 14, lineHeight: 20 },
    button: { fontFamily, fontSize: 16, lineHeight: 24, fontWeight: '600', textAlign: 'center' },
    metric: { fontFamily: displayFamily, fontSize: 40, lineHeight: 48, fontWeight: '700', fontVariant: ['tabular-nums'] },
  },
} as const;
