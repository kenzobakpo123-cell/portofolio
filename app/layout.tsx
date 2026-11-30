import type { Metadata, Viewport } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Portofolio`,
    template: `%s — ${site.shortName}`,
  },
  description:
    "Portofolio Muhammad Noer Kafabik — Web Developer & IT Support. Proyek GitHub, sertifikat BNSP, pengalaman magang, dan bukti visual aslinya.",
  applicationName: "Portofolio Muhammad Noer Kafabik",
  authors: [{ name: site.name, url: site.github }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: site.url,
    siteName: "Portofolio Muhammad Noer Kafabik",
    title: `${site.name} | Portofolio`,
    description:
      "Sembilan repo GitHub, enam sertifikat, dua pengalaman magang, dan galeri aset asli dari repo.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | Portofolio`,
    description: "Web Developer & IT Support yang menyelesaikan pekerjaan sampai bisa dipakai.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#030612",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>
        <div className="starfield" aria-hidden="true" />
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
