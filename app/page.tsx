import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { CopyEmail } from "@/components/copy-email";
import { KafaAuthorHero } from "@/components/kafa-author-hero";
import { PageMotion } from "@/components/page-motion";
import { ProjectGallery } from "@/components/project-gallery";
import { SocialRow } from "@/components/social-row";
import { liveShots, profilePhoto } from "@/lib/media";
import { certifications, internships, schools, skills, socials } from "@/lib/profile";
import { featuredProjects, projects, type Project } from "@/lib/projects";
import { site } from "@/lib/site";

const technologies = Array.from(new Set(featuredProjects.flatMap((project) => project.stack))).slice(0, 10);

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Semarang",
    addressRegion: "Jawa Tengah",
    addressCountry: "ID",
  },
  sameAs: [site.github, site.linkedin, site.instagram],
  knowsAbout: technologies,
};

// Warm accents keep the live-app cards in the same family as the hero and the sections.
const appAccents = ["#ff9f80", "#d9a441", "#caba50", "#e3c98a"];

const marqueeItems = [
  "Web development",
  "IT support",
  "Next.js",
  "Flask",
  "Semarang",
  "Terbuka untuk kerja",
];

function SectionHead({
  index,
  eyebrow,
  title,
  description,
  titleId,
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  titleId?: string;
}) {
  return (
    <header className="pro-head" data-reveal>
      <p className="eyebrow">
        <span className="pro-index">{index}</span>
        {eyebrow}
      </p>
      <h2 className="pro-title" id={titleId} data-split>
        {title}
      </h2>
      {description ? <p className="pro-lead">{description}</p> : null}
    </header>
  );
}

function LiveAppCard({ project, index }: { project: Project; index: number }) {
  const shot = liveShots[project.slug];
  const host = project.live ? new URL(project.live).host : "";

  return (
    <a
      className="bento-app"
      href={project.live}
      target="_blank"
      rel="noreferrer"
      data-reveal
      data-spot
      style={
        {
          "--app-accent": appAccents[index % appAccents.length],
          "--reveal-delay": `${index * 0.09}s`,
        } as CSSProperties
      }
    >
      <span className="bento-app-window">
        <span className="bento-app-bar" aria-hidden="true">
          <i />
          <i />
          <i />
          <span>{host}</span>
        </span>
        <span className="bento-app-shot">
          {shot ? (
            <Image
              src={shot}
              alt={`Tampilan halaman depan ${project.name}`}
              fill
              sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 32vw"
            />
          ) : null}
        </span>
      </span>

      <span className="bento-app-meta">
        <span className="bento-app-num">{String(index + 1).padStart(2, "0")}</span>
        <span className="bento-app-name">
          <strong>{project.name}</strong>
          <small>{project.category}</small>
        </span>
        <span className="bento-app-open" aria-hidden="true">
          ↗
        </span>
      </span>
    </a>
  );
}

