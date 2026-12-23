// Single source of truth for all copy on the site.
// Edit text here; components only handle layout.
// Anything marked TODO is a placeholder waiting on real content.

export type Tint = "peach" | "jitterbug" | "leaves" | "bumblebee";

export const profile = {
  name: "Tanishqa Porwal",
  roles: ["Technical Product Manager", "Software Engineer", "Forward Deployed Engineer"],
  subline: ["Carnegie Mellon MISM '27", "Ex-TCS", "Pittsburgh, PA"],
  intro:
    "I'm a Master's student in Information Systems Management at Carnegie Mellon University. Before that, I spent 2.5 years as a software developer at Tata Consultancy Services, shipping security and platform migrations for enterprise apps and working directly with the people who use them.",
  availability: "Open to summer internships · May 2027",
  // TODO: confirm which email to show (gmail or andrew.cmu.edu)
  email: "tanishqaporwal12@gmail.com",
  linkedin: "https://www.linkedin.com/in/tanishqa-porwal-12p/",
  github: "https://github.com/TanishqaPorwal",
  resume: "/resume.pdf",
  location: "Pittsburgh, PA",
};

export type Education = {
  school: string;
  logo: string;
  degree: string;
  location: string;
  dates: string;
  highlights: string[];
  coursework?: { term: string; courses: string[] }[];
};

export const education: Education[] = [
  {
    school: "Carnegie Mellon University",
    logo: "/logos/cmu-logo.png",
    degree: "MS in Information Systems Management",
    location: "Pittsburgh, USA",
    dates: "Aug 2026 – Dec 2027",
    highlights: ["25% merit scholarship"],
    coursework: [
      {
        term: "Fall 2026",
        courses: [
          "Python for Software Development",
          "Product Management Essentials I",
          "Product Management Essentials II",
          "Statistics for IT Managers",
          "Database Management",
          "Negotiation",
          "Economic Analysis",
        ],
      },
      {
        term: "Spring 2027",
        courses: [
          "A/B Testing, Design and Analysis",
          "Machine Learning in Production",
          "Decision Making Under Uncertainty",
          "Tech Strategy and Governance",
          "Distributed Systems for Information System Management",
          "Communicating with Data",
        ],
      },
    ],
  },
  {
    school: "Medi-Caps University",
    logo: "/logos/medicaps-logo.png",
    degree: "B.Tech in Computer Science and Engineering",
    location: "Indore, India",
    dates: "Aug 2019 – May 2023",
    highlights: ["GPA 3.98 / 4.0", "Specialization in cloud computing and information security"],
  },
];

// Skills banner. `icon` is a Simple Icons slug (see components/Skills.tsx);
// leave it out for tools whose logo isn't available, and the name shows alone.
export const skills = {
  tools: [
    { name: "Python", icon: "python" },
    { name: "Java" },
    { name: "Spring Boot", icon: "springboot" },
    { name: "JavaScript", icon: "javascript" },
    { name: "SQL" },
    { name: "PostgreSQL", icon: "postgresql" },
    { name: "Oracle DB" },
    { name: "AWS" },
    { name: "Jenkins", icon: "jenkins" },
    { name: "Git", icon: "git" },
    { name: "Docker", icon: "docker" },
    { name: "Flask", icon: "flask" },
    { name: "pandas", icon: "pandas" },
    { name: "Streamlit", icon: "streamlit" },
    { name: "Claude API", icon: "claude" },
    { name: "Jira", icon: "jira" },
    { name: "Confluence", icon: "confluence" },
    { name: "Figma", icon: "figma" },
    { name: "Canva" },
    { name: "Excel" },
    { name: "Power BI" },
  ],
  practices: [
    "Agile/Scrum", "PRD Writing", "User Stories", "Product Roadmapping", "Competitive Analysis",
    "A/B Testing", "TAM Estimation", "Market Research", "Stakeholder Management", "REST APIs", "System Design",
  ],
  // "Skills by role" cards under the banner: what each role draws on, and where I used it.
  byRole: [
    {
      role: "Technical Product Manager",
      skills: ["Agile/Scrum", "User Stories", "PRD Writing", "Roadmapping", "TAM Estimation", "Competitive Analysis"],
      where: "Ran Scrum for a 6-person team at TCS. Took SafeSure from customer research to a full business case.",
    },
    {
      role: "Software Engineer",
      skills: ["Java 17", "Spring Boot", "Python", "SQL", "REST APIs", "Git", "Jenkins"],
      where: "Led the Java 17 and OpenSAML migrations at TCS. Building Postmortem-ai with Python and the Claude API.",
    },
    {
      role: "Forward Deployed Engineer",
      skills: ["Stakeholder Management", "Requirements", "AWS", "Docker", "Blue-green Deployments", "System Design"],
      where: "Built record search and the Familiarization Report with Company Secretaries. Shipped zero-downtime releases on AWS at AIT Global.",
    },
  ],
  certifications: [
    "Introduction to UX Design", "SQL for Data Science (UC Davis)",
    "AWS Cloud Practitioner Essentials", "Microsoft Azure AZ-900",
  ],
};

