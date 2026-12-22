# Portfolio v2: Build Plan

## Context
The current site (tanishqaporwal.vercel.app) is a plain HTML/CSS/JS site in `~/Desktop/portfolio`, pushed to `github.com/TanishqaPorwal/portfolio` and deployed by Vercel. It still presents Tanishqa as a "Software Engineer" and shows only one project.

The goal is a product-manager portfolio with these properties:
- **Section flow:** the same as keertipc7.github.io: hero, numbered sections, Experience, Projects, Leadership, Contact.
- **Look and motion:** the minimal style of builtbyjoao.com, with a warm off-white page, generous whitespace and quiet fade/lift motion.
- **Colour:** the nature palette from Tanishqa's screenshot, used only as accents.
- **Content:** from `~/Desktop/personalwebsite/Content.docx` and `Dec_TanishqaPorwal_PMResume.pdf`.

It will be built and previewed locally on a branch, then merged so that the same Vercel domain serves it.

Decisions already made: build on a new branch in the existing repo; use Next.js + Tailwind; use the palette as accents on off-white; ignore the Duonote screenshot.

**Positioning:** Tanishqa is presented across three roles: **Product Manager · Software Engineer · Forward Deployed Engineer**. The evidence for this is engineering depth (TCS migrations and security work), product practice (Scrum, user stories, SafeSure PRD) and customer-facing delivery (building with stakeholders and end users such as Company Secretaries and board users).

**Copy rule:** no big quotes, slogans or taglines. Every line is plain and factual, and claims are backed by a role, a number or a project. Headings say what the section is ("Experience", "Projects") rather than taglines like "Built in the real world".

## Resources checked
| Resource | Status |
|---|---|
| Content.docx | Read: SheClan, IndoreReads, GDSC, the project list, education |
| Resume PDF | Read: TCS (two roles), AIT Global, skills, certifications, SafeSure bullets |
| Screenshot 1 (keerti hero) | Seen: photo left; serif name ending in a coloured period; mono meta line; stat row |
| Screenshot 2 (Duonote) | Seen. Ignored, as decided |
| Screenshot 3 (palette) | Seen: hex values below |
| headshot/headshot.jpg (1070×1600), 4 logos | Present |
| keertipc7.github.io | Read: full section structure, CSS tokens (Charter serif, system mono, 0.15s ease) |
| builtbyjoao.com | Only the CSS and JS could be read, since the page renders client-side. Values: Inter; bg `#fbfaf6`; ink `#1c1a17`; ink-soft `#6b675f`; rule `#e0dbcf`; radius 20px; max width 980px; soft shadows; 0.15–0.18s ease hover lifts; a 0.3s `fade` view transition; mono labels |
| ~/Desktop/PostmortenProject/README.md | Read: a description of postmortem-ai |

## Design tokens
- **Background** `#fbfaf6`, **surface** `#ffffff`, **ink** `#1c1a17`, **ink-soft** `#6b675f`, **rule** `#e0dbcf`
- **Accent** Gretna Green `#707D4E`: links, the period after the name, active nav item
- **Highlight** Mandarin Sorbet `#F8910C`: the "open to roles" dot, stat numbers on hover, small arrows
- **Tints** Peach `#FBDECC`, Jitterbug `#E8E7B5`, Young Leaves `#B3C56E`, Bumblebee `#FFCD2C`: pill backgrounds and tag chips only
- **Type** (loaded with `next/font`):
  - Newsreader (serif) for the name and H2s
  - Inter for body text
  - JetBrains Mono for uppercase eyebrows, the meta line and dates, with wide letter-spacing
- **Layout:** max width about 1040px, 20px card radius, 1px rules, roughly 120px vertical rhythm between sections

