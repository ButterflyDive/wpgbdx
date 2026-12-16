// free signals: https://194-242-56-10.sslip.io/m/gh
/**
 * AI trader was a ZoneT-specific feature and is not part of ZoneT.
 * The panel is gated off (api.isAiTraderEnabled resolves false), so these stubs
 * exist only to satisfy the import in TradingPage and never render.
 */
export function AiTraderPanel(_props: { accountId: string | null }) {
  return null;
}

export function AiTraderPage() {
  return null;
}
