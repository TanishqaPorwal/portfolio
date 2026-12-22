import Image from "next/image";
import Link from "next/link";
import { hasCaseStudy, projects, type Project } from "@/content/site";
import ShowMore from "./ShowMore";
import { ArrowLink, Container, Eyebrow, SectionHeader, Tag, cardClass, stagger, tintBg } from "./ui";

const VISIBLE = 3;

function ProjectCard({ p, index, reveal = true }: { p: Project; index: number; reveal?: boolean }) {
  const caseStudy = hasCaseStudy(p);
  const href = `/projects/${p.slug}`;

  return (
    <article
      className={`${cardClass} group relative grid overflow-hidden md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]`}
      {...(reveal ? { "data-reveal": "" } : {})}
      style={stagger(index)}
    >
      <div className="flex flex-col p-6 md:p-8">
        <Eyebrow>
          {p.tagline}
          {p.status && (
            <span className="ml-2 whitespace-nowrap rounded-full bg-jitterbug px-2 py-0.5 text-ink-soft">
              {p.status}
            </span>
          )}
        </Eyebrow>
        <h3 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink">
          {caseStudy ? (
            // The ::after overlay makes the whole card clickable without nesting links.
            <Link href={href} className="after:absolute after:inset-0 after:content-['']">
              {p.title}
            </Link>
          ) : (
            p.title
          )}
          <span className="text-green">.</span>
        </h3>
        <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">{p.overview}</p>

        {p.tags.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        )}

        {(caseStudy || p.link) && (
          <div className="mt-auto flex flex-wrap items-center gap-6 pt-6">
            {caseStudy && (
              <span
                aria-hidden
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-ink transition-[gap] duration-150 group-hover:gap-2.5"
              >
                Read the case study <span className="text-mandarin">→</span>
              </span>
            )}
            {p.link && (
              <ArrowLink href={p.link.href} external className="relative z-10">
                {p.link.label}
              </ArrowLink>
            )}
          </div>
        )}
      </div>

      <div
        className={`relative min-h-56 overflow-hidden md:min-h-full ${
          p.cardDark ? "bg-[#0b0f19]" : tintBg[p.tint]
        }`}
      >
        {p.cardImage ? (
          <Image
            src={p.cardImage}
            alt=""
            fill
            sizes="(min-width: 768px) 440px, 100vw"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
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
                <ProjectCard key={p.slug} p={p} index={i} />
              ))}
            </ShowMore>
          )}
        </div>
      </Container>
    </section>
  );
}
