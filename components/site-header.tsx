import Link from "next/link";
import { site } from "@/lib/site";

const nav = [
  { href: "/#beranda", label: "Beranda" },
  { href: "/#tentang", label: "Tentang" },
  { href: "/#karya", label: "Karya" },
  { href: "/#galeri", label: "Galeri" },
  { href: "/#bukti", label: "Bukti" },
  { href: "/#kontak", label: "Kontak" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link href="/" className="mascot" aria-label="Muhammad Noer Kafabik, beranda">
        <svg viewBox="0 0 48 48" role="img" aria-label="Ikon wajah tersenyum">
          <path d="M24 2C12.4 2 3 10.7 3 21.5c0 7.1 4.1 13.2 10.3 16.7L10 46l12-5.7c.7.1 1.3.2 2 .2 11.6 0 21-8.6 21-19.2S35.6 2 24 2Z" />
          <ellipse cx="17" cy="19" rx="2.7" ry="3.6" className="mascot-eye" />
          <ellipse cx="31" cy="19" rx="2.7" ry="3.6" className="mascot-eye" />
          <path d="M16 28c2.1 3.2 4.8 4.8 8 4.8s5.9-1.6 8-4.8" className="mascot-smile" />
        </svg>
      </Link>

      <nav aria-label="Navigasi utama">
        <ul className="nav-list">
          {nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
          <li>
            <a href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub Muhammad Noer Kafabik">
              GitHub ↗
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
