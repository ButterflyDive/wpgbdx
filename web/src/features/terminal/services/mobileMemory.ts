// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { QueryClient } from '@tanstack/react-query';
import { isTouchDevice } from '../lib/device.ts';

const LARGE_QUERY_GROUPS = new Set([
  'candles',
  'ict-security',
  'ict-smt',
  'indicator-closed-volume',
  'overlay-bars',
  'footprint-bar',
  'footprint-block',
  'footprint-quote-block',
  'replay-ticks',
  'replay-closed-minutes',
]);

export function pruneInactiveChartQueries(client: QueryClient): void {
  if (!isTouchDevice()) {
    return;
  }
  client.removeQueries({
    predicate: (query) =>
      typeof query.queryKey[0] === 'string' &&
      LARGE_QUERY_GROUPS.has(query.queryKey[0]) &&
      query.getObserversCount() === 0,
  });
}
