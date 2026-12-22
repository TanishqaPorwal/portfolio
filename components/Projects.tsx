import Image from "next/image";
import { projects, type Project } from "@/content/site";
import ShowMore from "./ShowMore";
import { ArrowLink, Container, Eyebrow, SectionHeader, Tag, cardClass, stagger, tintBg } from "./ui";

const VISIBLE = 3;

function ProjectCard({ p, index, reveal = true }: { p: Project; index: number; reveal?: boolean }) {
  return (
    <article
      className={`${cardClass} grid overflow-hidden md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]`}
      {...(reveal ? { "data-reveal": "" } : {})}
      style={stagger(index)}
    >
      <div className="flex flex-col p-6 md:p-8">
        <Eyebrow>
          {p.tagline}
          {p.status && <span className="ml-2 whitespace-nowrap rounded-full bg-jitterbug px-2 py-0.5 text-ink-soft">{p.status}</span>}
        </Eyebrow>
        <h3 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink">
          {p.title}
          <span className="text-green">.</span>
        </h3>
        <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">{p.overview}</p>

        {p.why && (
          <div className="mt-5">
            <Eyebrow className="mb-1.5">Why I built it</Eyebrow>
            <p className="text-[15px] leading-relaxed text-ink-soft">{p.why}</p>
          </div>
        )}

        {p.tools.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {p.tools.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        )}

        {p.link && (
          <div className="mt-auto pt-6">
            <ArrowLink href={p.link.href} external>
              {p.link.label}
            </ArrowLink>
          </div>
        )}
      </div>

      <div className={`relative min-h-56 ${tintBg[p.tint]} md:min-h-full`}>
        {p.image ? (
          <Image
            src={p.image}
            alt={`${p.title} screenshot`}
            fill
            sizes="(min-width: 768px) 440px, 100vw"
            className="object-cover object-top"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-serif text-7xl font-medium tracking-tight text-ink/15">{p.title.charAt(0)}</span>
          </div>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  const shown = projects.slice(0, VISIBLE);
  const extra = projects.slice(VISIBLE);

  return (
    <section id="projects" className="border-t border-line py-24 md:py-32">
      <Container>
        <SectionHeader
          index="03"
          label="Projects"
          sub="Product work at Carnegie Mellon and things I've built on my own."
        />
        <div className="space-y-6">
          {shown.map((p, i) => (
            <ProjectCard key={p.slug} p={p} index={i} />
          ))}
          {extra.length > 0 && (
            <ShowMore count={extra.length}>
              {extra.map((p, i) => (
                <ProjectCard key={p.slug} p={p} index={i} reveal={false} />
              ))}
            </ShowMore>
          )}
        </div>
      </Container>
    </section>
  );
}