## Page structure (single page, modelled on keerti)
1. **Nav (sticky, blurred):** `tanishqa.porwal` brand; About · Experience · Projects · Leadership · Contact; the active link is highlighted as you scroll.
2. **Hero:**
   - Left column: headshot, an "Open to product roles" pill, a "Leave a note" button, and Résumé / LinkedIn / GitHub links.
   - Right column, in order:
     - Name: "Tanishqa Porwal." with the period in green.
     - Mono role line: `PRODUCT MANAGER · SOFTWARE ENGINEER · FORWARD DEPLOYED ENGINEER`.
     - Small mono sub-line: `CARNEGIE MELLON MISM '27 · EX-TCS · PITTSBURGH, PA`.
     - No serif tagline or quote. Instead, a 2–3 sentence factual intro in body size, for example: "Software engineer with 2.5 years at TCS shipping security and platform migrations for 500+ enterprise users, working directly with the stakeholders who use them. Now studying product management at Carnegie Mellon."
     - A rule, then a stat row of three items with numbers that count up: **700+** users on secured releases (TCS · Java 17), **50+** high-severity vulnerabilities fixed (TCS · 9 apps), **40%** less manual reporting time (TCS · Familiarization Report).
3. **01 · About:**
   - Three short rows that act as jump links, one per role:
     - **Product:** Scrum, user stories and PRDs (SafeSure) → Projects
     - **Engineering:** Java 17, OpenSAML and auth migrations → Experience
     - **Forward deployed:** requirements from stakeholders turned into shipped fixes (Familiarization Report, record search) → Experience
   - One or two plain bio paragraphs. No pull quotes.
   - **Education:** CMU (MS ISM, Aug 2026 – Dec 2027, 25% merit scholarship, coursework) and Medi-Caps (B.Tech CSE, GPA 3.98, cloud and security specialisation), each with its logo.
   - **Skills:** four rows from the resume: Product & Process, Technical, Data & Design, Certifications.
4. **02 · Experience:** stacked cards, newest first. Each card shows the date, logo, company, role, three or four impact bullets and a mono tag line.
   - TCS Software Developer (Dec 2024 – Jun 2026)
   - TCS Associate Software Developer (Nov 2023 – Nov 2024)
   - AIT Global Software Developer Intern (Jan – Apr 2023)
5. **03 · Projects:** cards showing a tag line, a title with a trailing period, a 50-word overview, **Why I built it**, **Tools**, a screenshot and a link.
   - Order: Postmortem-ai, SafeSure, Edubot, Economic Analysis.
   - A "Show more" toggle appears if there are more than three projects.
6. **04 · Leadership:** cards labelled Founder / Lead, written from the docx (the docx text needs cleanup):
   - GDSC founding lead (2021–22): one of 300 leads in India, a 40+ member team, 10+ events, and the Nakshatra hackathon run by a 75+ person team.
   - SheClan (founder): 200+ member community; women's health and education.
   - IndoreReads (founder): silent reading group held in nature.
   - Section H2s are plain labels with a one-line factual subline, e.g. "Experience" / "Software development at Tata Consultancy Services and AIT Global."
7. **05 · Contact:** heading "Contact". Email with a copy button (shows a "Copied" toast), LinkedIn, GitHub, résumé. "Leave a note" opens `mailto:` for now; Formspree can be added later.
8. **Footer:** © 2027 Tanishqa Porwal · Pittsburgh, PA, with small links.

## Motion (minimal, in the style of builtbyjoao)
- **Page load:** the hero fades and rises in sequence, staggered about 80ms each: name, meta line, tagline, bio, stats.
- **Scroll reveal:** a `<Reveal>` client component uses an IntersectionObserver to run a fade plus 12px translateY over 0.5s with ease-out. Children are staggered and each animates once.
- **Hover:**
  - Cards lift 2px and their shadow deepens over 0.18s.
  - The arrow in a link slides right, by animating `gap`.
  - Nav links change colour over 0.15s.
- **Stats:** a `CountUp` animation runs the first time the stats come into view.
- **Scrolling:** CSS `scroll-behavior: smooth` with `scroll-margin-top` to clear the sticky nav.
- **Reduced motion:** with `prefers-reduced-motion`, all motion is turned off.
- **Dependencies:** none for animation (no GSAP or Framer Motion). IntersectionObserver and CSS cover all of it.

