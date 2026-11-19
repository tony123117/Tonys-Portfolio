export const PROFILE = {
  name: "Anthony Arum",
  firstName: "Anthony",
  lastName: "Arum",
  initials: "AA",
  tagline:
    "I build practical websites and web applications, from the interface people use to the systems behind it.",
  role: "Full Stack Developer & AI Engineer",
  location: "Enugu, Nigeria",
  availability: "Open to remote opportunities, collaborations and interesting projects.",
  availabilityShort: "Open to remote work",
  email: "Arum200909@gmail.com",
  image: "/tony.png",
  resume: "/resume.pdf",
  github: "https://github.com/tony123117",
  linkedin: "https://linkedin.com/in/tonyarum",
  x: "https://x.com/anthonyarum",
};

export const ABOUT = {
  intro:
    "I'm a software developer with an interest in building practical digital products and solving real-world problems through technology. My work spans frontend and backend development, database design, API integration and AI-powered applications.",
  approach:
    "I also have a strong interest in UI/UX design and technology education. Beyond writing code, I enjoy understanding how products work, improving how people interact with them and sharing what I learn with others.",
  start:
    "I started coding in 2023 and have continued developing my skills through independent projects, professional experience, collaboration and continuous learning.",
};

export const ROLES = [
  "Full Stack Developer",
  "Frontend Developer",
  "Backend Developer",
  "AI Developer",
  "Technology Instructor",
] as const;

export const NAV_LINKS = [
  { label: "About", id: "about", index: "01" },
  { label: "Capabilities", id: "skills", index: "02" },
  { label: "Work", id: "projects", index: "03" },
  { label: "Journey", id: "experience", index: "04" },
] as const;

export const SOCIALS = [
  { label: "GitHub", handle: "@tony123117", url: PROFILE.github },
  { label: "LinkedIn", handle: "/in/tonyarum", url: PROFILE.linkedin },
  { label: "X", handle: "@anthonyarum", url: PROFILE.x },
  { label: "Email", handle: PROFILE.email, url: `mailto:${PROFILE.email}` },
] as const;

export const COUNTERS = [
  { value: 3, suffix: "+", label: "Years learning & building" },
  { value: 8, suffix: "+", label: "Projects built & explored" },
  { value: 20, suffix: "+", label: "Technologies used" },
  { value: 500, suffix: "+", label: "Students reached" },
] as const;

export type Milestone = {
  year: string;
  title: string;
  text: string;
  focus: readonly string[];
};

export const MILESTONES: readonly Milestone[] = [
  {
    year: "2023",
    title: "The beginning",
    text: "Started learning web development, exploring HTML, CSS and the fundamentals of programming. Discovered an interest in building digital experiences and gradually developed a serious interest in software engineering.",
    focus: ["HTML", "CSS", "Fundamentals"],
  },
  {
    year: "2024",
    title: "From learning to building",
    text: "Expanded into JavaScript and practical frontend development. Started building projects, experimenting with development tools and learning how to turn ideas into working websites and applications.",
    focus: ["JavaScript", "Frontend", "Projects"],
  },
  {
    year: "2024 — 2025",
    title: "Professional development",
    text: "Started gaining professional experience, contributing to real projects and developing a better understanding of software development workflows, client requirements and maintainable code.",
    focus: ["Client work", "Workflow", "Collaboration"],
  },
  {
    year: "2025",
    title: "Full-stack development",
    text: "Expanded into backend development, databases, APIs, authentication and application architecture. Began approaching software development with a broader understanding of how frontend and backend systems work together.",
    focus: ["Backend", "Databases", "APIs"],
  },
  {
    year: "2025",
    title: "Design and user experience",
    text: "Developed a stronger interest in UI/UX design, Figma, typography, visual communication and motion. Started paying closer attention to how design decisions affect the usability of software.",
    focus: ["Figma", "Typography", "Motion"],
  },
  {
    year: "2025 — 2026",
    title: "Technology education",
    text: "Continued teaching and mentoring students in web development, programming, graphic design and creative technology.",
    focus: ["Teaching", "Mentoring", "Creative tech"],
  },
  {
    year: "2026",
    title: "AI and product development",
    text: "Started exploring AI engineering, LLM integrations, AI-powered workflows and intelligent software applications.",
    focus: ["AI", "LLMs", "Workflows"],
  },
  {
    year: "2026",
    title: "Building more ambitious products",
    text: "Working on independent software products, improving existing projects and combining software engineering, design thinking and AI.",
    focus: ["Product", "Design", "Engineering"],
  },
];

