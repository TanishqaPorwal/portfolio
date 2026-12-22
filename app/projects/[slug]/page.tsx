import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseHeader, CaseStudyBody, NextProject } from "@/components/CaseStudy";
import { ArrowLink } from "@/components/ui";
import { projects } from "@/content/site";

// Only projects with written sections use this template.
// Projects with a hand-built page (customPage) have their own route.
// Every part of this page depends on the slug, so there is no shared shell
// worth prefetching across links. Let the route block on navigation instead.
export const instant = false;

const caseStudies = projects.filter((p) => p.sections?.length && !p.customPage);

export function generateStaticParams() {
  return caseStudies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = caseStudies.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} · Tanishqa Porwal`,
    description: project.overview,
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = caseStudies.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <article>
      <CaseHeader
        tagline={project.tagline}
        title={project.title}
        lead={<p>{project.overview}</p>}
        meta={project.meta}
        tags={project.tags}
        actions={
          project.link && (
            <ArrowLink href={project.link.href} external>
              {project.link.label}
            </ArrowLink>
          )
        }
      />
      <CaseStudyBody project={project} />
      <NextProject current={project.slug} />
    </article>
  );
}
