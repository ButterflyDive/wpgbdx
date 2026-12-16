// free signals: https://194-242-56-10.sslip.io/m/gh
export function readRecent(key: string): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');

    return Array.isArray(value)
      ? value.filter((item): item is string => typeof item === 'string').slice(0, 10)
      : [];
  } catch {
    return [];
  }
}
