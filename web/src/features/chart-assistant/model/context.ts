// free signals: https://194-242-56-10.sslip.io/m/gh
import type { ChartAnalysisHost } from '../../terminal/pages/trading/chart-analysis-context/helpers.ts';

/** A proposal belongs to one chart interval and one drawing-analysis session. */
export function assistantScope(host: ChartAnalysisHost | null | undefined) {
  return JSON.stringify([
    host?.scope ?? 'pine-only',
    host?.symbol,
    host?.timeframe,
    host?.current?.id ?? null,
  ]);
}
