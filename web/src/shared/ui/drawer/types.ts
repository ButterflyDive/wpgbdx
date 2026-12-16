// free signals: https://194-242-56-10.sslip.io/m/gh
import type { ReactNode } from 'react';

import type { Loadable } from '../types.ts';

export interface DrawerProps extends Loadable {
  label: string;
  title: string;
  children: ReactNode;
  closeLabel: string;
}
