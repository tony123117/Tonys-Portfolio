export const PROFILE = {
  name: "Anthony Arum",
  firstName: "Anthony",
  lastName: "Arum",
  initials: "AA",
  tagline:
    "I design and build digital products where engineering precision meets quiet, cinematic detail.",
  role: "Full Stack Developer & AI Engineer",
  location: "Lagos · Remote worldwide",
  availability: "Available for select projects",
  email: "hello@anthonyarum.dev",
  image: "/me.jpg",
  resume: "/resume.pdf",
};

export const ROLES = [
  "Full Stack Developer",
  "Frontend Engineer",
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
  { label: "GitHub", handle: "@anthonyarum", url: "https://github.com/anthonyarum" },
  { label: "LinkedIn", handle: "/in/anthonyarum", url: "https://linkedin.com/in/anthonyarum" },
  { label: "X", handle: "@anthonyarum", url: "https://x.com/anthonyarum" },
  { label: "Email", handle: PROFILE.email, url: `mailto:${PROFILE.email}` },
] as const;

export const COUNTERS = [
  { value: 6, suffix: "+", label: "Years building" },
  { value: 25, suffix: "+", label: "Projects shipped" },
  { value: 8, suffix: "+", label: "Technologies mastered" },
  { value: 500, suffix: "+", label: "Students mentored" },
] as const;

export const MILESTONES = [
  {
    year: "2018",
    title: "First line of code",
    text: "Opened a browser's inspect panel out of curiosity and never looked back — starting with raw HTML and CSS, and falling for how code becomes pixels.",
    stat: { value: 1, suffix: "x", label: "curiosity ignited" },
  },
  {
    year: "2019",
    title: "First real client",
    text: "Built a restaurant website from scratch. Learned that shipping beats perfecting, and that a restaurant's story matters as much as its menu.",
    stat: { value: 1, suffix: "", label: "first paid project" },
  },
  {
    year: "2020",
    title: "Going deep on the stack",
    text: "Studied databases, APIs and server architecture. The back end stopped being a mystery and became the engine room I love to tune.",
    stat: { value: 40, suffix: "%", label: "more apps shipped" },
  },
  {
    year: "2021",
    title: "Fintech — VTU Wallet",
    text: "Engineered a VTU wallet system handling payments, airtime and data bundles — my first taste of real-time systems, ledgers and transactional integrity.",
    stat: { value: 99.9, suffix: "%", label: "transaction uptime" },
  },
  {
    year: "2022",
    title: "Full-stack at scale",
    text: "Shipped school, e-commerce and content platforms end-to-end, owning everything from database schema to the last hover state.",
    stat: { value: 12, suffix: "+", label: "full platforms" },
  },
  {
    year: "2023",
    title: "Design × code",
    text: "Started treating interfaces as scenes — motion, depth and storytelling became part of my engineering vocabulary.",
    stat: { value: 3, suffix: "×", label: "better retention" },
  },
  {
    year: "2024",
    title: "AI products",
    text: "Built AI-driven features — LLM pipelines, retrieval over custom knowledge, and agentic tools that feel like magic but run on solid engineering.",
    stat: { value: 70, suffix: "%", label: "less manual work" },
  },
  {
    year: "2025",
    title: "Teaching technology",
    text: "Mentored 500+ students across bootcamps and communities. The best way to truly learn something is to explain it to others.",
    stat: { value: 500, suffix: "+", label: "students mentored" },
  },
  {
    year: "2026",
    title: "InkVerse",
    text: "Building InkVerse — an AI-native creative platform where words meet intelligence. The site you're exploring now is its sibling.",
    stat: { value: 12, suffix: "k", label: "users and growing" },
  },
] as const;

