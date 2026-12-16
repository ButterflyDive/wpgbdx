// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { useEffect, useState } from 'react';
import {
  getSymbolChartPresets,
  symbolChartPresetEventName,
} from '../../services/chartSymbolPresets.ts';

export function useTradingPresetCatalog() {
  const [chartPresets, setChartPresets] = useState(getSymbolChartPresets);

  useEffect(() => {
    const refresh = () => {
      setChartPresets(getSymbolChartPresets());
    };
    window.addEventListener(symbolChartPresetEventName(), refresh);

    return () => window.removeEventListener(symbolChartPresetEventName(), refresh);
  }, []);

  return { chartPresets };
}
