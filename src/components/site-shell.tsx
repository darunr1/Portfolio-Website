import "./site-shell.css";
import type { ReactNode } from "react";
import { PortfolioMotion } from "./portfolio-motion";
import { SectionIndex } from "./section-index";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="site-shell minimal-portfolio">
        <PortfolioMotion />
        <SectionIndex />
        <main id="main-content" className="reading-column" tabIndex={-1}>{children}</main>
      </div>
    </>
  );
}