export type SkillLevel = "primary" | "familiar";

export type SkillGroup = {
  id: string;
  name: string;
  number: string;
  level: SkillLevel;
  description: string;
  skills: readonly string[];
};

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    id: "frontend",
    name: "Frontend",
    number: "01",
    level: "primary",
    description:
      "I build responsive interfaces with React and Next.js, and use TypeScript and Tailwind CSS to keep them maintainable. I care about accessibility, motion and how a page feels on a slower connection.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Vite",
      "Framer Motion",
    ],
  },
  {
    id: "backend",
    name: "Backend",
    number: "02",
    level: "primary",
    description:
      "I build APIs and server-side features with Node.js and Express, and also work with Python and FastAPI. I have worked with authentication, payments, integrations and the details that keep a service reliable.",
    skills: [
      "Node.js",
      "Express.js",
      "Python",
      "FastAPI",
      "PHP",
      "REST APIs",
      "Prisma",
      "Authentication & authorization",
      "API integrations",
    ],
  },
  {
    id: "database",
    name: "Databases",
    number: "03",
    level: "primary",
    description:
      "I design schemas, write SQL and connect databases to real applications. I have used PostgreSQL, MySQL, MongoDB and Supabase across different projects.",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Supabase", "SQL", "Database design"],
  },
  {
    id: "ai",
    name: "AI Development",
    number: "04",
    level: "primary",
    description:
      "I build features with the OpenAI API and have explored RAG, agents and prompt design. I am most interested in AI that solves a clear problem rather than AI added for appearance.",
    skills: [
      "OpenAI API",
      "LLM integration",
      "Prompt engineering",
      "AI-assisted development",
      "RAG",
      "AI agents",
      "Workflow automation",
    ],
  },
  {
    id: "devops",
    name: "Tools & DevOps",
    number: "05",
    level: "primary",
    description:
      "The everyday tools I use to ship: Git, GitHub, Linux, Docker, Vercel and GitHub Actions, with some experience deploying to AWS and configuring Nginx.",
    skills: [
      "Git",
      "GitHub",
      "Linux",
      "Docker",
      "Vercel",
      "GitHub Actions",
      "AWS",
      "Nginx",
    ],
  },
  {
    id: "design",
    name: "UI/UX & Design",
    number: "06",
    level: "primary",
    description:
      "I design in Figma before I build: wireframes, type scales, responsive layouts and simple motion. Design is part of how I think about software, not a finishing touch.",
    skills: [
      "Figma",
      "Wireframing",
      "Prototyping",
      "Design systems",
      "Typography",
      "Color theory",
      "Responsive design",
      "Motion design",
    ],
  },
  {
    id: "familiar",
    name: "Other Technologies",
    number: "07",
    level: "familiar",
    description:
      "Technologies I have used in smaller projects or studied, but would not call my main stack yet. I am comfortable picking them up as a project needs.",
    skills: ["NestJS", "GraphQL", "Redis", "WebGL", "Microservices"],
  },
  {
    id: "teaching",
    name: "Technology Education",
    number: "08",
    level: "primary",
    description:
      "I teach web development, programming fundamentals and creative technology. I have introduced students to Scratch, Tux Paint, graphic design and responsible AI use.",
    skills: [
      "Web development instruction",
      "Programming fundamentals",
      "Scratch",
      "Tux Paint",
      "Graphic design",
      "AI literacy",
      "Responsible AI",
      "Curriculum development",
      "Student mentoring",
    ],
  },
];

export type ProjectLink = {
  label: string;
  href: string;
  type: "live" | "demo" | "code";
};

export type MockupVariant = "editor" | "wallet" | "dashboard" | "site";

export type Project = {
  id: string;
  name: string;
  category: string;
  year: string;
  role: string;
  status: string;
  tagline: string;
  description: string;
  tech: readonly string[];
  notes?: readonly string[];
  links?: readonly ProjectLink[];
  linkNote?: string;
  device: "laptop" | "phone";
  mockup: MockupVariant;
};

