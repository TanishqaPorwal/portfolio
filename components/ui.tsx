import type { CSSProperties, ReactNode } from "react";
import type { Tint } from "@/content/site";

export const tintBg: Record<Tint, string> = {
  peach: "bg-peach",
  jitterbug: "bg-jitterbug",
  leaves: "bg-leaves/40",
  bumblebee: "bg-bumblebee/30",
};

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1040px] px-6 ${className}`}>{children}</div>;
}

// Stagger index for reveal/rise animations.
export const stagger = (i: number) => ({ "--i": i }) as CSSProperties;

export function Eyebrow({
  children,
  className = "",
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <p className={`font-mono text-[11px] uppercase tracking-[0.18em] text-ink-faint ${className}`} style={style}>
      {children}
    </p>
  );
}

export function SectionHeader({ index, label, sub }: { index: string; label: string; sub?: string }) {
  return (
    <header className="mb-12" data-reveal>
      <Eyebrow className="mb-4">
        {index} · {label}
      </Eyebrow>
      <h2 className="font-serif text-4xl font-medium tracking-tight text-ink md:text-5xl">
        {label}
        <span className="text-green">.</span>
      </h2>
      {sub && <p className="mt-4 max-w-2xl text-ink-soft">{sub}</p>}
    </header>
  );
}

export function ArrowLink({
  href,
  children,
  external = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-ink-soft transition-[gap,color] duration-150 hover:gap-2.5 hover:text-ink ${className}`}
    >
      {children}
      <span aria-hidden className="text-mandarin">
        {external ? "↗" : "→"}
      </span>
    </a>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-line bg-bg px-2.5 py-1 font-mono text-[11px] tracking-wide text-ink-soft">
      {children}
    </span>
  );
}

export const cardClass =
  "rounded-[var(--radius-card)] border border-line bg-surface shadow-soft transition-[transform,box-shadow,border-color] duration-[180ms] ease-out hover:-translate-y-0.5 hover:border-rule hover:shadow-lift";
