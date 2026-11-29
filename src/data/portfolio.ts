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
  shortRole: "Computer Engineering @ UTD · Research Assistant @ Georgia Tech",
  headline: "Building reliable systems from physical models to production software.",
  summary:
    "I'm Darun Prasath Ramalingam, a Computer Engineering sophomore at UTD. My work spans semiconductor process modeling, embedded validation, robotics, digital verification, and full-stack engineering.",
  location: "Dallas–Fort Worth, Texas",
  opportunity:
    "Open to internships and co-ops in embedded systems, hardware validation, robotics, semiconductor engineering, and software systems.",
  github: "https://github.com/darunr1",
  linkedin:
    "https://www.linkedin.com/in/darun-prasath-ramalingam-1676b9289/",
  now: [
    {
      label: "Research",
      value:
        "Semiconductor Process Modeling Research Assistant, Georgia Institute of Technology",
    },
    {
      label: "Education",
      value:
        "B.S. Computer Engineering, University of Texas at Dallas, expected May 2029",
    },
    {
      label: "Focus",
      value:
        "Embedded validation · robotics · semiconductor modeling · software systems",
    },
  ],
} as const satisfies Profile;

export const navigation = [
  { number: "00", id: "index", label: "Index" },
  { number: "01", id: "experience", label: "Experience" },
  { number: "02", id: "systems", label: "Selected systems" },
  { number: "03", id: "capabilities", label: "Capability map" },
  { number: "04", id: "foundation", label: "Foundation" },
  { number: "05", id: "contact", label: "Contact" },
] satisfies readonly NavigationItem[];

export const sectionIntroductions = {
  systems:
    "Three software projects. Three hardware projects. From AI-powered workspaces to embedded validation and digital design.",
  experience:
    "A chronological ledger of research, physical-system integration, technical competition, and product engineering.",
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
    subtitle: "Engineering knowledge, carried forward",
    summary: "A club workspace for projects, contributions, and team knowledge. Athena answers questions from uploaded documents using Gemini and MongoDB Atlas Vector Search.",
    technologies: ["JavaScript", "Express", "MongoDB Atlas", "Gemini", "Supabase"],
    status: "HackUTA 2026 · Best Use of MongoDB winner",
    repositoryUrl: "https://github.com/darunr1/Ithaca",
  },
  {
    slug: "sequence-studio", title: "Sequence Studio", category: "Software",
    subtitle: "From brand brief to short-form video",
    summary: "An agentic media platform that turns brand context into scripts, scenes, and rendered MP4s. Durable background jobs coordinate generation, human review, and scheduling.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "FFmpeg"],
    status: "Working local pipeline · mock social publishing",
    repositoryUrl: "https://github.com/darunr1/Sequence-Studio",
  },
  {
    slug: "marketiq", title: "MarketIQ", category: "Software",
    subtitle: "Equity research with explainable scores",
    summary: "A full-stack research platform with factor-based stock rankings, walk-forward backtests, watchlists, and a simulated portfolio. Shows the evidence behind each score; never places real trades.",
    technologies: ["Next.js", "FastAPI", "Python", "PostgreSQL", "Redis"],
    status: "Local demo · deployment configured",
    repositoryUrl: "https://github.com/darunr1/MarketIQ",
  },
  {
    slug: "autohil", title: "AutoHIL", category: "Hardware",
    subtitle: "Repeatable embedded validation",
    summary: "An STM32-targeted validation bench with portable C firmware and a Python test runner. Exercises serial commands, fault injection, recovery, and latency with CSV and JSON reports.",
    technologies: ["C", "STM32", "UART", "Python", "pytest"],
    status: "MVP · mock-serial tests and hardware bring-up guide",
    repositoryUrl: "https://github.com/darunr1/AutoHIL",
  },
  {
    slug: "pulse", title: "Pulse", category: "Hardware",
    subtitle: "Make embedded systems observable",
    summary: "A modular C and Python telemetry pipeline for structured sensor packets, fault detection, serial commands, and CSV/JSONL logging. Includes simulation, analysis, and report generation.",
    technologies: ["C99", "UART", "Python", "pandas", "Matplotlib"],
    status: "Host simulation · STM32 hardware port planned",
    repositoryUrl: "https://github.com/darunr1/Pulse",
  },
  {
    slug: "synapse", title: "Synapse", category: "Hardware",
    subtitle: "Digital design, verified cycle by cycle",
    summary: "A memory-mapped UART peripheral with transmit, receive, and FIFO modules in SystemVerilog. Python testbenches exercise register transactions, framing, buffering, and error handling.",
    technologies: ["SystemVerilog", "cocotb", "Python", "Icarus Verilog"],
    status: "RTL verification · simulation-only",
    repositoryUrl: "https://github.com/darunr1/Synapse",
  },
] as const satisfies readonly Project[];

export const experiences = [
  {
    organization: "Dallas Formula Racing",
    role: "Firmware Engineer",
    dates: "Aug 2026 – Present",
    engagement: "Student engineering team",
    workMode: "On-site",
    location: "Richardson, Texas",
    highlights: [
      "Contributing to electric-vehicle firmware development, with responsibilities spanning data acquisition and wireless communication.",
      "Working with the electrical team on firmware/hardware integration and validation for vehicle electronics.",
    ],
  },
  {
    organization: "Georgia Institute of Technology",
    role: "Semiconductor Process Modeling Research Assistant",
    dates: "Aug 2026 – Present",
    engagement: "Part-time",
    workMode: "Remote",
    location: "Atlanta, Georgia",
    highlights: [
      "Built workflows that generate simulation datasets and evaluate ML surrogates for physics-based models.",
      "Analyzed process inputs, solver behavior, and modeling assumptions for semiconductor research.",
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

export const capabilityRows = [
  {
    domain: "Semiconductor & research",
    skills: [
      "Semiconductor Engineering",
      "Process Modeling",
      "Research Skills",
    ],
    evidence: ["Georgia Tech research"],
  },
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
    evidence: ["Dallas Formula Racing", "AutoHIL", "Embedded Telemetry Logger"],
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
      "Stock Recommendation Engine",
      "FPGA Verification Lab",
      "Comet",
      "BPA",
    ],
  },
  {
    domain: "Mathematical foundation",
    skills: ["Multivariable Calculus"],
    evidence: ["UTD coursework", "numerical/PDE projects"],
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
      "Physics I & II",
      "Discrete Mathematics",
      "Calculus I–III",
      "Linear Algebra",
      "Differential Equations",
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
