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
  { number: "01", id: "experience", label: "Experience" },
  { number: "02", id: "systems", label: "Projects" },
  { number: "02A", id: "lab", label: "Engineering Lab" },
  { number: "03", id: "capabilities", label: "Skills" },
  { number: "04", id: "foundation", label: "Education" },
  { number: "05", id: "contact", label: "Contact" },
] satisfies readonly NavigationItem[];

export const sectionIntroductions = {
  systems:
    "Software and hardware projects spanning autonomous robotics, embedded validation, digital design, and AI-powered applications.",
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
    slug: "aerodock", title: "AeroDock", category: "Software",
    field: "Robotics & Aerospace",
    subtitle: "Autonomous Precision Landing",
    summary: "Vision-guided landing for a simulated PX4 quadrotor using AprilTag pose estimation, bounded feedback control, and fault-aware mission supervision. Gazebo calibration and reproducible offline benchmarks quantify behavior.",
    technologies: ["Python", "ROS 2 Jazzy", "PX4", "Gazebo Harmonic", "OpenCV", "AprilTag", "NumPy", "pytest", "Micro XRCE-DDS"],
    status: "Gazebo calibration verified · 30 offline benchmark trials",
    repositoryUrl: "https://github.com/darunr1/AeroDock",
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
      "Wrote C firmware for STM32 microcontrollers to decode CAN frames and send live vehicle telemetry to the Raspberry Pi dashboard.",
      "Traced sensor readings from the CAN bus to the display, checked for dropped frames, and flagged stale values.",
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
      "Developed C++ and Python components for Navigator, the lab’s ROS 2 driving stack, and ran them in Docker.",
      "Traced GNSS, IMU, and wheel-speed messages in simulation to find delays in vehicle-state updates.",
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
      "Supported Comet Rocketry’s avionics team, with a focus on the electronics that connect onboard cameras and sensors.",
      "Planned next steps included checking pin assignments and power requirements in Altium Designer and bench-testing prototype boards.",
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
      "Built a short-form video pipeline that combined language-model scripts, text-to-speech narration, and FFmpeg rendering.",
      "Ran video jobs asynchronously in Next.js and TypeScript, tracked their progress in PostgreSQL through Prisma, and tested the workflow in CI.",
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
      "Solved timed C++ problems by breaking them into functions and choosing data structures that fit each task.",
      "Debugged incorrect results and refined algorithms within competition time limits.",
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
      "Built and tested Python features for students managing their college applications.",
      "Helped plan features, tested the interface from a student’s perspective, and debugged issues with the development team.",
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
    skills: ["ROS 2", "Sensor fusion", "Vehicle-state estimation", "PX4", "OpenCV", "Simulation"],
    evidence: ["NOVA Lab", projectTitle("aerodock")],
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
      "Differential Equations",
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
