// free signals: https://194-242-56-10.sslip.io/m/gh
const OPEN_EVENT = 'open-ict-settings';

export function openIctSettings(scope: string) {
  window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: scope }));
}
