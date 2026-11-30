import Elias from "@/components/ui/elias-author-hero";
import type { EliasProps } from "@/components/ui/elias-author-hero";
import { profilePhoto } from "@/lib/media";
import { featuredProjects } from "@/lib/projects";
import { site } from "@/lib/site";

const coverLines: Record<string, string[]> = {
  "harga-pasar": ["Harga", "Pasar"],
  saji: ["Saji", "Resep"],
  kasirku: ["Kasir", "ku"],
  finwise: ["Fin", "wise"],
};

const coverColors: Record<string, { cover: string; type: string; spine: string }> = {
  "harga-pasar": { cover: "#f8dccb", type: "#171412", spine: "#ff9f80" },
  saji: { cover: "#d3e3d2", type: "#171412", spine: "#8fb59a" },
  kasirku: { cover: "#e2daf0", type: "#171412", spine: "#b4a6d8" },
  finwise: { cover: "#d3e6f1", type: "#171412", spine: "#a3c8de" },
};

const coverArt: Record<string, NonNullable<EliasProps["books"]>[number]["art"]> = {
  "harga-pasar": "sunrise",
  saji: "lamp",
  kasirku: "path",
  finwise: "days",
};

const books: NonNullable<EliasProps["books"]> = featuredProjects.map((project, index) => ({
  label: index === 0 ? "Proyek pilihan" : "Juga dari Kafa",
  title: project.name,
  coverLines: coverLines[project.slug] ?? [project.name],
  topics: project.stack.slice(0, 3),
  art: coverArt[project.slug] ?? "days",
  colors: coverColors[project.slug] ?? coverColors["harga-pasar"],
  chapter: "Catatan proyek",
  chapterTitle: project.tagline,
  text: project.lenses.hrd,
}));

const props: EliasProps = {
  brand: { name: site.shortName, href: "#beranda" },
  navLinks: {
    left: [
      { label: "Beranda", href: "#beranda", active: true },
      { label: "Tentang", href: "#tentang" },
      { label: "Pengalaman", href: "#pengalaman" },
    ],
    right: [
      { label: "Karya", href: "#kerja" },
      { label: "Arsip", href: "#arsip" },
      { label: "Kontak", href: "#kontak" },
    ],
  },
  navCta: { label: "GitHub", href: site.github },
  name: { first: "Muhammad", last: "Kafabik" },
  intro: {
    roles: ["Web Developer", "IT Support"],
    headline: ["Bangun yang rapi,", "jelaskan dengan jelas,", "dan serahkan yang bisa dipakai."],
    description:
      "Aku Kafa dari Pati. Fokus pada aplikasi web, Android, IT support, dan monitoring real-time—dengan bukti proyek yang bisa dibaca ulang.",
  },
  portrait: {
    src: profilePhoto,
    alt: `Foto profil ${site.name}`,
    width: 933,
    height: 1400,
  },
  books,
  bookCard: {
    href: "#kerja",
    open: "Buka",
    close: "Tutup dan lihat proyek berikutnya",
    folio: "1",
  },
  letter: {
    eyebrow: "Catatan kerja Kafa",
    greeting: "Untuk pekerjaan berikutnya,",
    stamp: "Tutup & kirim",
    postmark: "Kafa",
    seal: "K",
    sealing: "Catatan terkirim",
    messages: [
      site.motto,
      site.availability,
      `Fokus: ${site.focus}.`,
      "Setiap proyek punya catatan supaya bisa dipakai ulang.",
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
    bookCycle: 4,
  },
};

export function KafaAuthorHero() {
  return <Elias {...props} />;
}

export default KafaAuthorHero;
