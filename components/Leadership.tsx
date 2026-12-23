import { siInstagram, siYoutube } from "simple-icons";
import { leadership, type SocialLink } from "@/content/site";
import { Container, Eyebrow, SectionHeader, cardClass, stagger } from "./ui";

const socialIcon = { instagram: siInstagram, youtube: siYoutube };

function Social({ link }: { link: SocialLink }) {
  const icon = socialIcon[link.kind];
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={link.label}
      title={link.label}
      className="relative z-10 inline-flex size-10 items-center justify-center rounded-full border border-line bg-bg text-ink-soft transition-[color,border-color,transform] duration-150 hover:-translate-y-0.5 hover:border-[var(--brand)] hover:text-[var(--brand)]"
      style={{ "--brand": `#${icon.hex}` } as React.CSSProperties}
    >
      <svg aria-hidden viewBox="0 0 24 24" className="size-[18px] fill-current">
        <path d={icon.path} />
      </svg>
    </a>
  );
}

export default function Leadership() {
  return (
    <section id="leadership" className="border-t border-line py-24 md:py-32">
      <Container>
        <SectionHeader label="Leadership" sub="Communities I started or led." />
        <ul className="grid gap-6 md:grid-cols-3">
          {leadership.map((l, i) => (
            <li key={l.title} data-reveal style={stagger(i)}>
              <article className={`${cardClass} flex h-full flex-col p-6`}>
                <Eyebrow>
                  <span className="text-green-ink">{l.label}</span>
                  {l.dates && <> · {l.dates}</>}
                </Eyebrow>
                <h3 className="mt-3 font-serif text-2xl font-medium tracking-tight text-ink">{l.title}</h3>
                <p className="text-sm text-ink-faint">{l.org}</p>
                <p className="mt-4 flex-1 text-[15px] leading-relaxed text-ink-soft">{l.text}</p>
                {l.links.length > 0 && (
                  <div className="mt-6 flex gap-2 border-t border-line pt-4">
                    {l.links.map((link) => (
                      <Social key={link.href} link={link} />
                    ))}
                  </div>
                )}
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
