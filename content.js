window.portfolioContent = {
  profile: {
    name: "Tanishqa Porwal",
    shortName: "Taq",
    role: "Software Engineer",
    headline: "I get engineers, designers and CXOs building the same thing.",
    subline: "I’m pursuing an MS in Information Systems Management at Carnegie Mellon University and seeking a product management internship for Summer 2027. I help technical teams and product leaders align around the same clear outcome.",
    email: "tanishqaporwal12@gmail.com",
    linkedin: "https://www.linkedin.com/in/tanishqa-porwal-12p/",
    location: "Pittsburgh, USA · Indore, India",
    heroCaption: "hi, I’m Taq",
    availability: "Open to product management opportunities"
  },
  navigation: [
    { label: "About", target: "about" },
    { label: "Experience", target: "experience" },
    { label: "Projects", target: "projects" },
    { label: "Education", target: "education" },
    { label: "Skills", target: "skills" },
    { label: "Life", target: "life" },
    { label: "Contact", target: "contact" }
  ],
  experience: [
    {
      company: "Tata Consultancy Services",
      logo: "assets/logos/tcs-logo.png",
      logoAlt: "Tata Consultancy Services logo",
      title: "Assistant System Engineer",
      location: "India",
      dates: "Nov 2023 – Jun 2026",
      bullets: [
        "Migrated the identity platform off an outage-prone vendor and secured zero-downtime access while reducing authentication latency by 20%.",
        "Led a Java 17 migration across two core applications, delivering a zero-downtime release with aligned SIT and UAT testing.",
        "Migrated OpenSAML 2.x to 5.x and used structured documentation to accelerate the end-to-end process.",
        "Added automatic file-upload threat scanning and permission controls to eliminate file-based malware risks for BoardApp.",
        "Reworked meeting search to use date-range filtering, reducing friction across hundreds of meeting records."
      ]
    },
    {
      company: "AIT Global Inc",
      logo: "assets/logos/aitglobal-logo.png",
      logoAlt: "AIT Global logo",
      title: "DevOps Intern",
      location: "India",
      dates: "Jan 2023 – Apr 2023",
      bullets: [
        "Monitored cloud infrastructure with Zabbix and configured automated alerts for proactive issue detection and resolution.",
        "Implemented a blue-green deployment strategy on AWS CodePipeline, providing zero-downtime releases with rollback capability."
      ]
    }
  ],
  projects: [
    {
      title: "Safesure",
      eyebrow: "Product management · Fall 2026",
      description: "An elder-tech financial fraud prevention concept grounded in customer journey mapping, market research, and outcome-focused product discovery.",
      status: "In progress",
      tools: ["Figma", "Google AI Studio"],
      image: "assets/projects/safesure.svg",
      imageAlt: "Safesure project concept monogram",
      imageClass: "project-image-fallback"
    },
    {
      title: "Product Idea Workbook",
      eyebrow: "Product thinking · 2026",
      description: "A structured product idea workbook that maps customer outcomes, use cases, and market opportunity.",
      status: "Completed",
      tools: ["Figma", "PDF"],
      image: "assets/projects/Tanishqa Porwal Product Idea Workbook.pdf",
      imageAlt: "Product idea workbook PDF",
      imageClass: "project-file"
    }
  ],
  education: [
    {
      school: "Carnegie Mellon University",
      logo: "assets/logos/cmu-logo.png",
      logoAlt: "Carnegie Mellon University logo",
      degree: "MS in Information Systems Management",
      location: "Pittsburgh, USA",
      dates: "Aug 2026 – Dec 2027",
      highlights: ["25% merit scholarship", "Relevant coursework in product management, database management, Python, economic analysis, negotiation, and statistics"]
    },
    {
      school: "Medi-Caps University",
      logo: "assets/logos/medicaps.png",
      logoAlt: "Medi-Caps University logo",
      degree: "B.Tech in Computer Science and Engineering",
      location: "Indore, India",
      dates: "Aug 2019 – May 2023",
      highlights: ["GPA: 3.98", "Specialization in cloud computing and information security"]
    }
  ],
  skills: [
    { title: "Product", tags: ["Agile/Scrum", "PRD writing", "User research", "Competitive analysis", "Stakeholder management"] },
    { title: "Technical", tags: ["Python", "Java", "Spring Boot", "C++", "JavaScript", "REST APIs", "System design", "Cloud computing", "AWS", "Jenkins", "Git"] },
    { title: "Design", tags: ["Figma", "Canva"] },
    { title: "Tools", tags: ["Jira", "Confluence"] },
    { title: "Languages", tags: ["English", "German"] },
    { title: "Certifications", tags: ["Introduction to User Experience Design", "SQL for Data Science — UC Davis"] }
  ],
  life: {
    gardening: "I love to be around greenery and nature.",
    climate: "I care deeply about fighting climate change and bringing more practical, human-centered environmental thinking into the work I do.",
    hobbies: ["Gardening", "Product research", "Visual storytelling", "Learning new tools"]
  },
  footer: {
    line: "Made with care (and a little help from AI)",
    email: "tanishqaporwal12@gmail.com"
  }
};
