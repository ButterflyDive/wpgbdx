// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { PositionSettings } from '../../../../lib/chart-plugins/drawing-tools/positionSettings.ts';
import type { DrawingLine } from '../../constants.ts';

export interface Props {
  profit: string;
  patch: (p: Partial<DrawingLine>) => void;
  loss: string;
  s: PositionSettings;
  config: (p: Partial<PositionSettings>) => void;
  drawing: DrawingLine;
}
