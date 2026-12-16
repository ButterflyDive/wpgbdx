// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { createContext, useContext } from 'react';
import {
  updateChartPreferences,
  type ChartPreferences,
} from '../../../hooks/useChartPreferences.ts';

export const ChartPreferenceUpdateContext =
  createContext<(patch: Partial<ChartPreferences>) => unknown>(updateChartPreferences);

export function useUpdateChartPreferences() {
  return useContext(ChartPreferenceUpdateContext);
}
