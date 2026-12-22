import Image from "next/image";
import { about, education, skills } from "@/content/site";
import { Container, Eyebrow, SectionHeader, stagger } from "./ui";

export default function About() {
  return (
    <section id="about" className="border-t border-line py-24 md:py-32">
      <Container>
        <SectionHeader index="01" label="About" sub="Product, engineering and working directly with the people who use what I build." />

        <div className="grid gap-14 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div>
            <ul className="divide-y divide-line border-y border-line">
              {about.tracks.map((t, i) => (
                <li key={t.verb} data-reveal style={stagger(i)}>
                  <a
                    href={t.href}
                    className="group flex items-baseline gap-4 py-4 transition-colors duration-150 hover:text-ink"
                  >
                    <span className="w-36 shrink-0 font-serif text-xl font-medium text-ink">{t.verb}</span>
                    <span className="flex-1 text-[15px] text-ink-soft group-hover:text-ink">{t.text}</span>
                    <span
                      aria-hidden
                      className="text-mandarin transition-transform duration-150 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-10 space-y-5 text-[16px] leading-relaxed text-ink-soft" data-reveal>
              {about.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>

          <div>
            <Eyebrow className="mb-5">Education</Eyebrow>
            <ul className="space-y-8">
              {education.map((e, i) => (
                <li key={e.school} className="flex gap-4" data-reveal style={stagger(i)}>
                  <div className="flex h-12 w-20 shrink-0 items-center justify-center rounded-xl border border-line bg-surface p-2">
                    <Image src={e.logo} alt="" width={128} height={48} className="h-auto max-h-full w-auto object-contain" />
                  </div>
                  <div>
                    <h3 className="font-medium text-ink">{e.school}</h3>
                    <p className="text-sm text-ink-soft">{e.degree}</p>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-faint">
                      {e.location} · {e.dates}
                    </p>
                    <ul className="mt-2 space-y-1 text-sm text-ink-soft">
                      {e.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20" data-reveal>
          <Eyebrow className="mb-5">Skills</Eyebrow>
          <dl className="divide-y divide-line border-y border-line">
            {skills.map((s) => (
              <div key={s.label} className="grid gap-2 py-4 md:grid-cols-[200px_1fr] md:gap-6">
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint md:pt-0.5">
                  {s.label}
                </dt>
                <dd className="text-[15px] text-ink-soft">{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