export const SKILL_GROUPS = [
  {
    id: "frontend",
    name: "Frontend",
    number: "01",
    description:
      "Interfaces with a point of view. I build with React and the Next.js ecosystem, and care as much about the 100ms nobody notices as the headline everyone does.",
    skills: ["React", "Next.js", "TypeScript", "TailwindCSS", "Framer Motion", "GSAP", "WebGL", "Accessibility"],
  },
  {
    id: "backend",
    name: "Backend",
    number: "02",
    description:
      "Scalable APIs, auth, payments and real-time systems. I design for failure, cache aggressively, and ship services that stay up.",
    skills: ["Node.js", "NestJS", "Express", "GraphQL", "REST", "WebSockets", "Microservices", "Auth"],
  },
  {
    id: "database",
    name: "Database",
    number: "03",
    description:
      "Schema design, indexing and query optimization for relational and document stores — plus caching layers that keep things fast.",
    skills: ["PostgreSQL", "MongoDB", "Redis", "Prisma", "Supabase", "SQL", "Indexing"],
  },
  {
    id: "devops",
    name: "DevOps",
    number: "04",
    description:
      "CI/CD pipelines, containerization and cloud infrastructure that make deploying feel like a non-event.",
    skills: ["Docker", "GitHub Actions", "Vercel", "AWS", "Linux", "Nginx", "Monitoring"],
  },
  {
    id: "ai",
    name: "AI",
    number: "05",
    description:
      "LLM-powered features, retrieval pipelines and agentic workflows — grounded, observable and production-grade.",
    skills: ["OpenAI", "RAG", "LangChain", "Vector Databases", "Prompt Engineering", "Fine-tuning", "Agents"],
  },
  {
    id: "design",
    name: "UI Design",
    number: "06",
    description:
      "From wireframe to design system to shipped motion. I prototype in Figma and obsess over typography, spacing and rhythm.",
    skills: ["Figma", "Design Systems", "Prototyping", "Motion Design", "Typography", "Color Theory"],
  },
  {
    id: "teaching",
    name: "Teaching",
    number: "07",
    description:
      "Breaking complex systems into mental models. Bootcamp instructor and community mentor helping people ship their first real app.",
    skills: ["Mentoring", "Curriculum Design", "Documentation", "Public Speaking", "Code Reviews"],
  },
] as const;

