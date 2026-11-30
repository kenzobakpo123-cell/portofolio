"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/project-card";
import { featuredProjects, lensLabels, type LensKey } from "@/lib/projects";

const lenses: LensKey[] = ["hrd", "teknis", "produk"];

export function LensToggle() {
  const [active, setActive] = useState<LensKey>("hrd");

  return (
    <div className="lens-wrap">
      <div className="lens-bar">
        <span className="lens-label">Lihat dari sisi</span>
        <div className="lens-buttons" role="group" aria-label="Pilih sudut pandang">
          {lenses.map((lens) => (
            <button
              key={lens}
              type="button"
              className={lens === active ? "lens-button is-active" : "lens-button"}
              aria-pressed={lens === active}
              onClick={() => setActive(lens)}
            >
              {lensLabels[lens]}
            </button>
          ))}
        </div>
        <p className="lens-hint">Satu proyek, tiga cara membaca. Pilih yang paling relevan denganmu.</p>
      </div>

      <div className="case-grid">
        {featuredProjects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            index={index}
            lensNote={project.lenses[active]}
          />
        ))}
      </div>
    </div>
  );
}
