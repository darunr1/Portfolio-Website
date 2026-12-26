import { featuredProjects } from "./portfolio";
import type { ProjectSlug } from "./engineering-studies";

export const studies = {
  aerodock: {
    question: "What happens when the pad disappears?",
    summary:
      "I gave a simulated quadrotor a downward-facing camera, then cut its view mid-descent. Across five fault trials, the controller held off on descending for all 103 invalid guidance updates.",
    finding: "0 descent requests during signal loss",
    bug: "Gazebo accepted the landing pad request, but every camera frame showed bare ground. The launcher had already deleted the temporary model file by the time the simulator read it. I sent the model inline and waited for the pad to appear. The next issue was the detector. Switching to OpenCV’s AprilTag quad finder got all 30 stationary frames through calibration.",
    lesson:
      "The most useful test was the one that ended in an abort. When the tag vanished for three seconds, the controller exhausted its two-second recovery window. Counting only successful touchdowns would penalize the right decision.",
    source: "/blob/main/docs/experiments.md",
    sourceLabel: "Read the experiment log",
  },
  autohil: {
    question: "Did the controller recover, or just reply?",
    summary:
      "I wrote a Python runner to send faults to an STM32 controller over UART. It checks the reported state before and after a reset and saves each exchange so I can repeat the test.",
    finding: "C firmware / Python mock-serial tests",
    bug: "A serial reply can be valid JSON and still break the test. A list parses just fine, but the runner expects named fields. I added a mock that returns [1, 2, 3] and checked that the client reports a protocol error. Silence gets a separate timeout.",
    lesson:
      "I want to know which side of the cable to investigate. Separating a missing reply from a malformed one makes the report useful before I even connect a board.",
    source: "/blob/main/tests/test_serial_client_mock.py",
    sourceLabel: "Inspect the regression tests",
  },
  ithaca: {
    question: "Who remembers why the team chose that part?",
    summary:
      "When club members graduate, design decisions often go with them. I built Athena, the part of Ithaca that searches project files and links an answer back to the passages behind it.",
    finding: "HackUTA 2026 / Best Use of MongoDB",
    bug: "Checking the report’s club was only half the job. A citation nested inside the report could point outside that club. I added checks on those references while keeping older reports readable.",
    lesson:
      "A citation is a second path to the data. I now test the references inside a response alongside the document that contains them.",
    source: "/commit/83c7db45a32d51b789cda27cbd5c1e267076df81",
    sourceLabel: "See the citation fix",
  },
};
export const picks = ["aerodock", "autohil", "ithaca"] as const;
export function getStudy(id: ProjectSlug) {
  return id in studies ? studies[id as keyof typeof studies] : undefined;
}
export const archive = [
  ...featuredProjects.map((p) => ({
    name: p.title,
    description: p.field,
    search: p.technologies.join(" "),
    href: "/projects/" + p.slug,
  })),
  ...[
    ["dfr-firmware", "Tractive system status indicator", "embedded C STM32 diagnostics"],
    ["circular-buffer-c", "C project · README only", "C data structures"],
    ["Quant-Trading-Bot", "Paper trading system", "quant trading"],
    ["NOVA-Onramp", "ROS 2 learning reference", "simulation robotics"],
    ["embedded-onboarding", "Team onboarding tutorials", "firmware embedded"],
    ["Portfolio-Website", "This site", "TypeScript React Next.js"],
  ].map(([name, description, search]) => ({
    name,
    description,
    search,
    href: "https://github.com/darunr1/" + name,
  })),
];
