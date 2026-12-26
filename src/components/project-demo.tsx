"use client";

import { useState } from "react";
import type { ProjectSlug } from "@/data/engineering-studies";
import "./engineering-lab.css";

function DemoFrame({ title, note, children }: { title: string; note: string; children: React.ReactNode }) {
  return <div className="eng-demo"><div className="eng-demo-header"><h3>{title}</h3><span>Interactive model</span></div><p className="eng-note">{note}</p>{children}</div>;
}

const documents = [
  { title: "Sample onboarding note", text: "Run the serial PING smoke test before wiring external sensors. A JSON response confirms the command path.", keywords: "serial ping smoke test wiring sensor" },
  { title: "Sample safety note", text: "On sensor failure, transition to a safe state and record the fault before allowing recovery.", keywords: "fault failure safety safe recovery" },
  { title: "Sample handoff note", text: "Document the board revision, firmware commit and test evidence in the project handoff.", keywords: "handoff document revision commit evidence" },
];

function IthacaDemo() {
  const [question, setQuestion] = useState("How should I test serial communication?");
  const [submitted, setSubmitted] = useState(question);
  const words = submitted.toLowerCase().match(/[a-z]+/g) ?? [];
  const ranked = documents.map(doc => ({ ...doc, score: words.filter(word => doc.keywords.split(" ").includes(word)).length })).sort((a, b) => b.score - a.score);
  const result = ranked[0];
  return <DemoFrame title="Athena · grounded retrieval" note="Fictional documents; this browser-only keyword retrieval model illustrates source grounding. It does not call Gemini or Atlas.">
    <form className="eng-controls" onSubmit={e => { e.preventDefault(); setSubmitted(question.trim()); }}>
      <label>Ask about the sample notes<input value={question} maxLength={180} onChange={e => setQuestion(e.target.value)} /></label><button type="submit">Retrieve evidence</button>
    </form>
    <div className="eng-output" aria-live="polite"><strong>{result.score > 0 ? "Retrieved source" : "No relevant source"}</strong><p>{result.score > 0 ? result.text : "No matching evidence found. Try asking about a fault, serial PING, or a handoff."}</p>{result.score > 0 && <small>Source: {result.title} · {result.score} matching terms</small>}</div>
    <details><summary>Inspect the sample corpus</summary>{documents.map(doc => <p key={doc.title}><strong>{doc.title}: </strong>{doc.text}</p>)}</details>
  </DemoFrame>;
}

const stages = [
  ["Brief accepted", "Brand context and campaign objective captured."],
  ["Script planned", "Strategy, ideation and script artifacts created."],
  ["Critic review", "A bounded revision loop evaluates the script."],
  ["Render queued", "A persistent render job is reserved by a worker."],
  ["MP4 ready", "The renderer produces an artifact for review."],
  ["Approved", "Human review authorizes the mock schedule."],
];

function SequenceDemo() {
  const [step, setStep] = useState(0);
  const [failed, setFailed] = useState(false);
  const [retries, setRetries] = useState(0);
  return <DemoFrame title="Sequence Studio · durable workflow" note="Illustrative state-machine walkthrough. No AI requests, media rendering or social publishing occur here.">
    <ol className="eng-stages">{stages.map(([name], i) => <li key={name} data-state={i === step ? "active" : i < step ? "done" : "waiting"}>{i + 1}. {name}</li>)}</ol>
    <div className="eng-output" aria-live="polite"><strong>{failed ? "Render failed · retry required" : stages[step][0]}</strong><p>{failed ? "The job remains recoverable in the queue. Retry without duplicating the campaign." : stages[step][1]}</p><small>Illustrative retries: {retries}</small></div>
    <div className="eng-controls"><button disabled={failed || step === stages.length - 1} onClick={() => setStep(s => s + 1)}>{step === 4 ? "Approve artifact" : "Advance workflow"}</button><button disabled={step !== 3 || failed} onClick={() => setFailed(true)}>Inject render failure</button><button disabled={!failed} onClick={() => { setFailed(false); setRetries(r => r + 1); }}>Retry job</button><button onClick={() => { setStep(0); setFailed(false); setRetries(0); }}>Reset</button></div>
  </DemoFrame>;
}

const factorNames = ["Momentum", "Trend", "Quality", "Value", "Risk-adjusted"];
const sampleFactors = { "Sample A": [80, 72, 65, 42, 55], "Sample B": [45, 56, 81, 76, 68] };

