"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { profile, featuredProjects } from "@/data/portfolio";
import { archive } from "@/data/work";
const saved = [
  ["AeroDock", "2026-12-25", "b8f0e79d2eaa069b58bf7013bd9f16efb51f63b7"],
  ["Ithaca", "2026-12-06", "9708be5b687af283be9953be817f8ff44717f647"],
  ["Sequence-Studio", "2026-12-06", "7827da99b04a386f7a5b6d5b9435f468a0e1e71d"],
  ["MarketIQ", "2026-11-23", "4075b517a746af4792f43f5bc4150368d14258e7"],
].map(([name, date, sha]) => ({ name, date, url: profile.github + "/" + name + "/commit/" + sha }));
const allowed = new Set([...archive.map((r) => r.href), ...featuredProjects.map((p) => p.repositoryUrl)]);
export function Activity() {
  const [feed, show] = useState(saved);
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      const timeout = setTimeout(() => controller.abort(), 4500);
      try {
        const res = await fetch(
          "https://api.github.com/users/darunr1/repos?sort=pushed&per_page=30&type=owner",
          { signal: controller.signal, credentials: "omit" },
        );
        if (!res.ok) return;
        const repos = await res.json();
        if (!Array.isArray(repos)) return;
        const rows = repos.flatMap((r) => {
          const url = profile.github + "/" + r?.name;
          if (!allowed.has(url) || !r.pushed_at || isNaN(Date.parse(r.pushed_at))) return [];
          return [{ name: r.name, date: new Date(r.pushed_at).toISOString().slice(0, 10), url }];
        });
        if (rows.length >= 4) show(rows.slice(0, 4));
      } catch {
        /* The checked-in commit links are also usable offline. */
      } finally {
        clearTimeout(timeout);
      }
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          void load();
        }
      },
      { rootMargin: "450px" },
    );
    if (panel.current) observer.observe(panel.current);
    return () => {
      observer.disconnect();
      controller.abort();
    };
  }, []);
  return (
    <div className="activity" id="activity" ref={panel}>
      <h3>GitHub activity</h3>
      <p>
        {feed === saved
          ? "Selected commits from my public projects"
          : "Latest pushes to public project repositories"}
      </p>
      {feed.map((row) => (
        <a key={row.name} href={row.url}>
          <strong>{row.name}</strong>
          <time dateTime={row.date}>{row.date}</time>
          <ArrowUpRight size={18} />
        </a>
      ))}
    </div>
  );
}
