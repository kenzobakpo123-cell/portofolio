import Link from "next/link";

const nav = [
  { href: "#tentang", label: "About Me" },
  { href: "#pengalaman", label: "Proffesional Experience" },
  { href: "#kerja", label: "Selected Project" },
  { href: "#organisasi", label: "Organizational" },
  { href: "#prestasi", label: "Achievements" },
  { href: "#pelatihan", label: "Technical Training" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <nav aria-label="Navigasi utama">
        <ul className="nav-list">
          {nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
