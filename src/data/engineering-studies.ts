import type { featuredProjects } from "./portfolio";

export type ProjectSlug = (typeof featuredProjects)[number]["slug"];
type Study = {
  flow: readonly { title: string; detail: string }[];
  decisions: readonly { choice: string; tradeoff: string }[];
  checks: readonly string[];
  metrics: readonly { name: string; value: string; basis: string }[];
  benchmark: string;
  evidence: readonly { label: string; path: string }[];
};

export const engineeringStudies: Record<ProjectSlug, Study> = {
  ithaca: {
    flow: [
      { title: "Club workspace", detail: "Vanilla JavaScript UI sends requests to Express." },
      { title: "Identity & scope", detail: "Supabase identity and Atlas club authorization determine accessible sources." },
      { title: "Document ingestion", detail: "Extract text and store project-scoped chunks in Atlas." },
      { title: "Vector retrieval", detail: "Atlas Vector Search retrieves relevant chunks for the question." },
      { title: "Gemini & evidence", detail: "Structured generation returns an answer with source validation." },
    ],
    decisions: [
      { choice: "Retrieval before generation", tradeoff: "Ground answers in team documents instead of relying on model memory; retrieval misses and incorrect citations still require review." },
      { choice: "Club-scoped authorization", tradeoff: "A shared database simplifies collaboration but requires explicit authorization on every protected read and write." },
    ],
    checks: ["Exercise authorized and unauthorized document access.", "Validate structured answers and source references; distinguish mock and live providers.", "Review multi-document write atomicity and audit trails before club onboarding."],
    metrics: [{ name: "Team size", value: "4", basis: "HackUTA project team" }, { name: "Award", value: "Track winner", basis: "Best Use of MongoDB · HackUTA 2026" }],
    benchmark: "Use a fixed question set with known source documents; record retrieval hit rate, citation validity, answer latency and ingestion time. Report sample size and model configuration.",
    evidence: [{ label: "Athena setup", path: "docs/ATHENE_SETUP.md" }, { label: "Athena API", path: "docs/ATHENE_API.md" }, { label: "Architecture", path: "docs/ARCHITECTURE.md" }],
  },
  "sequence-studio": {
    flow: [
      { title: "Next.js workspace", detail: "Brand brief, campaign selection and review UI." },
      { title: "PostgreSQL queue", detail: "Durable jobs with fenced leases, retry and cancellation." },
      { title: "Agent worker", detail: "Strategy, ideation, script, critic and bounded revision; optional AI providers." },
      { title: "FFmpeg renderer", detail: "Separate process produces playable MP4s from scenes and media assets." },
      { title: "Human approval", detail: "Review, download and schedule mock publishing." },
    ],
    decisions: [
      { choice: "Separate renderer and worker", tradeoff: "CPU-heavy media work does not block interactive requests; coordinating storage and job state introduces operational complexity." },
      { choice: "Durable PostgreSQL queue", tradeoff: "Persistent reservations and idempotency make recovery possible without a separate broker; polling and contention need measurement." },
    ],
    checks: ["Unit, integration and E2E suites exercise application and media workflows.", "Verify duplicate job handling, retry, cancellation and approval gates.", "Use deterministic mock providers for repeatable tests without paid calls."],
    metrics: [{ name: "Service roles", value: "3", basis: "Web, worker, renderer" }, { name: "Revision bound", value: "2", basis: "Maximum critic-driven revision attempts documented in README" }],
    benchmark: "Render a fixed 9:16 campaign repeatedly; report p50/p95 wall time, successful jobs, retry count and actual provider spend when real integrations are enabled.",
    evidence: [{ label: "Architecture", path: "ARCHITECTURE.md" }, { label: "Implementation report", path: "docs/implementation-report.md" }, { label: "Deployment limitations", path: "DEPLOYMENT.md" }],
  },
  marketiq: {
    flow: [
      { title: "Market data", detail: "Demo, Alpaca and SEC provider boundaries feed research inputs." },
      { title: "FastAPI & workers", detail: "Celery jobs prepare data and research snapshots." },
      { title: "Factor engine", detail: "Deterministic momentum, trend, quality, value and risk scores." },
      { title: "Storage & backtests", detail: "PostgreSQL/SQLite records and walk-forward simulation." },
      { title: "Research UI", detail: "Next.js exposes contributors, warnings and simulated portfolios." },
    ],
    decisions: [
      { choice: "Explainable deterministic scoring", tradeoff: "Repeatable scores are easier to audit than opaque recommendations but depend on explicit factor design and data quality." },
      { choice: "Walk-forward backtesting", tradeoff: "Next-session execution and transaction costs reduce unrealistic assumptions; historical results still cannot guarantee future returns." },
    ],
    checks: ["Compare repeat runs with identical inputs and immutable configuration.", "Exercise authentication, scoring, data warnings and API contracts.", "Review point-in-time availability and benchmark alignment before using real data."],
    metrics: [{ name: "Candidate equities", value: "34", basis: "Documented universe, plus SPY context" }, { name: "Factor families", value: "5", basis: "Documented scoring design" }, { name: "Demo history", value: "5 years", basis: "Synthetic data, not real returns" }],
    benchmark: "Record API p95, backtest duration and data freshness on a fixed universe, with dataset version and environment. Do not present simulated returns as real performance.",
    evidence: [{ label: "API contracts", path: "docs/api.md" }, { label: "Completion report", path: "COMPLETION_REPORT.md" }, { label: "Deployment checklist", path: "LAUNCH_CHECKLIST.md" }],
  },
  aerodock: {
    flow: [
      { title: "Gazebo camera & ROS 2", detail: "Bridged camera frames and calibration metadata feed the simulated vision pipeline." },
      { title: "AprilTag pose estimation", detail: "OpenCV estimates tag translation and transforms it into the PX4 local coordinate frame." },
      { title: "Mission supervisor", detail: "Checks observation freshness and alignment before requesting bounded guidance or recovery." },
      { title: "PX4 flight lifecycle", detail: "Coordinates Offboard guidance, terminal landing requests and observed landing state." },
      { title: "Independent recording & evaluation", detail: "Logs and separate simulator truth enable post-run evaluation without providing ground truth to guidance." },
    ],
    decisions: [
      { choice: "Calibrated corner-based pose", tradeoff: "Tests real camera geometry in simulation, but stationary calibration does not establish in-flight accuracy." },
      { choice: "Freshness-gated descent", tradeoff: "Stops requesting descent when vision becomes invalid; actual braking dynamics must still be measured." },
      { choice: "Paired offline benchmark", tradeoff: "Identical deterministic scenarios isolate controller gain effects, but perfect velocity tracking is not aircraft behavior." },
    ],
    checks: ["Verify ROS/PX4 stream readiness and stationary tag calibration in Gazebo.", "Compare controller settings over identical nominal and interruption scenarios in the offline plant.", "Require recovery or the expected abort on observation loss; distinguish landing requests from confirmed touchdown."],
    metrics: [{ name: "Gazebo calibration", value: "30/30", basis: "Stationary frames at three offsets" }, { name: "Max pose error", value: "4.21 mm", basis: "Stationary Gazebo calibration, not touchdown error" }, { name: "Nominal landings", value: "10/10", basis: "Primary controller, offline plant" }, { name: "Median duration", value: "17.30 s", basis: "Offline nominal trials; baseline 19.10 s" }, { name: "Invalid descent ticks", value: "0/103", basis: "Primary controller, offline fault trials" }],
    benchmark: "The paired offline report contains 30 trials, raw logs and plots. In the separate PX4 campaign, both gains passed all five fault tests. Nominal runs passed 6/10 at the primary gain and 9/10 at reduced gain. The pre-arm estimates differed between hosts, so this run cannot isolate the effect of gain.",
    evidence: [{ label: "Architecture & decisions", path: "docs/architecture.md" }, { label: "Gazebo calibration", path: "docs/calibration.md" }, { label: "Experiment report", path: "docs/experiments.md" }, { label: "Benchmark plots", path: "results/phase2/offline/performance.png" }, { label: "Trial data", path: "results/phase2/offline/trials.csv" }, { label: "PX4 flight log", path: "docs/flight-log.md" }],
  },
  autohil: {
    flow: [
      { title: "Python test runner", detail: "Sends command sequences and evaluates expected responses." },
      { title: "UART transport", detail: "USB serial, newline-delimited commands and JSON responses." },
      { title: "STM32 target", detail: "Portable C application with board abstraction for GPIO, ADC and timing." },
      { title: "Safety logic", detail: "Sensor status, injected fault and emergency input determine controller state." },
      { title: "Test evidence", detail: "Host checks response fields, latency and recovery; writes CSV/JSON reports." },
    ],
    decisions: [
      { choice: "Board abstraction", tradeoff: "Host logic can be exercised before hardware arrives; mocks cannot validate electrical timing or wiring." },
      { choice: "Structured serial responses", tradeoff: "JSON makes diagnostics easy to inspect and automate but is more verbose than a binary protocol." },
    ],
    checks: ["Run the PING, status, sensor, fault-injection and fault-clear smoke workflow.", "Compare mock-serial behavior with on-board runs after bring-up.", "Capture emergency state, recovery and timing with an explicit test setup."],
    metrics: [{ name: "Smoke commands", value: "5", basis: "README workflow" }, { name: "Physical validation", value: "Pending", basis: "Target adapter and bring-up documentation exist" }],
    benchmark: "Record fault-to-safe response and recovery latency across repeated hardware trials, distinguishing host round-trip latency from device timing. Publish wiring and test artifacts.",
    evidence: [{ label: "Command protocol", path: "firmware/protocol.md" }, { label: "Board wiring", path: "docs/wiring_f401re.md" }, { label: "Bring-up sequence", path: "docs/bringup_sequence.md" }],
  },
  pulse: {
    flow: [
      { title: "Sensor interfaces", detail: "C99 modules model ADC, GPIO and I2C inputs; current firmware runs on a PC." },
      { title: "Packet formatter", detail: "Timestamped JSON telemetry, sequence numbers and faults." },
      { title: "Serial / simulator", detail: "Host consumes a device stream or deterministic simulated input." },
      { title: "Python pipeline", detail: "Parse, validate and record CSV/JSONL data." },
      { title: "Analysis & report", detail: "pandas and Matplotlib support inspectable run artifacts." },
    ],
    decisions: [
      { choice: "Sequence numbers and timestamps", tradeoff: "Expose missing packets and ordering issues; device and host clocks still need careful comparison." },
      { choice: "Hardware-independent simulation", tradeoff: "Host-side tests can run without a board; HAL integration and actual sample timing remain unverified." },
    ],
    checks: ["Exercise parsing, logging and report generation with simulated telemetry.", "Inject malformed or skipped packets and check handling.", "Port the HAL interfaces before evaluating real sampling accuracy."],
    metrics: [{ name: "Host tests", value: "19", basis: "Documented hardware-free suite, not fresh CI" }, { name: "Transport", value: "115200 baud", basis: "Configured serial rate, not measured throughput" }],
    benchmark: "Capture sequence gaps, effective sample rate and packet throughput at multiple configured rates; separate simulated and physical measurements.",
    evidence: [{ label: "Wiring design", path: "docs/wiring.md" }, { label: "Host requirements", path: "host/requirements.txt" }],
  },
  synapse: {
    flow: [
      { title: "MMIO host", detail: "Software-like register reads and writes drive the peripheral." },
      { title: "UART MMIO top", detail: "Four registers route data and status to the internal blocks." },
      { title: "TX / RX RTL", detail: "SystemVerilog state machines handle 8-N-1 serial framing." },
      { title: "RX FIFO", detail: "Buffers received bytes between serial input and host reads." },
      { title: "cocotb & Icarus", detail: "Cycle-level assertions and VCD traces verify behavior." },
    ],
    decisions: [
      { choice: "Separate TX, RX and FIFO modules", tradeoff: "Independent verification improves fault isolation; integration still requires careful register and timing checks." },
      { choice: "Python cocotb testbenches", tradeoff: "Readable tests drive real RTL simulation; passing directed cases does not establish exhaustive coverage or FPGA timing closure." },
    ],
    checks: ["Run FIFO, UART TX/RX and MMIO integration suites.", "Inspect VCD waveforms for framing errors and buffering behavior.", "Add randomized traffic and synthesis timing checks before claiming physical FPGA operation."],
    metrics: [{ name: "RTL modules", value: "4", basis: "Documented implementation" }, { name: "Registers", value: "4", basis: "TX_DATA, RX_DATA, STATUS, CONTROL" }, { name: "Test cases", value: "24", basis: "Documented suite size, not fresh CI" }],
    benchmark: "Report regression results, functional coverage and simulated clock cycles; after synthesis, record target device, timing constraints and achieved timing.",
    evidence: [{ label: "Architecture", path: "docs/architecture.md" }, { label: "Register map", path: "docs/register_map.md" }, { label: "Verification plan", path: "docs/verification_plan.md" }, { label: "Waveform debugging", path: "docs/waveform_debugging.md" }],
  },
};
