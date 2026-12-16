// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
/**
 * localStorage access that never throws (private mode, quota, disabled storage):
 * callers treat a failure as "nothing stored" and retry on the next run.
 */
export function readStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStorage(key: string, value: string | null) {
  try {
    if (value === null) {
      window.localStorage.removeItem(key);
    } else {
      window.localStorage.setItem(key, value);
    }
  } catch {
    // Storage unavailable: the value is simply not kept.
  }
}
