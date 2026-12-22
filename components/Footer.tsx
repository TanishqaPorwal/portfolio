import { profile } from "@/content/site";
import { Container } from "./ui";

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <Container className="flex flex-col gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint sm:flex-row sm:items-center sm:justify-between">
        <p>
          © 2026 {profile.name} · {profile.location}
        </p>
        <ul className="flex gap-6">
          <li>
            <a href={`mailto:${profile.email}`} className="hover:text-ink">
              Email
            </a>
          </li>
          <li>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
              GitHub
            </a>
          </li>
        </ul>
      </Container>
    </footer>
  );
}
