import Image from "next/image";
import type { ReactNode } from "react";
import { BoardSlides } from "@/components/board-slides";
import { CopyEmail } from "@/components/copy-email";
import { KafaAuthorHero } from "@/components/kafa-author-hero";
import { LiveProjectSlides } from "@/components/live-project-slides";
import { SocialRow } from "@/components/social-row";
import { certifications, internships, schools, skills, socials } from "@/lib/profile";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

const technologies = Array.from(new Set(projects.flatMap((project) => project.stack))).slice(0, 10);

function Panel({
  id,
  size = "",
  className = "",
  children,
}: {
  id?: string;
  size?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`panel ${size} ${className}`.trim()}>
      {children}
    </section>
  );
}

function Heading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
}) {
  return (
    <div className="panel-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="panel-title">{title}</h2>
      {description ? <p className="panel-lead">{description}</p> : null}
    </div>
  );
}

export default function HomePage() {
  return (
    <BoardSlides>
      <Panel id="beranda" className="hero-panel">
        <KafaAuthorHero />
      </Panel>

      <Panel id="tentang" size="panel-wide">
        <div className="panel-inner wide">
          <Heading
            eyebrow="01 — Tentang"
            title={<>Halo, aku <em>Kafa.</em></>}
            description="Aku web developer dan IT support. Aku bikin aplikasi, beresin masalah, dan nulis catatan biar gampang dipakai ulang."
          />

          <div className="about-grid about-grid-simple">
            <article className="about-block">
              <h3>Pendidikan</h3>
              {schools.map((school) => (
                <div className="about-education" key={school.name}>
                  <span className="institution-mark">
                    {school.logo ? (
                      <Image src={school.logo} alt="" fill sizes="48px" style={{ objectFit: "contain" }} unoptimized />
                    ) : (
                      school.mark
                    )}
                  </span>
                  <div>
                    <strong>{school.name}</strong>
                    <p>{school.detail}</p>
                    <small>{school.period}</small>
                  </div>
                </div>
              ))}
              <p className="about-note">Cari magang web development atau IT support. Kalau ada project menarik, aku siap ikut.</p>
            </article>

            <article className="about-block">
              <h3>Keahlian</h3>
              <ul className="about-bullets">
                {skills.slice(0, 6).map((skill) => (
                  <li key={skill.name}>{skill.name}</li>
                ))}
              </ul>
              <div className="chip-cloud chip-cloud-plain">
                {technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </article>

            <article className="about-block certificate-list">
              <h3>Sertifikat · {certifications.length}</h3>
              {certifications.map((certificate) => (
                <a
                  className="cert-row"
                  key={certificate.title}
                  href={certificate.image}
                  target="_blank"
                  rel="noreferrer"
                >
                  <strong>{certificate.title}</strong>
                  <small>{certificate.issuer}</small>
                  <span>↗</span>
                </a>
              ))}
            </article>
          </div>
        </div>
      </Panel>

      <Panel id="pengalaman" size="panel-wide">
        <div className="panel-inner wide">
          <Heading
            eyebrow="02 — Pengalaman"
            title={<>Dua pengalaman <em>magang.</em></>}
            description="Dua magang, dua situasi beda. Sertifikatnya bisa dibuka kok."
          />

          <div className="experience-grid experience-grid-simple">
            {internships.map((item, index) => (
              <article className="experience-card" key={item.place}>
                <div className="experience-top">
                  <span className="experience-mark">
                    {item.logo ? (
                      <Image src={item.logo} alt="" fill sizes="64px" style={{ objectFit: "contain" }} unoptimized />
                    ) : (
                      item.mark
                    )}
                  </span>
                  <div>
                    <p className="mono-label">{item.detail}</p>
                    <h3>{item.place}</h3>
                    <span className="experience-period">{item.period}</span>
                  </div>
                </div>

                <p className="experience-summary">
                  {index === 0
                    ? "Jagain perangkat, jaringan, instalasi software, dan bantu pengguna yang lagi kesulitan."
                    : "Cek komponen di bengkel, lalu catat hasilnya supaya rapi."}
                </p>

                {item.certificate ? (
                  <a className="experience-cert-link" href={item.certificate} target="_blank" rel="noreferrer">
                    Lihat sertifikat ↗
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </Panel>

      <Panel id="kerja" size="panel-xwide">
        <div className="panel-inner extra-wide">
          <Heading
            eyebrow="03 — Karya"
            title={<>Empat aplikasi yang <em>bisa dibuka.</em></>}
            description="Empat aplikasi yang masih live. Slide-nya jalan sendiri, tapi bisa juga dipilih manual."
          />
          <LiveProjectSlides />
        </div>
      </Panel>

      <Panel id="arsip" size="panel-wide">
        <div className="panel-inner wide">
          <Heading
            eyebrow="04 — Arsip"
            title={<>Sembilan repo <em>GitHub.</em></>}
            description="Empat di antaranya bisa dibuka langsung. Sisanya tetap kusimpan sebagai catatan kerja."
          />

          <div className="project-index" role="table" aria-label="Daftar proyek">
            <div className="project-index-head" role="row">
              <span>#</span>
              <span>Proyek</span>
              <span>Jenis</span>
              <span>Status</span>
              <span>Link</span>
            </div>
            {projects.map((project, index) => (
              <div className="project-index-row" role="row" key={project.slug}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{project.name}</strong>
                <span>{project.category}</span>
                <span className={project.live ? "status-live" : "status-repo"}>
                  {project.live ? "Live" : "Repo"}
                </span>
                <span className="project-index-links">
                  {project.live ? <a href={project.live} target="_blank" rel="noreferrer">Aplikasi ↗</a> : null}
                  <a href={project.repo} target="_blank" rel="noreferrer">GitHub ↗</a>
                  <a href={`/proyek/${project.slug}`}>Catatan →</a>
                </span>
              </div>
            ))}
          </div>
        </div>
      </Panel>

      <Panel id="kontak">
        <div className="panel-inner contact-inner">
          <div className="contact-main">
            <p className="eyebrow">05 — Kontak</p>
            <h2 className="contact-title">
              Mau kerja <em>bareng?</em>
            </h2>
            <p className="contact-lead">
              Cari magang web development atau IT support. Kirim email aja, atau lewat LinkedIn dan GitHub.
            </p>
            <SocialRow />
          </div>

          <div className="contact-info">
            <p className="mono-label">Kontak</p>
            <a className="contact-line" href={`mailto:${site.email}`}>{site.email} ↗</a>
            {socials.map((item) => (
              <a className="contact-line" key={item.kind} href={item.href} target="_blank" rel="noreferrer">
                {item.label} — {item.handle} ↗
              </a>
            ))}
            <CopyEmail />
          </div>
        </div>
      </Panel>
    </BoardSlides>
  );
}
