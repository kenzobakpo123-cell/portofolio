"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { liveShots } from "@/lib/media";
import { projects } from "@/lib/projects";

const SLIDE_MS = 7000;

const pad = (value: number) => String(value).padStart(2, "0");

export function ProjectRail() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);

  const goTo = useCallback((next: number) => {
    const track = trackRef.current;
    if (!track) return;

    const cards = Array.from(track.querySelectorAll<HTMLElement>(":scope > .rail-card"));
    if (!cards.length) return;

    const wrapped = next < 0 || next >= cards.length;
    const target = ((next % cards.length) + cards.length) % cards.length;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Wrapping from the last card back to the first snaps instead of gliding across the whole rail
    track.scrollTo({
      left: cards[target].offsetLeft,
      behavior: reduced || wrapped ? "auto" : "smooth",
    });
    setIndex(target);
  }, []);

  // Keeps the counter and dots in step with manual swipes and scrollbar drags
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let frame = 0;
    const sync = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const cards = Array.from(track.querySelectorAll<HTMLElement>(":scope > .rail-card"));
        if (!cards.length) return;

        let closest = 0;
        let shortest = Number.POSITIVE_INFINITY;
        cards.forEach((card, cardIndex) => {
          const distance = Math.abs(card.offsetLeft - track.scrollLeft);
          if (distance < shortest) {
            shortest = distance;
            closest = cardIndex;
          }
        });
        setIndex(closest);
      });
    };

    sync();
    track.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);

    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);

  // Scales each card by its distance from the active slide so the rail reads like a filmstrip
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cards = Array.from(track.querySelectorAll<HTMLElement>(":scope > .rail-card"));
    cards.forEach((card, cardIndex) => {
      const distance = Math.abs(cardIndex - index);
      const focus = distance === 0 ? 1 : distance === 1 ? 0.72 : 0.45;
      card.style.setProperty("--focus", focus.toFixed(3));
    });
  }, [index]);

  // Only advances while the rail is actually on screen, and never under reduced motion
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(track);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setTimeout(() => {
      if (!document.hidden) goTo(index + 1);
    }, SLIDE_MS);

    return () => window.clearTimeout(timer);
  }, [goTo, inView, index, paused]);

  return (
    <div className={`pro-rail${paused || !inView ? " is-paused" : ""}`}>
      <div
        ref={trackRef}
        className="pro-rail-track"
        role="region"
        aria-label="Daftar proyek"
        tabIndex={0}
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            goTo(index + 1);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            goTo(index - 1);
          }
        }}
      >
        {projects.map((project, cardIndex) => {
          const shot = liveShots[project.slug];

          return (
            <article
              className="rail-card"
              key={project.slug}
              data-spot
              style={{ "--rail-accent": project.accent } as CSSProperties}
            >
              <div className="rail-card-top">
                <span className="rail-index">{pad(cardIndex + 1)}</span>
                <span className={project.live ? "rail-status is-live" : "rail-status"}>
                  {project.live ? "Live" : "Repo"}
                </span>
              </div>

              <div className="rail-card-art">
                {shot ? (
                  <Image
                    src={shot}
                    alt={`Tampilan halaman depan ${project.name}`}
                    fill
                    sizes="(max-width: 700px) 86vw, 420px"
                  />
                ) : (
                  <span className="rail-monogram" aria-hidden="true">
                    {project.monogram}
                  </span>
                )}
                <span className="rail-card-glow" aria-hidden="true" />
              </div>

              <div className="rail-card-body">
                <p className="mono-label">{project.category}</p>
                <h3>{project.name}</h3>
                <p>{project.tagline}</p>

                <div className="rail-card-links">
                  {project.live ? (
                    <a href={project.live} target="_blank" rel="noreferrer">
                      Coba aplikasinya ↗
                    </a>
                  ) : null}
                  <a href={project.repo} target="_blank" rel="noreferrer">
                    GitHub ↗
                  </a>
                  <Link href={`/proyek/${project.slug}`}>Catatan kerja →</Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="rail-controls">
        <button type="button" onClick={() => goTo(index - 1)} aria-label="Proyek sebelumnya">
          ←
        </button>

        <div className="rail-dots" role="tablist" aria-label="Pilih proyek">
          {projects.map((project, dotIndex) => (
            <button
              key={project.slug}
              type="button"
              role="tab"
              aria-selected={dotIndex === index}
              aria-label={project.name}
              className={dotIndex === index ? "is-active" : ""}
              onClick={() => goTo(dotIndex)}
            />
          ))}
        </div>

        <button type="button" onClick={() => goTo(index + 1)} aria-label="Proyek berikutnya">
          →
        </button>

        <span className="rail-count">
          {pad(index + 1)}/{pad(projects.length)}
        </span>

        <span className="rail-progress" aria-hidden="true">
          <span key={index} />
        </span>
      </div>
    </div>
  );
}
