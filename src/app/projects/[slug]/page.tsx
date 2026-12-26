import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { featuredProjects } from "@/data/portfolio";
import { ProjectDemo } from "@/components/project-demo";
import { engineeringStudies } from "@/data/engineering-studies";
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
  const study = engineeringStudies[project.slug];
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
      {project.slug === "autohil" && (
        <figure className="detail-bench-figure">
          <a href="/images/autohil-bench.webp" target="_blank" rel="noreferrer" aria-label="View AutoHIL bench visualization at full resolution (opens in a new tab)">
            <Image src="/images/autohil-bench.webp" alt="STM32 development board, wired breadboard, LEDs, switches, and laptop in an embedded test-bench setup" width={1536} height={1024} unoptimized priority />
          </a>
          <figcaption>AI-generated bench visualization · physical validation is still pending. Click the image to view full resolution.</figcaption>
        </figure>
      )}
      <section><h2>The problem</h2><p>{detail.problem}</p></section>
      <section><h2>My contribution</h2><ul>{detail.contributions.map((item) => <li key={item}>{item}</li>)}</ul></section>
      <section><h2>How it works</h2><ol>{detail.design.map((item) => <li key={item}>{item}</li>)}</ol></section>
      <section><h2>System architecture</h2><p>Explore this simplified flow. Open a component to inspect its responsibility.</p>
        <div className="eng-flow">{study.flow.map((node, i) => <div key={node.title}>{i > 0 && <div className="eng-flow-arrow" aria-hidden="true">↓</div>}<details><summary>{node.title}</summary><p>{node.detail}</p></details></div>)}</div>
      </section>
      <section><h2>Engineering decisions & trade-offs</h2><div className="eng-decisions">{study.decisions.map(item => <article key={item.choice}><h3>{item.choice}</h3><p>{item.tradeoff}</p></article>)}</div></section>
      <section><h2>Interactive demonstration</h2><ProjectDemo slug={project.slug}/></section>
      <section><h2>Validation strategy</h2><ul>{study.checks.map(check => <li key={check}>{check}</li>)}</ul>
        <h3>Documented scope & evidence</h3><dl className="eng-metrics">{study.metrics.map(metric => <div key={metric.name}><dt>{metric.name}</dt><dd>{metric.value}</dd><small>{metric.basis}</small></div>)}</dl>
        <h3>Benchmark plan</h3><p>{study.benchmark}</p><p className="eng-note">Performance measurements are not yet published here; the figures above describe documented scope, not fresh benchmark results.</p>
        <div className="eng-evidence">{study.evidence.map(item => <a key={item.path} href={project.repositoryUrl + "/blob/main/" + item.path} target="_blank" rel="noreferrer">{item.label} ↗<span className="sr-only"> (opens in a new tab)</span></a>)}<a href={project.repositoryUrl + "/pulls?q=is%3Apr+is%3Aclosed"} target="_blank" rel="noreferrer">Contribution history ↗<span className="sr-only"> (opens in a new tab)</span></a></div>
      </section>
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
