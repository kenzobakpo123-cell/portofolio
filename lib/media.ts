export type MediaGroup =
  | "harga-pasar"
  | "saji"
  | "ticketing"
  | "kasirku"
  | "mywallet"
  | "smart-cold-storage";

export type MediaItem = {
  src: string;
  alt: string;
  label: string;
  group: MediaGroup;
};

export const profilePhoto = "/images/profile/foto-1-cutout.webp";
export const profileSpotlight = "/images/profile/foto-1-devmode.webp";

export const liveShots: Record<string, string> = {
  "harga-pasar": "/images/live/harga-pasar.webp",
  saji: "/images/live/saji.webp",
  kasirku: "/images/live/kasirku.webp",
  finwise: "/images/live/finwise.webp",
};

export const groupLabels: Record<MediaGroup, string> = {
  "harga-pasar": "Harga Pasar",
  saji: "Saji",
  ticketing: "Ticketing",
  kasirku: "Kasirku",
  mywallet: "MyWallet",
  "smart-cold-storage": "Cold Storage",
};

const hp = "/images/projects/harga-pasar/";
const saji = "/images/projects/saji/";
const tiket = "/images/projects/ticketing/";

export const mediaItems: MediaItem[] = [
  { src: `${hp}markets/johar.jpg`, alt: "Foto Pasar Johar di Semarang", label: "Pasar Johar", group: "harga-pasar" },
  { src: `${hp}markets/bulu.jpg`, alt: "Foto Pasar Bulu di Semarang", label: "Pasar Bulu", group: "harga-pasar" },
  { src: `${hp}products/ayam-potong.jpg`, alt: "Foto ayam potong dari galeri Harga Pasar", label: "Ayam potong", group: "harga-pasar" },
  { src: `${hp}products/bawang-merah.jpg`, alt: "Foto bawang merah dari galeri Harga Pasar", label: "Bawang merah", group: "harga-pasar" },
  { src: `${hp}products/bawang-putih.jpg`, alt: "Foto bawang putih dari galeri Harga Pasar", label: "Bawang putih", group: "harga-pasar" },
  { src: `${hp}products/beras.jpg`, alt: "Foto beras dari galeri Harga Pasar", label: "Beras", group: "harga-pasar" },
  { src: `${hp}products/cabai-merah.jpg`, alt: "Foto cabai merah dari galeri Harga Pasar", label: "Cabai merah", group: "harga-pasar" },
  { src: `${hp}products/cabai-rawit.jpg`, alt: "Foto cabai rawit dari galeri Harga Pasar", label: "Cabai rawit", group: "harga-pasar" },
  { src: `${hp}products/gula-pasir.jpg`, alt: "Foto gula pasir dari galeri Harga Pasar", label: "Gula pasir", group: "harga-pasar" },
  { src: `${hp}products/ikan-bandeng.jpg`, alt: "Foto ikan bandeng dari galeri Harga Pasar", label: "Ikan bandeng", group: "harga-pasar" },
  { src: `${hp}products/ikan-lele.jpg`, alt: "Foto ikan lele dari galeri Harga Pasar", label: "Ikan lele", group: "harga-pasar" },
  { src: `${hp}products/minyak-goreng.jpg`, alt: "Foto minyak goreng dari galeri Harga Pasar", label: "Minyak goreng", group: "harga-pasar" },
  { src: `${hp}products/tahu.jpg`, alt: "Foto tahu dari galeri Harga Pasar", label: "Tahu", group: "harga-pasar" },
  { src: `${hp}products/telur-ayam.jpg`, alt: "Foto telur ayam dari galeri Harga Pasar", label: "Telur ayam", group: "harga-pasar" },
  { src: `${hp}products/tempe.jpg`, alt: "Foto tempe dari galeri Harga Pasar", label: "Tempe", group: "harga-pasar" },
  { src: `${hp}products/tomat.jpg`, alt: "Foto tomat dari galeri Harga Pasar", label: "Tomat", group: "harga-pasar" },

  { src: `${saji}mangkok.svg`, alt: "Ilustrasi mangkok dari aplikasi Saji", label: "Mangkok", group: "saji" },
  { src: `${saji}panci.svg`, alt: "Ilustrasi panci dari aplikasi Saji", label: "Panci", group: "saji" },
  { src: `${saji}papasan.svg`, alt: "Ilustrasi papasan dari aplikasi Saji", label: "Papasan", group: "saji" },
  { src: `${saji}teko.svg`, alt: "Ilustrasi teko dari aplikasi Saji", label: "Teko", group: "saji" },
  { src: `${saji}ulekan.svg`, alt: "Ilustrasi ulekan dari aplikasi Saji", label: "Ulekan", group: "saji" },
  { src: `${saji}wajan.svg`, alt: "Ilustrasi wajan dari aplikasi Saji", label: "Wajan", group: "saji" },

  { src: `${tiket}1768502817.jpg`, alt: "Poster acara dari galeri Ticketing Apps", label: "Poster acara 01", group: "ticketing" },
  { src: `${tiket}1768502889.jpg`, alt: "Poster acara dari galeri Ticketing Apps", label: "Poster acara 02", group: "ticketing" },
  { src: `${tiket}1768503005.jpg`, alt: "Poster acara dari galeri Ticketing Apps", label: "Poster acara 03", group: "ticketing" },
  { src: `${tiket}1768503340.jpg`, alt: "Poster acara dari galeri Ticketing Apps", label: "Poster acara 04", group: "ticketing" },
  { src: `${tiket}1768504223.jpg`, alt: "Poster acara dari galeri Ticketing Apps", label: "Poster acara 05", group: "ticketing" },
  { src: `${tiket}1768504232.jpg`, alt: "Poster acara dari galeri Ticketing Apps", label: "Poster acara 06", group: "ticketing" },
  { src: `${tiket}1768504253.jpg`, alt: "Poster acara dari galeri Ticketing Apps", label: "Poster acara 07", group: "ticketing" },
  { src: `${tiket}1768504287.jpg`, alt: "Poster acara dari galeri Ticketing Apps", label: "Poster acara 08", group: "ticketing" },
  { src: `${tiket}1768504905.jpg`, alt: "Poster acara dari galeri Ticketing Apps", label: "Poster acara 09", group: "ticketing" },
  { src: `${tiket}1768504957.jpg`, alt: "Poster acara dari galeri Ticketing Apps", label: "Poster acara 10", group: "ticketing" },
  { src: `${tiket}1768505058.jpg`, alt: "Poster acara dari galeri Ticketing Apps", label: "Poster acara 11", group: "ticketing" },
  { src: `${tiket}1768505249.jpg`, alt: "Poster acara dari galeri Ticketing Apps", label: "Poster acara 12", group: "ticketing" },
  { src: `${tiket}1769062679.jpg`, alt: "Poster acara dari galeri Ticketing Apps", label: "Poster acara 13", group: "ticketing" },
  { src: `${tiket}1769062860.png`, alt: "Poster acara dari galeri Ticketing Apps", label: "Poster acara 14", group: "ticketing" },
  { src: `${tiket}1769062981.jpg`, alt: "Poster acara dari galeri Ticketing Apps", label: "Poster acara 15", group: "ticketing" },
  { src: `${tiket}bengtix-logo.svg`, alt: "Logo Bengtix dari proyek Ticketing Apps", label: "Logo Bengtix", group: "ticketing" },
  { src: `${tiket}logo_bengkod.png`, alt: "Logo Bengkod dari proyek Ticketing Apps", label: "Logo Bengkod", group: "ticketing" },
  { src: `${tiket}logo_bengkod.svg`, alt: "Logo Bengkod berbentuk SVG", label: "Logo Bengkod SVG", group: "ticketing" },

  { src: "/images/projects/kasirku/icon.svg", alt: "Ikon aplikasi Kasirku", label: "Ikon Kasirku", group: "kasirku" },
  { src: "/images/projects/mywallet/icon-512.png", alt: "Ikon aplikasi MyWallet", label: "Ikon MyWallet", group: "mywallet" },
  { src: "/images/projects/mywallet/icon-maskable-512.png", alt: "Ikon maskable aplikasi MyWallet", label: "Ikon maskable MyWallet", group: "mywallet" },
  { src: "/images/projects/smart-cold-storage/ic_launcher.webp", alt: "Ikon aplikasi Smart Cold Storage", label: "Ikon Cold Storage", group: "smart-cold-storage" },
  { src: "/images/projects/smart-cold-storage/ic_launcher_round.webp", alt: "Ikon bulat aplikasi Smart Cold Storage", label: "Ikon bulat Cold Storage", group: "smart-cold-storage" },
];

export const projectCovers: Record<string, string> = {
  "harga-pasar": `${hp}markets/johar.jpg`,
  saji: `${saji}panci.svg`,
  kasirku: "/images/projects/kasirku/icon.svg",
  finwise: "/images/projects/mywallet/icon-512.png",
  "ticketing-apps": `${tiket}1768502817.jpg`,
  "smart-cold-storage": "/images/projects/smart-cold-storage/ic_launcher.webp",
};

export function mediaForSlug(slug: string): MediaItem[] {
  const groupBySlug: Record<string, MediaGroup> = {
    "harga-pasar": "harga-pasar",
    saji: "saji",
    kasirku: "kasirku",
    finwise: "mywallet",
    "ticketing-apps": "ticketing",
    "smart-cold-storage": "smart-cold-storage",
  };
  const group = groupBySlug[slug];
  return group ? mediaItems.filter((item) => item.group === group) : [];
}

export function isVector(src: string): boolean {
  return src.endsWith(".svg");
}