// Experience. `summary` supports two marks: **bold** for the key phrase and
// [[chip]] for a highlighted number. `bullets` are the full résumé points (not shown on the page).
export const experience = [
  {
    company: "Tata Consultancy Services",
    logo: "/logos/tcs-logo.png",
    role: "Software Developer",
    team: "BoardApp and related apps",
    dates: "Dec 2024 – Jun 2026",
    location: "India",
    summary:
      "Led the **OpenSAML 2.x to 5.x migration** across 5 applications serving [[500+]] users, and ran the **Java 17 migration** with zero-downtime releases. Facilitated Scrum for a 6-person team and fixed [[50+]] high-severity vulnerabilities ahead of compliance audits.",
    bullets: [
      "Led a team through the OpenSAML 2.x to 5.x migration, removing end-of-life security risk across 5 applications serving 500+ users.",
      "Ran the Java 17 migration across two core applications with SIT/UAT testing and zero-downtime releases, restoring patch coverage for 700+ users and improving response time by 15%.",
      "Facilitated Scrum for a 6-person team, turning stakeholder requirements into user stories and improving on-time delivery by 10%.",
      "Prioritized and fixed 50+ high-severity vulnerabilities across 9 applications ahead of compliance audits.",
      "Reworked the Familiarization Report workflow with director activity data and editable reporting, cutting manual preparation time by 40%.",
    ],
    tags: ["Java 17", "OpenSAML", "Scrum", "Security"],
  },
  {
    company: "Tata Consultancy Services",
    logo: "/logos/tcs-logo.png",
    role: "Associate Software Developer",
    team: "BoardApp",
    dates: "Nov 2023 – Nov 2024",
    location: "India",
    summary:
      "Moved authentication to an **in-house solution**, cutting latency by [[20%]] and saving $2,000 a year in licensing. Added file-upload threat scanning for 500+ users, and built date-range filtering that cut meeting-record lookup **from 2 minutes to 30 seconds**.",
    bullets: [
      "Moved authentication from a third-party provider to an in-house solution, cutting latency by 20% and saving $2,000 a year in licensing.",
      "Added automated file-upload threat scanning and permission controls to BoardApp, screening 100+ files a month for 500+ users.",
      "Built date-range filtering for Company Secretaries, cutting meeting-record lookup from 2 minutes to 30 seconds.",
    ],
    tags: ["Authentication", "Threat scanning", "BoardApp"],
  },
  {
    company: "AIT Global Inc",
    logo: "/logos/aitglobal-logo.png",
    role: "Software Developer Intern",
    team: "Cloud infrastructure",
    dates: "Jan 2023 – Apr 2023",
    location: "India",
    summary:
      "Set up **blue-green deployments** on AWS CodePipeline for zero-downtime releases with rollback, and automated Zabbix alerts for uptime, CPU, RAM and disk.",
    bullets: [
      "Monitored cloud infrastructure with Zabbix and set up automated alerts for uptime, CPU, RAM and disk.",
      "Implemented blue-green deployments on AWS CodePipeline for zero-downtime releases with rollback.",
    ],
    tags: ["AWS CodePipeline", "Zabbix", "Blue-green"],
  },
];

