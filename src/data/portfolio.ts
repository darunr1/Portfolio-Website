import type {
  CapabilityRow,
  Contact,
  Credential,
  Education,
  Experience,
  NavigationItem,
  Profile,
  Project,
  SocialLink,
} from "@/types/portfolio";

export const profile = {
  name: "Darun Prasath Ramalingam",
  shortRole: "Computer Engineering @ UTD",
  headline: "Building reliable systems from physical models to production software.",
  summary:
    "I'm Darun Prasath Ramalingam, a Computer Engineering sophomore at UTD. My work spans embedded validation, robotics, digital verification, and full-stack engineering.",
  email: "dal055948@utdallas.edu",
  location: "Dallas–Fort Worth, Texas",
  opportunity:
    "Open to internships and co-ops in embedded systems, hardware validation, robotics, semiconductor engineering, and software systems.",
  github: "https://github.com/darunr1",
  linkedin:
    "https://www.linkedin.com/in/darun-prasath-ramalingam-1676b9289/",
  now: [
    {
      label: "Building",
      value:
        "Software platforms and embedded systems, from Ithaca to AutoHIL",
    },
    {
      label: "Education",
      value:
        "B.S. Computer Engineering, University of Texas at Dallas, expected May 2029",
    },
    {
      label: "Focus",
      value:
        "Embedded validation · robotics · digital verification · software systems",
    },
  ],
} as const satisfies Profile;

export const navigation = [
  { number: "00", id: "index", label: "Home" },
  { number: "01", id: "experience", label: "Experience" },
  { number: "02", id: "systems", label: "Projects" },
  { number: "02A", id: "lab", label: "Engineering Lab" },
  { number: "03", id: "capabilities", label: "Skills" },
  { number: "04", id: "foundation", label: "Education" },
  { number: "05", id: "contact", label: "Contact" },
] satisfies readonly NavigationItem[];

export const sectionIntroductions = {
  systems:
    "Three software projects. Three hardware projects. From AI-powered workspaces to embedded validation and digital design.",
  experience:
    "Experience in physical-system integration, technical competition, and product engineering.",
  capabilities:
    "Skills organized by engineering domain and tied to the work that demonstrates them.",
  foundation:
    "Formal study and applied industry credentials supporting the work above.",
} as const;

export const interfaceCopy = {
  primaryCta: "Explore experience",
  githubCta: "GitHub profile",
  linkedinCta: "LinkedIn profile",
  statusYear: "2026",
} as const;

export const featuredProjects = [
  {
    slug: "ithaca", title: "Ithaca", category: "Software",
    field: "EdTech",
    subtitle: "Engineering knowledge, carried forward",
    summary: "A club workspace for projects, contributions, and team knowledge. Athena answers questions from uploaded documents using Gemini and MongoDB Atlas Vector Search.",
    technologies: ["JavaScript", "HTML", "CSS", "Node.js", "Express", "MongoDB Atlas", "Atlas Vector Search", "Gemini API", "RAG", "Supabase Auth", "Zod", "Vercel"],
    status: "HackUTA 2026 · Best Use of MongoDB winner",
    repositoryUrl: "https://github.com/darunr1/Ithaca",
  },
  {
    slug: "sequence-studio", title: "Sequence Studio", category: "Software",
    field: "AI & Media",
    subtitle: "From brand brief to short-form video",
    summary: "An agentic media platform that turns brand context into scripts, scenes, and rendered MP4s. Durable background jobs coordinate generation, human review, and scheduling.",
    technologies: ["TypeScript", "Next.js", "React", "Node.js", "PostgreSQL", "Prisma", "FFmpeg", "OpenAI API", "Gemini API", "Docker", "Turborepo", "Vitest", "Playwright"],
    status: "Working local pipeline · mock social publishing",
    repositoryUrl: "https://github.com/darunr1/Sequence-Studio",
  },
  {
    slug: "marketiq", title: "MarketIQ", category: "Software",
    field: "Fintech",
    subtitle: "Equity research with explainable scores",
    summary: "A full-stack research platform with factor-based stock rankings, walk-forward backtests, watchlists, and a simulated portfolio. Shows the evidence behind each score; never places real trades.",
    technologies: ["Python", "TypeScript", "Next.js", "React", "FastAPI", "PostgreSQL", "Redis", "Celery", "SQLAlchemy", "pandas", "NumPy", "Docker", "Recharts"],
    status: "Local demo · deployment configured",
    repositoryUrl: "https://github.com/darunr1/MarketIQ",
  },
  {
    slug: "autohil", title: "AutoHIL", category: "Hardware",
    field: "Embedded Validation",
    subtitle: "Repeatable embedded validation",
    summary: "An STM32-targeted validation bench with portable C firmware and a Python test runner. Exercises serial commands, fault injection, recovery, and latency with CSV and JSON reports.",
    technologies: ["C", "Python", "STM32", "STM32 HAL", "UART", "ADC", "GPIO", "pytest", "pySerial", "pandas", "Matplotlib"],
    status: "MVP · mock-serial tests and hardware bring-up guide",
    repositoryUrl: "https://github.com/darunr1/AutoHIL",
  },
  {
    slug: "pulse", title: "Pulse", category: "Hardware",
    field: "Embedded Telemetry",
    subtitle: "Make embedded systems observable",
    summary: "A modular C and Python telemetry pipeline for structured sensor packets, fault detection, serial commands, and CSV/JSONL logging. Includes simulation, analysis, and report generation.",
    technologies: ["C99", "Python", "UART", "pySerial", "JSONL", "CSV", "pandas", "Matplotlib", "pytest", "GNU Make"],
    status: "Host simulation · STM32 hardware port planned",
    repositoryUrl: "https://github.com/darunr1/Pulse",
  },
  {
    slug: "synapse", title: "Synapse", category: "Hardware",
    field: "Digital Design",
    subtitle: "Digital design, verified cycle by cycle",
    summary: "A memory-mapped UART peripheral with transmit, receive, and FIFO modules in SystemVerilog. Python testbenches exercise register transactions, framing, buffering, and error handling.",
    technologies: ["SystemVerilog", "Python", "cocotb", "Icarus Verilog", "GTKWave", "RTL", "UART", "FIFO", "MMIO", "pytest", "GNU Make"],
    status: "RTL verification · simulation-only",
    repositoryUrl: "https://github.com/darunr1/Synapse",
  },
] as const satisfies readonly Project[];

