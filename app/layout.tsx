import type { Metadata, Viewport } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.handle} — Portofolio kerja`,
    template: `%s — ${site.handle}`,
  },
  description:
    "Catatan proyek @kenzobakpo123-cell: aplikasi web, Android, dan alat internal yang benar-benar bisa dipakai. Dibaca oleh HRD, tech lead, dan product.",
  applicationName: "Portofolio Kerja",
  authors: [{ name: site.name, url: site.github }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: site.url,
    siteName: "Portofolio Kerja",
    title: `${site.handle} — Portofolio kerja`,
    description: "Sembilan repo GitHub, empat di antaranya sudah live. Bukan sekadar daftar tools.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.handle} — Portofolio kerja`,
    description: "Aplikasi yang bisa dipakai, bukan cuma jalan di localhost.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f4efe4",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>
        <a className="skip-link" href="#main">
          Lewati ke konten
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