export const PROJECTS: readonly Project[] = [
  {
    id: "inkverse",
    name: "InkVerse",
    category: "AI / Web Application",
    year: "2026",
    role: "Product Developer",
    status: "In development",
    tagline: "Exploring a more intelligent approach to digital writing.",
    description:
      "An AI-focused creative writing platform exploring how intelligent assistance can fit naturally into the writing process. The concept brings together writing tools, AI capabilities and a more thoughtful content creation experience.",
    tech: ["Next.js", "TypeScript", "AI integrations", "PostgreSQL"],
    notes: [
      "Exploring where AI assistance genuinely helps the writing process",
      "Combining a writing workspace with AI-assisted features",
      "An independent product, still in development",
    ],
    linkNote: "In development — no public link yet.",
    device: "laptop",
    mockup: "editor",
  },
  {
    id: "mini-vtu-wallet",
    name: "Mini VTU Wallet",
    category: "Fintech / Backend Development",
    year: "2026",
    role: "Developer",
    status: "GitHub project",
    tagline: "A practical implementation of virtual top-up functionality.",
    description:
      "A VTU wallet project focused on exploring the functionality behind digital airtime and data top-ups. The project demonstrates my interest in payment-related systems, backend logic and service integrations.",
    tech: ["Python", "FastAPI", "MySQL", "SQLAlchemy", "Pydantic"],
    notes: [
      "Wallet funding, balance checks and airtime purchases through a REST API",
      "Webhook confirmation with idempotent transaction updates",
      "Bearer-token authentication and a documented Postman collection",
      "Automated tests across the wallet, airtime, webhook and transaction routes",
    ],
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/tony123117/Mini-Vtu-wallet",
        type: "code",
      },
    ],
    device: "phone",
    mockup: "wallet",
  },
  {
    id: "telecom-rca",
    name: "Telecom RCA Automation System",
    category: "Automation / Software Engineering",
    year: "2026",
    role: "Developer",
    status: "Demo + repository",
    tagline: "Bringing structure and automation to telecom root cause analysis.",
    description:
      "A software project focused on telecom root cause analysis automation. It explores how software can support the investigation and analysis of telecommunications-related issues through structured workflows, bringing availability data, fault notes and report export into one flow.",
    tech: ["React", "TypeScript", "Supabase", "Google Gemini", "Tailwind CSS"],
    notes: [
      "Imports Huawei RNATracker availability data from .xlsb files",
      "Parses pasted field notes and assists RCA classification",
      "Supports review, corrections and formatted Excel export",
      "A demo and repository project, not presented as a production deployment",
    ],
    links: [
      {
        label: "View demo",
        href: "https://build-your-dream-app-lgk8.vercel.app/",
        type: "demo",
      },
      {
        label: "GitHub Repository",
        href: "https://github.com/tony123117/Telecom-RCA-Automation-System",
        type: "code",
      },
    ],
    device: "laptop",
    mockup: "dashboard",
  },
  {
    id: "fiesta-agency",
    name: "Fiesta Agency",
    category: "Creative Agency / Web Development",
    year: "2026",
    role: "Designer & Developer",
    status: "Live site",
    tagline: "A digital presence for a creative agency.",
    description:
      "A website project designed to give a creative agency a clear digital identity and an engaging online presence. The project brings together layout design, visual presentation and frontend development.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Supabase"],
    notes: [
      "An agency website for events, entertainment and experiences",
      "Layout, visual direction and frontend implementation",
      "Responsive pages built around the agency's services and contact flow",
    ],
    links: [
      {
        label: "View live site",
        href: "https://fiesta-agency-done.vercel.app/",
        type: "live",
      },
      {
        label: "GitHub Repository",
        href: "https://github.com/tony123117/fiesta-agency",
        type: "code",
      },
    ],
    device: "laptop",
    mockup: "site",
  },
];

export const SCHOOL_COLLECTION: Project = {
  id: "school-websites",
  name: "School Websites",
  category: "Education / Web Development",
  year: "Ongoing",
  role: "Full Stack Developer / Web Developer",
  status: "Ongoing collection",
  tagline: "Building digital experiences for educational institutions.",
  description:
    "A collection of school websites and educational platforms developed to give schools a stronger online presence. These projects explore different visual identities, responsive layouts and practical features for educational institutions.",
  tech: ["React", "TypeScript", "Tailwind CSS", "Responsive design"],
  notes: [
    "Each school has its own visual identity and content structure",
    "Built to work across phones, tablets and desktop screens",
    "Live links are listed where available",
  ],
  device: "laptop",
  mockup: "site",
};

