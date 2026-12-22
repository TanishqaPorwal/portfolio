import { profile } from "@/content/site";
import CopyEmail from "./CopyEmail";
import { ArrowLink, Container, Eyebrow, SectionHeader } from "./ui";

export default function Contact() {
  return (
    <section id="contact" className="border-t border-line py-24 md:py-32">
      <Container>
        <SectionHeader
          index="05"
          label="Contact"
          sub="For product, engineering or forward deployed roles, email is the fastest way to reach me."
        />

        <div className="grid gap-10 md:grid-cols-2" data-reveal>
          <div>
            <a
              href={`mailto:${profile.email}?subject=Hello%20Tanishqa`}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-mono text-xs uppercase tracking-[0.16em] text-bg transition-[transform,background-color,gap] duration-150 hover:-translate-y-0.5 hover:gap-3 hover:bg-green-ink"
            >
              Send a note <span aria-hidden>→</span>
            </a>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-faint">
              Opens your email app
            </p>
          </div>

          <div>
            <Eyebrow className="mb-3">Or reach me directly</Eyebrow>
            <div className="flex flex-wrap items-center gap-3">
              <a href={`mailto:${profile.email}`} className="text-ink underline decoration-rule underline-offset-4 hover:decoration-green">
                {profile.email}
              </a>
              <CopyEmail email={profile.email} />
            </div>
            <div className="mt-5 flex flex-wrap gap-6">
              <ArrowLink href={profile.linkedin} external>
                LinkedIn
              </ArrowLink>
              <ArrowLink href={profile.github} external>
                GitHub
              </ArrowLink>
              <ArrowLink href={profile.resume} external>
                Résumé
              </ArrowLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
