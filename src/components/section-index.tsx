"use client";

import { ArrowUpRight, PanelLeftOpen, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { navigation } from "@/data/portfolio";
import { ThemeToggle } from "./theme-toggle";

export function SectionIndex() {
  const panel = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState("index");

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActiveId(entry.target.id);
      }
    }, { rootMargin: "-10% 0px -88% 0px" });
    for (const { id } of navigation) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="index-rail">
        <a href="#index" className="index-initials" aria-label="Darun Ramalingam, home">dr.</a>
        <button className="index-trigger" type="button" popoverTarget="portfolio-index">
          <PanelLeftOpen size={18} aria-hidden="true" /> Menu
        </button>
        <ThemeToggle />
      </div>
      <aside ref={panel} id="portfolio-index" popover="auto" className="index-panel" aria-label="Portfolio menu">
        <header>
          <span>Portfolio</span>
          <button type="button" popoverTarget="portfolio-index" popoverTargetAction="hide" aria-label="Close menu">
            <X size={18} aria-hidden="true" />
          </button>
        </header>
        <nav aria-label="Portfolio sections">
          {navigation.map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={activeId === id ? "location" : undefined}
              onClick={() => panel.current?.hidePopover()}>
              {label}
            </a>
          ))}
        </nav>
        <footer>
          <a href="/resume">Résumé <ArrowUpRight size={15} aria-hidden="true" /></a>
          <ThemeToggle />
        </footer>
      </aside>
    </>
  );
}
