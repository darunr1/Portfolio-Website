import "./site-shell.css";

import type { ReactNode } from "react";

import { profile } from "@/data/portfolio";

import { PortfolioMotion } from "./portfolio-motion";

import { SectionIndex } from "./section-index";
import { ThemeToggle } from "./theme-toggle";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <div className="site-shell">
        <PortfolioMotion />
        <aside className="site-rail">
          <div className="navigation-panel">
            <p className="navigation-panel__heading">On this page</p>
            <SectionIndex />
            <div className="navigation-progress" aria-hidden="true">
              <span className="navigation-progress__fill" />
            </div>
          </div>
        </aside>

        <header className="mobile-header">
          <div className="mobile-header__topline">
            <a className="mobile-identity" href="#index" aria-label="Back to portfolio index">
              <span aria-hidden="true">DP</span>
              <strong>{profile.name}</strong>
            </a>
            <ThemeToggle />
          </div>
          <SectionIndex compact />
        </header>

        <main id="main-content" className="reading-column" tabIndex={-1}>
          {children}
        </main>
      </div>
    </>
  );
}
