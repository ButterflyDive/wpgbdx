// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { extraSupportsText } from '../../../lib/chart-plugins/drawing-tools/extraTools.ts';
import type { DrawingLine } from '../constants.ts';
export const supportsQuickText = (d: DrawingLine) =>
  ([
    'trendline',
    'horizontal',
    'vertical',
    'arrow',
    'channel',
    'rectangle',
    'ellipse',
    'triangle',
    'path',
    'text',
    'note',
    'price-note',
    'fibonacci',
    'fibextension',
    'position',
  ].includes(d.type) ||
    extraSupportsText(d.type)) &&
  !d.measure;
