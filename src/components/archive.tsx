"use client";
import { useState, useEffect } from "react";
import { ArrowUpRight, Search, Plus } from "lucide-react";
import { archive } from "@/data/work";
export function Archive() {
  const [q, set] = useState("");
  useEffect(() => {
    function reveal() {
      if (location.hash === "#archive") {
        const d = document.querySelector<HTMLDetailsElement>("#archive");
        if (d) d.open = true;
      }
    }
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, []);
  const items = archive.filter((i) =>
    (i.name + " " + i.search + " " + i.description).toLowerCase().includes(q.trim().toLowerCase()),
  );
  return (
    <details className="archive" id="archive">
      <summary>
        Project index <small>{archive.length} repositories</small>
        <Plus />
      </summary>
      <div className="search">
        <Search size={20} />
        <input
          type="search"
          aria-label="Filter project index"
          placeholder="Find a project, language or tool"
          value={q}
          onChange={(e) => set(e.target.value)}
        />
      </div>
      {items.map((i) => (
        <a key={i.name} href={i.href}>
          <strong>{i.name}</strong>
          <span>{i.description}</span>
          <ArrowUpRight size={17} />
        </a>
      ))}
      {!items.length && <p>No matches. Try C, robotics or Python.</p>}
    </details>
  );
}
