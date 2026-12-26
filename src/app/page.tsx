import { ArrowDown, ArrowUpRight, ArrowRight, ArrowUp, Download } from "lucide-react";
import { Airframe } from "@/components/airframe";
import { Replay } from "@/components/replay";
import { Archive } from "@/components/archive";
import { Plot } from "@/components/plots";
import {
  profile,
  projectTitle,
  experiences,
  capabilityRows,
  education,
  featuredProjects,
} from "@/data/portfolio";
import { picks, studies } from "@/data/work";
import { Lab } from "@/components/lab";
import { Activity } from "@/components/activity";

function Heading({ n, title }: { n: string; title: string }) {
  return (
    <div className="heading">
      <span className="mono">/{n}</span>
      <h2>{title}</h2>
    </div>
  );
}
export default function Home() {
  return (
    <main id="main" className="wrap">
      <section className="hero" id="index">
        <div className="intro">
          <div className="eyebrow">
            <i /> Computer Engineering <span>/</span> UT Dallas
          </div>
          <h1>
            Darun Prasath
            <br />
            Ramalingam<span>.</span>
          </h1>
          <p>I write firmware for a race car and teach simulated drones to land.</p>
          <div className="actions">
            <a className="primary" href="#systems">
              View projects <ArrowDown />
            </a>
            <a className="secondary" href="/resume">
              Résumé <ArrowUpRight />
            </a>
          </div>
        </div>
        <Replay>
          <Airframe />
        </Replay>
      </section>
      <section className="block" id="systems">
        <Heading n="01" title="Selected work" />
        {picks.map((id, i) => (
          <article className="case" key={id}>
            <Plot id={id} />
            <div>
              <span className="mono">
                0{i + 1} / {featuredProjects.find((p) => p.slug === id)?.field}
              </span>
              <h3>
                <a href={"/projects/" + id}>
                  {projectTitle(id)} <ArrowUpRight />
                </a>
              </h3>
              <strong>{studies[id].question}</strong>
              <p>{studies[id].summary}</p>
              <div className="finding">{studies[id].finding}</div>
              <a className="more" href={"/projects/" + id}>
                Read case study <ArrowRight size={17} />
                <span className="sr-only"> for {projectTitle(id)}</span>
              </a>
            </div>
          </article>
        ))}
        <Archive />
      </section>
      <section className="block" id="about">
        <Heading n="02" title="About me" />
        <div className="bio">
          <p>
            I’m a computer engineering sophomore at UT Dallas. On our electric race car, a number on the
            dashboard is only useful if the driver can trust it.
          </p>
          <div>
            <p>
              I trace sensor readings from the CAN bus to the display and flag the ones that stopped
              updating. That same question keeps coming up in my other work. How long can a drone trust
              the last frame from its camera?
            </p>
            <p>
              Away from the bench, I’m usually reading, playing soccer with friends, or figuring out where
              we’re getting Mexican food after the game.
            </p>
          </div>
        </div>
        <div id="experience" className="sub">
          <h3>Experience</h3>
          {experiences.map((e) => (
            <details key={e.organization}>
              <summary>
                <strong>
                  {e.organization.split(" — ")[0] === "AIAA UT Dallas"
                    ? "Comet Rocketry"
                    : e.organization.split(" — ")[0]}
                </strong>
                <span>{e.role}</span>
                <small>{e.dates}</small>
                <PlusMark />
              </summary>
              <p>{e.highlights.join(" ")}</p>
            </details>
          ))}
        </div>
        <div className="sub" id="capabilities">
          <h3>Skills & coursework</h3>
          {capabilityRows.map((row) => (
            <div key={row.domain} className="skill">
              <strong>{row.domain}</strong>
              <span>{row.skills.join(" · ")}</span>
              <div>
                {row.evidence.map((x) => {
                  const project = featuredProjects.find((p) => p.title === x);
                  return project ? (
                    <a key={x} href={"/projects/" + project.slug}>
                      {x} ↗
                    </a>
                  ) : (
                    <span key={x}>{x}</span>
                  );
                })}
              </div>
            </div>
          ))}
          <div className="skill" id="foundation">
            <strong>UT Dallas · B.S. Computer Engineering</strong>
            <span>{education.university.foundation.join(" · ")}</span>
            <div>Expected May 2029</div>
          </div>
        </div>
      </section>
      <section className="block" id="lab">
        <Heading n="03" title="Lab" />
        <Lab />
        <Activity />
      </section>
      <section className="block" id="contact">
        <Heading n="04" title="Get in touch" />
        <p className="status">{profile.opportunity}</p>
        <a className="email" href={"mailto:" + profile.email}>
          {profile.email} <ArrowUpRight />
        </a>
        <div className="actions">
          <a className="secondary" href="/resume">
            View résumé <ArrowUpRight />
          </a>
          <a className="secondary" href="/Darun-Ramalingam.pdf" download>
            Download PDF <Download />
          </a>
        </div>
        <footer>
          <span>© 2026 Darun Prasath Ramalingam</span>
          <a href={profile.github}>GitHub ↗</a>
          <a href={profile.linkedin}>LinkedIn ↗</a>
          <a href="#main" aria-label="Back to top">
            <ArrowUp size={19} />
          </a>
        </footer>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: profile.name,
            description: profile.summary,
            sameAs: [profile.github, profile.linkedin],
            affiliation: { "@type": "CollegeOrUniversity", name: education.university.institution },
          }),
        }}
      />
    </main>
  );
}
function PlusMark() {
  return <b aria-hidden="true">+</b>;
}
