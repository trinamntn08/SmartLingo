import { Image } from 'react-native';
import { paths } from './iconPaths';
import { colors } from './theme';

export type IconName = keyof typeof paths;

export function Icon({ name, size = 20, color = colors.ink }: { name: IconName; size?: number; color?: string }) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
  return <Image accessible={false} aria-hidden source={{ uri: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}` }}
    style={{ width: size, height: size, flexShrink: 0 }} />;
}
