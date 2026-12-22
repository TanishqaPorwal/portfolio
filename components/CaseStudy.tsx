import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { hasCaseStudy, projects, type Block, type Project } from "@/content/site";
import { ArrowLink, Container, Eyebrow, Tag, stagger } from "./ui";

/** Header shared by every case-study page (generic and custom). */
export function CaseHeader({
  tagline,
  title,
  lead,
  meta,
  tags,
  actions,
}: {
  tagline: string;
  title: string;
  lead: ReactNode;
  meta?: { label: string; value: ReactNode }[];
  tags?: string[];
  actions?: ReactNode;
}) {
  return (
    <header className="pt-12 pb-14 md:pt-16 md:pb-20">
      <Container>
        <Link
          href="/#projects"
          className="rise group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-faint transition-[gap,color] duration-150 hover:gap-2.5 hover:text-ink"
          style={stagger(0)}
        >
          <span aria-hidden className="text-mandarin">
            ←
          </span>
          All projects
        </Link>

        <Eyebrow className="rise mt-10" style={stagger(1)}>
          {tagline}
        </Eyebrow>
        <h1
          className="rise mt-4 max-w-3xl font-serif text-4xl font-medium leading-[1.08] tracking-tight text-ink sm:text-5xl md:text-6xl"
          style={stagger(2)}
        >
          {title}
          <span className="text-green">.</span>
        </h1>
        <div className="rise mt-6 max-w-2xl text-[17px] leading-relaxed text-ink-soft" style={stagger(3)}>
          {lead}
        </div>

        {(meta?.length || tags?.length || actions) && (
          <div className="rise mt-10 border-t border-ink pt-6" style={stagger(4)}>
            {meta && meta.length > 0 && (
              <dl className="grid gap-6 sm:grid-cols-3">
                {meta.map((m) => (
                  <div key={m.label}>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint">{m.label}</dt>
                    <dd className="mt-1.5 text-[15px] text-ink">{m.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {(tags?.length || actions) && (
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
                {tags && tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {tags.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                )}
                {actions}
              </div>
            )}
          </div>
        )}
      </Container>
    </header>
  );
}

/** A numbered section on a case-study page. */
export function CaseSection({
  index,
  heading,
  children,
  id,
}: {
  index: number;
  heading: string;
  children: ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="border-t border-line py-14 md:py-20">
      <Container className="grid gap-6 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10">
        <div data-reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-faint">
            {String(index).padStart(2, "0")}
          </p>
          <h2 className="mt-2 font-serif text-2xl font-medium tracking-tight text-ink md:text-[28px] md:leading-tight">
            {heading}
          </h2>
        </div>
        <div className="min-w-0 space-y-5" data-reveal style={stagger(1)}>
          {children}
        </div>
      </Container>
    </section>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return <p className="max-w-2xl text-[16px] leading-relaxed text-ink-soft">{children}</p>;
}

function BlockView({ block, eager = false }: { block: Block; eager?: boolean }) {
  switch (block.type) {
    case "p":
      return <Prose>{block.text}</Prose>;
    case "h3":
      return <h3 className="pt-3 font-serif text-xl font-medium tracking-tight text-ink">{block.text}</h3>;
    case "list":
      return (
        <ul className="max-w-2xl space-y-3 text-[16px] leading-relaxed text-ink-soft">
          {block.items.map((item) => (
            <li key={(item.lead ?? "") + item.text} className="relative pl-5">
              <span aria-hidden className="absolute left-0 top-[0.72em] size-1.5 rounded-full bg-leaves" />
              {item.lead && <strong className="font-medium text-ink">{item.lead} </strong>}
              {item.text}
            </li>
          ))}
        </ul>
      );
    case "image":
      return (
        <figure className="pt-2">
          <div
            className={`overflow-hidden rounded-[var(--radius-card)] border border-line shadow-soft ${
              block.dark ? "bg-[#0b0f19] p-3 sm:p-5" : "bg-surface p-3 sm:p-5"
            }`}
          >
            <Image
              src={block.src}
              alt={block.alt}
              width={block.width}
              height={block.height}
              sizes="(min-width: 1040px) 760px, 100vw"
              loading={eager ? "eager" : undefined}
              className="h-auto w-full rounded-xl"
            />
          </div>
          {block.caption && (
            <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-faint">
              {block.caption}
            </figcaption>
          )}
        </figure>
      );
  }
}

/** Generic case-study body built from content/site.ts. */
export function CaseStudyBody({ project }: { project: Project }) {
  // The first image is usually the largest thing on screen, so load it eagerly.
  const firstImage = project.sections?.flatMap((s) => s.blocks).find((b) => b.type === "image");
  return (
    <>
      {project.sections?.map((s, i) => (
        <CaseSection key={s.heading} index={i + 1} heading={s.heading}>
          {s.blocks.map((b, j) => (
            <BlockView key={j} block={b} eager={b === firstImage} />
          ))}
        </CaseSection>
      ))}
    </>
  );
}

/** "Next project" link at the bottom of every case study. */
export function NextProject({ current }: { current: string }) {
  const withPages = projects.filter(hasCaseStudy);
  const i = withPages.findIndex((p) => p.slug === current);
  const next = withPages[(i + 1) % withPages.length];
  if (!next || next.slug === current) return null;

  return (
    <section className="border-t border-line py-16 md:py-20">
      <Container className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Eyebrow>Next project</Eyebrow>
          <Link
            href={`/projects/${next.slug}`}
            className="group mt-3 inline-flex items-baseline gap-3 font-serif text-3xl font-medium tracking-tight text-ink md:text-4xl"
          >
            {next.title}
            <span aria-hidden className="text-mandarin transition-transform duration-150 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
        <ArrowLink href="/#projects">All projects</ArrowLink>
      </Container>
    </section>
  );
}