// ---------------------------------------------------------------------------
// Projects
// A project with `sections` gets its own case-study page at /projects/<slug>.
// A project with `customPage: true` has a hand-built page (see app/projects).
// ---------------------------------------------------------------------------

export type Block =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "list"; items: { lead?: string; text: string }[] }
  | {
      type: "image";
      src: string;
      alt: string;
      width: number;
      height: number;
      caption?: string;
      dark?: boolean;
    };

export type CaseSection = { heading: string; blocks: Block[] };

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  overview: string;
  tags: string[];
  /** Image shown on the homepage card (cropped to fill). */
  cardImage?: string;
  /** Darker panel behind the card image, for dark screenshots. */
  cardDark?: boolean;
  link?: { label: string; href: string };
  status?: string;
  tint: Tint;
  /** Facts shown under the title on the case-study page. */
  meta?: { label: string; value: string }[];
  sections?: CaseSection[];
  customPage?: boolean;
};

export const projects: Project[] = [
  {
    slug: "postmortem-ai",
    title: "Postmortem-ai",
    tagline: "AI product · Solo build",
    overview:
      "When an app goes down, the fix is only half the work. Someone still has to dig through hundreds of messy chat messages to explain what happened. I built an AI tool that does that digging. It shows where every sentence came from, and it says so when it isn't sure.",
    tags: ["Python", "Claude API", "Streamlit", "Evals"],
    cardImage: undefined, // TODO: screenshot in /public/images/projects/
    link: { label: "GitHub", href: "https://github.com/TanishqaPorwal/postmortem-ai" },
    status: "In progress",
    tint: "jitterbug",
    meta: [
      { label: "Type", value: "Solo build" },
      { label: "Users", value: "On-call engineers, engineering leaders" },
      { label: "Status", value: "In progress" },
    ],
    sections: [
      {
        heading: "Why I built it",
        blocks: [
          {
            type: "p",
            text: "When something breaks at a tech company, engineers jump into a Slack channel and start guessing. Most of those guesses turn out to be wrong. Once the problem is fixed, someone has to write a postmortem: a short report on what broke, why, and how to stop it happening again.",
          },
          {
            type: "p",
            text: "Writing it is slow and painful. You scroll back through hundreds of messages, rebuild the timeline and work out which guess was actually right. Usually you're doing this the next day, while dealing with something else urgent.",
          },
          {
            type: "p",
            text: "There's a second problem. Companies end up with hundreds of these reports, but almost nobody reads them together. So the same kinds of failure keep happening, and nobody notices the pattern.",
          },
          {
            type: "p",
            text: "I wanted to know if AI could help with both problems without making things up. In incident reports, a confident wrong answer is worse than no answer.",
          },
        ],
      },
      {
        heading: "What it does",
        blocks: [
          { type: "p", text: "Postmortem-ai has two parts." },
          { type: "h3", text: "1. The Drafter, for engineers" },
          {
            type: "p",
            text: "You paste in an incident's Slack conversation and get a first draft of the postmortem: a summary, a timeline, the root cause, customer impact and action items.",
          },
          {
            type: "list",
            items: [
              {
                lead: "Every sentence shows its source.",
                text: "Click any line and it highlights the exact message it came from, so you can check it in seconds.",
              },
              {
                lead: "It doesn't guess.",
                text: "If the team never confirmed the cause, the draft marks it \"unconfirmed\" with a warning instead of presenting an early guess as fact.",
              },
              {
                lead: "It never publishes on its own.",
                text: "It's always a draft, and the engineer stays in charge.",
              },
            ],
          },
          { type: "h3", text: "2. The Pattern Miner, for engineering leaders" },
          {
            type: "p",
            text: "I fed it 50 real public postmortems from companies like AWS, Google, GitHub and Cloudflare. It pulled out the same few facts from each one: what caused it, how it was spotted and how long it lasted. A dashboard then shows the patterns and gives three plain-language recommendations, each backed by numbers.",
          },
        ],
      },
      {
        heading: "How I tested it without company data",
        blocks: [
          { type: "p", text: "I didn't have access to any real company's incidents, so I made my own:" },
          {
            type: "list",
            items: [
              {
                lead: "Fake incidents.",
                text: "I wrote messy Slack conversations full of wrong guesses and side chatter, each with a known \"right answer\" to check against.",
              },
              {
                lead: "Real incidents.",
                text: "I ran a sample app, broke it on purpose and had friends debug it live in Slack without telling them the cause.",
              },
              {
                lead: "A labeled answer key.",
                text: "I labeled 30 postmortems by hand so I could score how accurate the AI was.",
              },
            ],
          },
        ],
      },
      {
        heading: "Tools",
        blocks: [
          {
            type: "list",
            items: [
              { lead: "Python:", text: "the main language" },
              {
                lead: "Claude API:",
                text: "the AI that writes drafts and pulls out facts, using structured JSON output",
              },
              { lead: "Streamlit + Plotly:", text: "the web app and the dashboard charts" },
              { lead: "pandas:", text: "working with the data" },
              {
                lead: "OpenTelemetry Demo + Docker:",
                text: "a sample app I broke on purpose to create real incidents",
              },
              { lead: "Slack:", text: "where friends debugged the live incidents" },
              { lead: "Streamlit Community Cloud:", text: "hosting" },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "safesure",
    title: "SafeSure",
    tagline: "Product management · Carnegie Mellon",
    overview:
      "A product concept for an Android app that adds a green, yellow or red banner to any text message with a link or a file, inside the Messages app older adults already use. I took it from customer research to a full business case, and recommended not investing as planned.",
    tags: ["Product strategy", "Financial model", "Go to market", "Prototype"],
    cardImage: "/images/projects/safesure-card.jpg",
    cardDark: true,
    tint: "peach",
    meta: [
      { label: "Course", value: "Product Management Essentials, CMU" },
      { label: "Deliverable", value: "53-page product workbook" },
      { label: "Date", value: "Dec 2026" },
    ],
    sections: [
      {
        heading: "Why I built it",
        blocks: [
          {
            type: "p",
            text: "Older Americans lost about $7.75 billion to fraud in 2025 (FBI IC3), and many of the scams arrive as a plain text message with a link or a file. The people hit hardest often live alone, so there is nobody to ask, \"Is this real?\" before they tap.",
          },
          {
            type: "p",
            text: "I built SafeSure as the main project for my Product Management Essentials course at Carnegie Mellon University. I wanted to practice taking one real problem from research all the way to a business case, the way a product manager would.",
          },
        ],
      },
      {
        heading: "What it is",
        blocks: [
          {
            type: "p",
            text: "SafeSure is a product concept for an Android app that adds a green, yellow or red banner to any text message that contains a link or a file, inside the Messages app people already use. A one-sentence plain-language explanation tells the person why, and an optional audio read-aloud helps those who find the screen hard to read. There is no second app to learn and no family member needed.",
          },
          {
            type: "image",
            src: "/images/projects/safesure-grid.jpg",
            alt: "Four prototype screens: an inbox of suspicious messages, a red 'This looks like a scam' banner on a fake Microsoft alert, the banner on a message with an APK file, and the expanded banner with a one-sentence explanation, Read Aloud and Avoid Link buttons.",
            width: 1589,
            height: 1928,
            caption: "Prototype built in Google AI Studio: from the inbox to the expanded explanation.",
            dark: true,
          },
        ],
      },
      {
        heading: "The product thinking",
        blocks: [
          { type: "p", text: "The workbook (53 pages) walks through the full product thinking:" },
          {
            type: "list",
            items: [
              {
                lead: "Problem:",
                text: "isolated, lower-tech-confidence adults 65+ who must decide on their own whether to trust a message. The goal is to cut successful tech-support and installation scams by 50%, which closes about a $520M annual gap.",
              },
              { lead: "Market:", text: "22.1M U.S. Android users aged 65+, a $442.67M yearly market." },
              {
                lead: "Solution and value:",
                text: "a prototype, a customer value analysis and a competitive comparison against ScamCheck, Carefull and EverSafe.",
              },
              {
                lead: "Go to market:",
                text: "a $19.99 yearly subscription with a 30-day free trial, a product-led growth motion, and a Tech Touch engagement model with no customer success managers.",
              },
              {
                lead: "Financial model (2027–2033):",
                text: "I built the income statement, cash flow statement and the assumptions behind them in Excel. The plan needs $6.6M of funding and earns its first profit in 2031. Gross margin is 83.8% and net margin is 34.7% by 2033.",
              },
              {
                lead: "The honest result:",
                text: "the seven-year ROI is −30.1%, against a 40% target. So my executive recommendation was not to invest as planned, and I explained what would have to change: a lower build cost or faster customer growth.",
              },
            ],
          },
          {
            type: "image",
            src: "/images/projects/safesure-matrix.jpg",
            alt: "Competitive comparison matrix of SafeSure against ScamCheck, Carefull/EverSafe, call and text blockers, and asking family, across six capabilities and price.",
            width: 1961,
            height: 1139,
            caption: "SafeSure compared with the next-best alternatives for the target customer.",
          },
        ],
      },
      {
        heading: "Tools",
        blocks: [
          {
            type: "list",
            items: [
              {
                lead: "Excel:",
                text: "a three-year-plus financial model with formulas and no hard-coded numbers: income statement, cash flow statement and funding.",
              },
              {
                lead: "EstiMate (course product estimation tool):",
                text: "development time, R&D and running cost estimates.",
              },
              { lead: "Google AI Studio:", text: "I built a working prototype of the banner and recorded a demo." },
              {
                lead: "Google Slides and Docs:",
                text: "the demo slides, the product workbook and the executive summary.",
              },
              {
                lead: "Market and benchmark sources:",
                text: "FBI IC3, U.S. Census, AARP, BenchmarkIT, NYU Stern, SaaS Capital, High Alpha and OpenView.",
              },
              {
                lead: "Frameworks from the course:",
                text: "customer personas, a value scorecard, a 2×2 positioning map, a press release and FAQ (PRFAQ), and a product data sheet.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "kalshi",
    title: "Kalshi: pricing a two-sided market",
    tagline: "Economic analysis · Carnegie Mellon",
    overview: "Economic analysis and product strategy, with an interactive fee calculator.",
    tags: ["Pricing", "Platform economics", "Product strategy"],
    tint: "leaves",
    customPage: true,
  },
  {
    slug: "edubot",
    title: "Edubot",
    tagline: "Full-stack · Recommendation chatbot",
    overview:
      "A chatbot that recommends universities based on a student's qualifications and interests. A Pandas filtering and ranking engine matches 200+ university records across 6 academic streams by qualification, stream and location, served through a Flask backend and a JavaScript chat interface.",
    tags: ["Python", "Flask", "Pandas", "JavaScript"],
    tint: "bumblebee",
  },
];

export const hasCaseStudy = (p: Project) => Boolean(p.sections?.length || p.customPage);

export const leadership = [
  {
    label: "Founding lead",
    title: "Google Developer Student Clubs",
    org: "Medi-Caps University",
    dates: "2021 – 2022",
    text: "Selected as one of 300 founding leads in India to start the chapter at my university. Recruited and mentored a 40+ member team and ran 10+ technical events across colleges, including Nakshatra, a hackathon my team of 75+ students ran end to end: website, programme, funding and coordination with the college.",
  },
  {
    label: "Founder",
    title: "SheClan",
    org: "Online community",
    dates: "", // TODO: years
    text: "Started during lockdown as an online space for women to talk about health, education and shared experiences. I recruited a team of 50, hosted sessions with health professionals and ran peer discussions, and the community grew to 200+ members.",
  },
  {
    label: "Founder",
    title: "IndoreReads",
    org: "Indore, India",
    dates: "", // TODO: years
    text: "A silent reading group that meets in parks and other natural spaces, where people read together, slow down and get to know others nearby.",
  },
];

export const nav = [
  { label: "Education", href: "/#education" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Leadership", href: "/#leadership" },
  { label: "Contact", href: "/#contact" },
];
