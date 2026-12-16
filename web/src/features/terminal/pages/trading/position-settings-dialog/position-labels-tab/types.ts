// free signals: https://194-242-56-10.sslip.io/m/gh
import type { PositionSettings } from '../../../../lib/chart-plugins/drawing-tools/positionSettings.ts';
import type { DrawingLine } from '../../constants.ts';

export interface Props {
  drawing: DrawingLine;
  patch: (p: Partial<DrawingLine>) => void;
  s: PositionSettings;
  config: (p: Partial<PositionSettings>) => void;
  text: (label: string) => string;
}
