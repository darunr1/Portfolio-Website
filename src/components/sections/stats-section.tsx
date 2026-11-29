import { ArrowUpRight } from "lucide-react";
import { featuredProjects, projectTitle } from "@/data/portfolio";
import "./stats-section.css";

// Test counts describe documented suites, not a live CI result or hardware benchmark.
const stats = [
  {
    value: String(featuredProjects.length).padStart(2, "0"),
    label: "Projects across software & hardware",
    detail: `${featuredProjects.filter((project) => project.category === "Software").length} software platforms · ${featuredProjects.filter((project) => project.category === "Hardware").length} hardware projects`,
    link: "Explore the projects", href: "#systems", external: false,
  },
  {
    value: "01", label: "HackUTA track win",
    detail: "Best Use of MongoDB · Ithaca · 2026",
    link: "See the submission", href: "https://devpost.com/software/ithaca-zvo5kx", external: true,
  },
  {
    value: "24", label: "RTL verification test cases",
    detail: `${projectTitle("synapse")} · UART, FIFO & register integration · simulation`,
    link: "View documented suite", href: "https://github.com/darunr1/Synapse#current-project-status", external: true,
  },
  {
    value: "19", label: "Telemetry pipeline tests",
    detail: `${projectTitle("pulse")} · hardware-free host testing with a built-in simulator`,
    link: "View documented suite", href: "https://github.com/darunr1/Pulse#running-tests", external: true,
  },
];

export function StatsSection() {
  return (
    <section className="engineering-snapshot" aria-labelledby="snapshot-heading">
      <header className="engineering-snapshot__heading">
        <p>Engineering snapshot</p>
        <h2 id="snapshot-heading">Proof behind the projects.</h2>
        <span>Projects, recognition, and the tests behind the build.</span>
      </header>
      <dl className="engineering-snapshot__grid">
        {stats.map((stat) => (
          <div className="snapshot-stat" key={stat.label}>
            <dt>{stat.label}</dt>
            <dd className="snapshot-stat__number">{stat.value}</dd>
            <dd className="snapshot-stat__detail">{stat.detail}</dd>
            <dd className="snapshot-stat__source">
              <a href={stat.href} target={stat.external ? "_blank" : undefined} rel={stat.external ? "noreferrer" : undefined}>
                {stat.link}<ArrowUpRight size={14} aria-hidden="true" />
                {stat.external && <span className="sr-only"> (opens in a new tab)</span>}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
