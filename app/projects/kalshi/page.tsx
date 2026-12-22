import type { Metadata } from "next";
import type { ReactNode } from "react";
import { CaseHeader, CaseSection, NextProject, Prose } from "@/components/CaseStudy";
import FeeCalculator from "@/components/kalshi/FeeCalculator";
import { cardClass, stagger } from "@/components/ui";

export const metadata: Metadata = {
  title: "Kalshi: pricing a two-sided market · Tanishqa Porwal",
  description:
    "Why does Kalshi charge impatient traders more? Economic analysis and product strategy for a two-sided market, with an interactive fee calculator.",
};

// TODO: set to "/docs/kalshi-deck.pdf" (and copy the deck into public/docs)
// once all teammates are happy for the deck to be public.
const DECK_HREF: string | null = null;

/** A visible placeholder, so missing content is easy to spot in review. */
function Todo({ children }: { children: ReactNode }) {
  return (
    <span className="rounded bg-bumblebee/50 px-1.5 py-0.5 font-mono text-[12px] text-ink">[TODO: {children}]</span>
  );
}

const SOURCES = {
  ebglaw: "https://www.ebglaw.com/commercial-litigation-update/prediction-markets-v-state-gaming-laws-the-kalshi-litigation-gamble",
  sacra: "https://sacra.com/research/kalshi-at-3b-year/",
  sigmaValuation: "https://sigma.world/news/kalshi-raises-1b-40b-valuation/",
  cftc: "https://www.cftc.gov/filings/orgrules/rule091222kexdcm003.pdf",
  tickerTracker: "https://ticker-tracker.com/kalshi/volume",
  sigmaVolume: "https://sigma.world/news/us-prediction-market-volume-reaches-over-120b-in-october/",
  oddsshopper: "https://www.oddsshopper.com/articles/betting-101/kalshi-fees",
  nextio: "https://next.io/news/betting/prediction-markets-seize-27pc-world-cup-share/",
  kalshiHelp: "https://help.kalshi.com/en/articles/13823851",
  theblock:
    "https://www.theblock.co/news/regulation/2026-09-26-kalshi-loses-appeal-over-ohio-and-tennessee-sports-betting-laws-widening-circuit-split-416937",
};

const stats: { value: string; label: string; source?: string }[] = [
  { value: "$40B", label: "Valuation, reported fall 2026", source: SOURCES.sigmaValuation },
  { value: "~$3.5B", label: "Annualized revenue, June 2026 (Sacra estimate)", source: SOURCES.sacra },
  // TODO: none of the deck's readable sources shows ~60% for early 2026; confirm which one does.
  { value: "~60%", label: "Share of prediction-market volume, early 2026" },
];

const concepts = [
  {
    name: "Price elasticity",
    insight:
      "Frequent traders may be more fee-sensitive, because fees add up across trades. Raising fees could lose them first.",
    note: "Hypothesis",
  },
  {
    name: "Second-degree price discrimination",
    insight:
      "Kalshi can't see each trader's willingness to pay, so it offers a menu: pay for speed or wait. Traders sort themselves.",
  },
  {
    name: "Cross-side network effects",
    insight:
      "More makers mean more available orders and tighter spreads for takers. More takers mean more potential trades for makers.",
  },
  {
    name: "Oligopoly and entry barriers",
    insight:
      "Federal licensing, liquidity and legal risk limit entry. Large exchanges compete on fees, while liquidity helps keep fees above marginal cost.",
  },
];

