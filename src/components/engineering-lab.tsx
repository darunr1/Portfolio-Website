"use client";

import { useState } from "react";
import Link from "next/link";
import { featuredProjects } from "@/data/portfolio";
import type { ProjectSlug } from "@/data/engineering-studies";
import { ProjectDemo } from "./project-demo";
import { SectionHeading } from "./sections/section-heading";

export function EngineeringLab() {
  const [slug, setSlug] = useState<ProjectSlug>("autohil");
  const project = featuredProjects.find(p => p.slug === slug)!;
  return <section id="lab" className="field-section" aria-labelledby="lab-heading">
    <SectionHeading id="lab-heading" number="02A" title="Engineering Lab" descriptor={String(featuredProjects.length).padStart(2, "0") + " interactive models"} description="Explore system behavior directly: inject faults, examine protocol timing, and trace software workflows. Each model is explicitly separated from production and physical validation."/>
    <div className="eng-filter" role="group" aria-label="Choose a project demonstration">
      {featuredProjects.map(p => <button key={p.slug} type="button" aria-pressed={slug === p.slug} onClick={() => setSlug(p.slug)}>{p.title}</button>)}
    </div>
    <ProjectDemo key={slug} slug={slug}/>
    <p className="eng-lab-footer"><Link href={"/projects/" + slug}>Read the {project.title} engineering case study →</Link></p>
  </section>;
}
