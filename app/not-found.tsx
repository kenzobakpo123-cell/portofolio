import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell state-page">
      <p className="eyebrow">404</p>
      <h1>Halaman ini tidak ada di map.</h1>
      <p>Mungkin tautannya salah, atau catatan proyeknya sudah dipindah.</p>
      <Link className="button button-dark" href="/">
        Kembali ke beranda
      </Link>
    </div>
  );
}
