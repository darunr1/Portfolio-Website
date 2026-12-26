import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export function HeroSection() {
  return (
    <section id="index" className="field-section landing" aria-labelledby="hero-title">
      <div className="hero-editorial">
        <div className="hero-identity">
          <p className="landing-byline"><span className="availability-dot" /> Computer Engineering · UT Dallas</p>
          <h1 id="hero-title">Darun Prasath <em>Ramalingam</em></h1>
        </div>
        <div className="hero-bottom">
          <div>
            <p className="landing-lead">Building systems that sense, compute, and move.</p>
            <p className="landing-bio">
              I’m a computer engineering student working across embedded systems,
              autonomous robotics, aerospace electronics, and software.
            </p>
          </div>
          <div className="landing-links">
            <a className="hero-primary" href="#systems">View projects <ArrowDown size={16} aria-hidden="true" /></a>
            <Link className="hero-secondary" href="/resume">Résumé <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
