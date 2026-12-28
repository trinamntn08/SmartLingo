import { createContext, useContext, useState, type ReactNode } from 'react';
import { Button } from './controls';

const key = 'smartlingo.romaji.v1';
export const RomajiContext = createContext({ visible: true, toggle: () => {} });

function readPreference() {
  try { return globalThis.localStorage?.getItem(key) !== 'off'; }
  catch { return true; }
}

export function RomajiPreference({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(readPreference);
  function toggle() {
    setVisible(!visible);
    try { globalThis.localStorage?.setItem(key, visible ? 'off' : 'on'); }
    catch { /* Keep the choice in memory when browser storage is unavailable. */ }
  }
  return <RomajiContext.Provider value={{ visible, toggle }}>{children}</RomajiContext.Provider>;
}

export function RomajiToggle() {
  const { visible, toggle } = useContext(RomajiContext);
  return <Button compact quiet onPress={toggle}>{visible ? 'Hide romaji' : 'Show romaji'}</Button>;
}
