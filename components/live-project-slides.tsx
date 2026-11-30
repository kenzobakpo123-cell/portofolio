"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { useEffect, useState } from "react";
import { liveShots } from "@/lib/media";
import { featuredProjects } from "@/lib/projects";

const INTERVAL_MS = 6000;

const notes: Record<string, string> = {
  "harga-pasar": "Cek harga dulu sebelum belanja. Data resminya ada, warga juga bisa kirim harga terbaru.",
  saji: "Resep yang enak dipakai pas tangan lagi sibuk di dapur. Takaran ikut porsi, tanpa login.",
  kasirku: "Kasir, stok, dan member di satu dashboard. Cocok buat kedai yang mau rapi tanpa spreadsheet.",
  finwise: "Catatan uang harian yang gampang dipasang seperti aplikasi. Datanya tetap dijaga rapi.",
};

export function LiveProjectSlides() {
  const [index, setIndex] = useState(0);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (document.hidden) return;

    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setIndex((current) => (current + 1) % featuredProjects.length);
      }
    }, INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [cycle]);

  const go = (next: number) => {
    setIndex(((next % featuredProjects.length) + featuredProjects.length) % featuredProjects.length);
    setCycle((value) => value + 1);
  };

  const project = featuredProjects[index];
  const shot = liveShots[project.slug] ?? liveShots["harga-pasar"];
  const host = project.live ? new URL(project.live).host : "portofolio-kafa10.vercel.app";
  const number = (value: number) => String(value).padStart(2, "0");

  return (
    <div className="live-slides" style={{ "--accent": project.accent } as CSSProperties}>
      <article className="live-slide" key={project.slug} aria-live="polite">
        <div className="live-slide-copy">
          <p className="eyebrow">
            Aplikasi live · {number(index + 1)}/{number(featuredProjects.length)}
          </p>
          <h2>{project.name}</h2>
          <p className="live-slide-tagline">{notes[project.slug] ?? project.tagline}</p>

          <div className="live-slide-facts">
            {project.metrics.map((metric) => (
              <span key={metric.label}>
                <strong>{metric.value}</strong> {metric.label}
              </span>
            ))}
          </div>

          <div className="live-slide-links">
            <a className="live-primary" href={project.live} target="_blank" rel="noreferrer">
              Coba aplikasinya ↗
            </a>
            <a href={project.repo} target="_blank" rel="noreferrer">
              Lihat kode ↗
            </a>
            <a href={`/proyek/${project.slug}`}>Catatan kerja →</a>
          </div>
        </div>

        <div className="live-slide-visual">
          <div className="live-slide-window">
            <div className="live-window-bar" aria-hidden="true">
              <span className="live-window-dots">
                <i />
                <i />
                <i />
              </span>
              <span className="live-window-address">{host}</span>
            </div>
            <div className="live-window-view">
              <Image
                className="live-slide-shot"
                src={shot}
                alt={`Tampilan halaman depan ${project.name}`}
                fill
                sizes="(max-width: 900px) 100vw, 42vw"
                preload
              />
            </div>
          </div>
          <span className="live-slide-badge">
            <i /> Tampilan asli
          </span>
          <span className="live-slide-caption">{project.category}</span>
        </div>
      </article>

      <div className="live-slide-controls">
        <button type="button" onClick={() => go(index - 1)} aria-label="Proyek sebelumnya">
          ←
        </button>
        <div className="live-slide-dots" role="tablist" aria-label="Pilih aplikasi">
          {featuredProjects.map((item, i) => (
            <button
              key={item.slug}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Tampilkan ${item.name}`}
              className={i === index ? "is-active" : ""}
              onClick={() => go(i)}
            />
          ))}
        </div>
        <button type="button" onClick={() => go(index + 1)} aria-label="Proyek berikutnya">
          →
        </button>
        <span className="live-slide-count">
          {number(index + 1)}/{number(featuredProjects.length)}
        </span>
        <span className="live-slide-progress" aria-hidden="true">
          <span key={`${index}:${cycle}`} />
        </span>
      </div>
    </div>
  );
}
