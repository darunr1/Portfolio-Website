import "./projects.css";

import Link from "next/link";

import { ArrowUpRight, Code2, Cpu, Trophy } from "lucide-react";

import { featuredProjects, sectionIntroductions } from "@/data/portfolio";
import { SectionHeading } from "./section-heading";

export function ProjectsSection() {
  return (
    <section id="systems" className="field-section" aria-labelledby="systems-heading">
      <SectionHeading
        id="systems-heading"
        number="02"
        title="Projects"
        description={sectionIntroductions.systems}
        descriptor="03 software / 03 hardware"
      />
      <aside className="hackuta-award" aria-label="HackUTA award">
        <Trophy size={26} aria-hidden="true" />
        <div>
          <p>HackUTA 2026 · Track winner</p>
          <h3>Best Use of MongoDB</h3>
          <span>Won with Ithaca, built with my four-person team.</span>
        </div>
        <a href="https://devpost.com/software/ithaca-zvo5kx?ref_content=my-projects-tab&ref_feature=my_projects" target="_blank" rel="noreferrer">Explore Ithaca <span className="sr-only">(opens in a new tab)</span><ArrowUpRight size={16} aria-hidden="true" /></a>
      </aside>
      <ul className="portfolio-project-grid" aria-label="Six selected software and hardware projects">
        {featuredProjects.map((project, index) => (
          <li key={project.slug}>
            <Link href={`/projects/${project.slug}`} className="portfolio-project-card" aria-labelledby={`project-${project.slug}`}>
              <div className="portfolio-project-card__top">
                <span>{project.category === "Software" ? <Code2 size={17} aria-hidden="true" /> : <Cpu size={17} aria-hidden="true" />}{project.category} · {project.field}</span>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <h3 id={`project-${project.slug}`}>{project.title}</h3>
              <p className="portfolio-project-card__subtitle">{project.subtitle}</p>
              <p className="portfolio-project-card__summary">{project.summary}</p>
              <ul className="portfolio-project-card__tech" aria-label={`${project.title} technologies`}>
                {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
              </ul>
              <p className="portfolio-project-card__status">{project.status}</p>
              <span className="portfolio-project-card__link">Read project story <ArrowUpRight size={16} aria-hidden="true" /></span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
