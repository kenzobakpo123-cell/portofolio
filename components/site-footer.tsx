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
            Dibuat sebagai catatan kerja: repo GitHub, sertifikat, magang, dan gambar asli.
            Tidak ada metrik atau screenshot rekaan.
          </p>
        </div>
        <div className="footer-links">
          {socials.map((item) => (
            <a key={item.kind} href={item.href} target="_blank" rel="noreferrer">
              {item.label} ↗
            </a>
          ))}
          <Link href="/#karya">Lihat karya</Link>
        </div>
        <div className="footer-meta">
          <a href={site.previousUrl} target="_blank" rel="noreferrer">
            Portofolio sebelumnya ↗
          </a>
          <p>© {new Date().getFullYear()} {site.shortName} · Dibuat dengan rasa ingin tahu.</p>
        </div>
      </div>
    </footer>
  );
}
