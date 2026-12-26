import { ArrowUpRight } from "lucide-react";
import { experiences, featuredProjects, projectTitle } from "@/data/portfolio";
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
    value: String(experiences.filter((role) => role.dates.endsWith("Present")).length).padStart(2, "0"),
    label: "Current engineering roles",
    detail: "Vehicle firmware, autonomy, avionics, and software",
    link: "Explore experience", href: "#experience", external: false,
  },
];

export function StatsSection() {
  return (
    <section className="engineering-snapshot" aria-labelledby="snapshot-heading">
      <header className="engineering-snapshot__heading">
        <p>Engineering snapshot</p>
        <h2 id="snapshot-heading">Engineering at a glance</h2>
        <span>Roles, projects, verification, and awards.</span>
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
