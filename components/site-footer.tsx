import Link from "next/link";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div>
          <p className="footer-mark" aria-hidden="true">
            K.
          </p>
          <p className="footer-note">
            Dibuat sebagai catatan kerja, bukan sekadar daftar tools. Semua proyek di sini
            berasal dari repo GitHub yang sama.
          </p>
        </div>
        <div className="footer-links">
          <a href={site.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={`mailto:${site.email}`}>Email</a>
          <Link href="/#kerja">Lihat kerja</Link>
        </div>
        <p className="footer-year">© {new Date().getFullYear()} {site.handle}</p>
      </div>
    </footer>
  );
}