export default function KalshiPage() {
  let n = 0;
  const next = () => ++n;

  return (
    <article>
      <CaseHeader
        tagline="Case study · Economic analysis"
        title="Why does Kalshi charge impatient traders more?"
        lead={<p>Economic analysis and product strategy for a two-sided market.</p>}
        meta={[
          { label: "My role", value: <Todo>which slides or analysis I did</Todo> },
          { label: "Team", value: "Cayden Knight, Tanishqa Porwal, Steven Yan" },
          // From the course page: Economic Analysis, presentations Nov 30 – Dec 2, 2026.
          { label: "Context", value: "Economic Analysis, Carnegie Mellon · Dec 2026" },
        ]}
        tags={["Pricing", "Platform economics", "Product strategy"]}
      />

      <CaseSection index={next()} heading="The short answer">
        <div className="max-w-2xl rounded-[var(--radius-card)] border border-line bg-surface p-6 text-[17px] leading-relaxed text-ink shadow-soft">
          Kalshi is a two-sided platform, so liquidity is its main advantage. It should keep maker fees low to attract
          orders, and charge takers for speed.
        </div>
      </CaseSection>

      <CaseSection index={next()} heading="Context">
        <Prose>
          Kalshi is a regulated exchange for yes/no contracts on real events. Users trade with each other, and Kalshi
          earns trading fees.
        </Prose>
        <dl className="grid gap-4 pt-2 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.value} className="rounded-xl border border-line bg-surface p-5">
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-faint">As of 2026</dt>
              <dd className="mt-2 font-mono text-3xl tracking-tight text-ink">{s.value}</dd>
              <dd className="mt-1 text-sm text-ink-soft">{s.label}</dd>
              <dd className="mt-3 text-xs">
                {s.source ? (
                  <a
                    href={s.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono uppercase tracking-[0.12em] text-green-ink underline decoration-rule underline-offset-4 hover:decoration-green-ink"
                  >
                    Source ↗
                  </a>
                ) : (
                  <Todo>source</Todo>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </CaseSection>

      <CaseSection index={next()} heading="Try the fee menu">
        <Prose>
          A taker trades instantly against an order already on the book. A maker posts an order and waits for someone
          to take it. Change the price and size to see what each side pays.
        </Prose>
        <FeeCalculator />
      </CaseSection>

      <CaseSection index={next()} heading="Four concepts, applied">
        <ul className="grid gap-4 sm:grid-cols-2">
          {concepts.map((c, i) => (
            <li key={c.name} className={`${cardClass} p-5`} data-reveal style={stagger(i)}>
              <h3 className="font-serif text-xl font-medium tracking-tight text-ink">{c.name}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{c.insight}</p>
              {c.note && (
                <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-faint">{c.note}</p>
              )}
            </li>
          ))}
        </ul>
      </CaseSection>

      <CaseSection index={next()} heading="Recommendation">
        <h3 className="font-serif text-xl font-medium tracking-tight text-ink">
          Expand maker incentives in thin markets.
        </h3>
        <dl className="max-w-2xl divide-y divide-line border-y border-line">
          {[
            ["Why", "More maker orders improve liquidity, which attracts takers."],
            ["Test", "Pilot higher maker rewards in a set of thin markets, with similar markets as a control."],
            ["Metrics", "Bid-ask spread, order depth, taker volume."],
            [
              "Main risk",
              "Paying for orders that would have been posted anyway, or that disappear when rewards end.",
            ],
          ].map(([k, v]) => (
            <div key={k} className="grid gap-1 py-3.5 sm:grid-cols-[120px_1fr] sm:gap-6">
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint sm:pt-1">{k}</dt>
              <dd className="text-[15px] text-ink-soft">{v}</dd>
            </div>
          ))}
        </dl>
        <Prose>We also recommended two smaller moves:</Prose>
        <ul className="max-w-2xl space-y-2 text-[15px] text-ink-soft">
          <li className="relative pl-5">
            <span aria-hidden className="absolute left-0 top-[0.7em] size-1.5 rounded-full bg-leaves" />
            Expand distribution partnerships, such as Robinhood-style integrations.
          </li>
          <li className="relative pl-5">
            <span aria-hidden className="absolute left-0 top-[0.7em] size-1.5 rounded-full bg-leaves" />
            Pilot non-sports contracts where legally permitted.
          </li>
        </ul>
      </CaseSection>

      <CaseSection index={next()} heading="What I'd want to verify">
        <ul className="max-w-2xl space-y-3 text-[16px] leading-relaxed text-ink-soft">
          <li className="relative pl-5">
            <span aria-hidden className="absolute left-0 top-[0.72em] size-1.5 rounded-full bg-leaves" />
            Whether 2026 volume growth came from a demand shift, a supply change, or both.
          </li>
          <li className="relative pl-5">
            <span aria-hidden className="absolute left-0 top-[0.72em] size-1.5 rounded-full bg-leaves" />
            Whether frequent traders really are more fee-elastic, which needs data from a fee change.
          </li>
        </ul>
      </CaseSection>

      <CaseSection index={next()} heading="Credits, sources and deck">
        <dl className="max-w-2xl divide-y divide-line border-y border-line">
          <div className="grid gap-1 py-3.5 sm:grid-cols-[160px_1fr] sm:gap-6">
            <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint sm:pt-1">Team</dt>
            <dd className="text-[15px] text-ink-soft">Cayden Knight, Tanishqa Porwal, Steven Yan</dd>
          </div>
          <div className="grid gap-1 py-3.5 sm:grid-cols-[160px_1fr] sm:gap-6">
            <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint sm:pt-1">
              My contribution
            </dt>
            <dd className="text-[15px] text-ink-soft">
              <Todo>my contribution</Todo>
            </dd>
          </div>
          <div className="grid gap-1 py-3.5 sm:grid-cols-[160px_1fr] sm:gap-6">
            <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint sm:pt-1">AI disclosure</dt>
            <dd className="text-[15px] text-ink-soft">Claude was used for research and slide drafting.</dd>
          </div>
        </dl>

        <div className="pt-2">
          {DECK_HREF ? (
            <a
              href={DECK_HREF}
              download
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-bg transition-[transform,background-color] duration-150 hover:-translate-y-0.5 hover:bg-green-ink"
            >
              Download the full deck <span aria-hidden>↓</span>
            </a>
          ) : (
            <Todo>deck download, once teammates agree it can be public</Todo>
          )}
        </div>

        <div className="pt-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint">Sources</p>
          <ol className="mt-3 space-y-1.5 text-sm">
            {Object.values(SOURCES).map((url) => (
              <li key={url} className="break-all">
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink-soft underline decoration-rule underline-offset-4 transition-colors duration-150 hover:text-ink hover:decoration-green-ink"
                >
                  {url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                </a>
                <span aria-hidden className="ml-1 text-mandarin">
                  ↗
                </span>
              </li>
            ))}
          </ol>
        </div>
      </CaseSection>

      <NextProject current="kalshi" />
    </article>
  );
}
