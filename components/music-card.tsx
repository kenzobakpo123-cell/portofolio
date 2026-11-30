"use client";

import { useState } from "react";
import { soundtrack } from "@/lib/profile";

export function MusicCard() {
  const [active, setActive] = useState(0);
  const track = soundtrack[active];

  return (
    <aside className="music-card" aria-label="Soundtrack pilihan">
      <svg className="music-lightning" viewBox="0 0 90 170" fill="none" aria-hidden="true">
        <path d="M56 0 23 72l23-5-25 91 49-105-30 6L68 0Z" />
        <path d="m22 72 25-5m1 22-27 69" />
      </svg>

      <div className="music-heading">
        <div>
          <p className="mono-label">MUSIC PLAYER · SPOTIFY</p>
          <h2>Soundtrack Pilihan</h2>
        </div>
        <span className="equalizer" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
      </div>

      <p className="music-intro">Pilih lagu, lalu tekan play di pemutar. Aku memang kerja paling enak dengan iringan musik.</p>

      <div className="track-list" role="group" aria-label="Pilih lagu Spotify">
        {soundtrack.map((item, index) => (
          <button
            key={item.id}
            type="button"
            className={index === active ? "track-button is-active" : "track-button"}
            aria-pressed={index === active}
            onClick={() => setActive(index)}
            title={item.title}
          >
            {item.title}
          </button>
        ))}
      </div>

      <iframe
        key={track.id}
        className="spotify-frame"
        src={`https://open.spotify.com/embed/track/${track.id}?utm_source=generator`}
        title={`Spotify: ${track.title}`}
        loading="lazy"
        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
        allowFullScreen
      />

      <p className="music-note">Backsound tidak diputar otomatis. Browser akan meminta izin sebelum suara terdengar.</p>
    </aside>
  );
}
