"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="shell state-page">
      <p className="eyebrow">Ada yang salah</p>
      <h1>Halaman gagal dimuat.</h1>
      <p>Coba sekali lagi. Kalau masih error, saya perlu tahu tautan apa yang kamu buka.</p>
      <button className="button button-dark" type="button" onClick={reset}>
        Coba lagi
      </button>
    </div>
  );
}
