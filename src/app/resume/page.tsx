import Link from "next/link";
import type { Metadata } from "next";
import { profile, experiences, education, projectTitle } from "@/data/portfolio";
import { PrintButton } from "./print-button";
import "./resume.css";
export const metadata: Metadata = {
  title: "Résumé | Darun Prasath Ramalingam",
  description:
    "Darun’s engineering résumé, including Dallas Formula Racing, NOVA Lab, Comet Rocketry and Sequence AI.",
};
const projects = [
  [
    "aerodock",
    "Python, ROS 2, PX4, OpenCV",
    "Built an AprilTag landing controller for a simulated quadrotor. Verified zero descent requests across 103 invalid guidance updates in offline fault trials and documented separate PX4 simulation results.",
  ],
  [
    "autohil",
    "C, STM32, Python, pytest",
    "Developed firmware and a serial test runner for fault injection, recovery checks and latency reporting. Tested timeouts and malformed responses with a mock serial device.",
  ],
  [
    "ithaca",
    "Node.js, MongoDB Atlas, Gemini",
    "Built Athena for a four-person team. Connected document ingestion, vector search and citation checks so engineering clubs can trace answers to project files. Won Best Use of MongoDB at HackUTA 2026.",
  ],
] as const;
export default function ResumePage() {
  return (
    <main id="main" className="resume-page">
      <nav className="resume-actions" aria-label="Résumé actions">
        <Link href="/">← Portfolio</Link>
        <a href="/Darun-Ramalingam.pdf" download>
          Download PDF
        </a>
        <PrintButton />
      </nav>
      <header>
        <h1>{profile.name}</h1>
        <p>
          {profile.location} · <a href={"mailto:" + profile.email}>{profile.email}</a> ·{" "}
          <a href={profile.github}>github.com/darunr1</a> · <a href={profile.linkedin}>LinkedIn</a>
        </p>
      </header>
      <section>
        <h2>Education</h2>
        <h3>
          {education.university.institution}
          <small>Expected May 2029</small>
        </h3>
        <p>B.S. in Computer Engineering · Sophomore</p>
        <p>Coursework and current study include {education.university.foundation.join(", ")}</p>
      </section>
      <section>
        <h2>Technical skills</h2>
        <p>
          <strong>Languages</strong> · C, C++, Python, TypeScript, SystemVerilog
        </p>
        <p>
          <strong>Embedded & robotics</strong> · STM32, CAN, UART, GPIO, ADC, ROS 2, PX4, Gazebo, OpenCV,
          Altium Designer
        </p>
        <p>
          <strong>Software & testing</strong> · Linux, Git, Docker, pytest, cocotb, Next.js, PostgreSQL,
          MongoDB Atlas
        </p>
      </section>
      <section>
        <h2>Experience</h2>
        {experiences.slice(0, 4).map((item, i) => (
          <article key={item.organization}>
            <h3>
              {item.organization.split(" — ")[0]} · {item.role}
              <small>{item.dates}</small>
            </h3>
            <ul>
              {item.highlights.slice(0, i === 2 ? 1 : 2).map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>
      <section>
        <h2>Selected projects</h2>
        {projects.map(([slug, tools, summary]) => (
          <article key={slug}>
            <h3>
              <a href={"https://darunramalingam.vercel.app/projects/" + slug}>{projectTitle(slug)}</a>
              <small>{tools}</small>
            </h3>
            <p>{summary}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
