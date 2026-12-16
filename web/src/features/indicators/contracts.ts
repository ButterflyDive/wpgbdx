// free signals: https://194-242-56-10.sslip.io/m/gh
/** Renderer-neutral outputs for trusted native calculations and isolated Pine plots. */
export interface IndicatorPoint {
  readonly time: number;
  readonly value: number;
}

export interface IndicatorPlot {
  readonly lineWidth?: 1 | 2 | 3 | 4;
  readonly id: string;
  readonly label: string;
  readonly color: string;
  readonly points: readonly IndicatorPoint[];
}
