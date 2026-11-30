"use client";

import { useEffect } from "react";

export function PortfolioMotion() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Set<Animation>();
    let observer: IntersectionObserver | undefined;
    let frame = 0;
    let mutations: MutationObserver | undefined;
    const seen = new WeakSet<Element>();
    const progress = document.querySelector<HTMLElement>(".navigation-progress__fill");

    const updateProgress = () => {
      frame = 0;
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      const amount = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 1;
      if (progress) progress.style.transform = `scaleX(${amount})`;
    };
    const scheduleProgress = () => {
      if (!frame) frame = requestAnimationFrame(updateProgress);
    };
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
            [{ opacity: .15, transform: "translateY(28px)" }, { opacity: 1, transform: "translateY(0)" }],
            { duration: 650, delay: Math.min(index * 65, 195), easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" },
          );
          animations.add(animation);
          animation.onfinish = () => { animations.delete(animation); };
        });
      }, { threshold: .08 });
      const observeNewElements = () => {
        document.querySelectorAll(".snapshot-stat, .section-heading, .portfolio-project-grid > li, .experience-entry, .capability-row, .foundation-primary, .credential-record, .hackuta-award, .work-note, .contact-copy, .contact-links a, .eng-demo").forEach((element) => {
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
    updateProgress();
    preference.addEventListener("change", configureMotion);
    window.addEventListener("scroll", scheduleProgress, { passive: true });
    window.addEventListener("resize", scheduleProgress);
    return () => {
      observer?.disconnect();
      mutations?.disconnect();
      animations.forEach((animation) => animation.cancel());
      cancelAnimationFrame(frame);
      preference.removeEventListener("change", configureMotion);
      window.removeEventListener("scroll", scheduleProgress);
      window.removeEventListener("resize", scheduleProgress);
    };
  }, []);
  return null;
}
