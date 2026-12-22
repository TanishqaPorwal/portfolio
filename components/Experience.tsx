import Image from "next/image";
import { experience } from "@/content/site";
import { Container, SectionHeader, cardClass, stagger } from "./ui";

export default function Experience() {
  return (
    <section id="experience" className="border-t border-line py-24 md:py-32">
      <Container>
        <SectionHeader
          index="02"
          label="Experience"
          sub="Software development at Tata Consultancy Services and AIT Global."
        />

        <ol className="space-y-6">
          {experience.map((job, i) => (
            <li key={`${job.company}-${job.role}`} data-reveal style={stagger(i)}>
              <article className={`${cardClass} p-6 md:p-8`}>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  <div className="flex h-12 w-20 shrink-0 items-center justify-center rounded-xl border border-line bg-surface p-2">
                    <Image src={job.logo} alt="" width={128} height={48} className="h-auto max-h-full w-auto object-contain" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-serif text-2xl font-medium tracking-tight text-ink">{job.role}</h3>
                    <p className="text-ink-soft">{job.company}</p>
                  </div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint sm:pt-2">
                    {job.dates}
                  </p>
                </div>

                <ul className="mt-6 space-y-2.5 text-[15px] leading-relaxed text-ink-soft md:pl-24">
                  {job.bullets.map((b) => (
                    <li key={b} className="relative pl-5">
                      <span aria-hidden className="absolute left-0 top-[0.7em] size-1.5 rounded-full bg-leaves" />
                      {b}
                    </li>
                  ))}
                </ul>

                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-green-ink md:pl-24">
                  {job.tags.join("  ·  ")}
                </p>
              </article>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