export default function HomePage() {
  return (
    <div className="pro-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <PageMotion />

      <div id="beranda" className="pro-hero-wrap">
        <KafaAuthorHero />
      </div>

      <section
        id="bukti"
        className="pro-section pro-proof"
        aria-labelledby="proof-title"
      >
        <div className="shell">
          <header className="pro-head" data-reveal>
            <p className="eyebrow">
              <span className="pro-index">00</span>
              Bukti cepat
            </p>
            <h2 className="pro-title" id="proof-title" data-split>
              Empat aplikasi yang <em>bisa langsung dicoba.</em>
            </h2>
            <p className="pro-lead">
              Ini yang paling cepat dinilai: buka satu aplikasi, lihat alurnya, lalu cek kodenya. Semuanya masih live.
            </p>
          </header>

          <div className="bento">
            <div className="bento-apps">
              {featuredProjects.map((project, index) => (
                <LiveAppCard key={project.slug} project={project} index={index} />
              ))}
            </div>

            <aside className="bento-aside" aria-label="Ringkasan cepat" data-reveal style={{ "--reveal-delay": "0.18s" } as CSSProperties}>
              <article className="bento-card bento-status">
                <p className="mono-label">Status</p>
                <p className="bento-status-line">
                  <span className="bento-dot" aria-hidden="true" />
                  Terbuka untuk kerja
                </p>
                <p className="bento-status-copy">
                  Web development atau IT support. Aku siap belajar, ikut kerja tim, dan bantu sampai pekerjaannya jalan.
                </p>
                <a className="bento-link" href="#kontak">
                  Kenalan dulu →
                </a>
              </article>

              <article className="bento-card bento-stats" aria-label="Angka singkat">
                <div>
                  <strong data-count={featuredProjects.length} data-count-pad="2">
                    {String(featuredProjects.length).padStart(2, "0")}
                  </strong>
                  <small>aplikasi live</small>
                </div>
                <div>
                  <strong data-count={certifications.length} data-count-pad="2">
                    {String(certifications.length).padStart(2, "0")}
                  </strong>
                  <small>sertifikat</small>
                </div>
                <div>
                  <strong data-count={internships.length} data-count-pad="2">
                    {String(internships.length).padStart(2, "0")}
                  </strong>
                  <small>pengalaman</small>
                </div>
              </article>

              <article className="bento-card bento-note">
                <p className="mono-label">Sekilas</p>
                <p>
                  Mahasiswa Teknik Informatika UDINUS. Sudah magang di Akademi Kepolisian dan pernah praktik kerja di
                  bengkel. Terbiasa beresin masalah dari sisi teknis maupun pengguna.
                </p>
                <a className="bento-link" href="#tentang">
                  Baca tentang →
                </a>
              </article>
            </aside>
          </div>
        </div>
      </section>

      <section
        id="galeri"
        className="pro-section pro-gallery"
        aria-labelledby="gallery-title"
      >
        <div className="shell">
          <SectionHead
            index="01"
            eyebrow="Galeri"
            titleId="gallery-title"
            title={
              <>
                Lihat <em>lebih dekat.</em>
              </>
            }
            description="Objek tiga dimensi ini bisa diputar. Di sebelahnya ada potongan aset asli dari aplikasi dan riset yang kubuat: tangkapan layar, foto lapangan, sampai ilustrasi."
          />
          <ProjectGallery />
        </div>
      </section>

      <section
        id="tentang"
        className="pro-section pro-about"
        aria-labelledby="about-title"
      >
        <div className="shell">
          <SectionHead
            index="02"
            eyebrow="Tentang"
            titleId="about-title"
            title={
              <>
                Halo, aku <em>Kafa.</em>
              </>
            }
            description="Aku web developer dan IT support. Aku bikin aplikasi, beresin masalah, dan nulis catatan biar gampang dipakai ulang."
          />

          <div className="about-layout">
            <aside
              className="about-portrait"
              aria-label="Foto profil"
              data-reveal
              style={{ "--reveal-delay": "0.06s" } as CSSProperties}
            >
              <div className="about-portrait-frame">
                <span className="about-portrait-glow" aria-hidden="true" />
                <Image
                  src={profilePhoto}
                  alt={`Foto ${site.name}`}
                  fill
                  sizes="(max-width: 900px) 80vw, 420px"
                  style={{ objectFit: "contain", objectPosition: "bottom center" }}
                />
                <span className="about-portrait-tag">
                  <i aria-hidden="true" /> Open to work
                </span>
              </div>
              <p className="about-portrait-note">{site.base} · Siap belajar dan kerja tim.</p>

              <blockquote className="about-quote">
                <span aria-hidden="true">“</span>
                {site.motto}
              </blockquote>
            </aside>

            <div className="about-body" data-reveal style={{ "--reveal-delay": "0.14s" } as CSSProperties}>
              <p className="about-lead">
                Aku <strong>Muhammad Noer Kafabik</strong>, web developer dan IT support dari Semarang. Aku suka bikin
                aplikasi yang langsung bisa dipakai: empat di antaranya masih live dan bisa kamu coba.
              </p>
              <p className="about-lead about-lead-small">
                Selain ngoding, aku terbiasa beresin perangkat, jaringan, dan bantu pengguna yang lagi kesulitan. Buatku,
                kerja rapi itu bukan cuma soal kode, tapi juga soal orang yang memakainya.
              </p>

              <div className="about-facts">
                <div>
                  <span className="mono-label">Lokasi</span>
                  <strong>Semarang</strong>
                  <small>Jawa Tengah</small>
                </div>
                <div>
                  <span className="mono-label">Fokus</span>
                  <strong>Web & IT</strong>
                  <small>Next.js · Flask · support</small>
                </div>
                <div>
                  <span className="mono-label">Sekarang</span>
                  <strong>Cari kerja</strong>
                  <small>Full-time / kontrak</small>
                </div>
              </div>

              <div className="about-stack">
                <p className="mono-label">Teknologi yang sering kupakai</p>
                <div className="chip-cloud chip-cloud-plain">
                  {technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </div>

              <div className="about-cards">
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
                  <p className="about-note">Cari kerja web development atau IT support. Kalau ada project menarik, aku siap ikut.</p>
                </article>

                <article className="about-block">
                  <h3>Keahlian</h3>
                  <ul className="about-bullets">
                    {skills.slice(0, 6).map((skill) => (
                      <li key={skill.name}>{skill.name}</li>
                    ))}
                  </ul>
                </article>
              </div>

              <article className="about-block certificate-panel">
                <h3>Sertifikat · {certifications.length}</h3>
                <div className="certificate-grid">
                  {certifications.map((certificate, index) => (
                    <a
                      className="cert-row"
                      key={certificate.title}
                      href={certificate.image}
                      target="_blank"
                      rel="noreferrer"
                      style={{ "--row": index } as CSSProperties}
                    >
                      <strong>{certificate.title}</strong>
                      <small>{certificate.issuer}</small>
                      <span>↗</span>
                    </a>
                  ))}
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section
        id="pengalaman"
        className="pro-section pro-experience"
        aria-labelledby="experience-title"
      >
        <div className="shell">
          <header className="pro-head" data-reveal>
            <p className="eyebrow">
              <span className="pro-index">03</span>
              Pengalaman
            </p>
            <h2 className="pro-title" id="experience-title" data-split>
              Dua pengalaman <em>magang.</em>
            </h2>
            <p className="pro-lead">Dua magang, dua situasi beda. Sekarang aku cari posisi penuh waktu; sertifikatnya bisa dibuka kok.</p>
          </header>

          <div className="experience-grid experience-grid-simple">
            {internships.map((item, index) => (
              <article
                className="experience-card"
                key={item.place}
                data-reveal
                style={{ "--reveal-delay": `${index * 0.11}s` } as CSSProperties}
              >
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
      </section>

      <section
        id="arsip"
        className="pro-section pro-archive"
        aria-labelledby="archive-title"
      >
        <div className="shell">
          <header className="pro-head" data-reveal>
            <p className="eyebrow">
              <span className="pro-index">04</span>
              Arsip
            </p>
            <h2 className="pro-title" id="archive-title" data-split>
              Semua repo <em>GitHub.</em>
            </h2>
            <p className="pro-lead">Empat di antaranya bisa dibuka langsung. Sisanya tetap kusimpan sebagai catatan kerja.</p>
          </header>

          <div
            className="project-index"
            role="table"
            aria-label="Daftar proyek"
            data-reveal
            style={{ "--reveal-delay": "0.1s" } as CSSProperties}
          >
            <div className="project-index-head" role="row">
              <span>#</span>
              <span>Proyek</span>
              <span>Jenis</span>
              <span>Status</span>
              <span>Link</span>
            </div>
            {projects.map((project, index) => (
              <div
                className="project-index-row"
                role="row"
                key={project.slug}
                style={{ "--row": index } as CSSProperties}
              >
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
      </section>

      <section
        id="kontak"
        className="pro-section pro-contact"
        aria-labelledby="contact-title"
      >
        <div className="shell">
          <div className="contact-inner pro-contact-inner">
            <div className="contact-main" data-reveal>
              <p className="eyebrow">
                <span className="pro-index">05</span>
                Kontak
              </p>
              <h2 className="contact-title" id="contact-title" data-split>
                Mau kerja <em>bareng?</em>
              </h2>
              <p className="contact-lead">
                Cari kerja web development atau IT support. Kirim email aja, atau lewat LinkedIn dan GitHub.
              </p>
              <SocialRow />
            </div>

            <div className="contact-info" data-reveal style={{ "--reveal-delay": "0.12s" } as CSSProperties}>
              <p className="mono-label">Kontak</p>
              <a className="contact-line" href={`mailto:${site.email}`}>
                {site.email} ↗
              </a>
              {socials.map((item) => (
                <a className="contact-line" key={item.kind} href={item.href} target="_blank" rel="noreferrer">
                  {item.label} — {item.handle} ↗
                </a>
              ))}
              <Link className="contact-line" href="/cv">
                CV — English, PDF ↓
              </Link>
              <CopyEmail />
            </div>
          </div>

          <div className="pro-marquee" aria-hidden="true">
            <div className="pro-marquee-track">
              {[0, 1].map((copy) => (
                <div className="pro-marquee-group" key={copy}>
                  {marqueeItems.map((item) => (
                    <span key={item}>
                      {item}
                      <i aria-hidden="true">✦</i>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <footer className="pro-footer">
            <span>
              © {new Date().getFullYear()} {site.shortName} · Dibuat dengan rasa ingin tahu.
            </span>
            <Link href="/cv">CV — English ↓</Link>
            <a href="#beranda">Kembali ke atas ↑</a>
          </footer>
        </div>
      </section>
    </div>
  );
}
