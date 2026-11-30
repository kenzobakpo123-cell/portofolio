import Image from "next/image";
import Link from "next/link";
import { CopyEmail } from "@/components/copy-email";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { SocialRow } from "@/components/social-row";
import { VisualGallery } from "@/components/visual-gallery";
import { profilePhoto } from "@/lib/media";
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

const profileFacts = [
  { label: "Nama", value: site.name },
  { label: "Panggilan", value: site.shortName },
  { label: "Peran", value: site.role },
  { label: "Lokasi", value: site.location },
  { label: "Pendidikan", value: "S1 Teknik Informatika · Universitas Dian Nuswantoro" },
  { label: "Status", value: site.availability },
];

const technologies = Array.from(new Set(projects.flatMap((project) => project.stack))).slice(0, 24);

export default function HomePage() {
  return (
    <>
      <section className="hero" id="beranda" aria-labelledby="hero-title">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">
              <span className="marker" aria-hidden="true" />
              Portofolio · {site.location}
            </p>

            <h1 className="hero-title" id="hero-title">
              <span className="hero-title-solid">Kafa<span className="hero-dot">.</span></span>
              <span className="hero-title-outline">PORTOFOLIO</span>
            </h1>

            <p className="hero-tagline">{site.availability}.</p>
            <p className="hero-description">
              Saya {site.name}, lulusan S1 Teknik Informatika Universitas Dian Nuswantoro. Saya membangun
              aplikasi web, merawat sistem, dan memastikan pekerjaan bisa dipakai sampai ke tahap deploy.
            </p>

            <div className="hero-actions">
              <Link className="button button-primary" href="#kerja">
                Lihat proyek <span aria-hidden="true">↗</span>
              </Link>
              <Link className="button button-outline" href="#tentang">
                Tentang saya <span aria-hidden="true">→</span>
              </Link>
            </div>

            <SocialRow />
          </div>

          <aside className="hero-card" aria-label="Ringkasan profil">
            <div className="hero-photo">
              <Image
                src={profilePhoto}
                alt={`Foto profil ${site.name}`}
                fill
                priority
                sizes="(max-width: 900px) 90vw, 34vw"
                style={{ objectFit: "cover", objectPosition: "center 18%" }}
              />
            </div>
            <div className="hero-card-body">
              <p className="mono-label">Profil · 2026</p>
              <h2>{site.name}</h2>
              <p className="hero-card-role">{site.role}</p>
              <p className="hero-card-school">S1 Teknik Informatika<br />Universitas Dian Nuswantoro</p>
              <p className="hero-card-note">“{site.motto}”</p>
              <div className="hero-card-foot">
                <span>{site.base}</span>
                <span>{String(projects.length).padStart(2, "0")} repo</span>
              </div>
            </div>
          </aside>
        </div>

        <div className="shell hero-bottom">
          <span>Gulir untuk melihat bukti</span>
          <span aria-hidden="true">↓</span>
        </div>
      </section>

      <div className="stats-strip" aria-label="Ringkasan angka profil">
        <div className="shell stats-grid">
          <div><strong>{projects.length}</strong><span>repo GitHub publik</span></div>
          <div><strong>{totalLiveProjects}</strong><span>aplikasi live</span></div>
          <div><strong>{certifications.length}</strong><span>sertifikat dibagikan</span></div>
          <div><strong>{internships.length}</strong><span>pengalaman magang</span></div>
        </div>
      </div>

      <section className="section" id="tentang" aria-labelledby="tentang-title">
        <div className="shell">
          <SectionHeading
            eyebrow="01 — About Me"
            id="tentang-title"
            title={<>Halo, saya <em>Kafa.</em></>}
            description="Web developer dan IT support yang suka memecahkan masalah secara runtut, lalu menjelaskan solusinya dengan bahasa yang mudah dipahami."
          />

          <div className="about-layout">
            <div className="about-intro">
              <p className="about-lead">
                Saya Muhammad Noer Kafabik, biasa dipanggil Kafa. Saya lulusan S1 Teknik Informatika
                Universitas Dian Nuswantoro Semarang dan sedang mencari kesempatan magang di bidang web
                development atau IT support.
              </p>
              <p className="about-lead">
                Saya belajar membangun aplikasi Android dengan Kotlin dan Java, serta website menggunakan
                Laravel, Bootstrap, PHP, JavaScript, HTML, CSS, SQL, dan Git. Skripsi saya adalah sistem
                pemantauan cold storage ikan berbasis IoT untuk memantau suhu dan kelembapan secara
                real-time, terhubung dengan aplikasi Android dan website untuk monitoring serta pengaturan
                sistem.
              </p>
              <p className="about-lead">
                Saya juga terbiasa menangani perangkat dan jaringan, instalasi software, serta membantu
                pengguna mengatasi kendala teknis. Saya senang belajar dan bekerja mandiri maupun dalam tim.
              </p>
              <p className="about-quote">“{site.motto}”</p>
            </div>

            <div className="about-cards">
              <article className="info-card">
                <p className="mono-label">Pendidikan</p>
                <div className="education-list">
                  {schools.map((school) => (
                    <div className="education-card" key={school.name}>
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
                    </div>
                  ))}
                </div>
              </article>

              <article className="info-card">
                <p className="mono-label">Ringkasan profil</p>
                <dl className="fact-list">
                  {profileFacts.map((fact) => (
                    <div key={fact.label}>
                      <dt>{fact.label}</dt>
                      <dd>{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="section alt" id="pengalaman" aria-labelledby="pengalaman-title">
        <div className="shell">
          <SectionHeading
            eyebrow="02 — Professional Experience"
            id="pengalaman-title"
            title={<>Dua tempat yang <em>membentuk cara kerja saya.</em></>}
            description="Detail berikut diambil dari portofolio sebelumnya. Sertifikatnya bisa dibuka langsung gambar aslinya."
          />

          <div className="timeline">
            {internships.map((item, index) => (
              <article className="timeline-item" key={item.place}>
                <div className="timeline-date">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{item.period}</strong>
                </div>
                <div className="timeline-card">
                  <div className="timeline-mark">
                    {item.logo ? (
                      <Image src={item.logo} alt="" fill sizes="54px" style={{ objectFit: "contain" }} unoptimized />
                    ) : (
                      <span>{item.mark}</span>
                    )}
                  </div>
                  <div className="timeline-copy">
                    <p className="mono-label">{item.detail}</p>
                    <h3>{item.place}</h3>
                  </div>
                  {item.certificate ? (
                    <a href={item.certificate} target="_blank" rel="noreferrer">
                      Sertifikat ↗
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="kerja" aria-labelledby="kerja-title">
        <div className="shell">
          <SectionHeading
            eyebrow="03 — Selected Project"
            id="kerja-title"
            title={<>Empat proyek yang <em>paling bisa aku pertanggungjawabkan.</em></>}
            description="Diurutkan dari yang paling dekat dengan kebutuhan publik. Sisanya tetap ada di arsip, tidak saya sembunyikan."
          />

          <div className="project-grid">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>

          <div className="archive-head">
            <p className="eyebrow">Arsip GitHub</p>
            <h3>Lima repo lain yang tetap aku simpan.</h3>
            <p>
              Belum semuanya punya domain produksi. Tetap aku tampilkan karena proses belajarnya tidak aku buang.
            </p>
          </div>
          <div className="archive-grid">
            {archiveProjects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} compact />
            ))}
          </div>

          <div className="gallery-head">
            <p className="eyebrow">Bukti visual</p>
            <h3>Gambar aslinya, ditampilkan semua.</h3>
            <p>
              Foto pasar, ilustrasi Saji, poster acara, dan aset aplikasi lainnya diambil langsung dari repo
              GitHub. Pilih filter untuk melihat per proyek, atau klik gambar untuk memperbesar.
            </p>
          </div>
          <VisualGallery />
        </div>
      </section>

      <section className="section alt" id="organisasi" aria-labelledby="organisasi-title">
        <div className="shell">
          <SectionHeading
            eyebrow="04 — Organizational"
            id="organisasi-title"
            title={<>Karya untuk <em>lembaga dan komunitas.</em></>}
            description="Bagian ini berisi proyek yang dibangun untuk kebutuhan lembaga atau komunitas, bukan daftar keanggotaan organisasi. Ilustrasi pada kartu adalah konsep, bukan tangkapan layar."
          />

          <div className="org-grid">
            {legacyProjects.map((project) => (
              <article className="org-card" key={project.name}>
                <div className="org-visual">
                  <Image
                    src={project.image}
                    alt={`Ilustrasi konsep ${project.name}`}
                    fill
                    sizes="(max-width: 800px) 100vw, 33vw"
                    style={{ objectFit: "cover" }}
                    unoptimized
                  />
                </div>
                <div className="org-body">
                  <p className="mono-label">{project.type}</p>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <small>{project.note}</small>
                  <a href={project.href} target="_blank" rel="noreferrer">
                    {project.label} <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="prestasi" aria-labelledby="prestasi-title">
        <div className="shell">
          <SectionHeading
            eyebrow="05 — Achievements"
            id="prestasi-title"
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
                    sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw"
                    style={{ objectFit: "cover", objectPosition: "center top" }}
                  />
                  <span className="certificate-zoom" aria-hidden="true">Perbesar ↗</span>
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
      </section>

      <section className="section alt" id="pelatihan" aria-labelledby="pelatihan-title">
        <div className="shell">
          <SectionHeading
            eyebrow="06 — Technical Training"
            id="pelatihan-title"
            title={<>Keahlian dan <em>alat yang dipakai.</em></>}
            description="Kompetensi tercantum di portofolio sebelumnya; teknologi diambil dari stack yang benar-benar ada di sembilan repo GitHub."
          />

          <div className="skill-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill.name}>
                <span>{skill.mark}</span>
                <strong>{skill.name}</strong>
                <small>{skill.note}</small>
              </div>
            ))}
          </div>

          <div className="training-split">
            <article className="info-card">
              <p className="mono-label">Bahasa</p>
              <div className="language-list">
                {languageSkills.map((language) => (
                  <div key={language.name}>
                    <h3>{language.name}</h3>
                    <p>{language.level}</p>
                  </div>
                ))}
              </div>
            </article>

            <article className="info-card">
              <p className="mono-label">Teknologi di repo</p>
              <div className="chip-cloud chip-cloud-plain">
                {technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section contact-section" id="kontak" aria-labelledby="kontak-title">
        <div className="shell contact-card">
          <div className="contact-copy">
            <p className="eyebrow">07 — Kontak</p>
            <h2 id="kontak-title">
              Kalau butuh orang yang <em>menyelesaikan sampai live,</em> aku siap ngobrol.
            </h2>
            <p>{site.availability}. Kirim email atau buka profil sosial untuk melihat jejak kerja lengkapnya.</p>
            <div className="contact-social-line">
              {socials.map((item) => (
                <a key={item.kind} href={item.href} target="_blank" rel="noreferrer">
                  {item.label} — {item.handle} ↗
                </a>
              ))}
            </div>
          </div>

          <div className="contact-actions">
            <a className="button button-primary" href={`mailto:${site.email}`}>
              Kirim email ↗
            </a>
            <span className="contact-email">{site.email}</span>
            <CopyEmail />
          </div>
        </div>
      </section>
    </>
  );
}
