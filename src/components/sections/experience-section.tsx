import Image from "next/image";
import { ChevronDown } from "lucide-react";

import { experiences, sectionIntroductions } from "@/data/portfolio";
import { SectionHeading } from "./section-heading";

export function ExperienceSection() {
  return (
    <section id="experience" className="field-section" aria-labelledby="experience-heading">
      <SectionHeading
        id="experience-heading"
        number="02"
        title="Experience"
        description={sectionIntroductions.experience}
        descriptor="Engineering roles"
      />
      <ol className="experience-ledger">
        {experiences.map((experience) => (
          <li key={experience.organization}>
            <details className="role-record">
              <summary className="role-summary">
                <span className="role-context">
                  <span>{experience.category}</span>
                  <span>{experience.dates}</span>
                </span>
                <span className="role-identity">
                  <strong>{experience.role}</strong>
                  <span>{experience.organization}</span>
                </span>
                <ChevronDown size={18} aria-hidden="true" />
              </summary>
              <div className="role-details">
                <div className="role-location">
                  {experience.logo && (
                    <Image unoptimized src={experience.logo} width={48} height={48} alt="" />
                  )}
                  <span>{[experience.location, experience.workMode].filter(Boolean).join(" · ")}</span>
                </div>
                <div className="role-description">
                  {experience.highlights.map((line) => <p key={line}>{line}</p>)}
                  <ul className="role-tags" aria-label="Technical focus">
                    {experience.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                </div>
              </div>
            </details>
          </li>
        ))}
      </ol>
    </section>
  );
}
