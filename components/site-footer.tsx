import Link from "next/link";
import { socials } from "@/lib/profile";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div>
          <p className="footer-name">
            <span aria-hidden="true">K.</span> {site.name.toUpperCase()}
          </p>
          <p className="footer-note">
            Portofolio ini merangkum aplikasi live, sertifikat, magang, dan aset visual yang benar-benar tersedia.
          </p>
        </div>
        <div className="footer-links">
          {socials.map((item) => (
            <a key={item.kind} href={item.href} target="_blank" rel="noreferrer">
              {item.label} ↗
            </a>
          ))}
          <Link href="/#bukti">Lihat aplikasi</Link>
          <Link href="/#arsip">Arsip</Link>
        </div>
        <div className="footer-meta">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <p>© {new Date().getFullYear()} {site.shortName} · Dibuat dengan rasa ingin tahu.</p>
        </div>
      </div>
    </footer>
  );
}
