"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

const nav = [
  { href: "/#bukti", label: "Bukti" },
  { href: "/#galeri", label: "Galeri" },
  { href: "/#tentang", label: "Tentang" },
  { href: "/#pengalaman", label: "Pengalaman" },
  { href: "/#arsip", label: "Arsip" },
  { href: "/#kontak", label: "Kontak" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [pastHero, setPastHero] = useState(false);
  // Off the home page there is no hero nav, so the dock is always available
  const visible = !isHome || pastHero;

  // On the home page the hero carries its own nav, so the dock only slides in once the hero is nearly gone
  useEffect(() => {
    if (!isHome) return;

    const hero = document.getElementById("beranda");
    if (!hero) return;

    let frame = 0;
    const sync = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setPastHero(window.scrollY > hero.offsetHeight - 96);
      });
    };

    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [isHome]);

  // The CV is a light, standalone document with its own top bar
  if (pathname === "/cv") return null;

  return (
    <header
      className={`pro-dock${visible ? " is-visible" : ""}`}
      aria-label="Navigasi utama"
      aria-hidden={!visible}
      inert={!visible}
    >
      <div className="pro-dock-inner">
        <Link className="pro-dock-brand" href="/" aria-label={`${site.shortName} — beranda`}>
          <span aria-hidden="true">K.</span>
          <strong>{site.shortName}</strong>
        </Link>

        <nav className="pro-dock-nav" aria-label="Bagian halaman">
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <a className="pro-dock-cta" href={site.github} target="_blank" rel="noreferrer">
          GitHub <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}
