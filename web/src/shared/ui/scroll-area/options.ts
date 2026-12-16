// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { PartialOptions } from 'overlayscrollbars';

export const overlayScrollbarOptions: PartialOptions = {
  overflow: {
    x: 'hidden',
    y: 'scroll',
  },

  scrollbars: {
    theme: 'zt-scrollbar',
    autoHide: 'never',
    visibility: 'auto',
    dragScroll: true,
    clickScroll: false,
  },
};
