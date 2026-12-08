import Elias from "@/components/ui/elias-author-hero";
import type { EliasProps } from "@/components/ui/elias-author-hero";
import { profilePhoto, profileSpotlight } from "@/lib/media";
import { certifications, internships } from "@/lib/profile";
import { featuredProjects } from "@/lib/projects";
import { site } from "@/lib/site";

const coverLines: Record<string, string[]> = {
  "harga-pasar": ["Harga", "Pasar"],
  saji: ["Saji", "Resep"],
  kasirku: ["Kasir", "ku"],
  finwise: ["Fin", "wise"],
};

const coverColors: Record<string, { cover: string; type: string; spine: string }> = {
  "harga-pasar": { cover: "#121c2f", type: "#e3e1d4", spine: "#ff9f80" },
  saji: { cover: "#121c2f", type: "#e3e1d4", spine: "#d9a441" },
  kasirku: { cover: "#121c2f", type: "#e3e1d4", spine: "#caba50" },
  finwise: { cover: "#121c2f", type: "#e3e1d4", spine: "#e3c98a" },
};

const coverArt: Record<string, NonNullable<EliasProps["books"]>[number]["art"]> = {
  "harga-pasar": "sunrise",
  saji: "lamp",
  kasirku: "path",
  finwise: "days",
};

const bookNotes: Record<string, string> = {
  "harga-pasar": "Cek harga dulu sebelum belanja. Ada data resmi dan laporan warga.",
  saji: "Takaran ikut porsi. Mode masak satu langkah, tanpa login.",
  kasirku: "Kasir, stok, dan member di satu dashboard. Jadi rapi tanpa spreadsheet.",
  finwise: "Catatan uang harian. Backup aman, jalan terus pakai GitHub Actions.",
};

const books: NonNullable<EliasProps["books"]> = featuredProjects.map((project) => ({
  label: "Aplikasi live",
  title: project.name,
  coverLines: coverLines[project.slug] ?? [project.name],
  topics: project.stack.slice(0, 3),
  art: coverArt[project.slug] ?? "days",
  colors: coverColors[project.slug] ?? coverColors["harga-pasar"],
  chapter: "Ringkasan",
  chapterTitle: project.name,
  text: bookNotes[project.slug] ?? project.tagline,
}));

const props: EliasProps = {
  brand: { name: site.shortName, href: "#beranda" },
  navLinks: {
    left: [
      { label: "Beranda", href: "#beranda", active: true },
      { label: "Bukti", href: "#bukti" },
      { label: "Tentang", href: "#tentang" },
    ],
    right: [
      { label: "Pengalaman", href: "#pengalaman" },
      { label: "Arsip", href: "#arsip" },
      { label: "Kontak", href: "#kontak" },
    ],
  },
  navCta: { label: "GitHub", href: site.github },
  name: { first: "Muhammad", last: "Kafabik" },
  intro: {
    roles: ["Web Developer", "IT Support"],
    headline: ["Aku bikin aplikasi.", "Aku cek sampai jalan.", "Lalu aku serahin."],
    description:
      `Kafa dari ${site.location.split(",")[0]}. Cari kerja web development atau IT support. Empat aplikasi di sini bisa langsung dicoba.`,
  },
  introActions: [
    { label: "Lihat proyek", href: "#bukti", solid: true },
    { label: "Lihat CV", href: "/cv" },
  ],
  introStats: [
    { value: String(featuredProjects.length), label: "aplikasi live" },
    { value: String(certifications.length), label: "sertifikat" },
    { value: String(internships.length), label: "magang" },
  ],
  portrait: {
    src: profilePhoto,
    spotlightSrc: profileSpotlight,
    alt: `Foto profil ${site.name}`,
    width: 1872,
    height: 2808,
  },
  books,
  bookCard: {
    href: "#bukti",
    open: "Buka proyek",
    close: "Tutup",
    folio: "1",
  },
  letter: {
    eyebrow: "Catatan Kafa",
    greeting: "Halo,",
    stamp: "Selesai",
    postmark: "Kafa",
    seal: "K",
    sealing: "Terkirim",
    messages: [
      "Cari kerja web development atau IT support.",
      "Empat aplikasi bisa langsung dicoba.",
      "Sertifikat dan catatan kerjaku ada di sini.",
      site.motto,
    ],
    counter: "Catatan",
  },
  socialLinks: [
    { label: "LinkedIn", href: site.linkedin },
    { label: "GitHub", href: site.github },
    { label: "Instagram", href: site.instagram },
    { label: "Email", href: `mailto:${site.email}` },
  ],
  motion: {
    cursor: { readLabel: "Buka" },
    bookCycle: 5,
  },
};

export function KafaAuthorHero() {
  return <Elias {...props} />;
}

export default KafaAuthorHero;