export const PROJECTS = [
  {
    id: "inkverse",
    name: "InkVerse",
    tagline: "An AI-native writing studio",
    description:
      "A calm, premium writing platform where an AI co-author lives inside the editor — suggestions, structure and style that adapt as you type.",
    year: "2026",
    role: "Founding Engineer · Product",
    category: "AI · Web",
    tech: ["Next.js", "TypeScript", "OpenAI", "PostgreSQL", "LangChain", "Framer Motion"],
    stats: [
      { value: 12, suffix: "k", label: "active users" },
      { value: 3.4, suffix: "s", label: "avg. latency" },
      { value: 92, suffix: "%", label: "task automation" },
    ],
    highlights: [
      "Real-time collaborative editor with AI inline suggestions",
      "Retrieval pipeline over a user's library for context-aware writing",
      "Streaming-first UI with optimistic updates throughout",
    ],
    device: "laptop",
  },
  {
    id: "vtu-wallet",
    name: "VTU Wallet",
    tagline: "Fintech that never sleeps",
    description:
      "A virtual top-up wallet handling airtime, data bundles and bill payments — built on a ledger engine designed for correctness and sub-second reconciliation.",
    year: "2021",
    role: "Backend Engineer",
    category: "Fintech · Payments",
    tech: ["Node.js", "NestJS", "PostgreSQL", "Redis", "WebSockets"],
    stats: [
      { value: 99.9, suffix: "%", label: "uptime" },
      { value: 40, suffix: "ms", label: "txn. latency" },
      { value: 120, suffix: "k", label: "txns / mo" },
    ],
    highlights: [
      "Double-entry ledger with idempotent, retry-safe payment flows",
      "USSD and API gateways serving agents and end users",
      "Redis-backed real-time balance and transaction streaming",
    ],
    device: "phone",
  },
  {
    id: "school-sites",
    name: "School Websites",
    tagline: "Education, elegantly digital",
    description:
      "A family of CMS-driven platforms for schools — admissions, results portals and newsrooms — each branded to feel like the campus, online.",
    year: "2022",
    role: "Full Stack Developer",
    category: "EdTech · CMS",
    tech: ["Next.js", "Sanity", "PostgreSQL", "TailwindCSS", "Redis"],
    stats: [
      { value: 8, suffix: "", label: "schools live" },
      { value: 40, suffix: "k", label: "student results" },
      { value: 4, suffix: "×", label: "faster load" },
    ],
    highlights: [
      "Headless CMS so teachers publish without touching code",
      "Private result portals with role-based access",
      "Portable theming engine — every school feels unique",
    ],
    device: "laptop",
  },
  {
    id: "restaurant",
    name: "Restaurant Website",
    tagline: "A story you can taste",
    description:
      "An interactive menu and reservation experience — photography-led storytelling, live table availability and a booking flow that feels like a five-course meal.",
    year: "2019",
    role: "Designer · Developer",
    category: "Hospitality · Web",
    tech: ["React", "Node.js", "MongoDB", "Framer Motion", "Stripe"],
    stats: [
      { value: 60, suffix: "%", label: "more bookings" },
      { value: 1.8, suffix: "s", label: "page load" },
      { value: 5, suffix: "", label: "menu categories" },
    ],
    highlights: [
      "Cinematic, photography-driven layout with scroll storytelling",
      "Live table availability and online reservations",
      "Contactless ordering flow that reduces server friction",
    ],
    device: "laptop",
  },
  {
    id: "farm",
    name: "Farm Website",
    tagline: "From field to market",
    description:
      "An e-commerce platform connecting farms to buyers — live harvest inventory, transparent pricing and a logistics dashboard tracking every crate.",
    year: "2023",
    role: "Full Stack Developer",
    category: "AgriTech · E-commerce",
    tech: ["Next.js", "PostgreSQL", "Node.js", "Redis", "TailwindCSS"],
    stats: [
      { value: 300, suffix: "+", label: "produce SKUs" },
      { value: 25, suffix: "%", label: "lower spoilage" },
      { value: 3, suffix: "d", label: "farm → door" },
    ],
    highlights: [
      "Harvest-to-inventory pipeline with live stock tracking",
      "Buyer dashboards, price history and bulk ordering",
      "Logistics view with per-order delivery status",
    ],
    device: "laptop",
  },
] as const;

export const EXPERIENCE = [
  {
    role: "Founding Engineer",
    company: "InkVerse",
    period: "2026 — Present",
    place: "Remote",
    summary:
      "Leading the platform that unifies an AI co-author with a writing studio. Owning architecture, the motion system and developer experience.",
    tags: ["AI", "Next.js", "OpenAI", "Product"],
    stat: { value: 12, suffix: "k", label: "users" },
    current: true,
  },
  {
    role: "Senior Full Stack Developer",
    company: "Freelance Studio",
    period: "2022 — 2026",
    place: "Lagos · Remote",
    summary:
      "Delivered 20+ products for schools, restaurants, farms and fintech — from database to delight. Built a motion-and-performance-first internal toolkit.",
    tags: ["React", "Node.js", "PostgreSQL", "Design Systems"],
    stat: { value: 20, suffix: "+", label: "products" },
    current: false,
  },
  {
    role: "Backend Developer",
    company: "VTU / Fintech Platform",
    period: "2021 — 2022",
    place: "Lagos",
    summary:
      "Engineered the core wallet ledger, webhook and reconciliation systems for a virtual top-up platform processing over 120k transactions a month.",
    tags: ["NestJS", "PostgreSQL", "Redis", "Payments"],
    stat: { value: 120, suffix: "k", label: "txn / mo" },
    current: false,
  },
  {
    role: "Web Developer",
    company: "Freelance",
    period: "2019 — 2021",
    place: "Remote",
    summary:
      "Built the first websites and tools for local businesses — learning that performance, clarity and empathy are what make software stick.",
    tags: ["HTML/CSS", "JavaScript", "PHP", "MySQL"],
    stat: { value: 15, suffix: "+", label: "sites" },
    current: false,
  },
] as const;
