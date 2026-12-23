import type { SimpleIcon } from "simple-icons";
import {
  siClaude,
  siConfluence,
  siDocker,
  siFigma,
  siFlask,
  siGit,
  siJavascript,
  siJenkins,
  siJira,
  siPandas,
  siPostgresql,
  siPython,
  siSpringboot,
  siStreamlit,
} from "simple-icons";
import { skills } from "@/content/site";
import { Container, SectionHeader, cardClass, stagger } from "./ui";

// Logos from Simple Icons (CC0). Brands that ask Simple Icons not to host
// their logo (Java, AWS, Oracle, Microsoft, Canva) show as a name only.
const icons: Record<string, SimpleIcon> = {
  claude: siClaude,
  confluence: siConfluence,
  docker: siDocker,
  figma: siFigma,
  flask: siFlask,
  git: siGit,
  javascript: siJavascript,
  jenkins: siJenkins,
  jira: siJira,
  pandas: siPandas,
  postgresql: siPostgresql,
  python: siPython,
  springboot: siSpringboot,
  streamlit: siStreamlit,
};

function Logo({ slug }: { slug?: string }) {
  const icon = slug ? icons[slug] : undefined;
  if (!icon) return <span aria-hidden className="size-1.5 rounded-full bg-leaves" />;
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="size-5 fill-ink-soft transition-[fill] duration-200 group-hover/chip:fill-[var(--brand)]"
      style={{ "--brand": `#${icon.hex}` } as React.CSSProperties}
    >
      <path d={icon.path} />
    </svg>
  );
}

/** One row that scrolls sideways forever. The list is drawn twice so the loop is seamless;
 *  the copy is hidden from screen readers. */
function Marquee({ children, reverse = false, label }: { children: React.ReactNode; reverse?: boolean; label: string }) {
  return (
    <div className="marquee group/marquee relative overflow-hidden">
      <div className={`marquee-track flex w-max ${reverse ? "marquee-reverse" : ""}`}>
        <ul aria-label={label} className="flex shrink-0 gap-3 pr-3">
          {children}
        </ul>
        <ul aria-hidden className="marquee-copy flex shrink-0 gap-3 pr-3">
          {children}
        </ul>
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="border-t border-line py-24 md:py-32">
      <Container>
        <SectionHeader id="skills-heading" label="Skills and tools" className="mb-10" />
      </Container>

      <div className="space-y-3">
        <Marquee label="Tools">
          {skills.tools.map((t) => (
            <li
              key={t.name}
              className="group/chip flex items-center gap-2.5 rounded-full border border-line bg-surface px-4 py-2.5 text-[15px] whitespace-nowrap text-ink"
            >
              <Logo slug={t.icon} />
              {t.name}
            </li>
          ))}
        </Marquee>
        <Marquee label="Practices" reverse>
          {skills.practices.map((p) => (
            <li
              key={p}
              className="rounded-full bg-jitterbug/60 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.12em] whitespace-nowrap text-ink"
            >
              {p}
            </li>
          ))}
        </Marquee>
      </div>

      <Container className="mt-14">
        <ul className="grid gap-5 md:grid-cols-3">
          {skills.byRole.map((r, i) => (
            <li key={r.role} data-reveal style={stagger(i)} className={`${cardClass} flex flex-col p-6`}>
              <h3 className="font-serif text-[22px] font-medium leading-tight tracking-tight text-ink">{r.role}</h3>
              <ul aria-label={`${r.role} skills`} className="mt-4 flex flex-wrap gap-1.5">
                {r.skills.map((sk) => (
                  <li
                    key={sk}
                    className="rounded-full border border-line bg-bg px-2.5 py-1 font-mono text-[11px] tracking-wide text-ink-soft"
                  >
                    {sk}
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-line pt-4 text-[15px] leading-relaxed text-ink-soft">
                <span className="mb-1 block font-mono text-[11px] uppercase tracking-[0.14em] text-green-ink">
                  Where I used it
                </span>
                {r.where}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