export const experiences = [
  {
    organization: "Dallas Formula Racing",
    role: "Firmware Engineer",
    dates: "Aug 2026 – Present",
    engagement: "Part time",
    workMode: "On-site",
    location: "Richardson, Texas",
    highlights: [
      "Contributing to electric-vehicle firmware development, with responsibilities spanning data acquisition and wireless communication.",
      "Collaborating within a student engineering team on firmware/hardware integration and validation for electric-vehicle electronics.",
    ],
  },
  {
    organization: "Sequence AI",
    role: "Software Engineer",
    dates: "May 2026 – Present",
    engagement: "Part-time",
    workMode: "Hybrid",
    location: "Richardson, Texas",
    highlights: [
      "Developing an AI-powered SaaS platform for short-form video production, connecting LLM-driven content workflows, text-to-speech integrations, and FFmpeg rendering.",
      "Building the Next.js and TypeScript backend with PostgreSQL and Prisma, including asynchronous job processing, automated tests, and CI/CD pipelines.",
    ],
  },
  {
    organization: "Business Professionals of America",
    role: "Competitor (C++ Programming)",
    dates: "Aug 2023 – May 2025",
    engagement: "Seasonal",
    workMode: "On-site",
    location: "Frisco, Texas",
    highlights: [
      "Solved timed C++ challenges using control structures, functions, and data structures.",
      "Strengthened algorithmic thinking, debugging accuracy, and code efficiency under competition constraints.",
    ],
  },
  {
    organization: "Comet",
    role: "Software Engineering Intern",
    dates: "May 2023 – Aug 2023",
    engagement: "Internship",
    workMode: "Remote",
    location: "Santa Clara, California",
    highlights: [
      "Developed and tested Python features for a student-focused college application platform.",
      "Supported feature planning, UI testing, and debugging for student-productivity workflows.",
    ],
  },
] as const satisfies readonly Experience[];

export const projectTitle = (slug: (typeof featuredProjects)[number]["slug"]) =>
  featuredProjects.find((project) => project.slug === slug)!.title;

export const capabilityRows = [
  {
    domain: "Embedded & physical systems",
    skills: [
      "Embedded Systems",
      "STM32/ESP32",
      "Control Systems",
      "Testing & Validation",
      "Computer-Aided Design (CAD)",
      "Systems Design",
    ],
    evidence: ["Dallas Formula Racing", projectTitle("autohil"), projectTitle("pulse")],
  },
  {
    domain: "Software & computation",
    skills: [
      "C",
      "C++",
      "Python",
      "Data Structures",
      "Algorithms",
      "Full-Stack Development",
      "UI/UX Design",
    ],
    evidence: [
      projectTitle("ithaca"),
      projectTitle("sequence-studio"),
      projectTitle("marketiq"),
      projectTitle("synapse"),
      "Comet",
      "BPA",
    ],
  },
  {
    domain: "Mathematical foundation",
    skills: ["Multivariable Calculus"],
    evidence: ["University coursework"],
  },
] as const satisfies readonly CapabilityRow[];

export const projectTechnologies = [
  "TypeScript",
  "Next.js",
  "FastAPI",
  "PostgreSQL",
  "Redis",
  "Docker",
  "SystemVerilog",
  "cocotb",
  "UART",
  "Pytest",
  "GitHub Actions",
] as const;

export const education = {
  university: {
    institution: "The University of Texas at Dallas",
    credential: "Bachelor of Science in Computer Engineering",
    dates: "Aug 2025 – May 2029",
    standing: "Sophomore",
    activities: ["Dallas Formula Racing", "Comet Robotics", "IEEE", "ACM"],
    foundation: [
      "Signals & Systems",
      "Electrical Network Analysis",
      "Digital Systems",
      "Data Structures & Algorithms",
      "Discrete Mathematics I",
      "Calculus III",
    ],
  },
} as const satisfies Education;

export const credentials: readonly Credential[] = [
  {
    slug: "johnson-johnson-medtech-robotics-controls",
    issuer: "Johnson & Johnson MedTech",
    name: "Robotics and Controls",
    issued: "Aug 2026",
    credentialId: "a6Lh5xvoWPzxI2NDD",
  },
];

export const contact = {
  heading: "Let's build systems that have to work in the real world.",
  body: "I'm interested in internship and co-op opportunities across embedded systems, hardware validation, robotics, semiconductor engineering, and software systems.",
} as const satisfies Contact;

export const socialLinks = [
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
] as const satisfies readonly SocialLink[];
