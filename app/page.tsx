import Link from "next/link";
import { CopyEmail } from "@/components/copy-email";
import { LensToggle } from "@/components/lens-toggle";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { archiveProjects, projects, totalLiveProjects } from "@/lib/projects";
import { site } from "@/lib/site";

const processSteps = [
  {
    number: "01",
    title: "Riset dulu",
    body: "Saya cari sumber aslinya: daftar resmi pemkot, data SIHARPA, atau README repo. Kalau tidak ada buktinya, saya tidak mengarang angka.",
  },
  {
    number: "02",
    title: "Bangun yang bisa dipakai",
    body: "Schema, alur pengguna, dan batas akses dibuat sebelum tampilan dipoles. Fitur yang tidak jelas manfaatnya saya buang.",
  },
  {
    number: "03",
    title: "Uji, deploy, pantau",
    body: "Lint, typecheck, test, dan build dijalankan sebelum produksi. Setelah live, ada health check dan log untuk melihat apa yang terjadi.",
  },
];

const stackGroups = [
  { label: "Antarmuka", items: ["Next.js", "React", "TypeScript", "Tailwind", "Jetpack Compose"] },
  { label: "Data", items: ["Prisma", "MySQL", "PostgreSQL", "SQLAlchemy", "Flask"] },
  { label: "Keamanan", items: ["Zod", "jose", "bcryptjs", "Arcjet", "CSRF & rate limit"] },
  { label: "Operasional", items: ["Vercel", "GitHub Actions", "Docker", "Vitest", "PWA"] },
];

export default function HomePage() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <p className="availability">
              <span className="dot" aria-hidden="true" /> {site.availability}
            </p>
            <h1 id="hero-title">
              Saya bikin aplikasi yang <em>bisa dipakai orang lain</em>, bukan cuma jalan di
              localhost.
            </h1>
            <p className="hero-lead">
              Saya {site.handle}, {site.role.toLowerCase()} dari {site.location}. Proyek terakhir
              saya: <strong>Harga Pasar</strong> — perbandingan harga pokok di 54 pasar Semarang
              dengan data resmi, foto nyata, dan alur moderasi yang jelas.
            </p>
            <div className="hero-actions">
              <Link className="button button-dark" href="#kerja">
                Lihat hasil kerja <span aria-hidden="true">↓</span>
              </Link>
              <a className="button button-line" href={site.github} target="_blank" rel="noreferrer">
                GitHub <span aria-hidden="true">↗</span>
              </a>
              <a className="text-link" href={`mailto:${site.email}`}>
                Email saya
              </a>
            </div>
          </div>

          <aside className="hero-card" aria-label="Ringkasan portofolio">
            <div className="hero-card-head">
              <span>Catatan pembuka</span>
              <span>2026</span>
            </div>
            <p className="hero-card-quote">
              “Bukti lebih penting dari klaim. Jadi saya tampilkan repo, tautan live, dan keputusan
              di balik setiap proyek.”
            </p>
            <div className="hero-stats">
              <div>
                <strong>{projects.length}</strong>
                <small>repo GitHub</small>
              </div>
              <div>
                <strong>{totalLiveProjects}</strong>
                <small>aplikasi live</small>
              </div>
              <div>
                <strong>54</strong>
                <small>pasar resmi</small>
              </div>
              <div>
                <strong>2026</strong>
                <small>tahun ini</small>
              </div>
            </div>
            <p className="hero-card-foot">Diperbarui November 2026 · {site.location}</p>
          </aside>
        </div>
      </section>

      <section className="section work-section" id="kerja" aria-labelledby="kerja-title">
        <div className="shell">
          <SectionHeading
            eyebrow="Pilihan kerja"
            id="kerja-title"
            title={
              <>
                Empat proyek yang paling{" "}
                <em>bisa dipertanggungjawabkan.</em>
              </>
            }
            description="Saya tidak menyembunyikan proyek kecil. Empat di bawah ini saya tampilkan lebih dulu karena sudah punya pengguna, data nyata, atau keputusan yang menarik. Lima lainnya ada di arsip."
          />
          <LensToggle />
          <p className="section-footnote">
            Ingin melihat semua catatan? Setiap kartu punya halaman studi kasus sendiri.
          </p>
        </div>
      </section>

      <section className="section process-section" id="proses" aria-labelledby="proses-title">
        <div className="shell process-grid">
          <SectionHeading
            eyebrow="Cara kerja"
            id="proses-title"
            title={<>Rapi, tapi tidak kaku.</>}
            description="HRD sering bertanya apa yang saya lakukan sebelum kode ditulis. Ini jawabannya."
          />
          <ol className="process-list">
            {processSteps.map((step) => (
              <li key={step.number}>
                <span aria-hidden="true">{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section stack-section" aria-labelledby="stack-title">
        <div className="shell">
          <SectionHeading
            eyebrow="Alat kerja"
            id="stack-title"
            title={<>Yang benar-benar saya pakai.</>}
            description="Bukan daftar untuk mengisi kuota. Ini alat yang muncul di repo-repo di halaman ini."
          />
          <div className="stack-grid">
            {stackGroups.map((group) => (
              <div className="stack-group" key={group.label}>
                <h3>{group.label}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section archive-section" id="arsip" aria-labelledby="arsip-title">
        <div className="shell">
          <SectionHeading
            eyebrow="Arsip & latihan"
            id="arsip-title"
            title={<>Lima proyek yang tetap saya simpan.</>}
            description="Ada yang masih berupa latihan, ada yang belum punya domain produksi. Tetap saya tampilkan karena proses belajarnya tidak saya sembunyikan."
          />
          <div className="archive-grid">
            {archiveProjects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} compact />
            ))}
          </div>
        </div>
      </section>

      <section className="section about-section" aria-labelledby="tentang-title">
        <div className="shell about-grid">
          <SectionHeading
            eyebrow="Tentang"
            id="tentang-title"
            title={<>Suka hal yang berguna, bukan yang cuma rapi.</>}
          />
          <div className="about-copy">
            <p>
              Saya belajar web dengan membangun aplikasi untuk kebutuhan di sekitar saya: resep yang
              enak dipakai di dapur, harga bahan pokok di pasar Semarang, catatan keuangan, sampai
              kasir untuk UMKM.
            </p>
            <p>
              Saya tidak mengejar jumlah proyek. Yang saya kejar adalah aplikasi yang bisa dibuka orang
              lain, datanya punya sumber, dan keputusannya bisa dijelaskan saat ditanya.
            </p>
            <div className="about-facts">
              <span>Berbasis di {site.location}</span>
              <span>Bahasa: Indonesia & English</span>
              <span>Fokus: web, data, & produk</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section contact-section" id="kontak" aria-labelledby="kontak-title">
        <div className="shell contact-card">
          <div>
            <p className="eyebrow">Kontak</p>
            <h2 id="kontak-title">
              Kalau kamu butuh orang yang <em>menyelesaikan sampai live</em>, kita ngobrol.
            </h2>
            <p>{site.availability}.</p>
          </div>
          <div className="contact-actions">
            <a className="button button-dark" href={`mailto:${site.email}`}>
              Kirim email ↗
            </a>
            <a className="button button-line" href={site.github} target="_blank" rel="noreferrer">
              Lihat GitHub ↗
            </a>
            <CopyEmail />
            <small>{site.email}</small>
          </div>
        </div>
      </section>
    </>
  );
}
