import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { isVector, liveShots, mediaForSlug, projectCovers } from "@/lib/media";
import { getProject, lensLabels, projects, type LensKey } from "@/lib/projects";
import { site } from "@/lib/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

const lensOrder: LensKey[] = ["hrd", "teknis", "produk"];

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Proyek tidak ditemukan" };

  const cover = projectCovers[project.slug];
  const ogImage = (cover && !isVector(cover) ? cover : liveShots[project.slug]) ?? "/opengraph-image";

  return {
    title: project.name,
    description: project.tagline,
    alternates: { canonical: `/proyek/${project.slug}` },
    openGraph: {
      title: `${project.name} — ${site.handle}`,
      description: project.tagline,
      url: `${site.url}/proyek/${project.slug}`,
      images: [{ url: ogImage, alt: `Aset visual ${project.name}` }],
    },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((item) => item.slug === project.slug);
  const previous = projects[index - 1];
  const next = projects[index + 1];
  const cover = projectCovers[project.slug];
  const gallery = mediaForSlug(project.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.tagline,
    url: `${site.url}/proyek/${project.slug}`,
    codeRepository: project.repo,
    author: { "@type": "Person", name: site.name, url: site.url },
    applicationCategory: project.category,
    programmingLanguage: project.stack,
    ...(project.live ? { sameAs: [project.live] } : {}),
  };

  return (
    <article className="case-page" style={{ "--accent": project.accent } as CSSProperties}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="shell">
        <Link className="back-link" href="/#arsip">
          ← Kembali ke arsip
        </Link>

        <header className="case-hero">
          <div className="case-hero-copy">
            <p className="eyebrow">
              Studi kasus · {project.category} · {project.updated}
            </p>
            <h1>{project.name}</h1>
            <p className="case-hero-tagline">{project.tagline}</p>
            <div className="case-hero-actions">
              {project.live ? (
                <a className="button button-dark" href={project.live} target="_blank" rel="noreferrer">
                  {project.liveLabel ?? "Buka aplikasi"} ↗
                </a>
              ) : null}
              <a className="button button-line" href={project.repo} target="_blank" rel="noreferrer">
                Lihat kode ↗
              </a>
            </div>

            <p className="case-hero-result">
              <span aria-hidden="true">✓</span>
              {project.result[0]}
            </p>

            <dl className="case-facts">
              <div>
                <dt>Status</dt>
                <dd>{project.live ? "Live" : "Repo"}</dd>
              </div>
              <div>
                <dt>Peran</dt>
                <dd>{project.role}</dd>
              </div>
              <div>
                <dt>Diperbarui</dt>
                <dd>{project.updated}</dd>
              </div>
            </dl>
          </div>

          <div className="case-hero-visual">
            {cover ? (
              <Image
                src={cover}
                alt={`Aset visual proyek ${project.name}`}
                fill
                priority
                sizes="(max-width: 900px) 100vw, 42vw"
                style={{ objectFit: "cover" }}
                unoptimized={isVector(cover)}
              />
            ) : (
              <span aria-hidden="true">{project.monogram}</span>
            )}
            <div className="case-hero-badge">{project.live ? "Live" : "Repo"}</div>
          </div>
        </header>

        <div className="case-metrics">
          {project.metrics.map((metric) => (
            <div key={metric.label}>
              <strong>{metric.value}</strong>
              <small>{metric.label}</small>
            </div>
          ))}
        </div>

        <div className="case-content">
          <section className="case-block case-lead">
            <p className="eyebrow">Masalah</p>
            <p>{project.problem}</p>
          </section>

          <section className="case-block">
            <p className="eyebrow">Peran saya</p>
            <h2>{project.role}</h2>
            <p className="muted">
              Yang saya kerjakan bukan hanya menulis kode, tetapi memastikan keputusannya masuk akal.
            </p>
          </section>

          <section className="case-block">
            <p className="eyebrow">Keputusan</p>
            <ul className="decision-list">
              {project.approach.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="case-block">
            <p className="eyebrow">Hasil</p>
            <ul className="result-list">
              {project.result.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>

        {gallery.length ? (
          <section className="case-gallery" aria-labelledby="case-gallery-title">
            <p className="eyebrow">Aset visual dari repo</p>
            <h2 id="case-gallery-title">Gambar yang benar-benar ada di proyek ini.</h2>
            <div className="case-gallery-grid">
              {gallery.map((item) => (
                <figure key={item.src}>
                  <div>
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 700px) 50vw, 25vw"
                      style={{ objectFit: "cover" }}
                      unoptimized={isVector(item.src)}
                    />
                  </div>
                  <figcaption>{item.label}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        ) : (
          <section className="case-gallery is-empty">
            <p className="eyebrow">Aset visual</p>
            <p>
              Repo ini tidak menyimpan gambar antarmuka. Bukti kerja proyek ini ada pada kode,
              README, dan struktur aplikasi yang bisa kamu buka lewat tautan repo.
            </p>
          </section>
        )}

        <section className="case-lenses" aria-labelledby="lens-title">
          <p className="eyebrow">Dibaca dari tiga sisi</p>
          <h2 id="lens-title">Satu proyek, tiga kepentingan.</h2>
          <div className="case-lens-grid">
            {lensOrder.map((lens) => (
              <div key={lens}>
                <h3>{lensLabels[lens]}</h3>
                <p>{project.lenses[lens]}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="case-stack" aria-labelledby="stack-title">
          <p className="eyebrow">Stack di repo ini</p>
          <h2 id="stack-title">Alat yang dipakai.</h2>
          <div className="stack-chips">
            {project.stack.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          {project.note ? <p className="case-note">Catatan: {project.note}</p> : null}
        </section>

        <nav className="case-nav" aria-label="Navigasi antar proyek">
          {previous ? (
            <Link href={`/proyek/${previous.slug}`}>
              <small>Proyek sebelumnya</small>
              <strong>← {previous.name}</strong>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={`/proyek/${next.slug}`}>
              <small>Proyek berikutnya</small>
              <strong>{next.name} →</strong>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </div>
    </article>
  );
}
