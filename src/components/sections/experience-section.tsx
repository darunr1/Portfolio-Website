import Image from "next/image";

import { experiences } from "@/data/portfolio";
import { SectionHeading } from "./section-heading";

export function ExperienceSection() {
  return (
    <section id="experience" className="field-section" aria-labelledby="experience-heading">
      <SectionHeading
        id="experience-heading"
        number="01"
        title="Experience"
        descriptor="Engineering roles"
      />
      <ol className="experience-ledger">
        {experiences.map((experience) => (
          <li key={experience.organization}>
            <article className="role-record">
              <header className="role-identity">
                <p className="role-organization">
                  {experience.logo && (
                    <Image unoptimized src={experience.logo} width={30} height={30} alt="" />
                  )}
                  {experience.organization}
                </p>
                <h3>{experience.role}</h3>
                <p className="role-category">{experience.category}</p>
                <p className="role-meta">
                  <span>{experience.dates}</span>
                  <span>{[experience.location, experience.workMode].filter(Boolean).join(" · ")}</span>
                </p>
              </header>
              <div className="role-description">
                <ul className="role-highlights">
                  {experience.highlights.map((line) => <li key={line}>{line}</li>)}
                </ul>
                <ul className="role-tags" aria-label="Technical focus">
                  {experience.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
