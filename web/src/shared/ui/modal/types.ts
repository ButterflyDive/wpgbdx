// free signals: https://194-242-56-10.sslip.io/m/gh
import type { ReactNode } from 'react';

import type { Loadable } from '../types.ts';

export interface ModalProps extends Loadable {
  label: string;
  title: string;
  children: ReactNode;
  closeLabel: string;
  className?: string;
  triggerClassName?: string;
  bodyClassName?: string;
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  hideTrigger?: boolean;
  hideFooter?: boolean;
  titleHidden?: boolean;
  containerClassName?: string;
  backdropClassName?: string;
  footer?: ReactNode;
  isDismissable?: boolean;
}
