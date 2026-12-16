// free signals: https://194-242-56-10.sslip.io/m/gh
export const MT5_SETTINGS_EVENT = 'zonetrading:mt5-indicator-settings';

export function openMt5IndicatorSettings(scope: string, instanceId?: string) {
  window.dispatchEvent(
    new CustomEvent(MT5_SETTINGS_EVENT, { detail: { scope, instanceId } }),
  );
}
