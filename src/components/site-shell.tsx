import "./site-shell.css";
import type { ReactNode } from "react";
import { PortfolioMotion } from "./portfolio-motion";
import { ThemeToggle } from "./theme-toggle";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="site-shell minimal-portfolio">
        <PortfolioMotion />
        <header className="portfolio-header">
          <a className="portfolio-wordmark" href="#index" aria-label="Darun Ramalingam, home">darun<span aria-hidden="true">.</span></a>
          <nav aria-label="Main navigation">
            <a href="#systems">Work</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
            <a href="/resume">Resume ↗</a>
          </nav>
          <ThemeToggle />
          <div className="navigation-progress" aria-hidden="true"><span className="navigation-progress__fill" /></div>
        </header>
        <main id="main-content" className="reading-column" tabIndex={-1}>{children}</main>
      </div>
    </>
  );
}
