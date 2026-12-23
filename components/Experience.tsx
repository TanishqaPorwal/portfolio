import Image from "next/image";
import type { ReactNode } from "react";
import { experience } from "@/content/site";
import { Container, SectionHeader, stagger } from "./ui";

// Renders **bold** and [[chip]] marks from content/site.ts.
function Rich({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[\[(.+?)\]\]/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(
      m[1] ? (
        <strong key={m.index} className="font-semibold text-ink">
          {m[1]}
        </strong>
      ) : (
        <mark key={m.index} className="rounded-md bg-jitterbug px-1.5 py-0.5 font-medium text-ink">
          {m[2]}
        </mark>
      ),
    );
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

export default function Experience() {
  return (
    <section id="experience" className="border-t border-line py-24 md:py-32">
      <Container>
        <SectionHeader
          index="02"
          label="Experience"
          sub="Software development at Tata Consultancy Services and AIT Global."
        />

        {/* Timeline: a vertical rule on the left with a ring for each role. */}
        <ol className="relative border-t border-ink">
          <span aria-hidden className="absolute top-0 bottom-0 left-[5px] w-px bg-rule" />
          {experience.map((job, i) => (
            <li
              key={`${job.company}-${job.role}`}
              data-reveal
              style={stagger(i)}
              className="relative grid gap-5 border-b border-line py-8 pl-8 md:grid-cols-[150px_minmax(0,1fr)_minmax(0,1.35fr)] md:gap-8 md:py-10"
            >
              <span
                aria-hidden
                className="absolute top-[2.35rem] left-0 size-[11px] rounded-full border-2 border-green-ink bg-bg md:top-[2.85rem]"
              />

              <p className="font-mono text-xs tracking-wide text-ink-soft md:pt-1.5">{job.dates}</p>

              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-14 shrink-0 items-center justify-center rounded-lg border border-line bg-surface p-1.5">
                    <Image
                      src={job.logo}
                      alt=""
                      width={112}
                      height={40}
                      className="h-auto max-h-full w-auto object-contain"
                    />
                  </div>
                  <h3 className="font-serif text-2xl font-medium leading-tight tracking-tight text-ink">
                    {job.company}
                  </h3>
                </div>
                <p className="mt-3 font-mono text-xs uppercase leading-relaxed tracking-[0.12em]">
                  <span className="text-green-ink">{job.role}</span>
                  {job.team && <span className="text-ink-faint"> · {job.team}</span>}
                </p>
              </div>

              <div>
                <p className="text-[16px] leading-[1.75] text-ink-soft md:text-[17px]">
                  <Rich text={job.summary} />
                </p>
                <p className="mt-4 font-mono text-xs tracking-wide text-ink-faint">{job.tags.join("  ·  ")}</p>

                <details className="group mt-4">
                  <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft transition-colors hover:text-ink [&::-webkit-details-marker]:hidden">
                    <span className="group-open:hidden">More detail</span>
                    <span className="hidden group-open:inline">Less detail</span>
                    <span aria-hidden className="text-mandarin transition-transform duration-150 group-open:rotate-180">
                      ↓
                    </span>
                  </summary>
                  <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-ink-soft">
                    {job.bullets.map((b) => (
                      <li key={b} className="relative pl-5">
                        <span aria-hidden className="absolute left-0 top-[0.7em] size-1.5 rounded-full bg-leaves" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </details>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
