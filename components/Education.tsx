import Image from "next/image";
import { education } from "@/content/site";
import { Container, Eyebrow, SectionHeader, stagger } from "./ui";

export default function Education() {
  return (
    <section id="education" className="border-t border-line py-24 md:py-32">
      <Container>
        <SectionHeader
          index="01"
          label="Education"
          sub="Information Systems Management at Carnegie Mellon, after a computer science degree at Medi-Caps."
        />

        <ol className="divide-y divide-line border-t border-ink">
          {education.map((e, i) => (
            <li
              key={e.school}
              data-reveal
              style={stagger(i)}
              className="grid gap-6 py-10 md:grid-cols-[96px_minmax(0,1fr)] md:gap-10"
            >
              <div className="flex h-16 w-24 items-center justify-center rounded-xl border border-line bg-surface p-2.5">
                <Image src={e.logo} alt="" width={160} height={64} className="h-auto max-h-full w-auto object-contain" />
              </div>

              <div>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <h3 className="font-serif text-3xl font-medium tracking-tight text-ink">{e.school}</h3>
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-faint sm:shrink-0">{e.dates}</p>
                </div>
                <p className="mt-2 text-lg text-ink">{e.degree}</p>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-ink-faint">{e.location}</p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {e.highlights.map((h) => (
                    <li
                      key={h}
                      className="rounded-full bg-jitterbug/70 px-3.5 py-1.5 text-[15px] text-ink"
                    >
                      {h}
                    </li>
                  ))}
                </ul>

                {e.coursework && (
                  <div className="mt-8 grid gap-8 sm:grid-cols-2">
                    {e.coursework.map((c) => (
                      <div key={c.term}>
                        <Eyebrow className="mb-3 text-green-ink">{c.term} coursework</Eyebrow>
                        <ul className="space-y-2 text-[16px] leading-relaxed text-ink-soft">
                          {c.courses.map((course) => (
                            <li key={course} className="relative pl-5">
                              <span aria-hidden className="absolute left-0 top-[0.7em] size-1.5 rounded-full bg-leaves" />
                              {course}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
