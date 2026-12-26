"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { navigation } from "@/data/portfolio";
import { ThemeToggle } from "./theme-toggle";

export function SectionIndex() {
  const panel = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState("index");
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActiveId(entry.target.id);
    }, { rootMargin: "-10% 0px -75% 0px" });
    for (const { id } of navigation) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);
  return <>
    <header className="portfolio-header">
      <a href="#index" className="portfolio-mark" aria-label="Darun Ramalingam, home">dr.</a>
      <nav className="desktop-nav" aria-label="Portfolio sections">
        {navigation.filter(n=>["experience","systems","contact"].includes(n.id)).map(({id,label}) =>
          <a key={id} href={`#${id}`} aria-current={activeId===id?"location":undefined}>{label}</a>)}
        <a href="/resume">Résumé</a>
      </nav>
      <div className="header-controls">
        <ThemeToggle />
        <button className="mobile-menu-trigger" type="button" popoverTarget="portfolio-index" aria-label="Open menu"><Menu size={20} /></button>
      </div>
    </header>
    <aside ref={panel} id="portfolio-index" popover="auto" className="index-panel" aria-label="Portfolio menu">
      <header><span>Portfolio</span><button type="button" popoverTarget="portfolio-index" popoverTargetAction="hide" aria-label="Close menu"><X size={18} /></button></header>
      <nav aria-label="All portfolio sections">
        {navigation.map(({id,label})=><a key={id} href={`#${id}`} aria-current={activeId===id?"location":undefined} onClick={()=>panel.current?.hidePopover()}>{label}</a>)}
        <a href="/resume">Résumé</a>
      </nav>
    </aside>
  </>;
}