function MarketDemo() {
  const [sample, setSample] = useState<keyof typeof sampleFactors>("Sample A");
  const [weight, setWeight] = useState(20);
  const values = sampleFactors[sample];
  const score = (values[0] * weight + values.slice(1).reduce((a, b) => a + b, 0) * (100 - weight) / 4) / 100;
  return <DemoFrame title="MarketIQ · explainable factor scoring" note="Synthetic factor values and simplified weighting for illustration; not the production ranking formula, real market data or investment advice.">
    <div className="eng-controls"><label>Sample company<select value={sample} onChange={e => setSample(e.target.value as keyof typeof sampleFactors)}><option>Sample A</option><option>Sample B</option></select></label><label>Momentum weight: {weight}%<input type="range" min="0" max="100" step="5" value={weight} onChange={e => setWeight(Number(e.target.value))}/></label></div>
    <div className="eng-factors">{factorNames.map((name, i) => <div key={name}><span>{name}</span><meter min={0} max={100} value={values[i]}>{values[i]}</meter><strong>{values[i]}</strong></div>)}</div>
    <div className="eng-output" aria-live="polite"><strong>Illustrative weighted score: {score.toFixed(1)} / 100</strong><p>The other four factors split the remaining weight equally. Change the momentum weight to see the trade-off.</p></div>
  </DemoFrame>;
}

function AutoHILDemo() {
  const [fault, setFault] = useState<"none" | "sensor" | "emergency">("none");
  const safe = fault !== "none";
  return <DemoFrame title="AutoHIL · fault injection" note="Browser-only behavioral model of the controller. No STM32 is connected and no physical timing is measured.">
    <div className="eng-device"><div>Python runner<small>Serial command</small></div><span aria-hidden="true">⇄</span><div>STM32 model<small>Safety logic</small><div className="eng-leds"><span data-on={!safe} data-kind="normal">Normal</span><span data-on={safe} data-kind="fault">Safe</span></div></div><span aria-hidden="true">←</span><div>Sensor / E-stop<small>{safe ? "Fault input" : "Healthy"}</small></div></div>
    <div className="eng-controls"><button onClick={() => setFault("sensor")}>Inject sensor fault</button><button onClick={() => setFault("emergency")}>Emergency input</button><button onClick={() => setFault("none")}>Clear input / reset model</button></div>
    <pre className="eng-output" aria-live="polite">{JSON.stringify({ state: safe ? "SAFE" : "NORMAL", fault: fault === "sensor" ? "SENSOR_FAIL" : fault === "emergency" ? "EMERGENCY_INPUT" : null, expected_safe_output: safe }, null, 2)}</pre>
    <p className="eng-note">Model assertion: {safe ? "fault present → safe output" : "no fault → normal output"}. Real recovery must be verified on the target.</p>
  </DemoFrame>;
}

function PulseDemo() {
  const [packets, setPackets] = useState<number[]>([1, 2, 3, 4, 5]);
  const [skip, setSkip] = useState(false);
  const gaps = packets[packets.length - 1] - packets[0] + 1 - packets.length;
  const readings = packets.map(seq => 1600 + Math.round(360 * Math.sin(seq * .65)));
  const points = readings.map((value, i) => (15 + i * 270 / Math.max(1, readings.length - 1)) + "," + (92 - (value - 1000) / 1000 * 76)).join(" ");
  return <DemoFrame title="Pulse · telemetry stream" note="Deterministic synthetic packets. Advance the stream or simulate a missing packet; no sensor readings are collected.">
    <svg className="eng-plot" viewBox="0 0 300 110" role="img" aria-label="Synthetic sensor readings in millivolts"><path d="M15 16V92H285 M15 54H285" stroke="currentColor" opacity=".25" fill="none"/><polyline points={points} stroke="currentColor" strokeWidth="2" fill="none"/>{readings.map((value, i) => <circle key={packets[i]} cx={15 + i * 270 / Math.max(1, readings.length - 1)} cy={92 - (value - 1000) / 1000 * 76} r="2.5" fill="currentColor"/>)}<text x="17" y="12" fontSize="9" fill="currentColor">2000 mV</text><text x="17" y="106" fontSize="9" fill="currentColor">1000 mV</text></svg>
    <div className="eng-controls"><button onClick={() => { setPackets(p => [...p, p[p.length - 1] + (skip ? 2 : 1)].slice(-24)); setSkip(false); }}>Receive next packet</button><button aria-pressed={skip} onClick={() => setSkip(s => !s)}>{skip ? "Cancel drop" : "Drop next sequence"}</button><button onClick={() => { setPackets([1,2,3,4,5]); setSkip(false); }}>Reset</button></div>
    <div className="eng-output" aria-live="polite"><strong>Sequence {packets[packets.length - 1]} · {gaps} missing in displayed window</strong><p>Latest synthetic ADC: {readings[readings.length - 1]} mV · {packets.length} received in window.</p></div>
  </DemoFrame>;
}

