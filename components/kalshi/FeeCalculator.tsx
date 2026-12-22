"use client";

import { useId, useMemo, useState } from "react";
import {
  MAX_CONTRACTS,
  MAX_PRICE,
  MIN_CONTRACTS,
  MIN_PRICE,
  formatDollars,
  makerFeeCents,
  parseWhole,
  takerFeeCents,
  takerFeePercent,
} from "@/lib/kalshiFees";

const DEFAULT_PRICE = 50;
const DEFAULT_CONTRACTS = 100;

export default function FeeCalculator() {
  const id = useId();
  const [priceRaw, setPriceRaw] = useState(String(DEFAULT_PRICE));
  const [contractsRaw, setContractsRaw] = useState(String(DEFAULT_CONTRACTS));
  const [lastPrice, setLastPrice] = useState(DEFAULT_PRICE);

  const price = parseWhole(priceRaw, MIN_PRICE, MAX_PRICE);
  const contracts = parseWhole(contractsRaw, MIN_CONTRACTS, MAX_CONTRACTS);
  const valid = price !== null && contracts !== null;

  const onPriceText = (v: string) => {
    setPriceRaw(v);
    const n = parseWhole(v, MIN_PRICE, MAX_PRICE);
    if (n !== null) setLastPrice(n);
  };

  const taker = valid ? takerFeeCents(contracts, price) : null;
  const maker = valid ? makerFeeCents(contracts, price) : null;
  const pct = valid ? takerFeePercent(contracts, price) : null;

  return (
    <div className="rounded-[var(--radius-card)] border border-line bg-surface p-6 shadow-soft md:p-8">
      <div className="grid gap-8 md:grid-cols-2">
        {/* Inputs */}
        <div className="space-y-7">
          <div>
            <label htmlFor={`${id}-price`} className="block text-sm font-medium text-ink">
              Contract price <span className="font-normal text-ink-faint">(cents, 1–99)</span>
            </label>
            <div className="mt-3 flex items-center gap-4">
              <input
                type="range"
                min={MIN_PRICE}
                max={MAX_PRICE}
                step={1}
                value={price ?? lastPrice}
                onChange={(e) => onPriceText(e.target.value)}
                aria-label="Contract price slider, in cents"
                className="h-1.5 flex-1 cursor-pointer accent-[var(--color-green)]"
              />
              <div className="relative">
                <input
                  id={`${id}-price`}
                  inputMode="numeric"
                  value={priceRaw}
                  onChange={(e) => onPriceText(e.target.value)}
                  aria-invalid={price === null}
                  aria-describedby={price === null ? `${id}-price-err` : undefined}
                  className="w-20 rounded-lg border border-rule bg-bg py-2 pl-3 pr-7 font-mono text-sm text-ink focus:border-ink focus:outline-none"
                />
                <span aria-hidden className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 font-mono text-sm text-ink-faint">
                  ¢
                </span>
              </div>
            </div>
            {price === null && (
              <p id={`${id}-price-err`} className="mt-2 text-sm text-[#a4441b]">
                Enter a whole number from 1 to 99.
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`${id}-contracts`} className="block text-sm font-medium text-ink">
              Number of contracts <span className="font-normal text-ink-faint">(1–10,000)</span>
            </label>
            <input
              id={`${id}-contracts`}
              inputMode="numeric"
              value={contractsRaw}
              onChange={(e) => setContractsRaw(e.target.value)}
              aria-invalid={contracts === null}
              aria-describedby={contracts === null ? `${id}-contracts-err` : undefined}
              className="mt-3 w-32 rounded-lg border border-rule bg-bg px-3 py-2 font-mono text-sm text-ink focus:border-ink focus:outline-none"
            />
            {contracts === null && (
              <p id={`${id}-contracts-err`} className="mt-2 text-sm text-[#a4441b]">
                Enter a whole number from 1 to 10,000.
              </p>
            )}
          </div>

          <FeeChart contracts={contracts ?? DEFAULT_CONTRACTS} price={price ?? lastPrice} dimmed={!valid} />
        </div>

        {/* Results */}
        <div aria-live="polite" aria-atomic="true" className="space-y-3">
          <ResultRow
            label="Taker fee"
            note="Trades instantly, pays for speed"
            value={taker !== null ? formatDollars(taker) : "—"}
            emphasis
          />
          <ResultRow label="Maker fee, most markets" note="Posts an order and waits" value={valid ? "$0.00" : "—"} />
          <ResultRow
            label="Maker fee, where one applies"
            note="A quarter of the taker rate"
            value={maker !== null ? formatDollars(maker) : "—"}
          />
          <ResultRow
            label="Taker fee as % of contract cost"
            note={valid ? `Contract cost ${formatDollars(contracts * price)}` : "Price × contracts"}
            value={pct !== null ? `${pct.toFixed(2)}%` : "—"}
          />
        </div>
      </div>

      <div className="mt-8 border-t border-line pt-6">
        <p className="text-[15px] font-medium text-ink">
          Same contract, two prices. Traders reveal how much they value speed by choosing.
        </p>
        <p className="mt-2 text-sm text-ink-faint">
          Simplified illustration based on the general fee formula. Actual fees vary by market and may change. Not
          trading advice.
        </p>
      </div>
    </div>
  );
}

function ResultRow({
  label,
  note,
  value,
  emphasis = false,
}: {
  label: string;
  note: string;
  value: string;
  emphasis?: boolean;
}) {
  return (
    <div
      className={`flex items-baseline justify-between gap-4 rounded-xl px-4 py-3.5 ${
        emphasis ? "bg-jitterbug/60" : "bg-bg"
      }`}
    >
      <div>
        <p className="text-sm font-medium text-ink">{label}</p>
        <p className="mt-0.5 text-xs text-ink-faint">{note}</p>
      </div>
      <p className={`font-mono tabular-nums text-ink ${emphasis ? "text-2xl" : "text-lg"}`}>{value}</p>
    </div>
  );
}

const W = 320;
const H = 150;
const pad = { l: 8, r: 8, t: 22, b: 22 };

/** Taker fee across prices 1–99 for the chosen number of contracts. */
function FeeChart({ contracts, price, dimmed }: { contracts: number; price: number; dimmed: boolean }) {

  const { path, max } = useMemo(() => {
    const pts: [number, number][] = [];
    let m = 0;
    for (let p = MIN_PRICE; p <= MAX_PRICE; p++) {
      const f = takerFeeCents(contracts, p);
      m = Math.max(m, f);
      pts.push([p, f]);
    }
    const x = (p: number) => pad.l + ((p - MIN_PRICE) / (MAX_PRICE - MIN_PRICE)) * (W - pad.l - pad.r);
    const y = (f: number) => H - pad.b - (f / (m || 1)) * (H - pad.t - pad.b);
    return { path: pts.map(([p, f], i) => `${i ? "L" : "M"}${x(p).toFixed(1)},${y(f).toFixed(1)}`).join(" "), max: m };
  }, [contracts]);

  const fee = takerFeeCents(contracts, price);
  const cx = pad.l + ((price - MIN_PRICE) / (MAX_PRICE - MIN_PRICE)) * (W - pad.l - pad.r);
  const cy = H - pad.b - (fee / (max || 1)) * (H - pad.t - pad.b);
  const labelLeft = price > 60;

  return (
    <figure className={dimmed ? "opacity-40" : ""}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        aria-label={`Taker fee for ${contracts.toLocaleString()} contracts across prices from 1 to 99 cents. It is highest at 50 cents. At ${price} cents it is ${formatDollars(fee)}.`}
      >
        <line x1={pad.l} x2={W - pad.r} y1={H - pad.b} y2={H - pad.b} stroke="var(--color-rule)" />
        <path d={path} fill="none" stroke="var(--color-ink)" strokeWidth="1.5" />
        <line x1={cx} x2={cx} y1={pad.t - 6} y2={H - pad.b} stroke="var(--color-mandarin)" strokeDasharray="3 3" />
        <rect x={cx - 4.5} y={cy - 4.5} width="9" height="9" transform={`rotate(45 ${cx} ${cy})`} fill="var(--color-mandarin)" stroke="var(--color-ink)" strokeWidth="1" />
        <text
          x={labelLeft ? cx - 8 : cx + 8}
          y={pad.t - 8}
          textAnchor={labelLeft ? "end" : "start"}
          className="fill-[var(--color-ink)] font-mono text-[10px]"
        >
          {price}¢ · {formatDollars(fee)}
        </text>
        <text x={pad.l} y={H - 6} className="fill-[var(--color-ink-faint)] font-mono text-[9px]">
          1¢
        </text>
        <text x={W / 2} y={H - 6} textAnchor="middle" className="fill-[var(--color-ink-faint)] font-mono text-[9px]">
          50¢
        </text>
        <text x={W - pad.r} y={H - 6} textAnchor="end" className="fill-[var(--color-ink-faint)] font-mono text-[9px]">
          99¢
        </text>
      </svg>
      <figcaption className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-faint">
        Taker fee by contract price
      </figcaption>
    </figure>
  );
}
