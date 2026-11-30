import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { CopyEmail } from "@/components/copy-email";
import { IntroLoader } from "@/components/intro-loader";
import { LensToggle } from "@/components/lens-toggle";
import { MusicCard } from "@/components/music-card";
import { ProjectCard } from "@/components/project-card";
import { RecordTabs } from "@/components/record-tabs";
import { SectionHeading } from "@/components/section-heading";
import { SocialRow } from "@/components/social-row";
import { TypingLine } from "@/components/typing-line";
import { VisualGallery } from "@/components/visual-gallery";
import { profilePhoto } from "@/lib/media";
import { internships, schools, certifications, socials } from "@/lib/profile";
import { archiveProjects, projects, totalLiveProjects } from "@/lib/projects";
import { site } from "@/lib/site";

const facts = [
  { label: "Nama", value: site.name },
  { label: "Panggilan", value: site.shortName },
  { label: "Peran", value: site.role },
  { label: "Lokasi", value: site.location },
  { label: "Pendidikan", value: site.education },
  { label: "Fokus", value: site.focus },
  { label: "Bahasa", value: site.languages },
  { label: "Status", value: site.availability },
];

export default function HomePage() {
  return (
    <>
      <IntroLoader />

      <section className="hero" id="beranda" aria-labelledby="hero-title">
        <div className="shell hero-grid">
          <div className="hero-copy reveal">
            <p className="eyebrow hero-eyebrow">
              <span className="status-pulse" aria-hidden="true" />
              WEB DEVELOPMENT · IT SUPPORT
            </p>
            <h1 id="hero-title">
              Ide yang <span>jadi nyata.</span>
            </h1>
            <TypingLine />
            <p className="hero-description">
              Saya {site.name} ({site.shortName}), lulusan S1 Teknik Informatika Universitas Dian
              Nuswantoro. Saya sedang mencari kesempatan magang di bidang web development atau IT
              support dan terbuka untuk terus belajar.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href="#karya">
                Lihat proyek <span aria-hidden="true">↗</span>
              </Link>
              <Link className="button button-outline" href="#kontak">
                Hubungi aku <span aria-hidden="true">→</span>
              </Link>
            </div>
            <SocialRow />
          </div>

          <div className="hero-visual">
            <div className="portrait-halo" aria-hidden="true" />
            <div className="hero-portrait">
              <Image
                src={profilePhoto}
                alt={`Foto profil ${site.name}`}
                fill
                priority
                sizes="(max-width: 900px) 90vw, 38vw"
                style={{ objectFit: "cover", objectPosition: "center 20%" }}
              />
            </div>
            <div className="portrait-badge">
              <span>Saat ini</span>
              <strong>{site.availability}</strong>
              <small>{site.base}</small>
            </div>
            <span className="portrait-index" aria-hidden="true">
              01 / 09
            </span>
            <MusicCard />
          </div>
        </div>

        <div className="shell hero-bottom">
          <span>Scroll untuk melihat bukti</span>
          <span aria-hidden="true">↓</span>
        </div>
      </section>

      <section className="proof-strip" aria-label="Ringkasan profil">
        <div className="shell proof-grid">
          <div>
            <span className="stat-icon" aria-hidden="true">‹›</span>
            <strong>{projects.length}</strong>
            <span>repo GitHub publik</span>
          </div>
          <div>
            <span className="stat-icon" aria-hidden="true">↗</span>
            <strong>{totalLiveProjects}</strong>
            <span>aplikasi live</span>
          </div>
          <div>
            <span className="stat-icon" aria-hidden="true">♙</span>
            <strong>{certifications.length}</strong>
            <span>sertifikat dibagikan</span>
          </div>
          <div>
            <span className="stat-icon" aria-hidden="true">♜</span>
            <strong>{internships.length}</strong>
            <span>pengalaman magang</span>
          </div>
        </div>
      </section>

      <section className="section about-section" id="tentang" aria-labelledby="tentang-title">
        <div className="shell">
          <SectionHeading
            eyebrow="01 — Tentang saya"
            id="tentang-title"
            title={
              <>
                Halo, saya <em>{site.shortName}.</em>
              </>
            }
            description="Web developer dan IT support yang suka memecahkan masalah secara runtut, lalu menjelaskan solusinya dengan bahasa yang mudah dipahami."
          />

          <div className="about-grid">
            <div className="about-portrait">
              <div className="about-photo">
                <Image
                  src={profilePhoto}
                  alt={`Foto ${site.name} saat membangun proyek`}
                  fill
                  sizes="(max-width: 900px) 90vw, 32vw"
                  style={{ objectFit: "cover", objectPosition: "center 18%" }}
                />
              </div>
              <p className="about-quote">“{site.motto}”</p>
              <p className="about-location">
                <span aria-hidden="true" /> {site.location}
              </p>
            </div>

            <div className="about-content">
              <p className="about-lead">
                Saya {site.name}, biasa dipanggil {site.shortName}. Saya lulusan S1 Teknik
                Informatika Universitas Dian Nuswantoro Semarang dan sedang mencari kesempatan
                magang di bidang web development atau IT support.
              </p>
              <p className="about-lead">
                Saya belajar membangun aplikasi Android dengan Kotlin dan Java, serta website
                menggunakan Laravel, Bootstrap, PHP, JavaScript, HTML, CSS, SQL, dan Git. Skripsi
                saya adalah sistem pemantauan cold storage ikan berbasis IoT untuk memantau suhu
                dan kelembapan secara real-time, terhubung dengan aplikasi Android dan website
                untuk monitoring serta pengaturan sistem.
              </p>
              <p className="about-lead">
                Saya juga terbiasa menangani perangkat dan jaringan, instalasi software, serta
                membantu pengguna mengatasi kendala teknis. Saya senang belajar dan bekerja
                mandiri maupun dalam tim.
              </p>

              <dl className="fact-list">
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="education-block">
                <h3>Pendidikan</h3>
                <div className="education-list">
                  {schools.map((school) => (
                    <article className="education-card" key={school.name}>
                      <span className="institution-mark">
                        {school.logo ? (
                          <Image src={school.logo} alt="" fill sizes="44px" style={{ objectFit: "contain" }} unoptimized />
                        ) : (
                          <span>{school.mark}</span>
                        )}
                      </span>
                      <div>
                        <strong>{school.name}</strong>
                        <p>{school.detail}</p>
                        <small>{school.period}</small>
                      </div>
                    </article>
                  ))}
                </div>

                <div className="internship-peek">
                  <h3>Dua tempat magang</h3>
                  <p>
                    {internships[0].place} · {internships[0].period.split("·")[0].trim()} dan{" "}
                    {internships[1].place} · {internships[1].period}.
                  </p>
                  <Link href="#bukti">Lihat sertifikat dan detailnya ↗</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section work-section" id="karya" aria-labelledby="karya-title">
        <div className="shell">
          <SectionHeading
            eyebrow="02 — Karya pilihan"
            id="karya-title"
            title={
              <>
                Empat proyek GitHub yang <em>paling bisa aku pertanggungjawabkan.</em>
              </>
            }
            description="Diurutkan dari yang paling dekat dengan kebutuhan publik. Sisanya tetap ada di arsip, tidak saya sembunyikan."
          />
          <LensToggle />
        </div>
      </section>

      <section className="section gallery-section" id="galeri" aria-labelledby="galeri-title">
        <div className="shell">
          <SectionHeading
            eyebrow="03 — Bukti visual"
            id="galeri-title"
            title={
              <>
                Gambar aslinya, <em>ditampilkan semua.</em>
              </>
            }
            description="Foto pasar dan produk Harga Pasar, ilustrasi Saji, poster acara Ticketing, dan aset aplikasi lainnya semuanya diambil langsung dari repo GitHub. Pilih filter untuk melihat per proyek, atau klik gambar untuk memperbesar."
          />
          <VisualGallery />
        </div>
      </section>

      <section className="section record-section" id="bukti" aria-labelledby="bukti-title">
        <div className="shell">
          <SectionHeading
            eyebrow="04 — Catatan & bukti"
            id="bukti-title"
            title={
              <>
                Proyek lama, sertifikat, magang, <em>dan keahlian.</em>
              </>
            }
            description="Diambil dari portofolio sebelumnya di portokafa.netlify.app. Tautan sertifikat langsung membuka gambar asli; tidak ada dokumen yang saya reka."
          />
          <RecordTabs />
        </div>
      </section>

      <section className="section archive-section" id="arsip" aria-labelledby="arsip-title">
        <div className="shell">
          <SectionHeading
            eyebrow="05 — Arsip GitHub"
            id="arsip-title"
            title={
              <>
                Latihan dan karya yang <em>tetap aku simpan.</em>
              </>
            }
            description="Lima repo ini belum semuanya punya domain produksi. Tetap aku tampilkan karena proses belajarnya tidak aku buang."
          />
          <div className="archive-grid">
            {archiveProjects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} compact />
            ))}
          </div>
        </div>
      </section>

      <section className="section contact-section" id="kontak" aria-labelledby="kontak-title">
        <div className="shell contact-card">
          <div className="contact-copy">
            <p className="eyebrow">06 — Kontak</p>
            <h2 id="kontak-title">
              Kalau butuh orang yang <em>menyelesaikan sampai live,</em> aku siap ngobrol.
            </h2>
            <p>{site.availability}. Kirim email atau buka profil sosial untuk melihat jejak kerja lengkapnya.</p>
          </div>

          <div className="contact-actions">
            <a className="button button-primary" href={`mailto:${site.email}`}>
              Kirim email ↗
            </a>
            <a className="button button-outline" href={site.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
            <a className="button button-outline" href={site.instagram} target="_blank" rel="noreferrer">
              Instagram ↗
            </a>
            <a className="button button-outline" href={site.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <span className="contact-email" style={{ "--accent": "#3e86ff" } as CSSProperties}>
              {site.email}
            </span>
            <CopyEmail />
          </div>
        </div>

        <div className="shell contact-social-line">
          <span>Atau temukan aku di</span>
          {socials.map((item) => (
            <a key={item.kind} href={item.href} target="_blank" rel="noreferrer">
              {item.label} — {item.handle} ↗
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
