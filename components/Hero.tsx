import Image from "next/image";
import { profile, stats } from "@/content/site";
import CountUp from "./CountUp";
import { Container, stagger } from "./ui";

export default function Hero() {
  return (
    <section id="top" className="pt-14 pb-24 md:pt-20 md:pb-32">
      <Container className="grid items-start gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] md:gap-16">
        {/* Left: photo and actions */}
        <div className="rise mx-auto w-full max-w-[340px] md:mx-0" style={stagger(0)}>
          <div className="overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface shadow-soft">
            <Image
              src="/images/headshot.jpg"
              alt="Tanishqa Porwal"
              width={900}
              height={1346}
              preload
              fetchPriority="high"
              sizes="(min-width: 768px) 340px, 90vw"
              className="aspect-[4/5] h-auto w-full object-cover object-top"
            />
          </div>

          <div className="mt-6 flex flex-col items-center gap-4">
            <p className="inline-flex items-center gap-2 rounded-full border border-rule bg-surface px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-mandarin opacity-50" />
                <span className="relative inline-flex size-2 rounded-full bg-mandarin" />
              </span>
              {profile.availability}
            </p>

            <a
              href="#contact"
              className="rounded-full bg-ink px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-bg transition-[transform,background-color] duration-150 hover:-translate-y-0.5 hover:bg-green-ink"
            >
              Leave a note
            </a>

            <ul className="flex gap-5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft">
              <li>
                <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
                  Résumé
                </a>
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Right: name, roles, intro, stats */}
        <div className="md:pt-6">
          <h1
            className="rise font-serif text-5xl font-medium leading-[1.02] tracking-tight text-ink sm:text-6xl md:text-7xl"
            style={stagger(1)}
          >
            {profile.name}
            <span className="text-green">.</span>
          </h1>

          <ul
            aria-label="Roles"
            className="rise mt-6 flex flex-wrap gap-x-2 gap-y-1 font-mono text-xs uppercase leading-relaxed tracking-[0.1em] text-ink lg:text-[13px]"
            style={stagger(2)}
          >
            {profile.roles.map((r, i) => (
              <li key={r} className="flex gap-2">
                {i > 0 && (
                  <span aria-hidden className="text-green">
                    ·
                  </span>
                )}
                {r}
              </li>
            ))}
          </ul>
          <p
            className="rise mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-faint"
            style={stagger(3)}
          >
            {profile.subline.join("  ·  ")}
          </p>

          <p className="rise mt-8 max-w-xl text-[17px] leading-relaxed text-ink-soft" style={stagger(4)}>
            {profile.intro}
          </p>

          <div className="rise mt-12 border-t border-ink pt-8" style={stagger(5)}>
            <dl className="grid gap-8 sm:grid-cols-3">
              {stats.map((s) => (
                <div key={s.label} className="group">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-mono text-4xl tracking-tight text-ink transition-colors duration-200 group-hover:text-mandarin">
                    <CountUp value={s.value} suffix={s.suffix} />
                  </dd>
                  <dd aria-hidden className="mt-2 text-sm font-medium text-ink">
                    {s.label}
                  </dd>
                  <dd className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-faint">
                    {s.source}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
