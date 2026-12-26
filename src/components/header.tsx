"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Sun, Moon, Command, Menu, X, ArrowUpRight } from "lucide-react";
import { featuredProjects, profile } from "@/data/portfolio";
const links = [
  ["Projects", "systems"],
  ["About", "about"],
  ["Lab", "lab"],
  ["Contact", "contact"],
];
const commands = [
  ["Home", "/"],
  ...links.map(([label, id]) => [label, "/#" + id]),
  ["Experience", "/#experience"],
  ["Skills & coursework", "/#capabilities"],
  ["Project index", "/#archive"],
  ["GitHub activity", "/#activity"],
  ["Terminal", "/#terminal"],
  ["Sorting visualizer", "/#sort"],
  ["Résumé", "/resume"],
  ["Download résumé", "/Darun-Ramalingam.pdf"],
  ...featuredProjects.map((p) => [p.title, "/projects/" + p.slug]),
  ["GitHub", profile.github],
  ["LinkedIn", profile.linkedin],
  ["Email Darun", "mailto:" + profile.email],
];
export function Header() {
  const ref = useRef<HTMLDialogElement>(null);
  const [visited, mountCommands] = useState(false);
  const [query, set] = useState("");
  const [index, select] = useState(0);
  const items = commands.filter(([name]) => name.toLowerCase().includes(query.trim().toLowerCase()));
  function open() {
    mountCommands(true);
    set("");
    select(0);
    ref.current?.showModal();
    ref.current?.querySelector(".results")?.scrollTo(0, 0);
    ref.current?.querySelector("input")?.focus();
  }
  function toggle() {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    try {
      localStorage.setItem("theme", root.dataset.theme);
    } catch {}
  }
  useEffect(() => {
    function keys(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (ref.current?.open) ref.current.close();
        else open();
      }
    }
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  }, []);
  return (
    <header className="top">
      <div className="wrap bar">
        <Link prefetch={false} className="logo" href="/" aria-label="Darun Ramalingam home">
          <svg viewBox="0 0 54 40" width="49" aria-hidden="true">
            <path
              fill="currentColor"
              fillRule="evenodd"
              d="M11 6H21Q36 6 31 21Q27 34 14 34H3ZM16 12L11 28H15Q22 28 25 20Q27 12 20 12ZM29 6H43Q54 6 50 17Q48 22 42 23L48 34H40L34 21L35 18H40Q43 18 44 15Q45 12 41 12H33Z"
            />
          </svg>
          <strong>Darun Prasath Ramalingam</strong>
        </Link>
        <nav aria-label="Main">
          {links.map(([name, id]) => (
            <a key={id} href={"/#" + id}>
              {name}
            </a>
          ))}
        </nav>
        <div className="tools">
          <button
            aria-label="Open command menu"
            aria-keyshortcuts="Control+k Meta+k"
            className="shortcut"
            onClick={open}
          >
            <Command size={15} />K
          </button>
          <button aria-label="Toggle light and dark theme" onClick={toggle}>
            <Sun className="sun" size={19} />
            <Moon className="moon" size={19} />
          </button>
          <button className="mobile" onClick={open} aria-label="Navigation menu">
            <Menu size={22} />
          </button>
        </div>
      </div>
      <dialog
        ref={ref}
        aria-label="Navigate portfolio"
        onClick={(e) => {
          if (e.target === ref.current) ref.current.close();
        }}
      >
        <div className="palette">
          <div className="search">
            <input
              aria-label="Search pages and projects"
              placeholder="Jump to a section or project…"
              value={query}
              onChange={(e) => {
                set(e.target.value);
                select(0);
                ref.current?.querySelector(".results")?.scrollTo(0, 0);
              }}
              onKeyDown={(e) => {
                if (!items.length) return;
                if (e.key === "Enter") {
                  document.getElementById("jump-" + index)?.click();
                }
                if (["ArrowUp", "ArrowDown"].includes(e.key)) {
                  e.preventDefault();
                  const n = (index + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
                  select(n);
                  document.getElementById("jump-" + n)?.scrollIntoView({ block: "nearest" });
                }
              }}
            />
            <button aria-label="Close menu" onClick={() => ref.current?.close()}>
              <X />
            </button>
          </div>
          <div className="results">
            {visited &&
              items.map(([name, url], i) => (
                <a
                  id={"jump-" + i}
                  key={name}
                  className={i === index ? "current" : ""}
                  href={url}
                  download={url.endsWith(".pdf") || undefined}
                  onClick={() => ref.current?.close()}
                >
                  {name}
                  <ArrowUpRight size={16} />
                </a>
              ))}
            {!items.length && <p>No matches. Try “Lab”.</p>}
          </div>
        </div>
      </dialog>
    </header>
  );
}
