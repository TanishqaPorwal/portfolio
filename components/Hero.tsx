import Image from "next/image";
import { profile } from "@/content/site";
import { Container, stagger } from "./ui";

const links = [
  { label: "Résumé", href: profile.resume, primary: true },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "GitHub", href: profile.github },
];

export default function Hero() {
  return (
    <section id="top" className="pt-12 pb-24 md:pt-20 md:pb-32">
      <Container className="grid items-center gap-12 md:grid-cols-[minmax(0,8fr)_minmax(0,5fr)] md:gap-16">
        {/* Left: availability, name, roles, intro, links */}
        <div>
          <p
            className="rise inline-flex items-center gap-2 rounded-full border border-rule bg-surface px-3.5 py-1.5 font-mono text-[11px] whitespace-nowrap uppercase tracking-[0.08em] text-ink-soft sm:tracking-[0.14em]"
            style={stagger(0)}
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-mandarin opacity-50" />
              <span className="relative inline-flex size-2 rounded-full bg-mandarin" />
            </span>
            {profile.availability}
          </p>

          <h1
            className="rise mt-7 font-serif text-5xl font-medium leading-[1.08] tracking-tight text-ink sm:text-6xl md:text-7xl"
            style={stagger(1)}
          >
            <span className="name-highlight">
              {profile.name}
              <span className="text-green">.</span>
            </span>
          </h1>

          <ul
            aria-label="Roles"
            className="rise mt-6 flex flex-wrap gap-x-2 gap-y-1 font-mono text-xs uppercase leading-relaxed tracking-[0.1em] text-ink lg:text-[13px]"
            style={stagger(2)}
          >
            {profile.roles.map((r, i) => (
              <li key={r} className="flex gap-2">
                {r}
                {i < profile.roles.length - 1 && (
                  <span aria-hidden className="text-green">
                    ·
                  </span>
                )}
              </li>
            ))}
          </ul>
          <p
            className="rise mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-faint"
            style={stagger(3)}
          >
            {profile.subline.join("  ·  ")}
          </p>

          <p className="rise mt-8 max-w-xl text-[17px] leading-relaxed text-ink-soft md:text-lg" style={stagger(4)}>
            {profile.intro}
          </p>

          <ul className="rise mt-10 flex flex-wrap gap-3" style={stagger(5)}>
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] transition-[transform,background-color,border-color,color] duration-150 hover:-translate-y-0.5 ${
                    l.primary
                      ? "bg-ink text-bg hover:bg-green-ink"
                      : "border border-ink/80 bg-surface text-ink hover:border-green-ink hover:text-green-ink"
                  }`}
                >
                  {l.label}
                  <span aria-hidden className={l.primary ? "text-bumblebee" : "text-mandarin"}>
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: photo. Shown first on small screens. */}
        <div
          className="rise order-first mx-auto w-full max-w-[260px] md:order-none md:max-w-[360px]"
          style={stagger(1)}
        >
          <div className="overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface shadow-soft">
            <Image
              src="/images/headshot.jpg"
              alt="Tanishqa Porwal"
              width={900}
              height={1346}
              preload
              fetchPriority="high"
              sizes="(min-width: 768px) 360px, 260px"
              className="aspect-[4/5] h-auto w-full object-cover object-top"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
