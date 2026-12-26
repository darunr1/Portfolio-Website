"use client";
import { useQuietMotion } from "./motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { ArrowRight, ArrowDown, ArrowUpRight } from "lucide-react";
import trace from "@/data/trace.json";
import type { ScrollTrigger } from "gsap/ScrollTrigger";

// Each chapter gets enough scroll space to read even a quarter-second event.
// The displayed clock and positions always come from the original 20 Hz trace.
const chapters = [
  {
    first: 143,
    end: 147,
    label: "Descent",
    title: "The camera has a lock.",
    detail: "The drone has aligned with the AprilTag. My controller lets it descend at 0.30 m/s.",
  },
  {
    first: 148,
    end: 177,
    label: "Tag lost",
    title: "The last frame expires.",
    detail:
      "I cut the tag feed for 1.50 seconds. The controller immediately asks for zero descent. Watch the altitude stay put.",
  },
  {
    first: 178,
    end: 187,
    label: "Recheck",
    title: "The tag is back. Wait.",
    detail:
      "A single frame isn’t enough. The drone holds for another half second while the controller checks alignment.",
  },
  {
    first: 188,
    end: 389,
    label: "Resume",
    title: "Alignment confirmed.",
    detail:
      "The drone resumes its descent, then hands off the final approach. I keep the landing request separate from touchdown.",
  },
  {
    first: 390,
    end: 390,
    label: "Landed",
    title: "Touchdown confirmed.",
    detail:
      "The offline run ends at 19.50 seconds. Across five fault trials, the controller never requested descent during any of the 103 invalid guidance updates.",
  },
];
const stops = [0, 0.16, 0.4, 0.56, 0.9, 1];
function frameAt(progress: number) {
  const stage = stops.slice(1).findIndex((end) => progress < end);
  const i = stage === -1 ? chapters.length - 1 : stage;
  const frac = (progress - stops[i]) / (stops[i + 1] - stops[i]);
  const { first, end } = chapters[i];
  return Math.round(first + (end - first) * frac);
}
// Same 36h11 ID 0 cell pattern as AeroDock/simulation/pad.py.
// A document navigation allows the airspace to expand into the case study header.
const studyURL = "/projects/aerodock";
const cells = [
  "00000000",
  "00010000",
  "00110100",
  "00001010",
  "00001100",
  "01011100",
  "01010110",
  "00000000",
];
function Airspace({ tick, lost, active }: { tick: number; lost: boolean; active: boolean }) {
  const altitude = trace.height[tick];
  const offset = trace.east[tick] * 90;
  const top = 211 - altitude * 64;
  return (
    <a
      className="airspace"
      href={studyURL}
      aria-label="Open AeroDock case study"
      data-spinning={active && tick !== 390}
    >
      <div className="floorGrid" />
      <svg className="projector" viewBox="0 0 640 404" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="scan" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="var(--cyan)" stopOpacity="0.38" />
            <stop offset="1" stopColor="var(--cyan)" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <g transform="translate(320 339) scale(1 .34)" stroke="currentColor">
          <circle r="175" strokeDasharray="1 9" strokeWidth="5" />
          <circle r="143" strokeWidth="2" opacity=".55" />
          <circle r="121" strokeWidth="5" strokeDasharray="24 166.067" strokeDashoffset="12" />
          <path d="M-199 0h100M199 0H99M0 -202v91M0 202v-91" strokeWidth="3" />
          <g transform="rotate(25)" opacity={lost ? 0.25 : 1} stroke="none">
            <rect x="-71" y="-71" width="142" height="142" fill="#eef1f6" />
            <rect x="-56" y="-56" width="112" height="112" fill="#0b1020" />
            {cells.map((row, j) =>
              row
                .split("")
                .map((cell, i) =>
                  cell === "1" ? (
                    <rect
                      x={-56 + 14 * i}
                      y={-56 + 14 * j}
                      key={j * 8 + i}
                      width={14}
                      height={14}
                      fill="white"
                    />
                  ) : null,
                ),
            )}
          </g>
        </g>
        <g opacity={lost || tick === 390 ? 0 : 1} className="cone">
          <path d={`M${315 + offset} ${top + 87}L214 339Q320 392 426 339Z`} fill="url(#scan)" />
          <path
            d={`M214 339L${315 + offset} ${top + 87}L426 339`}
            stroke="var(--cyan)"
            strokeDasharray="4 6"
          />
        </g>
        <g stroke="currentColor" opacity=".8">
          {Array.from({ length: 31 }, (_, i) => (
            <path key={i} d={`M610 ${103 + i * 7.4}h${i % 5 ? 6 : 14}`} />
          ))}
          <path d={`M558 ${top + 85}h66`} strokeWidth="2" />
        </g>
      </svg>
      <div className="aircraft" style={{ transform: `translate3d(${offset / 4}%,${top / 1.742}%,0)` }}>
        <Image
          unoptimized
          alt="Simulated quadrotor above the AeroDock marker"
          src="/quad.webp"
          width={1240}
          height={540}
        />
        <svg viewBox="0 0 1240 540" aria-hidden="true">
          {[
            [465, 316],
            [240, 170],
            [1000, 243],
            [775, 97],
          ].map(([x, y], n) => (
            <g key={n} transform={`translate(${x} ${y}) scale(1 .299)`}>
              <circle
                r="201"
                fill="var(--cyan)"
                fillOpacity=".07"
                stroke="var(--cyan)"
                strokeOpacity=".56"
                strokeWidth="2"
              />
              <circle
                r="194"
                stroke="var(--foreground)"
                strokeOpacity=".42"
                strokeWidth="5"
                strokeDasharray="162 90 62 156"
                fill="none"
              />
              <g transform={`rotate(${n * 51 + 20})`}>
                <path
                  className="prop"
                  fill="#a0b7d3"
                  d="M0 -14Q86 -32 195 -12L201 2Q143 30 0 14Q-86 32 -195 12L-201 -2Q-143 -30 0 -14"
                />
              </g>
              <circle r="20" fill="#37405b" stroke="white" strokeWidth="4" />
            </g>
          ))}
        </svg>
      </div>
      <span className="airLaunch">
        <ArrowUpRight size={22} />
      </span>
    </a>
  );
}
export function Flight() {
  const container = useRef<HTMLElement>(null);
  const board = useRef<HTMLDivElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const [tick, seek] = useState(143);
  const [bound, bind] = useState(false);
  const visible = useInView(container);
  const reduced = useQuietMotion();
  useEffect(() => {
    let alive = true;
    let cleanup = () => {};
    async function setup() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (!alive) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();
      media.add(
        "(min-width: 886px) and (min-height: 660px) and (prefers-reduced-motion: no-preference)",
        () => {
          const scene = ScrollTrigger.create({
            trigger: container.current!,
            pin: board.current!,
            start: "center center",
            end: () => "+=" + Math.round(innerHeight * 1.65),
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => seek(frameAt(self.progress)),
          });
          trigger.current = scene;
          seek(frameAt(scene.progress));
          bind(true);
          return () => {
            trigger.current = null;
            bind(false);
          };
        },
      );
      cleanup = () => media.revert();
    }
    void setup();
    return () => {
      alive = false;
      cleanup();
    };
  }, []);
  const current = chapters.findIndex((c) => tick <= c.end);
  const chapter = chapters[current];
  const lost = current === 1;
  function jump(i: number) {
    const scene = trigger.current;
    const progress = stops[i] + (i === 3 ? 0.155 : 0.003);
    if (scene)
      window.scrollTo({ top: scene.start + progress * (scene.end - scene.start), behavior: "instant" });
    seek(frameAt(progress));
  }
  return (
    <section
      id="systems"
      ref={container}
      className="flight"
      aria-labelledby="flight-heading"
      data-lost={lost}
    >
      <div className="flightBoard" ref={board}>
        <div className="flightHeader">
          <h2 id="flight-heading">AeroDock</h2>
          <span>
            {bound ? (
              <>
                <ArrowDown size={17} /> Scroll through the landing
              </>
            ) : (
              "Choose a flight phase"
            )}
          </span>
        </div>
        <div className="flightGrid">
          <div className="viewport">
            <div className="flightHUD">
              <span>Offline replay</span>
              <span className="metric">T+{(tick / 20).toFixed(2)} s</span>
            </div>
            <Airspace tick={tick} active={visible && !reduced} lost={lost} />
            <div className="flightHUD">
              <span className="phaseName">
                <i />
                {tick >= 346 && tick < 390 ? "Final approach" : chapter.label}
              </span>
              <span className="metric">Altitude {trace.height[tick].toFixed(3)} m</span>
            </div>
          </div>
          <div className="brief">
            <h3>What happens when a drone loses sight of its landing pad?</h3>
            <p>
              My controller uses a camera to line up over a marker. I interrupted the feed as the drone
              started descending.
            </p>
            <div className="chapters" aria-label="Flight phases" role="group">
              {chapters.map((c, i) => (
                <button key={c.label} aria-pressed={i === current} onClick={() => jump(i)}>
                  {c.label}
                </button>
              ))}
            </div>
            <motion.div
              key={current}
              className="explanation"
              aria-live="polite"
              initial={reduced ? false : { opacity: 0.55, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
            >
              <strong>{chapter.title}</strong>
              <p>{chapter.detail}</p>
            </motion.div>
            <a href={studyURL} className="flightLink">
              Read the case study <ArrowRight size={19} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
