// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export function isTouchDevice(): boolean {
  return (
    typeof window !== 'undefined' &&
    (window.innerWidth < 768 ||
      (typeof window.matchMedia === 'function' &&
        window.matchMedia('(pointer: coarse)').matches))
  );
}
