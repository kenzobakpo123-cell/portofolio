import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { isVector, projectCovers } from "@/lib/media";
import type { Project } from "@/lib/projects";

type ProjectCardProps = {
  project: Project;
  index?: number;
  lensNote?: string;
  compact?: boolean;
};

function Visual({ project, compact = false }: { project: Project; compact?: boolean }) {
  const cover = projectCovers[project.slug];
  const className = compact ? "archive-visual" : "case-visual";

  if (!cover) {
    return (
      <div className={`${className} is-fallback`} aria-hidden="true">
        <span>{project.monogram}</span>
      </div>
    );
  }

  return (
    <div className={className}>
      <Image
        src={cover}
        alt={`Aset visual proyek ${project.name}`}
        fill
        sizes={compact ? "120px" : "(max-width: 1000px) 100vw, 50vw"}
        style={{ objectFit: "cover" }}
        unoptimized={isVector(cover)}
      />
    </div>
  );
}

export function ProjectCard({ project, index = 0, lensNote, compact = false }: ProjectCardProps) {
  if (compact) {
    return (
      <article className="archive-card" style={{ "--accent": project.accent } as CSSProperties}>
        <Visual project={project} compact />
        <div className="archive-body">
          <div className="archive-meta">
            <span>{project.category}</span>
            <span>{project.updated}</span>
          </div>
          <h3>{project.name}</h3>
          <p>{project.tagline}</p>
          <div className="mini-stack">
            {project.stack.slice(0, 4).map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <div className="archive-actions">
            <Link href={`/proyek/${project.slug}`}>Baca catatan</Link>
            <a href={project.repo} target="_blank" rel="noreferrer">
              Repo ↗
            </a>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="case-card" style={{ "--accent": project.accent } as CSSProperties}>
      <div className="case-media">
        <Visual project={project} />
        <div className="case-media-bar">
          <span>{String(index + 1).padStart(2, "0")}</span>
          <span>{project.category}</span>
        </div>
        <div className="case-media-foot">
          <span>{project.repoName}</span>
          <span>{project.updated}</span>
        </div>
      </div>

      <div className="case-body">
        <h3>{project.name}</h3>
        <p className="case-tagline">{project.tagline}</p>

        {lensNote ? (
          <p className="lens-note">
            <span>Catatan untuk pembaca</span>
            {lensNote}
          </p>
        ) : null}

        <div className="metric-row">
          {project.metrics.map((metric) => (
            <div key={metric.label}>
              <strong>{metric.value}</strong>
              <small>{metric.label}</small>
            </div>
          ))}
        </div>

        <div className="case-actions">
          <Link className="button button-dark" href={`/proyek/${project.slug}`}>
            Baca studi kasus
          </Link>
          {project.live ? (
            <a className="button button-line" href={project.live} target="_blank" rel="noreferrer">
              {project.liveLabel ?? "Buka aplikasi"} ↗
            </a>
          ) : null}
          <a className="text-link" href={project.repo} target="_blank" rel="noreferrer">
            Kode ↗
          </a>
        </div>
      </div>
    </article>
  );
}
