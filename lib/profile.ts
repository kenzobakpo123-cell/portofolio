export type Social = {
  label: string;
  handle: string;
  href: string;
  kind: "github" | "linkedin" | "instagram";
};

export type School = {
  name: string;
  detail: string;
  period: string;
  logo?: string;
  mark: string;
};

export type Internship = {
  place: string;
  detail: string;
  period: string;
  logo?: string;
  mark: string;
  certificate?: string;
};

export type Certification = {
  title: string;
  issuer: string;
  date: string;
  image: string;
  alt: string;
  tone: "blue" | "gold" | "green";
};

export type LegacyProject = {
  name: string;
  type: string;
  description: string;
  image: string;
  href: string;
  label: string;
  note?: string;
};

export const socials: Social[] = [
  {
    label: "LinkedIn",
    handle: "Muhammad Noer Kafabik",
    href: "https://www.linkedin.com/in/muhammad-noer-kafabik-0a1130449",
    kind: "linkedin",
  },
  {
    label: "GitHub",
    handle: "kenzobakpo123-cell",
    href: "https://github.com/kenzobakpo123-cell",
    kind: "github",
  },
  {
    label: "Instagram",
    handle: "@kaffffffabik",
    href: "https://www.instagram.com/kaffffffabik/",
    kind: "instagram",
  },
];

export const schools: School[] = [
  {
    name: "Universitas Dian Nuswantoro",
    detail: "S1 Teknik Informatika",
    period: "Lulus · Semarang",
    logo: "/images/institutions/logo-udinus.png",
    mark: "UD",
  },
  {
    name: "SMK Bhina Tunas Bhakti Juwana",
    detail: "Teknik Kendaraan Ringan Otomotif",
    period: "Lulus 2022 · Pati, Jawa Tengah",
    logo: "/images/institutions/logo-smk.jpeg",
    mark: "SMK",
  },
];

export const internships: Internship[] = [
  {
    place: "Akademi Kepolisian",
    detail: "Peserta magang · Semarang",
    period: "1 Maret – 1 Juli 2025 · 4 bulan",
    logo: "/images/institutions/logo-akpol.png",
    mark: "AKPOL",
    certificate: "/images/credentials/certificate-akpol-internship.jpeg",
  },
  {
    place: "Bengkel Noto Motor",
    detail: "Praktik kerja industri · Juwana",
    period: "15 Juli – 16 Oktober 2021",
    mark: "N",
    certificate: "/images/credentials/certificate-smk-internship-redacted.jpeg",
  },
];

export const certifications: Certification[] = [
  {
    title: "Kompetensi Pengembang Web",
    issuer: "BNSP · LSP Universitas Dian Nuswantoro",
    date: "13 April 2026 · Berlaku 3 tahun",
    image: "/images/credentials/certificate-web-developer.jpeg",
    alt: "Sertifikat kompetensi Pengembang Web BNSP atas nama Muhammad Noer Kafabik",
    tone: "blue",
  },
  {
    title: "Daftar Kompetensi Pengembang Web",
    issuer: "Unit kompetensi · 2026",
    date: "Melengkapi sertifikasi BNSP",
    image: "/images/credentials/certificate-web-skills.jpeg",
    alt: "Daftar unit kompetensi Pengembang Web BNSP",
    tone: "blue",
  },
  {
    title: "Sertifikat Magang",
    issuer: "Akademi Kepolisian",
    date: "Maret – Juli 2025 · Semarang",
    image: "/images/credentials/certificate-akpol-internship.jpeg",
    alt: "Sertifikat magang Akademi Kepolisian tahun 2025",
    tone: "green",
  },
  {
    title: "Praktik Kerja Industri",
    issuer: "Bengkel Noto Motor · Juwana",
    date: "15 Juli – 16 Oktober 2021",
    image: "/images/credentials/certificate-smk-internship-redacted.jpeg",
    alt: "Sertifikat praktik kerja industri di Bengkel Noto Motor; tanggal lahir dan nomor induk disamarkan",
    tone: "green",
  },
  {
    title: "Teknik Kendaraan Ringan Level II",
    issuer: "LSP SMK Bhina Tunas Bhakti Juwana · BNSP",
    date: "2022",
    image: "/images/credentials/certificate-lsp-automotive.jpeg",
    alt: "Sertifikat BNSP kompetensi Teknik Kendaraan Ringan Level II",
    tone: "gold",
  },
  {
    title: "Kompetensi Otomotif",
    issuer: "LSP SMK Bhina Tunas Bhakti Juwana",
    date: "2022 · Daftar unit kompetensi",
    image: "/images/credentials/certificate-lsp-competencies.jpeg",
    alt: "Daftar unit kompetensi otomotif Level II LSP SMK Bhina Tunas Bhakti",
    tone: "gold",
  },
];