function SynapseDemo() {
  const [byte, setByte] = useState(65);
  const [badStop, setBadStop] = useState(false);
  const bits = [1, 0, ...Array.from({ length: 8 }, (_, i) => (byte >> i) & 1), badStop ? 0 : 1, 1];
  const path = bits.map((bit, i) => (i ? "V" : "M0,") + (bit ? 24 : 65) + " H" + ((i + 1) * 24)).join(" ");
  const names = ["Idle", "Start", ...Array.from({length:8}, (_, i) => "D" + i), "Stop", "Idle"];
  return <DemoFrame title="Synapse · UART waveform" note="Idealized 8-N-1 frame at the bit level, not a captured RTL trace or physical FPGA measurement. Data is transmitted least-significant bit first.">
    <div className="eng-controls"><label>Transmit byte (0–255)<input type="number" min="0" max="255" value={byte} onChange={e => setByte(Math.max(0, Math.min(255, Math.trunc(Number(e.target.value) || 0))))}/></label><label className="eng-check"><input type="checkbox" checked={badStop} onChange={e => setBadStop(e.target.checked)}/>Force invalid stop bit</label></div>
    <svg className="eng-plot" viewBox="-4 0 296 88" role="img" aria-label={"UART bit sequence: " + bits.join(" ")}>{bits.map((bit,i) => <g key={i}><path d={"M"+i*24+" 10V72"} stroke="currentColor" opacity=".18"/><text x={i*24+12} y="10" textAnchor="middle" fontSize="7" fill="currentColor">{names[i]}</text><text x={i*24+12} y="85" textAnchor="middle" fontSize="9" fill="currentColor">{bit}</text></g>)}<path d={path} stroke="currentColor" fill="none" strokeWidth="2"/></svg>
    <div className="eng-output" aria-live="polite"><strong>0x{byte.toString(16).padStart(2,"0").toUpperCase()} · {badStop ? "Framing error" : "Valid frame"}</strong><p>{badStop ? "The stop bit is low when the receiver expects high." : "Start bit low, eight data bits, stop bit high."}</p></div>
  </DemoFrame>;
}

function AeroDockDemo() {
  const [visible, setVisible] = useState(true);
  const [aligned, setAligned] = useState(false);
  const [expired, setExpired] = useState(false);
  const state = expired ? "ABORT" : !visible ? "RECOVER" : aligned ? "DESCEND" : "ALIGN";
  return <DemoFrame title="AeroDock · landing guidance" note="Illustrative browser model of vision gating. It does not connect to ROS, PX4 or a physical vehicle.">
    <svg className="eng-plot" viewBox="0 0 300 150" role="img" aria-label="Illustrative top-down vehicle alignment with a stationary landing pad">
      <circle cx="150" cy="75" r="40" stroke="currentColor" opacity=".3" strokeDasharray="4 4" fill="none"/>
      <rect x="134" y="59" width="32" height="32" rx="2" stroke="currentColor" fill="none" strokeWidth="2"/>
      <path d="M142 67h16v16h-16Z" fill="currentColor" opacity=".5"/>
      {visible && <line x1={aligned ? 150 : 225} y1={aligned ? 75 : 32} x2="150" y2="75" stroke="currentColor" strokeDasharray="4 4"/>}
      <g transform={aligned ? "translate(150 75)" : "translate(225 32)"} stroke="currentColor" strokeWidth="2" fill="none"><path d="M-13 -13L13 13M-13 13L13 -13"/><circle cx="-13" cy="-13" r="6"/><circle cx="13" cy="-13" r="6"/><circle cx="-13" cy="13" r="6"/><circle cx="13" cy="13" r="6"/><circle r="5" fill="currentColor"/></g>
      <text x="150" y="136" textAnchor="middle" fontSize="10" fill="currentColor">Stationary landing pad · top view</text>
    </svg>
    <div className="eng-controls">
      <button disabled={!visible || aligned || expired} onClick={() => setAligned(true)}>Complete alignment dwell</button>
      <button disabled={!visible || expired} onClick={() => { setVisible(false); setAligned(false); }}>Lose tag observation</button>
      <button disabled={visible || expired} onClick={() => setVisible(true)}>Reacquire tag</button>
      <button disabled={visible || expired} onClick={() => setExpired(true)}>Exceed recovery budget</button>
      <button onClick={() => { setVisible(true); setAligned(false); setExpired(false); }}>Reset</button>
    </div>
    <div className="eng-output" aria-live="polite"><strong>{state} · {state === "DESCEND" ? "Descent permitted" : "Descent blocked"}</strong><p>{expired ? "Recovery budget exceeded; abort remains latched." : !visible ? "No valid observation; pause guidance and attempt recovery." : aligned ? "Valid observation and sustained alignment allow guided descent." : "Valid observation; establish alignment before descending."}</p></div>
  </DemoFrame>;
}

export function ProjectDemo({ slug }: { slug: ProjectSlug }) {
  switch (slug) {
    case "ithaca": return <IthacaDemo/>;
    case "sequence-studio": return <SequenceDemo/>;
    case "marketiq": return <MarketDemo/>;
    case "aerodock": return <AeroDockDemo/>;
    case "autohil": return <AutoHILDemo/>;
    case "pulse": return <PulseDemo/>;
    case "synapse": return <SynapseDemo/>;
  }
}