export type SchoolWebsite = {
  name: string;
  description: string;
  links: readonly ProjectLink[];
};

export const SCHOOL_WEBSITES: readonly SchoolWebsite[] = [
  {
    name: "Skyview Montessori School",
    description:
      "A Montessori school website project, with the source available on GitHub while its public URL is being confirmed.",
    links: [
      {
        label: "View source",
        href: "https://github.com/tony123117/SKY-VIEW-MONTESSORI-SCHOOL",
        type: "code",
      },
    ],
  },
  {
    name: "Kayla International School",
    description:
      "A Montessori school website with admissions, academics, school life and a parent portal.",
    links: [
      {
        label: "Visit website",
        href: "https://kaylaschools.com/",
        type: "live",
      },
    ],
  },
  {
    name: "Sylvina International School",
    description:
      "A school website covering curriculum, programmes, admissions, gallery and contact details.",
    links: [
      {
        label: "Visit website",
        href: "https://sylvina-international-school.vercel.app/",
        type: "live",
      },
    ],
  },
  {
    name: "Brainchild International School",
    description:
      "A nursery and primary school website with admissions information, a student portal and campus tour entry points.",
    links: [
      {
        label: "Visit website",
        href: "http://brainchildintschools.com/",
        type: "live",
      },
    ],
  },
  {
    name: "Vintage Grace International School",
    description:
      "A school website presenting programmes from creche to primary, digital learning, school life and admissions.",
    links: [
      {
        label: "Visit website",
        href: "https://vintage-grace-international.vercel.app/",
        type: "live",
      },
    ],
  },
];

export type Experiment = {
  id: string;
  name: string;
  category: string;
  status: string;
  tagline: string;
  description: string;
  links: readonly ProjectLink[];
};

export const EXPERIMENTS: readonly Experiment[] = [
  {
    id: "akaraiwe",
    name: "Akaraiwe Associates",
    category: "Business Website Concept",
    status: "Website concept · Live",
    tagline: "A considered digital presence for a law firm.",
    description:
      "A business website concept exploring a clear, credible online presence for a professional services firm. The build brings together typography, imagery, practice information and consultation paths.",
    links: [
      {
        label: "View live site",
        href: "https://akaraiweandassociates.com/",
        type: "live",
      },
    ],
  },
  {
    id: "amadeo",
    name: "Amadeo Event Center",
    category: "Hospitality / Website Concept",
    status: "Concept demo",
    tagline: "An independent concept for an event venue.",
    description:
      "An independent website exploration focused on presenting an event venue through a structured digital experience.",
    links: [
      {
        label: "View demo",
        href: "https://amadeo-event-center.vercel.app/",
        type: "demo",
      },
    ],
  },
];

export type ExperienceEntry = {
  role: string;
  company: string;
  period: string;
  place: string;
  summary: string;
  tags: readonly string[];
  focus: string;
  current: boolean;
};

export const EXPERIENCE: readonly ExperienceEntry[] = [
  {
    role: "Developer / Technology Instructor",
    company: "Bravo Tech Media",
    period: "Present",
    place: "Enugu, Nigeria",
    summary:
      "Website and web application development across frontend and backend, including school websites and digital solutions. I also teach web development and programming, and introduce students to graphic design, Scratch, Tux Paint and responsible AI use through school technology programmes.",
    tags: ["Web Development", "Programming", "Graphic Design", "AI Literacy"],
    focus: "Development · Education",
    current: true,
  },
  {
    role: "Co-Founder",
    company: "PayTitan",
    period: "Present",
    place: "Remote",
    summary:
      "Co-founder of PayTitan, an early-stage startup. I'm involved in shaping the product and its development; more details will be added as the work progresses.",
    tags: ["Startup", "Product", "Development"],
    focus: "Startup · Product",
    current: true,
  },
  {
    role: "Independent Software Developer",
    company: "Self-employed",
    period: "2023 — Present",
    place: "Enugu · Remote",
    summary:
      "Building websites and web applications for different use cases, working across frontend development, backend functionality, database integration and third-party services. My independent work has helped me develop practical engineering skills while learning how to translate requirements into usable software.",
    tags: ["Frontend", "Backend", "APIs", "AI"],
    focus: "Client work · Prototypes",
    current: true,
  },
];
