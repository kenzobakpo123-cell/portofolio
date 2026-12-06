import type { Metadata, Viewport } from "next";
import { DM_Mono, Instrument_Serif, Inter } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import "./cv.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--cv-sans",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--cv-serif",
});

const mono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--cv-mono",
});

export const metadata: Metadata = {
  title: { absolute: "CV — Muhammad Noer Kafabik" },
  description:
    "One-page CV of Muhammad Noer Kafabik, a web developer and IT support based in Indonesia. Four live applications, BNSP certification, and two internships.",
  alternates: { canonical: "/cv" },
  openGraph: {
    type: "profile",
    title: "Muhammad Noer Kafabik — CV",
    description:
      "Web Developer & IT Support. Four live applications, BNSP Web Developer certification, and two internships.",
    url: "/cv",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#e9e3d5",
  colorScheme: "light",
};

const work = [
  {
    name: "Harga Pasar",
    href: "https://harga-pasar.vercel.app",
    url: "harga-pasar.vercel.app",
    meta: "Public service · Next.js 16, React 19, TypeScript, Prisma, MySQL, Zod, Arcjet",
    summary:
      "Price comparison for 54 traditional markets and 14 staples in Semarang. Built role-based moderation, 2FA sessions, an audit log, and request rate limiting.",
  },
  {
    name: "Saji",
    href: "https://saji-resep.vercel.app",
    url: "saji-resep.vercel.app",
    meta: "Everyday product · Next.js, React, TypeScript, PWA",
    summary:
      "An Indonesian recipe book made for cooking: portion-aware measurements, a one-step cooking mode with timers, and a shopping list that needs no account.",
  },
  {
    name: "Kasirku",
    href: "https://kasirku-kafa10.vercel.app",
    url: "kasirku-kafa10.vercel.app",
    meta: "Small business · Next.js, TypeScript, Prisma, MySQL, PWA",
    summary:
      "Multi-tenant point of sale and inventory. Cashier flow, stock mutations, email receipts, and three pricing tiers for shops and the agencies that manage them.",
  },
  {
    name: "Finwise / MyWallet",
    href: "https://mywallet-kafa10.vercel.app",
    url: "mywallet-kafa10.vercel.app",
    meta: "Personal finance · Next.js 16, React 19, TypeScript, Prisma, PWA, Vitest",
    summary:
      "Personal finance PWA with encrypted backups and automated checks through GitHub Actions, so data does not depend on a single device.",
  },
];

const experience = [
  {
    role: "IT Support Intern",
    place: "Akademi Kepolisian (National Police Academy)",
    meta: "Semarang · Mar — Jul 2025",
    summary:
      "Maintained devices and network, installed software, and helped staff work through day-to-day technical problems.",
  },
  {
    role: "Industrial Work Practice",
    place: "Bengkel Noto Motor",
    meta: "Juwana · Jul — Oct 2021",
    summary:
      "Inspected vehicle components and documented the results accurately for the workshop record.",
  },
];

const certifications = [
  {
    title: "Web Developer Competency",
    issuer: "BNSP · LSP Universitas Dian Nuswantoro",
    meta: "2026 · valid 3 years",
  },
  {
    title: "Light Vehicle Engineering, Level II",
    issuer: "BNSP · LSP SMK Bhina Tunas Bhakti Juwana",
    meta: "2022",
  },
];

const skills = [
  { label: "Engineering", items: "Next.js, React, TypeScript, Prisma, MySQL, PWA" },
  { label: "Security", items: "Session auth, 2FA TOTP, rate limiting, CSP, Vitest, GitHub Actions, Vercel" },
  { label: "Data", items: "Power BI, Power Apps, Microsoft Office" },
  { label: "Support", items: "Hardware & network troubleshooting, software installation, user support" },
];

const education = [
  {
    school: "Universitas Dian Nuswantoro",
    detail: "S1 Informatics Engineering",
    meta: "Semarang",
  },
  {
    school: "SMK Bhina Tunas Bhakti Juwana",
    detail: "Light Vehicle Engineering",
    meta: "Pati · 2022",
  },
];

function Rule({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <h2 className="cv-h">
      <span className="cv-num">{index}</span>
      {children}
      <span className="cv-rule" aria-hidden="true" />
    </h2>
  );
}

export default function CvPage() {
  return (
    <div className={`cv-page ${inter.variable} ${serif.variable} ${mono.variable}`} lang="en">
      <div className="cv-bar">
        <Link className="cv-back" href="/">
          <span aria-hidden="true">←</span> Portfolio
        </Link>
        <span className="cv-bar-note">Curriculum Vitae · English</span>
        <a className="cv-download" href="/cv/muhammad-noer-kafabik-cv.pdf" download>
          Download PDF <span aria-hidden="true">↓</span>
        </a>
      </div>

      <article className="cv-sheet" aria-label="Curriculum vitae of Muhammad Noer Kafabik">
        <header className="cv-head">
          <div>
            <p className="cv-kicker">
              <span className="cv-mark" aria-hidden="true">
                K.
              </span>
              Curriculum vitae · 2026
            </p>
            <h1 className="cv-name">
              Muhammad
              <br />
              Noer <em>Kafabik</em>
            </h1>
            <p className="cv-role">
              Web Developer <span aria-hidden="true">·</span> IT Support
            </p>
            <p className="cv-summary">
              I build web applications end to end — interface, data, security, and deploy — then hand them
              over working. Four of them are live and open to try.
            </p>
          </div>

          <aside className="cv-qr" aria-label="Portfolio QR code">
            <Image src="/cv/qr.svg" alt="QR code linking to the live portfolio" width={96} height={96} unoptimized />
            <span>Scan for live work</span>
          </aside>
        </header>

        <ul className="cv-contact" aria-label="Contact details">
          <li>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </li>
          <li>
            <a href={site.linkedin} target="_blank" rel="noreferrer">
              linkedin.com/in/muhammad-noer-kafabik
            </a>
          </li>
          <li>
            <a href={site.github} target="_blank" rel="noreferrer">
              github.com/kenzobakpo123-cell
            </a>
          </li>
          <li>
            <a href={site.url} target="_blank" rel="noreferrer">
              portofolio-kafa10.vercel.app
            </a>
          </li>
          <li>Pati · Semarang, Indonesia</li>
        </ul>

        <section className="cv-section">
          <Rule index="01">Selected work</Rule>
          <div className="cv-list">
            {work.map((item) => (
              <article className="cv-entry" key={item.name}>
                <div className="cv-entry-top">
                  <h3>{item.name}</h3>
                  <a className="cv-url" href={item.href} target="_blank" rel="noreferrer">
                    {item.url} <span aria-hidden="true">↗</span>
                  </a>
                </div>
                <p className="cv-meta">{item.meta}</p>
                <p className="cv-desc">{item.summary}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="cv-section">
          <Rule index="02">Experience</Rule>
          <div className="cv-list">
            {experience.map((item) => (
              <article className="cv-entry" key={item.role}>
                <div className="cv-entry-top">
                  <h3>{item.role}</h3>
                  <span className="cv-when">{item.meta}</span>
                </div>
                <p className="cv-place">{item.place}</p>
                <p className="cv-desc">{item.summary}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="cv-section cv-columns">
          <div>
            <Rule index="03">Skills</Rule>
            <dl className="cv-skills">
              {skills.map((group) => (
                <div key={group.label}>
                  <dt>{group.label}</dt>
                  <dd>{group.items}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <Rule index="04">Certifications</Rule>
            <div className="cv-list cv-list-tight">
              {certifications.map((item) => (
                <article className="cv-entry" key={item.title}>
                  <div className="cv-entry-top">
                    <h3>{item.title}</h3>
                    <span className="cv-when">{item.meta}</span>
                  </div>
                  <p className="cv-meta">{item.issuer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="cv-section">
          <Rule index="05">Education & languages</Rule>
          <div className="cv-edu-grid">
            {education.map((item) => (
              <article className="cv-edu" key={item.school}>
                <h3>{item.school}</h3>
                <p className="cv-meta">
                  {item.detail} · {item.meta}
                </p>
              </article>
            ))}
          </div>
          <p className="cv-langs">
            <strong>Languages</strong> Indonesian — native <span aria-hidden="true">·</span> English — intermediate
          </p>
        </section>

        <footer className="cv-foot">
          <span>Live work and case notes: portofolio-kafa10.vercel.app</span>
          <span>Certificates available on request · 01 / 01</span>
        </footer>
      </article>
    </div>
  );
}
