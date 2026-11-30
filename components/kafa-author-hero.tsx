import Elias from "@/components/ui/elias-author-hero";
import type { EliasProps } from "@/components/ui/elias-author-hero";
import { profilePhoto, profileSpotlight } from "@/lib/media";
import { featuredProjects } from "@/lib/projects";
import { site } from "@/lib/site";

const coverLines: Record<string, string[]> = {
  "harga-pasar": ["Harga", "Pasar"],
  saji: ["Saji", "Resep"],
  kasirku: ["Kasir", "ku"],
  finwise: ["Fin", "wise"],
};

const coverColors: Record<string, { cover: string; type: string; spine: string }> = {
  "harga-pasar": { cover: "#121c2f", type: "#e3e1d4", spine: "#caba50" },
  saji: { cover: "#121c2f", type: "#e3e1d4", spine: "#caba50" },
  kasirku: { cover: "#121c2f", type: "#e3e1d4", spine: "#caba50" },
  finwise: { cover: "#121c2f", type: "#e3e1d4", spine: "#caba50" },
};

const coverArt: Record<string, NonNullable<EliasProps["books"]>[number]["art"]> = {
  "harga-pasar": "sunrise",
  saji: "lamp",
  kasirku: "path",
  finwise: "days",
};

const bookNotes: Record<string, string> = {
  "harga-pasar": "54 pasar dan 14 komoditas. Data resmi, laporan warga, dan moderasi admin.",
  saji: "Takaran mengikuti porsi. Mode masak satu langkah, tanpa login.",
  kasirku: "Kasir, stok, dan member dalam satu dashboard untuk banyak toko.",
  finwise: "Catatan keuangan PWA dengan backup terenkripsi dan CI otomatis.",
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
    headline: ["Saya bangun aplikasi.", "Saya cek sampai jalan.", "Lalu saya serahkan."],
    description:
      `Kafa, dari ${site.location.split(",")[0]}. Cari magang web development atau IT support. Empat aplikasi di sini bisa langsung dibuka.`,
  },
  portrait: {
    src: profilePhoto,
    spotlightSrc: profileSpotlight,
    alt: `Foto profil ${site.name}`,
    width: 936,
    height: 1404,
  },
  books,
  bookCard: {
    href: "#kerja",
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
      "Cari magang web development atau IT support.",
      "Empat aplikasi bisa dibuka sekarang.",
      "Sertifikat dan catatan kerja ada di sini.",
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
