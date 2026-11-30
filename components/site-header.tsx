import Link from "next/link";
import { site } from "@/lib/site";

const nav = [
  { href: "/#tentang", label: "Tentang" },
  { href: "/#pengalaman", label: "Pengalaman" },
  { href: "/#kerja", label: "Proyek" },
  { href: "/#organisasi", label: "Organisasi" },
  { href: "/#prestasi", label: "Prestasi" },
  { href: "/#pelatihan", label: "Pelatihan" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link href="/" className="header-brand" aria-label={`${site.name}, beranda`}>
          <span className="header-mark" aria-hidden="true">K.</span>
          <span className="header-name">{site.name}</span>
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

        <a className="header-contact" href={`mailto:${site.email}`}>
          Kontak <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}
