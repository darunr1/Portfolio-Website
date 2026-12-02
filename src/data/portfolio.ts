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
  headline: "Computer Engineering at UT Dallas",
  summary:
    "I’m a computer engineering sophomore at UT Dallas. I write firmware for an electric race car, study how autonomous vehicles estimate their motion, and work on rocket avionics. At Sequence AI, I build software for video production.",
  email: "dal055948@utdallas.edu",
  location: "Dallas–Fort Worth, Texas",
  opportunity:
    "I’m looking for Summer 2027 internships and co-ops in embedded systems, electronics, robotics, digital design, or software engineering.",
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
        "Vehicle firmware · autonomous robotics · aerospace electronics · software",
    },
  ],
} as const satisfies Profile;

export const navigation = [
  { number: "00", id: "index", label: "Home" },
  { number: "01", id: "systems", label: "Projects" },
  { number: "02", id: "experience", label: "Experience" },
  { number: "02A", id: "lab", label: "Engineering Lab" },
  { number: "03", id: "capabilities", label: "Skills" },
  { number: "04", id: "foundation", label: "Education" },
  { number: "05", id: "contact", label: "Contact" },
] satisfies readonly NavigationItem[];

export const sectionIntroductions = {
  systems:
    "Three software projects. Three hardware projects. From AI-powered workspaces to embedded validation and digital design.",
  capabilities:
    "Tools and methods I use, with examples of where I’ve applied them.",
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

export const experiences: readonly Experience[] = [
  {
    organization: "Dallas Formula Racing",
    role: "Firmware Engineer",
    category: "Automotive · Embedded Systems",
    dates: "Aug 2026 – Present",
    location: "Richardson, TX",
    workMode: "On-site",
    // Official team avatar: github.com/DallasFormulaRacing
    logo: "/organizations/dfr.png",
    highlights: [
      "I wrote STM32 firmware in C to decode CAN frames for the car’s Raspberry Pi dashboard. Timestamps and stale-message checks help the driver tell when a reading is out of date.",
      "On the bench, I checked CAN buffering and frame loss. I also support integration of the tractive-system status indicator with battery and insulation-monitor fault signals.",
    ],
    tags: ["Embedded C", "STM32", "CAN", "Raspberry Pi", "Telemetry"],
  },
  {
    organization: "NOVA Lab — The University of Texas at Dallas",
    role: "Autonomous Systems Researcher",
    category: "Research · Robotics & Autonomy",
    dates: "Aug 2026 – Present",
    location: "Richardson, TX",
    // Official lab mark: nova-utd.github.io/assets/res/logo.svg
    logo: "/organizations/nova.svg",
    highlights: [
      "I work on vehicle-state messages and sensor interfaces in Navigator, the lab’s ROS 2 autonomy stack. I use C++ and Python in a Linux and Docker environment.",
      "I use simulation to study how GNSS, IMU, and wheel-speed data contribute to a vehicle’s motion estimate. I trace message timing and delivery when sensor updates arrive late.",
    ],
    tags: ["ROS 2", "C++", "Python", "Docker", "Linux", "Sensor Fusion", "Robotics", "Autonomous Systems"],
  },
  {
    organization: "AIAA UT Dallas — Comet Rocketry",
    role: "Avionics Engineer",
    category: "Aerospace · Electrical Hardware",
    dates: "Aug 2026 – Present",
    location: "Richardson, TX",
    // Official student branch profile image: linktr.ee/aiaa_utd
    logo: "/organizations/aiaa.png",
    highlights: [
      "I work on avionics with Comet Rocketry, UT Dallas’s competition rocketry team.",
      "My planned work includes reviewing camera and sensor schematics in Altium Designer, checking connector pinouts and power requirements, and supporting prototype board bring-up and testing.",
    ],
    tags: ["Altium Designer", "PCB Design", "Circuit Design", "Avionics", "Electronics", "Hardware Testing"],
  },
  {
    organization: "Sequence AI",
    role: "Software Engineer",
    category: "Software · Artificial Intelligence",
    dates: "May 2026 – Present",
    location: "Richardson, TX",
    workMode: "Hybrid",
    highlights: [
      "I build the pipeline that turns a script into a narrated video, from text-to-speech generation through FFmpeg rendering.",
      "I work on background jobs in TypeScript and Next.js, store job state in PostgreSQL with Prisma, and test the workflow from generation to download.",
    ],
    tags: ["TypeScript", "Next.js", "PostgreSQL", "Prisma", "FFmpeg"],
  },
  {
    organization: "Business Professionals of America (BPA)",
    role: "Competitor (C++ Programming)",
    category: "Software · Competitive Programming",
    dates: "Aug 2023 – May 2025",
    location: "Frisco, TX",
    workMode: "On-site",
    highlights: [
      "I competed in seasonal C++ programming events, solving timed problems with control structures, functions, and data structures.",
      "I practiced debugging and refining solutions under competition time limits.",
    ],
    tags: ["C++", "Algorithms", "Data Structures"],
  },
  {
    organization: "Comet",
    role: "Software Engineering Intern",
    category: "Software · Education",
    dates: "May 2023 – Aug 2023",
    location: "Santa Clara, CA",
    workMode: "Remote",
    highlights: [
      "I developed and tested Python features for a student-facing college application platform.",
      "I helped plan features, test the interface, and debug student workflows.",
    ],
    tags: ["Python", "UI Testing", "Debugging"],
  },
];

export const projectTitle = (slug: (typeof featuredProjects)[number]["slug"]) =>
  featuredProjects.find((project) => project.slug === slug)!.title;

export const capabilityRows = [
  {
    domain: "Embedded & Firmware",
    skills: ["C", "STM32", "FreeRTOS", "CAN", "UART", "SPI", "I²C", "DMA"],
    evidence: ["Dallas Formula Racing", projectTitle("autohil"), projectTitle("pulse")],
  },
  {
    domain: "Electronics & Hardware Design",
    skills: ["KiCad", "LTspice", "PCB bring-up", "Oscilloscopes", "Logic analyzers", "Digital multimeters"],
    evidence: ["Dallas Formula Racing", "Circuit labs"],
  },
  {
    domain: "Robotics & Autonomous Systems",
    skills: ["ROS 2 Humble", "Sensor fusion", "Vehicle-state estimation", "Simulation"],
    evidence: ["NOVA Lab"],
  },
  {
    domain: "Digital Design & FPGA",
    skills: ["SystemVerilog", "RTL design", "cocotb", "Icarus Verilog", "GTKWave"],
    evidence: [projectTitle("synapse")],
  },
  {
    domain: "Software Engineering",
    skills: ["C++", "Python", "TypeScript", "React", "Next.js", "FastAPI", "PostgreSQL", "MongoDB Atlas"],
    evidence: [projectTitle("ithaca"), projectTitle("sequence-studio"), projectTitle("marketiq")],
  },
  {
    domain: "Testing & Development Tools",
    skills: ["Git", "Linux", "Docker", "pytest", "Vitest", "Playwright", "GitHub Actions"],
    evidence: [projectTitle("autohil"), projectTitle("sequence-studio"), "NOVA Lab"],
  },
] as const satisfies readonly CapabilityRow[];

export const education = {
  university: {
    institution: "The University of Texas at Dallas",
    credential: "Bachelor of Science in Computer Engineering",
    dates: "Aug 2025 – May 2029",
    standing: "Sophomore",
    activities: ["Dallas Formula Racing", "NOVA Lab", "AIAA UT Dallas", "Comet Robotics", "IEEE", "ACM"],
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
  heading: "Get in touch",
  body: profile.opportunity,
} as const satisfies Contact;

export const socialLinks = [
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
] as const satisfies readonly SocialLink[];
