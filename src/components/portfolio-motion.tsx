"use client";

import { useEffect } from "react";

export function PortfolioMotion() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Set<Animation>();
    let observer: IntersectionObserver | undefined;
    let frame = 0;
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
      animations.forEach((animation) => animation.cancel());
      animations.clear();
      if (preference.matches || !("IntersectionObserver" in window)) return;

      observer = new IntersectionObserver((entries) => {
        const entering = entries.filter((entry) => entry.isIntersecting);
        entering.forEach((entry, index) => {
          observer?.unobserve(entry.target);
          const animation = entry.target.animate(
            [{ opacity: .2, transform: "translateY(20px)" }, { opacity: 1, transform: "translateY(0)" }],
            { duration: 650, delay: Math.min(index * 65, 195), easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" },
          );
          animations.add(animation);
          animation.onfinish = () => { animations.delete(animation); };
        });
      }, { threshold: .08 });
      document.querySelectorAll(".snapshot-stat, .engineering-snapshot__heading, .section-heading, .portfolio-project-grid > li, .experience-entry, .capability-row, .foundation-primary, .hackuta-award, .now-panel").forEach((element) => observer?.observe(element));
    };
    configureMotion();
    updateProgress();
    preference.addEventListener("change", configureMotion);
    window.addEventListener("scroll", scheduleProgress, { passive: true });
    window.addEventListener("resize", scheduleProgress);
    return () => {
      observer?.disconnect();
      animations.forEach((animation) => animation.cancel());
      cancelAnimationFrame(frame);
      preference.removeEventListener("change", configureMotion);
      window.removeEventListener("scroll", scheduleProgress);
      window.removeEventListener("resize", scheduleProgress);
    };
  }, []);
  return null;
}
