import { profile } from "@/content/site";
import ContactForm from "./ContactForm";
import CopyEmail from "./CopyEmail";
import { Container, Eyebrow, SectionHeader } from "./ui";

const row = "flex items-center justify-between gap-4 border-b border-line py-4";

export default function Contact() {
  return (
    <section id="contact" className="border-t border-line py-24 md:py-32">
      <Container>
        <SectionHeader
          label="Let’s connect"
          sub="Hiring for a summer 2027 internship, or curious about one of the projects? Send a note and I'll get back to you."
          className="mb-10"
        />

        <div className="grid gap-12 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] md:gap-0" data-reveal>
          <div className="md:pr-12">
            <ContactForm email={profile.email} />
          </div>

          <div className="md:border-l md:border-line md:pl-12">
            <Eyebrow className="mb-2 text-green-ink">Or reach me directly</Eyebrow>
            <ul>
              <li className={row}>
                <a
                  href={`mailto:${profile.email}`}
                  className="min-w-0 truncate font-mono text-[15px] text-ink hover:text-green-ink"
                >
                  {profile.email}
                </a>
                <CopyEmail email={profile.email} />
              </li>
              {[
                { label: "LinkedIn", href: profile.linkedin },
                { label: "GitHub", href: profile.github },
                { label: "Résumé", href: profile.resume },
              ].map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${row} group font-mono text-[15px] text-ink hover:text-green-ink`}
                  >
                    {l.label}
                    <span
                      aria-hidden
                      className="text-mandarin transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    >
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
