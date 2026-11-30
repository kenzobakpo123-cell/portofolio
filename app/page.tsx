import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { CopyEmail } from "@/components/copy-email";
import { ProjectCard } from "@/components/project-card";
import { SocialRow } from "@/components/social-row";
import { VisualGallery } from "@/components/visual-gallery";
import { isVector, mediaForSlug, profilePhoto, projectCovers } from "@/lib/media";
import {
  certifications,
  internships,
  languageSkills,
  legacyProjects,
  schools,
  skills,
  socials,
} from "@/lib/profile";
import { archiveProjects, featuredProjects, projects, totalLiveProjects } from "@/lib/projects";
import { site } from "@/lib/site";

const technologies = Array.from(new Set(projects.flatMap((project) => project.stack))).slice(0, 24);

function Panel({ id, size = "", children }: { id?: string; size?: string; children: ReactNode }) {
  return (
    <section id={id} className={`panel ${size}`.trim()}>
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

function CasePanel({ project, index }: { project: (typeof featuredProjects)[number]; index: number }) {
  const cover = projectCovers[project.slug];
  const docs = mediaForSlug(project.slug).slice(0, 4);

  return (
    <Panel id={index === 0 ? "kerja" : undefined} size="panel-wide">
      <div
        className="panel-inner wide project-panel"
        style={{ "--accent": project.accent } as CSSProperties}
      >
        <div className="project-panel-bar">
          <p className="eyebrow">
            03 — Selected Project · {String(index + 1).padStart(2, "0")}
          </p>
          <span>{project.category} · {project.updated}</span>
        </div>

        <div className="project-panel-head">
          <div>
            <h2 className="project-panel-title">{project.name}</h2>
            <p className="project-panel-subtitle">Judul : {project.tagline}</p>
          </div>
          <div className="project-panel-cover">
            {cover ? (
              <Image
                src={cover}
                alt={`Aset visual ${project.name}`}
                fill
                sizes="(max-width: 900px) 90vw, 320px"
                style={{ objectFit: "cover" }}
                unoptimized={isVector(cover)}
              />
            ) : (
              <span>{project.monogram}</span>
            )}
          </div>
        </div>

        <div className="project-panel-grid">
          <div className="project-column">
            <h3>Ruang Lingkup</h3>
            <ul className="project-list">
              {project.approach.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3>Sumber &amp; Data</h3>
            <div className="project-facts">
              <span>{project.role}</span>
              {project.metrics.map((metric) => (
                <span key={metric.label}>
                  <strong>{metric.value}</strong> {metric.label}
                </span>
              ))}
            </div>
          </div>

          <div className="project-column">
            <h3>Hasil &amp; Dampak</h3>
            <ul className="project-list is-result">
              {project.result.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3>Dokumentasi</h3>
            {docs.length > 0 ? (
              <div className="project-docs">
                {docs.map((item) => (
                  <div className="project-doc" key={item.src}>
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="160px"
                      style={{ objectFit: "cover" }}
                      unoptimized={isVector(item.src)}
                    />
                    <small>{item.label}</small>
                  </div>
                ))}
              </div>
            ) : (
              <p className="project-empty">Dokumentasi visual dibahas di halaman catatan proyek.</p>
            )}
          </div>
        </div>

        <div className="project-panel-links">
          <a href={project.repo} target="_blank" rel="noreferrer">Kode GitHub ↗</a>
          {project.live ? (
            <a href={project.live} target="_blank" rel="noreferrer">{project.liveLabel} ↗</a>
          ) : null}
          <Link href={`/proyek/${project.slug}`}>Catatan lengkap →</Link>
        </div>
      </div>
    </Panel>
  );
}

export default function HomePage() {
  return (
    <div className="board">
      <Panel id="beranda">
        <div className="panel-inner hero-inner">
          <h1 className="hero-creative">
            Creative<span>.</span>
          </h1>
          <div className="hero-wordmark">PORTOFOLIO</div>

          <div className="hero-profile">
            <div className="hero-photo">
              <Image
                src={profilePhoto}
                alt={`Foto profil ${site.name}`}
                fill
                priority
                sizes="(max-width: 900px) 60vw, 260px"
                style={{ objectFit: "cover", objectPosition: "center 16%" }}
              />
            </div>
            <div>
              <p className="mono-label">Profil · 2026</p>
              <h2>{site.name}</h2>
              <p className="hero-role">{site.role}</p>
              <p className="hero-school">
                S1 Teknik Informatika
                <br />
                Universitas Dian Nuswantoro
              </p>
              <p className="hero-note">“{site.motto}”</p>
            </div>
          </div>

          <div className="hero-bottom">
            <p className="hero-tagline">{site.availability}.</p>
            <SocialRow />
          </div>
        </div>
      </Panel>

      <Panel id="tentang" size="panel-wide">
        <div className="panel-inner wide">
          <Heading
            eyebrow="01 — About Me"
            title={<>Halo, aku <em>Kafa.</em></>}
            description="Web developer dan IT support yang suka memecahkan masalah secara runtut, lalu menjelaskan solusinya dengan bahasa yang mudah dipahami."
          />

          <div className="about-grid">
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
            </article>

            <article className="about-block">
              <h3>Core Competencies</h3>
              <ul className="about-bullets">
                {skills.slice(0, 4).map((skill) => (
                  <li key={skill.name}>{skill.name} — {skill.note}</li>
                ))}
              </ul>
            </article>

            <article className="about-block">
              <h3>Teknologi &amp; Alat</h3>
              <div className="chip-cloud chip-cloud-plain">
                {technologies.slice(0, 14).map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </article>

            <article className="about-card">
              <div className="about-card-photo">
                <Image
                  src={profilePhoto}
                  alt={`Foto profil ${site.name}`}
                  fill
                  sizes="200px"
                  style={{ objectFit: "cover", objectPosition: "center 16%" }}
                />
              </div>
              <p className="mono-label">Curriculum vitae</p>
              <strong>{site.name}</strong>
              <p>{site.role}</p>
              <small>{site.education}</small>
              <div className="about-card-links">
                <a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
                <a href={site.github} target="_blank" rel="noreferrer">GitHub ↗</a>
              </div>
            </article>
          </div>
        </div>
      </Panel>

      <Panel id="pengalaman" size="panel-xwide">
        <div className="panel-inner extra-wide">
          <Heading
            eyebrow="02 — Proffesional Experience"
            title={<>Internship <em>Experience.</em></>}
            description="Dua pengalaman magang dari portofolio sebelumnya. Fokusnya pada dukungan teknis, perangkat, jaringan, dan dokumentasi kerja."
          />

          <div className="experience-grid">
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
                    <p className="mono-label">{String(index + 1).padStart(2, "0")} · {item.detail}</p>
                    <h3>{item.place}</h3>
                    <span className="experience-period">{item.period}</span>
                  </div>
                </div>

                <div className="experience-body">
                  <div>
                    <h4>Role Overview</h4>
                    <p>
                      {index === 0
                        ? "Berpartisipasi sebagai peserta magang dengan fokus pada penanganan perangkat, jaringan, instalasi software, dan bantuan teknis pengguna."
                        : "Praktik kerja industri di bidang teknik kendaraan ringan, termasuk pemeriksaan komponen dan pendokumentasian pekerjaan bengkel."}
                    </p>
                  </div>
                  <div>
                    <h4>Result &amp; Impact</h4>
                    <p>
                      {index === 0
                        ? "Sertifikat magang tersedia dan bisa dibuka langsung; pengalaman ini memperkuat sisi IT support dan kerja lapangan."
                        : "Sertifikat praktik kerja industri tersedia, melengkapi kompetensi otomotif Level II yang juga bersertifikat BNSP."}
                    </p>
                  </div>
                </div>

                {item.certificate ? (
                  <a className="experience-cert" href={item.certificate} target="_blank" rel="noreferrer">
                    <div className="experience-cert-image">
                      <Image
                        src={item.certificate}
                        alt={`Sertifikat ${item.place}`}
                        fill
                        sizes="420px"
                        style={{ objectFit: "cover", objectPosition: "center top" }}
                      />
                    </div>
                    <span>Lihat sertifikat ↗</span>
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </Panel>

      {featuredProjects.map((project, index) => (
        <CasePanel key={project.slug} project={project} index={index} />
      ))}

      <Panel id="arsip" size="panel-wide">
        <div className="panel-inner wide">
          <Heading
            eyebrow="03 — Selected Project · Arsip"
            title={<>Lima repo lain yang <em>tetap aku simpan.</em></>}
            description={`Belum semuanya punya domain produksi. Total ${projects.length} repo GitHub dan ${totalLiveProjects} aplikasi live tetap aku tampilkan, bukan aku sembunyikan.`}
          />

          <div className="archive-grid">
            {archiveProjects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} compact />
            ))}
          </div>

          <div className="gallery-head">
            <p className="eyebrow">Bukti visual</p>
            <h3>Gambar aslinya, ditampilkan semua.</h3>
            <p>
              Foto pasar, ilustrasi Saji, poster acara, dan aset aplikasi diambil langsung dari repo GitHub.
              Pilih filter untuk melihat per proyek, atau klik gambar untuk memperbesar.
            </p>
          </div>
          <VisualGallery />
        </div>
      </Panel>

      <Panel id="organisasi" size="panel-wide">
        <div className="panel-inner wide">
          <Heading
            eyebrow="04 — Organizational"
            title={<>Karya untuk <em>lembaga dan komunitas.</em></>}
            description="Bagian ini berisi proyek yang dibangun untuk kebutuhan lembaga atau komunitas. Ilustrasi pada kartu adalah konsep, bukan tangkapan layar."
          />

          <div className="org-grid">
            {legacyProjects.map((project) => (
              <article className="org-card" key={project.name}>
                <div className="org-visual">
                  <Image
                    src={project.image}
                    alt={`Ilustrasi konsep ${project.name}`}
                    fill
                    sizes="(max-width: 900px) 90vw, 420px"
                    style={{ objectFit: "cover" }}
                    unoptimized
                  />
                </div>
                <div className="org-body">
                  <p className="mono-label">{project.type}</p>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <small>{project.note}</small>
                  <a href={project.href} target="_blank" rel="noreferrer">{project.label} ↗</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Panel>

      <Panel id="prestasi" size="panel-wide">
        <div className="panel-inner wide">
          <Heading
            eyebrow="05 — Achievements"
            title={<>Sertifikat yang <em>bisa ditunjukkan.</em></>}
            description="Enam sertifikat dari portofolio sebelumnya. Tautan langsung membuka gambar asli; tidak ada dokumen yang saya reka."
          />

          <div className="certificate-grid">
            {certifications.map((certificate) => (
              <a
                className={`certificate-card tone-${certificate.tone}`}
                key={certificate.title}
                href={certificate.image}
                target="_blank"
                rel="noreferrer"
                aria-label={`Buka gambar ${certificate.title}`}
              >
                <div className="certificate-image">
                  <Image
                    src={certificate.image}
                    alt={certificate.alt}
                    fill
                    sizes="(max-width: 900px) 90vw, 380px"
                    style={{ objectFit: "cover", objectPosition: "center top" }}
                  />
                  <span className="certificate-zoom">Perbesar ↗</span>
                </div>
                <div className="certificate-copy">
                  <p className="mono-label">{certificate.issuer}</p>
                  <strong>{certificate.title}</strong>
                  <small>{certificate.date}</small>
                </div>
              </a>
            ))}
          </div>
        </div>
      </Panel>

      <Panel id="pelatihan" size="panel-wide">
        <div className="panel-inner wide">
          <Heading
            eyebrow="06 — Technical Training"
            title={<>Keahlian dan <em>alat yang dipakai.</em></>}
            description="Kompetensi tercantum di portofolio sebelumnya; teknologi diambil dari stack yang benar-benar ada di sembilan repo GitHub."
          />

          <div className="training-grid">
            <article className="training-card">
              <div className="training-card-image">
                <Image
                  src={certifications[0].image}
                  alt={certifications[0].alt}
                  fill
                  sizes="340px"
                  style={{ objectFit: "cover", objectPosition: "center top" }}
                />
              </div>
              <p className="mono-label">{certifications[0].issuer}</p>
              <h3>{certifications[0].title}</h3>
              <small>{certifications[0].date}</small>
            </article>

            <article className="training-card">
              <p className="mono-label">Core Competencies</p>
              <div className="skill-grid">
                {skills.map((skill) => (
                  <div className="skill-card" key={skill.name}>
                    <span>{skill.mark}</span>
                    <strong>{skill.name}</strong>
                    <small>{skill.note}</small>
                  </div>
                ))}
              </div>
            </article>

            <article className="training-card">
              <p className="mono-label">Bahasa</p>
              <div className="language-list">
                {languageSkills.map((language) => (
                  <div key={language.name}>
                    <h3>{language.name}</h3>
                    <p>{language.level}</p>
                  </div>
                ))}
              </div>
              <p className="mono-label">Teknologi di repo</p>
              <div className="chip-cloud chip-cloud-plain">
                {technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </article>
          </div>
        </div>
      </Panel>

      <Panel id="kontak">
        <div className="panel-inner contact-inner">
          <div className="contact-main">
            <p className="eyebrow">07 — Kontak</p>
            <h2 className="contact-title">
              Let&apos;s Work <em>Together!</em>
            </h2>
            <p className="contact-lead">{site.availability}. Kirim email atau buka profil sosial untuk melihat jejak kerja lengkapnya.</p>
            <SocialRow />
          </div>

          <div className="contact-info">
            <p className="mono-label">Contact Information :</p>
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

      <div className="scroll-hint" aria-hidden="true">
        Geser untuk menjelajah <span>→</span>
      </div>
    </div>
  );
}
