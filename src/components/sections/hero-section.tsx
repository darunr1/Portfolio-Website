import { ArrowDown, ArrowUpRight } from "lucide-react";
import { StatsSection } from "./stats-section";
import { profile } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section id="index" className="field-section hero-section" aria-labelledby="hero-title">
      <div className="hero-eyebrow"><span>Darun Prasath Ramalingam</span><span>Computer Engineering · UT Dallas</span></div>
      <div className="hero-copy">
        <h1 id="hero-title">Software meets<br /><span>the physical world.</span></h1>
        <div className="hero-intro">
          <p className="hero-summary">I build across the boundary of hardware and software. Embedded systems, robotics, and full-stack products, with an emphasis on making things work reliably.</p>
          <div className="hero-actions">
            <a className="action-link action-link--primary" href="#systems">Explore my work <ArrowDown size={17} aria-hidden="true" /></a>
            <a className="hero-text-link" href={`mailto:${profile.email}`}>Get in touch <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
      <div className="hero-footnote"><span><i aria-hidden="true" /> Open to internships & co-ops</span><span>Dallas–Fort Worth, TX · Class of 2029</span></div>
      <StatsSection />
    </section>
  );
}