export const skills = [
  { mark: "TW", name: "Teamwork", note: "Kolaborasi" },
  { mark: "P", name: "Power Apps", note: "Microsoft Power Platform" },
  { mark: "BI", name: "Power BI", note: "Analisis dan visualisasi data" },
  { mark: "WEB", name: "Web Development", note: "Pengembangan website" },
  { mark: "IT", name: "IT Support", note: "Dukungan teknologi" },
  { mark: "IT", name: "IT Specialist", note: "Teknologi informasi" },
  { mark: "SE", name: "Software Engineering", note: "Rekayasa perangkat lunak" },
  { mark: "MS", name: "Microsoft Office", note: "Aplikasi produktivitas" },
];

export const languageSkills = [
  { name: "Bahasa Indonesia", level: "Fasih atau bahasa ahli" },
  { name: "Bahasa Inggris", level: "Tingkat menengah" },
];

export const legacyProjects: LegacyProject[] = [
  {
    name: "StokPintar",
    type: "Web app · Inventory",
    description: "Catat barang masuk dan keluar, pantau stok kritis, dan jadwalkan restock dalam satu aplikasi.",
    image: "/images/legacy/project-stokpintar.svg",
    href: "https://stokpintar.pythonanywhere.com/",
    label: "Buka proyek",
    note: "Ilustrasi konsep, bukan screenshot.",
  },
  {
    name: "Docket — Portal IT",
    type: "Web app · IT support",
    description: "Portal karyawan untuk melaporkan kendala perangkat, aplikasi, jaringan, dan akses akun.",
    image: "/images/legacy/project-kafa.svg",
    href: "https://github.com/kenzobakpo123-cell/docket-helpdesk",
    label: "Lihat kode",
    note: "Tautan lama sudah tidak aktif; kode tetap tersedia.",
  },
  {
    name: "Smart Cold Storage",
    type: "Web app · Real-time monitoring",
    description: "Dashboard pemantauan suhu dan kelembapan cold storage ikan secara real-time.",
    image: "/images/legacy/project-cold-storage.svg",
    href: "https://smart-cold-storage-1205d.web.app/",
    label: "Buka proyek",
    note: "Ilustrasi konsep, bukan screenshot.",
  },
  {
    name: "AR Digital AKPOL",
    type: "Portal informasi · Humas",
    description: "Portal Humas Akademi Kepolisian untuk publikasi informasi, berita, dan dokumentasi kegiatan.",
    image: "/images/legacy/project-ardigital.svg",
    href: "https://ardigital.akpol.ac.id/",
    label: "Buka proyek",
    note: "Ilustrasi konsep, bukan screenshot.",
  },
];

export const soundtrack = [
  { id: "76eK5DnqN3ssSgd95IBYmZ", title: "Pambasilet Zura" },
  { id: "6toZIpGo0wsoZvrjIoH83R", title: "The Drum" },
  { id: "0SpbTGAGd5HrmNd0f0QtR0", title: "Tante Culik Aku" },
];
