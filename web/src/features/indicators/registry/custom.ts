// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { IndicatorDefinition } from './types.ts';
import { marketStructureDefinition } from '../../market-studies/definitions/market-structure.ts';
import { trendlineDefinition } from '../../market-studies/definitions/trendline-architect.ts';
import { volumeWatchDefinition } from '../../market-studies/definitions/volume-watch.ts';
import { pineDefinition } from '../../pine/model/definition.ts';

// Add project-owned indicator definitions here. Workspaces retain unknown definitions and inputs.
export const customIndicators: readonly IndicatorDefinition[] = [
  pineDefinition,
  volumeWatchDefinition,
  trendlineDefinition,
  marketStructureDefinition,
];
