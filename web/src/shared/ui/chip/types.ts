// free signals: https://194-242-56-10.sslip.io/m/gh
import type { ReactNode } from 'react';
import type { ComponentProps } from 'react';
import type { Chip as HeroChip } from '@heroui/react';

import type { Loadable } from '../types.ts';

export interface ChipProps extends Loadable {
  children: ReactNode;
  color?: ComponentProps<typeof HeroChip>['color'];
}
