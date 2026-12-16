// free signals: https://194-242-56-10.sslip.io/m/gh
import type { ComponentProps } from 'react';
import type { Button as HeroButton } from '@heroui/react';

import type { Loadable } from '../types.ts';

export type ButtonProps = ComponentProps<typeof HeroButton> & Loadable;

export type ButtonVariant = NonNullable<ButtonProps['variant']>;
