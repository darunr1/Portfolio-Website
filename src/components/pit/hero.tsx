"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { useQuietMotion } from "./motion";
import { ArrowDown, ArrowUpRight, Cable, Pause, Play, Unplug, Trophy, Activity } from "lucide-react";

const count = 140;
const sampleMs = 65;
type Sample = { speed: number; power: number; stale?: boolean };
// An illustrative EV under varying load. Neither signals nor CAN IDs come from the team.
function sample(t: number, pedal: number): Sample {
  const amplitude = pedal / 100;
  const road = Math.sin(t * 2.2) + 0.47 * Math.sin(t * 4.6 + 0.5) + 0.22 * Math.cos(t * 7.9);
  return {
    speed: amplitude * (119 + 17 * road + 3 * Math.sin(t * 1.3)),
    power:
      amplitude *
      (41 +
        11 * Math.sin(t * 2.2 + 1.45) +
        7 * Math.sin(t * 5.3) +
        4 * Math.cos(t * 12.1) +
        1.7 * Math.sin(31 * t)),
  };
}
const initial = Array.from({ length: count }, (_, i) => sample((i * sampleMs) / 1000, 64));
function trace(samples: Sample[], key: keyof Sample) {
  return samples
    .map((s, i) => {
      const y = key === "speed" ? 84 - Math.min(80, s.speed * 0.62) : 99 - Math.min(92, s.power * 1.26);
      return (i ? "L" : "M") + i * 4 + " " + y.toFixed(1);
    })
    .join(" ");
}
function Telemetry() {
  const [history, update] = useState(initial);
  const [pedal, setPedal] = useState(64);
  const [cut, disconnect] = useState(false);
  const [paused, pause] = useState<boolean | null>(null);
  const reduced = useQuietMotion();
  const stopped = paused ?? reduced;
  const panel = useRef<HTMLDivElement>(null);
  const clock = useRef(count);
  const [onScreen, visible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => visible(entry.isIntersecting));
    observer.observe(panel.current!);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!onScreen || stopped) return;
    const timer = setInterval(() => {
      if (document.hidden) return;
      const next = sample((clock.current++ * sampleMs) / 1000, pedal);
      update((old) => {
        const prev = old[old.length - 1];
        return [
          ...old.slice(1),
          {
            stale: cut,
            speed: cut ? prev.speed : prev.speed + (next.speed - prev.speed) * 0.2,
            power: next.power,
          },
        ];
      });
    }, sampleMs);
    return () => clearInterval(timer);
  }, [cut, pedal, onScreen, stopped]);
  const latest = history[history.length - 1];
  function changePedal(p: number) {
    setPedal(p);
    if (stopped)
      update((old) => {
        const next = sample((clock.current * sampleMs) / 1000, p);
        return [
          ...old.slice(1),
          { stale: cut, speed: cut ? old[old.length - 1].speed : next.speed, power: next.power },
        ];
      });
  }
  function switchSensor() {
    if (stopped && cut)
      update((old) => [...old.slice(1), sample((clock.current * sampleMs) / 1000, pedal)]);
    disconnect(!cut);
  }
  return (
    <div
      ref={panel}
      className="rig"
      data-fault={cut}
      data-running={onScreen && !stopped && pedal > 0}
      aria-label="Simulated CAN dashboard"
      role="group"
    >
      <div className="machine">
        <div className="wind" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="readout">
          <div className="can">
            <Activity size={18} /> Simulated CAN
          </div>
          <div className="speed">
            <span className="metric">{latest.speed.toFixed(1)}</span> km/h
          </div>
          <div className="health" role="status">
            {cut ? "Wheel speed stale" : stopped ? "Wheel speed paused" : "Wheel speed"}
          </div>
        </div>
        <Image
          src="/formula.webp"
          alt="Original orange and white DR open-wheel car model"
          width={1480}
          height={680}
          unoptimized
          priority
          draggable={false}
        />
        <svg viewBox="0 0 1480 680" className="probe" aria-hidden="true">
          <path d="M571 478L385 258H92" stroke="currentColor" strokeWidth="3" fill="none" />
          <circle cx="571" cy="478" r="14" fill="currentColor" />
          <circle cx="571" cy="478" r="32" fill="none" strokeWidth="3" stroke="currentColor" />
          <circle
            className="ping"
            cx="571"
            cy="478"
            r="34"
            fill="none"
            strokeWidth="3"
            stroke="currentColor"
          />
        </svg>
      </div>
      <div className="scope">
        <div className="scopeHead">
          <span className="channel">
            <i />
            Wheel speed
          </span>
          <span className="watt">
            <i />
            Power <span className="metric">{latest.power.toFixed(1)} kW</span>
          </span>
          <button
            aria-label={stopped ? "Play simulation" : "Pause simulation"}
            onClick={() => pause(!stopped)}
          >
            {stopped ? <Play size={16} /> : <Pause size={16} />}
          </button>
        </div>
        <div className="graph">
          <svg viewBox="0 0 556 104" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="under" x1="0" x2="0" y1="0" y2="1">
                <stop stopColor="currentColor" stopOpacity=".24" />
                <stop offset="1" stopColor="currentColor" stopOpacity=".01" />
              </linearGradient>
            </defs>
            <linearGradient id="validity" gradientUnits="userSpaceOnUse" x1="0" x2="556">
              {history.flatMap((point, i) =>
                i && point.stale === history[i - 1].stale
                  ? []
                  : [
                      <stop
                        key={i + "a"}
                        offset={i / (count - 1)}
                        stopColor={history[i - 1]?.stale ? "var(--fault)" : "var(--cyan)"}
                      />,
                      <stop
                        key={i + "b"}
                        offset={i / (count - 1)}
                        stopColor={point.stale ? "var(--fault)" : "var(--cyan)"}
                      />,
                    ],
              )}
            </linearGradient>
            <path d={trace(history, "speed") + "L556 105H0Z"} fill="url(#under)" />
            <path
              d={trace(history, "power")}
              className="powerTrace"
              fill="none"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d={trace(history, "speed")}
              stroke="url(#validity)"
              strokeWidth="2"
              fill="none"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>
        <div className="controlRow">
          <label htmlFor="pedal">
            Throttle <output className="metric">{pedal}%</output>
          </label>
          <input
            id="pedal"
            type="range"
            value={pedal}
            min={0}
            max={100}
            aria-valuetext={pedal + " percent"}
            onChange={(e) => changePedal(+e.target.value)}
            style={{
              backgroundImage: `linear-gradient(90deg, var(--accent) ${pedal}%, var(--track) ${pedal}%)`,
            }}
          />
          <motion.button
            whileTap={reduced ? undefined : { y: 2 }}
            className="cut"
            aria-pressed={cut}
            onClick={switchSensor}
          >
            {cut ? <Cable size={17} /> : <Unplug size={17} />}
            {cut ? "Reconnect" : "Cut sensor"}
          </motion.button>
        </div>
      </div>
    </div>
  );
}
export function Hero() {
  return (
    <section id="index" className="pitHero">
      <div className="pitch">
        <h1 aria-label="I write firmware for a race car and teach simulated drones to land.">
          {["I write firmware", "for a race car and", "teach simulated", "drones to land."].map(
            (line, i) => (
              <span key={line} className="line">
                <span style={{ animationDelay: i * 75 + "ms" }}>
                  {i === 1 ? (
                    <>
                      for a <em>race car</em> and
                    </>
                  ) : (
                    line
                  )}
                </span>
              </span>
            ),
          )}
        </h1>
        <p>
          I’m Darun, a computer engineering sophomore at UT Dallas. I work on telemetry for Dallas Formula
          Racing’s electric car.
        </p>
        <div className="pitActions">
          <a href="#systems" className="flag">
            View projects <ArrowDown size={18} />
          </a>
          <a href="/resume" className="paper">
            Résumé <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="honor">
          <Trophy size={20} strokeWidth={1.75} /> <span>HackUTA 2026</span>
          <i /> Best Use of MongoDB
        </div>
      </div>
      <Telemetry />
    </section>
  );
}
