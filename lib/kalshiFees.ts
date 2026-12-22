// Kalshi trading-fee formulas, in whole-number arithmetic so results are exact.
// C = number of contracts, p = price in whole cents (1–99). Results are in cents,
// rounded up to the next cent.
//
// Taker: ceil(0.07 × C × P × (1 − P)) with P in dollars.
// Maker (only in markets that charge one): a quarter of the taker rate, 0.0175.
//
// Source check (Dec 2026): the taker formula matches OddsShopper's summary of
// Kalshi's fee schedule, which also says the maker rate is one quarter of the
// taker formula. Kalshi's own fee-schedule page could not be fetched.
// TODO: confirm both against https://kalshi.com/fee-schedule before publishing.

export const MIN_PRICE = 1;
export const MAX_PRICE = 99;
export const MIN_CONTRACTS = 1;
export const MAX_CONTRACTS = 10_000;

export const takerFeeCents = (C: number, p: number) => Math.ceil((7 * C * p * (100 - p)) / 10_000);
export const makerFeeCents = (C: number, p: number) => Math.ceil((175 * C * p * (100 - p)) / 1_000_000);

/** Taker fee as a percentage of the contract cost (price × contracts). */
export const takerFeePercent = (C: number, p: number) => (takerFeeCents(C, p) * 100) / (C * p);

export const formatDollars = (cents: number) =>
  (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });

/**
 * Parses a whole number from user input. Returns null for empty,
 * non-numeric, fractional or out-of-range input, so callers never show NaN.
 */
export function parseWhole(raw: string, min: number, max: number): number | null {
  const t = raw.trim().replace(/,/g, "");
  if (!/^\d+$/.test(t)) return null;
  const n = Number(t);
  return n >= min && n <= max ? n : null;
}
