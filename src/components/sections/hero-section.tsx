import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { StatsSection } from "./stats-section";
import { profile } from "@/data/portfolio";

const workNotes = [
  { number: "01", title: "Dallas Formula Racing", detail: "Electric-vehicle firmware", href: "#experience" },
  { number: "02", title: "Ithaca", detail: "HackUTA · Best Use of MongoDB", href: "/projects/ithaca" },
  { number: "03", title: "AutoHIL", detail: "Embedded validation & fault testing", href: "/projects/autohil" },
];

export function HeroSection() {
  return (
    <section id="index" className="field-section hero-section" aria-labelledby="hero-title">
      <p className="hero-eyebrow">Darun Prasath Ramalingam <span aria-hidden="true">*</span> University of Texas at Dallas</p>
      <div className="hero-composition">
        <div className="hero-copy">
          <h1 id="hero-title"><span className="hero-title-line">Firmware for<br />a race car.</span><span className="hero-title-line hero-title-line--serif">Software<br />for people.</span></h1>
          <p className="hero-summary">I’m a computer engineering sophomore working on electric-vehicle firmware with Dallas Formula Racing and building software projects of my own. I like getting into the details, figuring out what broke, and making it work.</p>
          <div className="hero-actions">
            <a className="action-link action-link--primary" href="#systems">See what I’m building <ArrowDown size={17} aria-hidden="true" /></a>
            <a className="hero-text-link" href={`mailto:${profile.email}`}>Say hello <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
        <aside className="work-notes" aria-label="A few things I work on">
          <p className="work-notes__heading">A few things I work on <span aria-hidden="true">↙</span></p>
          {workNotes.map(note => <Link className="work-note" key={note.number} href={note.href}>
            <span className="work-note__number" aria-hidden="true">{note.number}</span>
            <span><strong>{note.title}</strong><small>{note.detail}</small></span>
            <ArrowUpRight size={19} aria-hidden="true" />
          </Link>)}
          <p className="work-notes__availability"><span aria-hidden="true" /> Open to internships & co-ops</p>
        </aside>
      </div>
      <StatsSection />
    </section>
  );
}
