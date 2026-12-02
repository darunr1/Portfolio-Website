import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";

import { profile } from "@/data/portfolio";
import { StatsSection } from "./stats-section";

export function HeroSection() {
  return (
    <section id="index" className="field-section landing" aria-labelledby="hero-title">
      <div className="landing-spread">
        <div className="landing-intro">
          <p className="landing-byline">Computer Engineering <span>·</span> University of Texas at Dallas</p>
          <h1 id="hero-title">Darun Prasath <em>Ramalingam</em></h1>
          <p className="landing-lead">
            At Dallas Formula Racing, I write the firmware that gets telemetry from the car to the driver’s dashboard.
          </p>
          <p className="landing-bio">
            I’m a sophomore at UT Dallas. Outside the race team, I work on autonomous driving at NOVA Lab,
            avionics with Comet Rocketry, and video software at Sequence AI.
          </p>
          <div className="landing-links">
            <a href="#experience">Experience <ArrowDown size={15} aria-hidden="true" /></a>
            <Link href="/resume">Résumé <ArrowUpRight size={15} aria-hidden="true" /></Link>
            <a href={`mailto:${profile.email}`}>Summer 2027 inquiries <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
        </div>
        <figure className="landing-photo">
          <Image src="/photos/dfr-cockpit.webp" alt="A driver reaching for a switch beside the steering wheel of a Dallas Formula Racing car."
            width={1152} height={768} sizes="(max-width: 760px) 95vw, 44vw" preload />
          <figcaption>
            <span>Inside the cockpit</span>
            <a href="https://github.com/DallasFormulaRacing/DFRWebsite/blob/main/public/assets/NewPictures/car_dash.jpg">
              Photo by Dallas Formula Racing <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          </figcaption>
        </figure>
      </div>
      <StatsSection />
    </section>
  );
}
