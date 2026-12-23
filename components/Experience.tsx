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
        <mark
          key={m.index}
          className="rounded-md bg-jitterbug px-1.5 py-0.5 font-medium text-ink"
        >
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
    <section id="experience" className="border-t border-line py-20 md:py-16">
      <Container>
        <SectionHeader label="Experience" className="mb-8" />

        {/* Timeline: a vertical rule on the left with a ring for each role.
            Consecutive roles at the same company share one company header and
            no divider, so a promotion reads as one progression. */}
        <ol className="relative border-t border-ink">
          {experience.map((job, i) => {
            const samePrev = i > 0 && experience[i - 1].company === job.company;
            const sameNext =
              i < experience.length - 1 &&
              experience[i + 1].company === job.company;
            const last = i === experience.length - 1;
            return (
              <li
                key={`${job.company}-${job.role}`}
                data-reveal
                style={stagger(i)}
                className={`relative grid gap-4 pl-8 md:grid-cols-[150px_minmax(0,1fr)_minmax(0,1.45fr)] md:gap-8 ${
                  samePrev ? "pt-1 pb-7 md:pb-6" : "py-7 md:py-6"
                } ${sameNext || last ? "" : "border-b border-line"}`}
              >
                {/* Rule segment: runs the full row, or stops at the last ring. */}
                <span
                  aria-hidden
                  className={`absolute left-[5px] top-0 w-px bg-rule ${
                    last
                      ? samePrev
                        ? "h-[0.6rem]"
                        : "h-[2.1rem] md:h-[1.85rem]"
                      : "bottom-0"
                  }`}
                />
                <span
                  aria-hidden
                  className={`absolute left-0 size-[11px] rounded-full border-2 border-green-ink bg-bg ${
                    samePrev ? "top-[0.6rem]" : "top-[2.1rem] md:top-[1.85rem]"
                  }`}
                />

                <p className="font-mono text-xs whitespace-nowrap text-ink-soft md:pt-1">
                  {job.dates}
                </p>

                <div>
                  {samePrev ? (
                    <h3 className="sr-only">{job.company}</h3>
                  ) : (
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
                      <h3 className="font-serif text-[22px] font-medium leading-tight tracking-tight text-ink">
                        {job.company}
                      </h3>
                    </div>
                  )}
                  <p
                    className={`${samePrev ? "md:pt-1" : "mt-2.5"} font-mono text-[11px] uppercase leading-relaxed tracking-[0.12em]`}
                  >
                    <span className="text-green-ink">{job.role}</span>
                    {job.team && (
                      <span className="text-ink-faint"> · {job.team}</span>
                    )}
                  </p>
                </div>

                <div>
                  <p className="text-[16px] leading-[1.7] text-ink-soft">
                    <Rich text={job.summary} />
                  </p>
                  <p className="mt-3 font-mono text-xs tracking-wide text-ink-faint">
                    {job.tags.join("  ·  ")}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
