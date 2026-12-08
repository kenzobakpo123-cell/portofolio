export type GallerySlide = {
  id: string;
  src: string;
  alt: string;
  project: string;
  slug: string;
  kind: string;
  title: string;
  note: string;
  accent: string;
  live?: string;
  fit?: "cover" | "contain";
};

/**
 * A small, curated set of real assets from the projects: live screenshots, field photos from the
 * Harga Pasar research, an illustration from Saji, a Ticketing poster and the Cold Storage launcher.
 */
export const gallerySlides: GallerySlide[] = [
  {
    id: "harga-pasar-live",
    src: "/images/live/harga-pasar.webp",
    alt: "Tampilan halaman depan aplikasi Harga Pasar",
    project: "Harga Pasar",
    slug: "harga-pasar",
    kind: "Aplikasi live",
    title: "Harga dari 54 pasar",
    note: "Harga resmi, laporan warga, dan konfirmasi pengguna dipisahkan supaya angkanya tidak salah dibaca.",
    accent: "#ff9f80",
    live: "https://harga-pasar.vercel.app",
  },
  {
    id: "harga-pasar-johar",
    src: "/images/projects/harga-pasar/markets/johar.jpg",
    alt: "Foto Pasar Johar di Semarang",
    project: "Harga Pasar",
    slug: "harga-pasar",
    kind: "Riset lapangan",
    title: "Data dari pasar asli",
    note: "Pasar Johar menjadi salah satu dari 54 pasar yang masuk ke daftar riset, lengkap dengan sumber fotonya.",
    accent: "#ff9f80",
  },
  {
    id: "saji-live",
    src: "/images/live/saji.webp",
    alt: "Tampilan halaman depan aplikasi Saji",
    project: "Saji",
    slug: "saji",
    kind: "Aplikasi live",
    title: "Resep yang ikut porsi",
    note: "Takaran berubah mengikuti jumlah porsi, lalu mode masak menampilkan satu langkah per layar.",
    accent: "#d9a441",
    live: "https://saji-resep.vercel.app",
  },
  {
    id: "saji-panci",
    src: "/images/projects/saji/panci.svg",
    alt: "Ilustrasi panci dari aplikasi Saji",
    project: "Saji",
    slug: "saji",
    kind: "Ilustrasi",
    title: "Aset dapur Saji",
    note: "Ilustrasi dibuat untuk menemani resep, bukan sekadar hiasan: bentuknya tetap jelas di layar kecil.",
    accent: "#d9a441",
    fit: "contain",
  },
  {
    id: "kasirku-live",
    src: "/images/live/kasirku.webp",
    alt: "Tampilan halaman depan aplikasi Kasirku",
    project: "Kasirku",
    slug: "kasirku",
    kind: "Aplikasi live",
    title: "Kasir dan stok satu layar",
    note: "Tenant, outlet, dan kasir dipisahkan sejak awal supaya alur transaksi tetap rapi.",
    accent: "#caba50",
    live: "https://kasirku-kafa10.vercel.app",
  },
  {
    id: "finwise-live",
    src: "/images/live/finwise.webp",
    alt: "Tampilan halaman depan aplikasi Finwise",
    project: "Finwise",
    slug: "finwise",
    kind: "Aplikasi live",
    title: "Uang harian tetap rapi",
    note: "PWA dengan backup terenkripsi dan pemeriksaan otomatis lewat GitHub Actions.",
    accent: "#e3c98a",
    live: "https://mywallet-kafa10.vercel.app",
  },
  {
    id: "ticketing-poster",
    src: "/images/projects/ticketing/1768502817.jpg",
    alt: "Poster acara dari proyek Ticketing Apps",
    project: "Ticketing Apps",
    slug: "ticketing-apps",
    kind: "Aset acara",
    title: "Poster dan panel tiket",
    note: "Panel admin mengelola acara, kategori, dan pembayaran; pembeli mendapat alur pemesanan sendiri.",
    accent: "#b39cff",
  },
  {
    id: "cold-storage",
    src: "/images/projects/smart-cold-storage/ic_launcher.webp",
    alt: "Ikon aplikasi Smart Cold Storage",
    project: "Smart Cold Storage",
    slug: "smart-cold-storage",
    kind: "Android & IoT",
    title: "Pantau suhu terus jalan",
    note: "Foreground service menjaga pemantauan tetap hidup saat pengguna berpindah layar.",
    accent: "#5fd0e6",
    fit: "contain",
  },
];
