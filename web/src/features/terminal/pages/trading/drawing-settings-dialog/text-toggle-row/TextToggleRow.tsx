// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { ControlInput } from '../../../../../../shared/ui/control-primitives/ControlPrimitives.tsx';
import { useTerminalText } from '../../../../i18n/useTerminalText.ts';
import {
  DrawingColor,
  DrawingSettingsRow as SettingsRow,
} from '../../drawing-settings-controls/DrawingSettingsControls.tsx';

export function TextToggleRow({
  label,
  enabled,
  color,
  fallback,
  onToggle,
  onColor,
}: {
  label: string;
  enabled: boolean;
  color: string;
  fallback: string;
  onToggle: (v: boolean) => void;
  onColor: (c: string) => void;
}) {
  const text = useTerminalText();

  return (
    <SettingsRow label={label}>
      <ControlInput
        aria-label={text(label)}
        type="checkbox"
        checked={enabled}
        onChange={(e) => onToggle(e.target.checked)}
      />
      <DrawingColor
        label={label + ' color'}
        value={color || fallback}
        onChange={(value) => onColor(value)}
      />
    </SettingsRow>
  );
}
