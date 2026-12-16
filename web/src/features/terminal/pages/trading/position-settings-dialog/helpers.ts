// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export const cash = (n: number) =>
  Number.isFinite(n)
    ? n.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })
    : '—';
