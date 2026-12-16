// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { Loadable } from '../types.ts';

export interface SwitchProps extends Loadable {
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
  isDisabled?: boolean;
  className?: string;
  labelHidden?: boolean;
}
