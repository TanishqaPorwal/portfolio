import { leadership } from "@/content/site";
import { Container, Eyebrow, SectionHeader, cardClass, stagger } from "./ui";

export default function Leadership() {
  return (
    <section id="leadership" className="border-t border-line py-24 md:py-32">
      <Container>
        <SectionHeader index="04" label="Leadership" sub="Communities I started or led." />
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
                <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">{l.text}</p>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
