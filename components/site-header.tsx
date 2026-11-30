import Link from "next/link";
import { site } from "@/lib/site";

const nav = [
  { href: "/#kerja", label: "Kerja" },
  { href: "/#galeri", label: "Galeri" },
  { href: "/#proses", label: "Proses" },
  { href: "/#arsip", label: "Arsip" },
  { href: "/#kontak", label: "Kontak" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link href="/" className="brand" aria-label="Kembali ke beranda">
          <span className="brand-mark" aria-hidden="true">
            K
          </span>
          <span className="brand-text">
            <strong>{site.handle}</strong>
            <small>{site.role}</small>
          </span>
        </Link>

        <nav aria-label="Navigasi utama">
          <ul className="nav-list">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <a className="header-github" href={site.github} target="_blank" rel="noreferrer">
          GitHub <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}
