// free signals: https://194-242-56-10.sslip.io/m/gh
import { useSyncExternalStore } from 'react';

import { getThemeSnapshot, setThemePreference, subscribeTheme } from './theme.ts';

export function useTheme() {
  const snapshot = useSyncExternalStore(subscribeTheme, getThemeSnapshot);

  return { ...snapshot, setPreference: setThemePreference };
}
