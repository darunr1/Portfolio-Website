"use client";
import { useState, useEffect, useRef } from "react";
import { Play, Pause, StepForward, Shuffle, Terminal as Prompt } from "lucide-react";
import { profile, featuredProjects } from "@/data/portfolio";

const initial = [9, 15, 3, 17, 7, 1, 13, 8, 5, 16, 12, 4, 11, 6, 14, 2, 10];
function frames(values: number[]) {
  const a = values.slice();
  const history = [{ a: a.slice(), j: -1, swaps: 0 }];
  let swaps = 0;
  for (let end = a.length - 1; end > 0; end--) {
    let sorted = true;
    for (let j = 0; j < end; j++) {
      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        swaps++;
        sorted = false;
      }
      history.push({ a: a.slice(), j, swaps });
    }
    if (sorted) break;
  }
  return history;
}
function Sort() {
  const [steps, replace] = useState(() => frames(initial));
  const [i, step] = useState(0);
  const [speed, setSpeed] = useState(12);
  const [running, run] = useState(false);
  const done = i === steps.length - 1;
  const { a, j, swaps } = steps[i];
  useEffect(() => {
    if (!running || done) return;
    const timer = setInterval(() => step((n) => Math.min(n + 1, steps.length - 1)), 1000 / speed);
    return () => clearInterval(timer);
  }, [running, done, speed, steps]);
  function shuffle() {
    const a = initial.slice();
    for (let k = a.length - 1; k > 0; k--) {
      const at = Math.floor(Math.random() * (k + 1));
      [a[k], a[at]] = [a[at], a[k]];
    }
    replace(frames(a));
    run(false);
    step(0);
  }
  return (
    <div id="sort" className="bench">
      <h3>Bubble sort</h3>
      <p>
        Compare two neighbors. Swap them if they’re out of order. Each pass moves the largest remaining
        value to the right.
      </p>
      <div role="img" aria-label={"Values in order: " + a.join(", ")} className="bars">
        {a.map((v, k) => (
          <i
            key={v}
            className={done || (j >= 0 && (j === k || j + 1 === k)) ? "active" : ""}
            style={{ height: (100 * v) / 17 + "%" }}
          />
        ))}
      </div>
      <div className="counts">
        {done ? "Sorted · " : ""}
        {i} comparisons · {swaps} swaps
      </div>
      <div className="controls">
        <button
          onClick={() => {
            if (done) step(0);
            run(done || !running);
          }}
        >
          {running && !done ? (
            <>
              <Pause />
              Pause
            </>
          ) : (
            <>
              <Play />
              {done ? "Replay" : "Run"}
            </>
          )}
        </button>
        <button
          disabled={done}
          onClick={() => {
            run(false);
            step(i + 1);
          }}
        >
          <StepForward />
          Step
        </button>
        <button onClick={shuffle}>
          <Shuffle />
          Shuffle
        </button>
      </div>
      <label>
        Speed
        <input
          type="range"
          min="1"
          max="36"
          value={speed}
          onChange={(e) => setSpeed(+e.target.value)}
          aria-valuetext={speed + " comparisons per second"}
        />
        <span>{speed}/s</span>
      </label>
    </div>
  );
}
const actions = ["help", "about", "projects", "resume", "contact", "clear"];
function response(cmd: string) {
  switch (cmd) {
    case "help":
      return "Try " + actions.slice(1).join(", ") + ". ↑ and ↓ recall commands.";
    case "about":
      return profile.summary;
    case "projects":
      return (
        <>
          {featuredProjects.map((p) => (
            <a key={p.slug} href={"/projects/" + p.slug}>
              {p.title} ↗{" "}
            </a>
          ))}
        </>
      );
    case "resume":
      return <a href="/resume">View résumé ↗</a>;
    case "contact":
      return <a href={"mailto:" + profile.email}>{profile.email}</a>;
    case "tacos":
      return "Secret menu unlocked. Soccer first, tacos after. You pick the spot.";
    default:
      return "Unknown command. Try help.";
  }
}
function Terminal() {
  const [log, update] = useState(["help"]);
  const [input, set] = useState("");
  const [offset, recall] = useState(0);
  const pane = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (pane.current) pane.current.scrollTop = pane.current.scrollHeight;
  }, [log]);
  function send(raw: string) {
    const cmd = raw.toLowerCase().trim();
    if (!cmd) return;
    update(cmd === "clear" ? [] : [...log.slice(-39), cmd]);
    set("");
    recall(0);
    field.current?.focus();
  }
  return (
    <div id="terminal" className="bench">
      <h3>Terminal</h3>
      <div className="console">
        <div ref={pane} className="output" role="log" aria-label="Command history" tabIndex={0}>
          {log.map((cmd, i) => (
            <div key={i}>
              <b>$ {cmd}</b>
              <div>{response(cmd)}</div>
            </div>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
        >
          <Prompt size={18} />
          <input
            ref={field}
            aria-label="Portfolio command"
            placeholder="Type a command"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            value={input}
            maxLength={80}
            onChange={(e) => {
              set(e.target.value);
              recall(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                e.preventDefault();
                const next = Math.min(log.length, Math.max(0, offset + (e.key === "ArrowUp" ? 1 : -1)));
                recall(next);
                set(log[log.length - next] ?? "");
              }
            }}
          />
          <button type="submit">Enter</button>
        </form>
      </div>
      <div className="quick">
        {actions.map((cmd) => (
          <button key={cmd} onClick={() => send(cmd)}>
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}
export function Lab() {
  return (
    <div className="lab">
      <Sort />
      <Terminal />
    </div>
  );
}
