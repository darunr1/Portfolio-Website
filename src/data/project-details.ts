import type { featuredProjects } from "./portfolio";
type Slug = (typeof featuredProjects)[number]["slug"];
type Detail = { role: string; problem: string; contributions: string[]; design: string[]; results: string[]; limits: string; next: string; };
export const projectDetails: Record<Slug, Detail> = {
  ithaca: {
    role: "Athena developer · four-person HackUTA team",
    problem: "Engineering clubs lose context when members graduate. Ithaca brings project knowledge, member contributions, and team history into a shared workspace.",
    contributions: ["I built Athena, the document-grounded question-answering backend, using Gemini and MongoDB Atlas Vector Search.", "My work connected project-document ingestion, retrieval, structured responses, and source validation so answers could be traced to uploaded material.", "I collaborated with three teammates building the Ledger, Court, and Bow modules. The HackUTA award recognizes the team's combined work."],
    design: ["The Express backend serves the workspace and APIs; MongoDB Atlas stores club and project records.", "Athena retrieves relevant project-document chunks with Atlas Vector Search before asking Gemini to produce a grounded response.", "Supabase identities and club-scoped authorization control access to project sources and workspace records."],
    results: ["Winner: HackUTA 2026, Best Use of MongoDB (team award).", "Document ingestion and retrieval-backed question answering are implemented as an opt-in backend module.", "The workspace includes project milestones, assigned tasks, progress updates, and handoff records."],
    limits: "This is a beta workspace. Demo members and contributions are fictional examples, not adoption metrics. Source validation helps review answers but does not guarantee model accuracy.",
    next: "Pilot with a real club and measure successful document retrieval, answer usefulness, and time spent preparing project handoffs."
  },
  "sequence-studio": {
    role: "Software Engineer at Sequence AI",
    problem: "Turning a brand brief into a short video involves planning, writing, media generation, rendering, and review. Sequence Studio organizes those steps into a persistent workflow.",
    contributions: ["I developed the TypeScript and Next.js application around an agent-driven content pipeline for strategy, ideation, scripting, brand review, and revision.", "I built backend workflows with PostgreSQL and Prisma, including asynchronous jobs, retries, idempotency, and recovery across web, worker, and renderer services.", "My work includes FFmpeg rendering, human review, and automated validation of the pipeline."],
    design: ["Separate web, worker, and renderer processes isolate interactive requests from longer generation and rendering tasks.", "A durable PostgreSQL queue tracks reservations, retries, cancellation, and failed work.", "Agents produce structured content and bounded revisions; FFmpeg turns approved scene assets into playable MP4 files."],
    results: ["Three service roles: web, worker, and renderer.", "Local end-to-end flow produces playable MP4 output with review and download functionality.", "Deterministic mock providers support development without paid generation calls."],
    limits: "Social publishing and analytics use mocks. Real text/image integrations require credentials. This page does not claim paying customers, production throughput, or measured time savings.",
    next: "Run a pilot with a small business and measure render success rate, time from brief to approved video, and revisions per video."
  },
  marketiq: {
    role: "Full-stack project developer",
    problem: "A stock ranking is difficult to trust when its inputs and assumptions are hidden. MarketIQ makes factor scores and research evidence visible and supports simulated evaluation.",
    contributions: ["I built a Next.js research interface backed by FastAPI services for scoring, stock research, watchlists, and simulated portfolios.", "I implemented deterministic factor-based rankings and point-in-time backtesting workflows.", "I connected authentication, background jobs, and database-backed research records into a full-stack application."],
    design: ["Five factor families cover momentum, trend, quality, value, and risk, with explanations and data warnings.", "Walk-forward backtests account for next-session execution, costs, slippage, and benchmark comparisons.", "The deployment configuration separates the web application from API, worker, scheduler, PostgreSQL, and Redis services."],
    results: ["A versioned universe of 34 candidate stocks plus SPY market context.", "Five factor families with contributor explanations.", "Five years of reproducible synthetic demo data support local research and backtesting."],
    limits: "The public demo is not deployed. Simulated data and backtests are not live trading results; the application does not place real trades or promise investment returns.",
    next: "Complete production data and hosting setup, then evaluate data freshness, research usability, and reproducibility with pilot users."
  },
  aerodock: {
    role: "Robotics software and controls project",
    problem: "A vision-guided quadrotor must align with a landing pad without relying on stale detections. AeroDock investigates repeatable precision landing and distinguishes a landing request from confirmed touchdown.",
    contributions: ["Developed a ROS 2 and PX4 simulation pipeline for AprilTag detection, calibrated pose estimation, and local-frame guidance.", "Implemented bounded proportional velocity control, alignment dwell, stale-observation handling, recovery and abort logic.", "Built reproducible offline experiments comparing two controller gains, with logged outcomes and independent Gazebo calibration evidence."],
    design: ["A downward-facing simulated camera provides AprilTag observations; calibrated OpenCV pose estimation transforms guidance into PX4 local coordinates.", "The mission supervisor validates observations, bounds guidance, and permits descent only after sustained alignment. Lost observations interrupt guidance.", "A flight lifecycle adapter coordinates PX4 Offboard and terminal landing, and requires independent landing-state evidence before completion."],
    results: ["30 of 30 stationary Gazebo calibration frames passed across three known offsets; maximum horizontal pose error was 4.21 mm.", "In the first PX4 software-in-the-loop campaign the primary controller passed 6 of 10 nominal cases. All four misses were on one host with inconsistent pre-arm estimates. I added a two-second stability check before launch. The logs do not establish the underlying cause.", "The primary controller completed 10 of 10 nominal offline landings and passed all five fault checks; four interruptions recovered and one correctly aborted.", "Median nominal duration decreased from 19.10 s to 17.30 s (9.4%) relative to the slower-gain baseline in the offline plant.", "Zero descent requests across 103 invalid guidance ticks in the primary offline fault trials."],
    limits: "Stationary camera calibration was verified in Gazebo. The homepage replay uses a separate idealized offline simulator. The PX4 campaign used Gazebo. All flights were simulated.",
    next: "Repeat the paired PX4 campaign with the new preflight check and count any readiness timeouts as failed attempts."
  },
  autohil: {
    role: "Embedded firmware and validation tooling developer",
    problem: "Manual microcontroller checks are hard to repeat and compare. AutoHIL turns serial commands, sensor behavior, and fault states into structured test reports.",
    contributions: ["I developed STM32-targeted C modules for commands, sensor reads, telemetry, timing, and normal, fault, and safe-mode behavior.", "I built a Python test runner that checks serial responses, injects faults, verifies recovery, and records latency.", "I added CSV/JSON reporting, mock-serial tests, and a documented NUCLEO-F401RE bring-up sequence."],
    design: ["Board abstraction separates portable application logic from STM32 UART, GPIO, ADC, and timing implementations.", "Newline-terminated serial commands return JSON telemetry for machine-readable assertions.", "Hardware tests accept an explicit serial port; mock tests exercise the client without a connected board."],
    results: ["The smoke workflow exercises PING, status, sensor reading, fault injection, and fault clearing.", "Reports retain expected and actual responses, pass/fail status, latency, and fault context.", "A target adapter and wiring guide support NUCLEO-F401RE bring-up."],
    limits: "This is an STM32-targeted MVP. Documented wiring and test tooling do not establish a completed physical bench validation or a measured latency guarantee.",
    next: "Complete repeatable on-board runs and publish measured fault-recovery behavior and latency distributions with the test setup."
  },
  pulse: {
    role: "Firmware and host telemetry developer",
    problem: "Embedded state is difficult to diagnose without consistent telemetry. Pulse carries structured device events into logs, analysis, and human-readable reports.",
    contributions: ["I designed modular C99 firmware interfaces for sensor sampling, GPIO status, fault detection, commands, and telemetry packets.", "I built Python tooling for serial parsing, CSV/JSONL logging, simulation, analysis, and report generation.", "I developed hardware-free tests using simulated telemetry to validate host-side behavior."],
    design: ["Newline-delimited JSON gives the firmware and host a shared, inspectable packet format.", "The host supports simulation and serial-device modes, with commands for streaming and sampling control.", "Portable hardware stubs allow the firmware protocol and module boundaries to be exercised on a PC."],
    results: ["19 hardware-free tests documented in the repository.", "Eight supported device commands, including PING, START, STOP, and SET_RATE.", "CSV/JSONL logs and Markdown reports provide inspectable run artifacts."],
    limits: "The firmware currently runs with host-side hardware stubs. A real STM32 port requires HAL integration and board configuration. Test counts are documented suite sizes, not live CI status.",
    next: "Port to the target board and measure packet loss, timestamp consistency, and telemetry behavior under fault conditions."
  },
  synapse: {
    role: "RTL design and verification developer",
    problem: "A peripheral needs to behave correctly at both the serial interface and the register interface. Synapse exercises the complete UART datapath in simulation.",
    contributions: ["I implemented SystemVerilog modules for UART transmit, receive, a synchronous FIFO, and the memory-mapped top-level interface.", "I wrote directed cocotb tests for reset, buffering, serial framing, error handling, and register transactions.", "I set up Icarus Verilog simulation and VCD waveform output for regression testing and debugging."],
    design: ["The receive FIFO decouples incoming serial bytes from software reads.", "Four memory-mapped registers expose transmit data, receive data, status, and control.", "Python testbenches drive real RTL simulation cycle by cycle rather than replacing the hardware model with Python logic."],
    results: ["Four RTL modules implement the peripheral.", "24 documented test cases: 8 FIFO, 5 transmit, 5 receive, and 6 integration tests.", "VCD traces, a register map, and a verification plan support reproducible debugging."],
    limits: "Simulation-only: the design has not been synthesized onto a physical FPGA. There is no transmit FIFO in this version. Test counts describe the documented suite rather than a fresh execution.",
    next: "Add a transmit FIFO and randomized traffic tests, then synthesize and validate the design on an FPGA board."
  }
};
