import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { CircuitBoard } from "@/components/circuit-board";

export function HeroSection() {
  return (
    <section id="index" className="field-section landing" aria-labelledby="hero-title">
      <div className="landing-spread">
        <div className="landing-intro">
          <p className="landing-byline"><span className="availability-dot" /> Computer Engineering</p>
          <h1 id="hero-title">Darun Prasath<br /><em>Ramalingam</em></h1>
          <p className="landing-lead">Building systems that sense, compute, and move.</p>
          <p className="landing-bio">
            I’m a computer engineering student at UT Dallas working across embedded systems,
            autonomous robotics, aerospace electronics, and software.
          </p>
          <div className="landing-links">
            <a className="hero-primary" href="#systems">View projects <ArrowDown size={16} aria-hidden="true" /></a>
            <Link className="hero-secondary" href="/resume">Résumé <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
        <figure className="board-figure">
          <div className="board-art"><CircuitBoard /></div>
          <figcaption><span>01 / Circuit study</span><span>Computer engineering</span></figcaption>
        </figure>
      </div>
    </section>
  );
}