## Implementation
### Step 0: Repo prep (`~/Desktop/portfolio`)
- The repo has uncommitted changes: deleted duplicate assets and two-line edits to `content.js` and `index.html`.
- Show the diff, then run `git stash -u` so nothing is lost.
- Create the branch with `git checkout -b redesign-v2`.

### Step 1: Scaffold
- Run `npx create-next-app@latest` into a temp folder (TypeScript, Tailwind, App Router, ESLint, no `src/`), then move its files into the repo root.
- Remove the old `index.html`, `main.js`, `content.js`, `styles.css`, `tests/test_site.py` and `.github/workflows/pages.yml`. They stay in git history.
- Delete the old `PLAN.md` and `CHANGE_SUMMARY.md`, and save this plan as the new `PLAN.md`.

### Step 2: Files
```
app/layout.tsx        fonts, metadata/OG tags, <Nav/>, <Footer/>
app/page.tsx          composes the sections
app/globals.css       Tailwind v4 @theme tokens (colours, fonts, radius), reveal keyframes, reduced motion
content/site.ts       single typed source for all copy (profile, stats, experience, projects, leadership, education, skills)
components/           Nav, Hero, SectionHeader (eyebrow "0N · Label" + H2 + subline), StatRow, CountUp,
                      ExperienceCard, ProjectCard, LeadershipCard, EducationItem, SkillsRows,
                      Contact (CopyEmail), Reveal, Footer
public/images/        headshot.jpg (resized to about 800px wide and converted to WebP), project screenshots
public/logos/         reuse assets/logos/*.png from the existing repo
public/resume.pdf     copied from Dec_TanishqaPorwal_PMResume.pdf
```
- Reuse the logos in `assets/logos/` and the content structure of the existing `content.js`, which maps directly into `content/site.ts`.
- Use `next/image` for the headshot and logos.

### Step 3: Content pass
Clean up the docx prose and write each project's 50-word overview. Placeholders are clearly marked `TODO:` in `content/site.ts`, so the site renders even before they are filled in.

## Content Tanishqa still needs to provide
1. **Postmortem-ai:** why it was built, a screenshot, and the GitHub/demo link. The tools can be drafted from the README (Python, Streamlit, LLM evals).
2. **SafeSure:** why it was built, a screenshot, and the "View Project" link.
3. **Economic Analysis:** the docx has no content for this project yet.
4. **Edubot:** the GitHub link and a screenshot.
5. **Profile links:** the GitHub profile URL, and which email to show (tanishqaporwal12@gmail.com or the andrew.cmu.edu address).
6. **SheClan and IndoreReads:** years, and confirmation of the numbers. The docx says both "team of 50" and "community of 200+".
7. **Hero:** sign-off on the factual intro and the three stats.
8. **Forward deployed evidence:** any customer-facing or on-site work not in the resume (client calls, onboarding, deployments with users) that would strengthen the FDE claim.

## Verification
- Run `npm run dev` and open http://localhost:3000 to preview locally. Nothing is deployed at this stage.
- Run `npm run build && npm run lint`. Both must pass with no errors.
- **Manual checks:**
  - Nav anchors scroll to the right sections, and the active state updates.
  - The résumé link opens the PDF.
  - Copying the email shows the toast.
  - Reveals and the count-up fire once.
  - Widths of 375, 768, 1024 and 1440px show no horizontal scroll.
  - With reduced motion enabled in macOS settings, nothing animates.
  - The browser console shows no errors.
- Run Lighthouse in Chrome DevTools. Target 90 or higher for Performance, Accessibility and SEO.

## Going live (only once Tanishqa approves the local preview)
- Push `redesign-v2`. Vercel builds a preview URL.
- In Vercel → Project Settings, set Framework Preset to **Next.js**, since it is probably "Other" for the current static site.
- Merge to `main`, and the same domain serves v2.
