"use client";

import type { CSSProperties } from "react";
import { useEffect, useState } from "react";
import { featuredProjects } from "@/lib/projects";

const INTERVAL_MS = 6000;

export function LiveProjectSlides() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || document.hidden || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(
      () => setIndex((current) => (current + 1) % featuredProjects.length),
      INTERVAL_MS
    );

    return () => window.clearInterval(timer);
  }, [index, paused]);

  const project = featuredProjects[index];
  const go = (next: number) => {
    setIndex(((next % featuredProjects.length) + featuredProjects.length) % featuredProjects.length);
    setPaused(true);
  };

  return (
    <div className="live-slides" style={{ "--accent": project.accent } as CSSProperties}>
      <article className="live-slide" key={project.slug}>
        <div className="live-slide-copy">
          <p className="eyebrow">
            Aplikasi live · {String(index + 1).padStart(2, "0")}/{String(featuredProjects.length).padStart(2, "0")}
          </p>
          <h2>{project.name}</h2>
          <p className="live-slide-tagline">{project.tagline}</p>

          <div className="live-slide-facts">
            {project.metrics.map((metric) => (
              <span key={metric.label}>
                <strong>{metric.value}</strong> {metric.label}
              </span>
            ))}
          </div>

          <div className="live-slide-links">
            <a className="live-primary" href={project.live} target="_blank" rel="noreferrer">
              Buka aplikasi ↗
            </a>
            <a href={project.repo} target="_blank" rel="noreferrer">
              Kode GitHub ↗
            </a>
            <a href={`/proyek/${project.slug}`}>Catatan proyek →</a>
          </div>
        </div>

        <div className="live-slide-visual" aria-hidden="true">
          <span className="live-slide-monogram">{project.monogram}</span>
          <span className="live-slide-ring" />
          <span className="live-slide-caption">{project.category}</span>
        </div>
      </article>

      <div className="live-slide-controls">
        <button type="button" onClick={() => go(index - 1)} aria-label="Proyek sebelumnya">
          ←
        </button>
        <div className="live-slide-dots">
          {featuredProjects.map((item, i) => (
            <button
              key={item.slug}
              type="button"
              aria-label={`Tampilkan ${item.name}`}
              aria-current={i === index}
              className={i === index ? "is-active" : ""}
              onClick={() => go(i)}
            />
          ))}
        </div>
        <button type="button" onClick={() => go(index + 1)} aria-label="Proyek berikutnya">
          →
        </button>
        <button type="button" className="live-slide-play" onClick={() => setPaused(!paused)}>
          {paused ? "Putar" : "Jeda"}
        </button>
        <span className="live-slide-progress" aria-hidden="true">
          <span key={`${index}:${paused}`} style={{ animationPlayState: paused ? "paused" : "running" }} />
        </span>
      </div>
    </div>
  );
}
