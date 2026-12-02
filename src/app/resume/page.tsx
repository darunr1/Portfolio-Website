import Link from "next/link";
import type { Metadata } from "next";
import { profile, experiences, education, featuredProjects, capabilityRows } from "@/data/portfolio";
import { PrintButton } from "./print-button";
import "./resume.css";
export const metadata: Metadata = { title: "Resume | Darun Ramalingam", description: "Darun’s engineering résumé, including Dallas Formula Racing, NOVA Lab, Comet Rocketry, and Sequence AI." };
export default function ResumePage() {
  return (
    <main className="resume-page">
      <nav className="resume-actions" aria-label="Resume actions"><Link href="/">← Portfolio</Link><PrintButton /></nav>
      <header><h1>{profile.name}</h1><p>{profile.shortRole} · {profile.location}</p><a href={`mailto:${profile.email}`}>{profile.email}</a><p><a href={profile.github}>GitHub</a> · <a href={profile.linkedin}>LinkedIn</a></p></header>
      <section><h2>Education</h2><h3>{education.university.institution}</h3><p>{education.university.credential} · Expected May 2029</p><p>Relevant coursework: {education.university.foundation.join(", ")}</p></section>
      <section><h2>Experience</h2>{experiences.map((item) => <article key={item.organization}><h3>{item.role} · {item.organization}</h3><p className="resume-meta">{[item.dates, item.location, item.workMode].filter(Boolean).join(" · ")}</p><ul>{item.highlights.map((line) => <li key={line}>{line}</li>)}</ul></article>)}</section>
      <section><h2>Projects</h2>{featuredProjects.map((project) => <article key={project.slug}><h3><Link href={`/projects/${project.slug}`}>{project.title}</Link> · {project.field}</h3><p>{project.summary}</p></article>)}</section>
      <section><h2>Skills</h2>{capabilityRows.map((row) => <p key={row.domain}><strong>{row.domain}</strong> · {row.skills.join(", ")}</p>)}</section>
      <section><h2>Award</h2><p>HackUTA 2026 · Best Use of MongoDB · Ithaca (team award)</p></section>
    </main>
  );
}
