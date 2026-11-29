import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { featuredProjects } from "@/data/portfolio";
import { projectDetails } from "@/data/project-details";
import "./project-detail.css";

export const dynamicParams = false;
export function generateStaticParams() { return featuredProjects.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = featuredProjects.find((item) => item.slug === slug);
  return { title: project ? `${project.title} | Darun Ramalingam` : "Project not found", description: project?.summary };
}
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = featuredProjects.find((item) => item.slug === slug);
  if (!project) notFound();
  const detail = projectDetails[project.slug];
  return (
    <main className="project-detail">
      <Link className="detail-back" href="/#systems"><ArrowLeft size={16} /> All projects</Link>
      <header className="detail-hero">
        <p className="detail-eyebrow">{project.category} · {project.field}</p>
        <h1>{project.title}</h1><p className="detail-subtitle">{project.subtitle}</p>
        <p className="detail-role">{detail.role}</p>
        <ul className="detail-tech">{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
        <a className="action-link" href={project.repositoryUrl} target="_blank" rel="noreferrer">View GitHub repository <ArrowUpRight size={16} /><span className="sr-only"> (opens in a new tab)</span></a>
      </header>
      <section><h2>The problem</h2><p>{detail.problem}</p></section>
      <section><h2>My contribution</h2><ul>{detail.contributions.map((item) => <li key={item}>{item}</li>)}</ul></section>
      <section><h2>How it works</h2><ol>{detail.design.map((item) => <li key={item}>{item}</li>)}</ol></section>
      <section className="detail-results"><h2>Results & evidence</h2><ul>{detail.results.map((item) => <li key={item}>{item}</li>)}</ul>
        <a href={`${project.repositoryUrl}#readme`} target="_blank" rel="noreferrer">Read implementation and validation notes ↗<span className="sr-only"> (opens in a new tab)</span></a>
        {project.slug === "ithaca" && <a href="https://devpost.com/software/ithaca-zvo5kx" target="_blank" rel="noreferrer">View the HackUTA submission ↗<span className="sr-only"> (opens in a new tab)</span></a>}
      </section>
      <section><h2>Current scope</h2><p>{detail.limits}</p></section>
      <section><h2>Next milestone</h2><p>{detail.next}</p></section>
      <footer><Link href="/#systems">← Back to projects</Link><Link href="/#contact">Get in touch →</Link></footer>
    </main>
  );
}
