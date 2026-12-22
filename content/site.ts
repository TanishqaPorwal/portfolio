// Single source of truth for all copy on the site.
// Edit text here; components only handle layout.
// Anything marked TODO is a placeholder waiting on real content.

export type Tint = "peach" | "jitterbug" | "leaves" | "bumblebee";

export const profile = {
  name: "Tanishqa Porwal",
  roles: ["Product Manager", "Software Engineer", "Forward Deployed Engineer"],
  subline: ["Carnegie Mellon MISM '27", "Ex-TCS", "Pittsburgh, PA"],
  intro:
    "Software developer with 2.5 years at Tata Consultancy Services, shipping security and platform migrations for 500+ enterprise users and working directly with the stakeholders who rely on them. Now studying product management at Carnegie Mellon.",
  availability: "Open to PM, SWE and FDE roles",
  // TODO: confirm which email to show (gmail or andrew.cmu.edu)
  email: "tanishqaporwal12@gmail.com",
  linkedin: "https://www.linkedin.com/in/tanishqa-porwal-12p/",
  github: "https://github.com/TanishqaPorwal",
  resume: "/resume.pdf",
  location: "Pittsburgh, PA",
};

export const stats = [
  { value: 700, suffix: "+", label: "Users on secured releases", source: "TCS · Java 17 migration" },
  { value: 50, suffix: "+", label: "High-severity vulnerabilities fixed", source: "TCS · 9 applications" },
  { value: 40, suffix: "%", label: "Less manual reporting time", source: "TCS · Familiarization Report" },
];

export const about = {
  tracks: [
    {
      verb: "Product",
      text: "Scrum, user stories, PRDs and success metrics, most recently for SafeSure.",
      href: "#projects",
    },
    {
      verb: "Engineering",
      text: "Java 17, OpenSAML and authentication migrations across enterprise apps.",
      href: "#experience",
    },
    {
      verb: "Forward deployed",
      text: "Stakeholder requests turned into shipped fixes, like faster record search for Company Secretaries.",
      href: "#experience",
    },
  ],
  paragraphs: [
    "At Tata Consultancy Services I worked on BoardApp and the applications around it, used by executives and Company Secretaries to run board meetings. Most of my work sat between users and engineers: turning stakeholder requests into user stories, running sprints for a six-person team, and shipping migrations without downtime.",
    "I'm now doing a Master of Information Systems Management at Carnegie Mellon, with coursework in product management, databases, economics and negotiation.",
  ],
};

export const education = [
  {
    school: "Carnegie Mellon University",
    logo: "/logos/cmu-logo.png",
    degree: "MS in Information Systems Management",
    location: "Pittsburgh, USA",
    dates: "Aug 2026 – Dec 2027",
    highlights: [
      "25% merit scholarship",
      "Coursework: Product Management, Database Management, Python, Economic Analysis, Negotiation, Statistics",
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

export const skills = [
  {
    label: "Product & Process",
    items: [
      "Agile/Scrum", "Jira", "Confluence", "PRD Writing", "Competitive Analysis", "A/B Testing",
      "Stakeholder Management", "TAM Estimation", "Market Research", "User Stories", "Product Roadmapping",
    ],
  },
  {
    label: "Technical",
    items: ["Python", "Java", "Spring Boot", "JavaScript", "Jenkins", "AWS", "Git", "REST APIs", "System Design"],
  },
  {
    label: "Data & Design",
    items: ["SQL", "PostgreSQL", "Oracle DB", "Figma", "Canva", "Excel", "Power BI"],
  },
  {
    label: "Certifications",
    items: [
      "Introduction to UX Design", "SQL for Data Science (UC Davis)",
      "AWS Cloud Practitioner Essentials", "Microsoft Azure AZ-900",
    ],
  },
];

export const experience = [
  {
    company: "Tata Consultancy Services",
    logo: "/logos/tcs-logo.png",
    role: "Software Developer",
    dates: "Dec 2024 – Jun 2026",
    location: "India",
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
    dates: "Nov 2023 – Nov 2024",
    location: "India",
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
    dates: "Jan 2023 – Apr 2023",
    location: "India",
    bullets: [
      "Monitored cloud infrastructure with Zabbix and set up automated alerts for uptime, CPU, RAM and disk.",
      "Implemented blue-green deployments on AWS CodePipeline for zero-downtime releases with rollback.",
    ],
    tags: ["AWS CodePipeline", "Zabbix", "Blue-green"],
  },
];

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  overview: string;
  why?: string;
  tools: string[];
  image?: string;
  link?: { label: string; href: string };
  status?: string;
  tint: Tint;
};

export const projects: Project[] = [
  {
    slug: "postmortem-ai",
    title: "Postmortem-ai",
    tagline: "AI product · Solo build",
    overview:
      "An AI tool that turns an incident Slack thread into a structured postmortem draft that cites its sources and flags an unconfirmed root cause instead of guessing. A second part mines past postmortems for recurring causes, so engineering leaders can see where reliability work will pay off most.",
    // Drafted from docs/PRD.md in the postmortem-ai repo. TODO: confirm wording.
    why: "Postmortems get written after the incident, when responders have moved on, by scrolling back through hundreds of Slack messages full of early wrong guesses. A generic AI summary makes that worse, because it sounds confident even when the facts are unclear. I wanted a drafter whose every claim can be checked against its source.",
    tools: ["Python", "Claude API", "Streamlit", "Pandas", "Plotly"],
    image: undefined, // TODO: screenshot in /public/images/projects/
    link: { label: "GitHub", href: "https://github.com/TanishqaPorwal/postmortem-ai" },
    status: "In progress",
    tint: "jitterbug",
  },
  {
    slug: "safesure",
    title: "SafeSure",
    tagline: "Product management · Carnegie Mellon",
    overview:
      "An Android scam-protection product for seniors. Starting from $7.75B in reported elder fraud losses, I mapped customer journeys and competitors, then defined an MVP with 6 functional and 15 non-functional requirements, success metrics such as 95% classification accuracy, and an end-to-end message-scanning workflow.",
    why: undefined, // TODO: why I built it
    tools: ["Figma", "Google AI Studio", "PRD", "System design"],
    image: undefined, // TODO: screenshot
    link: undefined, // TODO: "View project" link
    tint: "peach",
  },
  {
    slug: "edubot",
    title: "Edubot",
    tagline: "Full-stack · Recommendation chatbot",
    overview:
      "A chatbot that recommends universities based on a student's qualifications and interests. A Pandas filtering and ranking engine matches 200+ university records across 6 academic streams by qualification, stream and location, served through a Flask backend and a JavaScript chat interface.",
    tools: ["Python", "Flask", "Pandas", "JavaScript"],
    image: undefined, // TODO: screenshot
    link: undefined, // TODO: GitHub link
    tint: "leaves",
  },
  {
    slug: "economic-analysis",
    title: "Economic Analysis",
    tagline: "Carnegie Mellon",
    overview: "Details coming soon.", // TODO: 50-word overview
    tools: [],
    tint: "bumblebee",
  },
];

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
    // TODO: confirm numbers (docx mentions both a team of 50 and 200+ members)
    text: "Started during lockdown as a space for women to talk about health, education and shared experiences. Hosted sessions with health professionals and peer discussions, and grew to 200+ members.",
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
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Leadership", href: "#leadership" },
  { label: "Contact", href: "#contact" },
];
