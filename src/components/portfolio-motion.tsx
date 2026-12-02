"use client";

import { useEffect } from "react";

export function PortfolioMotion() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Set<Animation>();
    let observer: IntersectionObserver | undefined;
    let mutations: MutationObserver | undefined;
    const seen = new WeakSet<Element>();
    const configureMotion = () => {
      observer?.disconnect();
      mutations?.disconnect();
      animations.forEach((animation) => animation.cancel());
      animations.clear();
      if (preference.matches || !("IntersectionObserver" in window)) return;

      observer = new IntersectionObserver((entries) => {
        const entering = entries.filter((entry) => entry.isIntersecting);
        entering.forEach((entry, index) => {
          observer?.unobserve(entry.target);
          seen.add(entry.target);
          const animation = entry.target.animate(
            [{ opacity: .15, transform: "translateY(14px)" }, { opacity: 1, transform: "translateY(0)" }],
            { duration: 480, delay: Math.min(index * 65, 195), easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" },
          );
          animations.add(animation);
          animation.onfinish = () => { animations.delete(animation); };
        });
      }, { threshold: .08 });
      const observeNewElements = () => {
        document.querySelectorAll(".snapshot-stat, .section-heading, .portfolio-project-grid > li, .role-record, .capability-row, .foundation-primary, .credential-record, .hackuta-award, .contact-copy, .contact-links a, .eng-demo").forEach((element) => {
          if (!seen.has(element)) observer?.observe(element);
        });
      };
      observeNewElements();
      // Filters and demo tabs insert new elements after the initial render.
      mutations = new MutationObserver(observeNewElements);
      const main = document.getElementById("main-content");
      if (main) mutations.observe(main, { childList: true, subtree: true });
    };
    configureMotion();
    preference.addEventListener("change", configureMotion);
    return () => {
      observer?.disconnect();
      mutations?.disconnect();
      animations.forEach((animation) => animation.cancel());
      preference.removeEventListener("change", configureMotion);
    };
  }, []);
  return null;
}
