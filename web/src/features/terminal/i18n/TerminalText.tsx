// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { useTerminalText } from './useTerminalText.ts';

export function TerminalText({ label }: { label: string }) {
  const text = useTerminalText();

  return text(label);
}
