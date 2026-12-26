"use client";
import { useState, useEffect, type ReactNode } from "react";
import { Play, Pause, RotateCcw, ScanLine } from "lucide-react";
import trace from "@/data/trace.json";

const last = trace.height.length - 1;
const changes = Object.entries(trace.states).reverse();
const loss = Number(changes.find(([, s]) => s === "RECOVER")![0]);

export function Replay({ children }: { children: ReactNode }) {
  const [tick, seek] = useState(143);
  const [playing, play] = useState(false);
  const finished = tick === last;
  useEffect(() => {
    if (!playing || finished) return;
    const timer = setInterval(() => seek((n) => Math.min(n + 1, last)), 50);
    return () => clearInterval(timer);
  }, [playing, finished]);
  const height = trace.height[tick];
  const x = 290 + trace.east[tick] * 42;
  const y = 271 - 42 * height;
  const phase = changes.find(([n]) => +n <= tick)![1];
  const lost = phase === "RECOVER";
  return (
    <figure className="instrument" aria-label="AeroDock offline landing replay">
      <div className="drawing">
        <svg
          viewBox="0 0 580 424"
          role="img"
          aria-label={`Quadrotor schematic at ${height.toFixed(2)} metres, ${phase}`}
        >
          <defs>
            <linearGradient id="beam-fill" x2="0" y2="1">
              <stop stopColor="var(--accent)" stopOpacity=".02" />
              <stop offset="1" stopColor="var(--accent)" stopOpacity=".18" />
            </linearGradient>
            <pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse">
              <circle cx="9" cy="9" r=".9" fill="currentColor" opacity=".21" />
            </pattern>
          </defs>
          <rect width="580" height="424" fill="url(#dots)" className="dotfield" />
          <g fill="none" stroke="currentColor" opacity=".5">
            <path d="M5 24V8H21M559 8H575V24M5 396V412H21M559 412H575V396" />
            <path d="M290 0V419M74 353H506" strokeDasharray="3 7" opacity=".5" />
            {Array.from({ length: 21 }, (_, i) => (
              <path d={`M565 ${126 + 8 * i}h${i % 5 ? 5 : 11}`} key={i} />
            ))}
          </g>
          <g transform="translate(290 353) scale(1 .39)" fill="none" stroke="var(--accent)">
            <circle r="150" strokeDasharray="2 8" opacity=".6" />
            <circle r="126" opacity=".52" />
            <circle r="112" strokeDasharray="24 6" strokeWidth="3" />
            <circle r="84" opacity=".8" />
            <circle r="64" strokeWidth="3" />
            <circle r="59" />
            <path d="M-174 0H-100M174 0H100M0 -174V-100M0 174V100" strokeWidth="2.5" />
            <path d="M-25 -33V33M25 -33V33M-25 0H25" strokeWidth="10" transform="rotate(28)" />
          </g>
          {phase !== "COMPLETE" && (
            <g opacity={lost ? 0.18 : 1}>
              <path d={`M${x} ${y + 36}L206 353a84 33 0 0 0 168 0Z`} fill="url(#beam-fill)" />
              <path
                d={`M206 353L${x} ${y + 36}L374 353M${x} ${y + 36}L290 353`}
                fill="none"
                stroke="var(--accent)"
                strokeDasharray="4 6"
                opacity=".8"
              />
            </g>
          )}
          <g transform={`translate(${x} ${y}) scale(.91)`}>{children}</g>
          <g fontSize="13" fontFamily="var(--mono)" fill="currentColor" letterSpacing="1">
            <text x="22" y="40">
              FIG. 01
            </text>
            <text x="556" y="40" textAnchor="end" fill="var(--accent)">
              {lost ? "TAG LOST" : phase}
            </text>
            <text x="22" y="381">
              ALT
            </text>
            <text x="22" y="400" fontSize="17" fill="var(--accent)">
              {height.toFixed(2)} M
            </text>
            <text x="556" y="400" textAnchor="end">
              T+{(tick / 20).toFixed(2)} S
            </text>
          </g>
        </svg>
      </div>
      <div className="transport">
        <button
          aria-label={
            playing && tick !== last ? "Pause replay" : tick === last ? "Restart replay" : "Play replay"
          }
          onClick={() => {
            if (tick === last) seek(0);
            play(tick === last || !playing);
          }}
        >
          {playing && tick !== last ? (
            <Pause />
          ) : tick === last ? (
            <RotateCcw />
          ) : (
            <Play fill="currentColor" />
          )}
        </button>
        <input
          aria-label="Replay time"
          type="range"
          min={0}
          max={last}
          value={tick}
          aria-valuetext={`${tick / 20} seconds, ${phase}, ${height.toFixed(2)} metres`}
          onChange={(e) => {
            play(false);
            seek(+e.target.value);
          }}
          style={{
            background: `linear-gradient(to right,var(--accent) ${(100 * tick) / last}%,var(--line-strong) 0) center / 100% 2px no-repeat`,
          }}
        />
        <button
          title="Jump to the 1.5 second dropout"
          className="jump"
          onClick={() => {
            play(false);
            seek(loss);
          }}
        >
          <ScanLine />
          Tag loss
        </button>
      </div>
      <figcaption>
        <span>AeroDock / Offline replay</span>
        <span>{lost ? "Holding altitude" : "20 Hz"}</span>
      </figcaption>
    </figure>
  );
}
