// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { Spinner as HeroSpinner } from '@heroui/react';

import { SkeletonBlock } from '../skeleton-block/SkeletonBlock.tsx';
import type { Loadable } from '../types.ts';

export function Spinner({ skeleton }: Loadable) {
  return skeleton ? (
    <SkeletonBlock
      width={24}
      height={24}
    />
  ) : (
    <HeroSpinner />
  );
}
