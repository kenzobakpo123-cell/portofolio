import Image from "next/image";
import Link from "next/link";
import { CopyEmail } from "@/components/copy-email";
import { LensToggle } from "@/components/lens-toggle";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { VisualGallery } from "@/components/visual-gallery";
import { profilePhoto } from "@/lib/media";
import { archiveProjects, projects, totalLiveProjects } from "@/lib/projects";
import { site } from "@/lib/site";

const facts = [
  { label: "Nama", value: site.name },
  { label: "Handle", value: site.handle },
  { label: "Peran", value: site.role },
  { label: "Lokasi", value: site.location },
  { label: "Fokus", value: site.focus },
  { label: "Bahasa", value: site.languages },
  { label: "Status", value: site.availability },
];

const principles = [
  {
    number: "01",
    title: "Sumber dulu, baru kode",
    body: "Data resmi, README, dan repo jadi pintu masuk. Kalau tidak ada buktinya, saya tidak mengarang angka atau gambar.",
  },
  {
    number: "02",
    title: "Bangun untuk dipakai",
    body: "Alur pengguna, batas akses, dan model data beres lebih dulu. Tampilan menyusul, bukan menggantikan fungsi.",
  },
  {
    number: "03",
    title: "Sampai ke produksi",
    body: "Lint, typecheck, build, health check, dan deployment. Proyek selesai ketika orang lain benar-benar bisa membukanya.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-grain" aria-hidden="true" />
        <div className="shell hero-grid">
          <div className="hero-copy">
            <p className="hero-kicker">
              <span>Portofolio kerja</span>
              <span>2026 — {site.location}</span>
            </p>
            <h1 id="hero-title">
              Aku bikin produk digital yang <em>sanggup dipakai orang sungguhan.</em>
            </h1>
            <p className="hero-lead">
              Aku {site.name}, {site.handle}. Full-stack developer yang mengerjakan aplikasi pasar,
              buku resep, kasir UMKM, keuangan pribadi, sampai alat internal. Semuanya punya repo,
              sebagian sudah live, dan semua keputusannya bisa aku jelaskan.
            </p>
            <div className="hero-actions">
              <Link className="button button-light" href="#kerja">
                Lihat karya <span aria-hidden="true">↘</span>
              </Link>
              <a className="button button-ghost" href={site.github} target="_blank" rel="noreferrer">
                GitHub <span aria-hidden="true">↗</span>
              </a>
              <a className="text-link text-link-light" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </div>
            <p className="hero-footnote">
              <span aria-hidden="true">✳</span> {site.motto} Tidak ada metrik atau screenshot rekaan di halaman ini.
            </p>
          </div>

          <div className="hero-portrait">
            <div className="portrait-frame">
              <Image
                src={profilePhoto}
                alt={`Foto profil ${site.name}`}
                fill
                priority
                sizes="(max-width: 920px) 90vw, 38vw"
                style={{ objectFit: "cover", objectPosition: "center 22%" }}
              />
            </div>
            <div className="portrait-card">
              <span>Saat ini</span>
              <strong>{site.availability}</strong>
              <small>{site.location}</small>
            </div>
            <div className="portrait-index" aria-hidden="true">
              01 / 09
            </div>
          </div>
        </div>
        <div className="shell hero-bottom">
          <span>Scroll untuk melihat bukti</span>
          <span aria-hidden="true">↓</span>
        </div>
      </section>

      <section className="proof-strip" aria-label="Ringkasan portofolio">
        <div className="shell proof-grid">
          <div>
            <strong>{projects.length}</strong>
            <span>repo publik</span>
          </div>
          <div>
            <strong>{totalLiveProjects}</strong>
            <span>aplikasi live</span>
          </div>
          <div>
            <strong>54</strong>
            <span>pasar resmi Semarang</span>
          </div>
          <div>
            <strong>14</strong>
            <span>komoditas SIHARPA</span>
          </div>
        </div>
      </section>

      <section className="section work-section" id="kerja" aria-labelledby="kerja-title">
        <div className="shell">
          <SectionHeading
            eyebrow="01 — Karya pilihan"
            id="kerja-title"
            title={
              <>
                Empat proyek yang <em>paling bisa aku pertanggungjawabkan.</em>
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
            eyebrow="02 — Bukti visual"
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

      <section className="section principles-section" id="proses" aria-labelledby="prinsip-title">
        <div className="shell principles-grid">
          <div className="principles-intro">
            <p className="eyebrow">03 — Cara kerja</p>
            <h2 id="prinsip-title">
              Rapi itu <em>bukan gaya.</em> Itu kebiasaan.
            </h2>
            <p>
              Aku tidak memulai dari template. Aku memulai dari pertanyaan: masalah siapa, datanya
              dari mana, dan siapa yang akan membuka hasilnya besok pagi.
            </p>
          </div>
          <ol className="principles-list">
            {principles.map((item) => (
              <li key={item.number}>
                <span aria-hidden="true">{item.number}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section about-section" id="tentang" aria-labelledby="tentang-title">
        <div className="shell about-grid">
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
            <p>“{site.motto}”</p>
          </div>
          <div className="about-content">
            <SectionHeading
              eyebrow="04 — Tentang aku"
              id="tentang-title"
              title={
                <>
                  Belajar lewat <em>pekerjaan yang nyata.</em>
                </>
              }
            />
            <p className="about-lead">
              Aku {site.name}. Hari ini fokus membangun aplikasi web yang bisa dibuka publik,
              dengan data yang jelas dan alur yang masuk akal. Proyek terakhirku, Harga Pasar,
              berangkat dari kebutuhan warga Semarang yang ingin membandingkan harga bahan pokok.
            </p>
            <p className="about-lead">
              Aku tidak mengejar jumlah proyek. Yang aku kejar adalah aplikasi yang bisa dipakai
              orang lain, tautan live yang benar-benar berfungsi, dan keputusan yang bisa aku
              jelaskan ketika ditanya HRD, tech lead, atau product.
            </p>
            <dl className="fact-list">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="section archive-section" id="arsip" aria-labelledby="arsip-title">
        <div className="shell">
          <SectionHeading
            eyebrow="05 — Arsip"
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
            <p>
              {site.availability}. Kirim email atau buka GitHub untuk melihat kode langsung.
            </p>
          </div>
          <div className="contact-actions">
            <a className="button button-light" href={`mailto:${site.email}`}>
              Kirim email ↗
            </a>
            <a className="button button-ghost" href={site.github} target="_blank" rel="noreferrer">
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
