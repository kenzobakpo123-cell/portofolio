"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { groupLabels, isVector, mediaItems, type MediaGroup, type MediaItem } from "@/lib/media";

type Filter = "semua" | MediaGroup;

const filters: Filter[] = [
  "semua",
  "harga-pasar",
  "saji",
  "ticketing",
  "kasirku",
  "mywallet",
  "smart-cold-storage",
];

function filterLabel(filter: Filter): string {
  return filter === "semua" ? "Semua" : groupLabels[filter];
}

export function VisualGallery() {
  const [active, setActive] = useState<Filter>("semua");
  const [selected, setSelected] = useState<MediaItem | null>(null);

  const items = active === "semua" ? mediaItems : mediaItems.filter((item) => item.group === active);

  useEffect(() => {
    if (!selected) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setSelected(null);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <div className="gallery-wrap">
      <div className="gallery-toolbar">
        <div className="gallery-filters" role="group" aria-label="Filter galeri">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={filter === active ? "gallery-filter is-active" : "gallery-filter"}
              aria-pressed={filter === active}
              onClick={() => setActive(filter)}
            >
              {filterLabel(filter)}
            </button>
          ))}
        </div>
        <span className="gallery-count">
          {items.length} aset · klik untuk perbesar
        </span>
      </div>

      <div className="gallery-grid">
        {items.map((item) => (
          <button
            key={item.src}
            type="button"
            className="gallery-tile"
            onClick={() => setSelected(item)}
            aria-label={`Perbesar ${item.label}`}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 680px) 50vw, (max-width: 1100px) 33vw, 20vw"
              style={{ objectFit: "cover" }}
              unoptimized={isVector(item.src)}
            />
            <span className="gallery-tile-label">
              <small>{groupLabels[item.group]}</small>
              <strong>{item.label}</strong>
            </span>
          </button>
        ))}
      </div>

      {selected ? (
        <div className="gallery-modal" role="dialog" aria-modal="true" aria-label={selected.label} onClick={() => setSelected(null)}>
          <div className="gallery-modal-inner" onClick={(event) => event.stopPropagation()}>
            <button className="gallery-close" type="button" onClick={() => setSelected(null)} aria-label="Tutup gambar">
              ×
            </button>
            <div className="gallery-modal-image">
              <Image
                src={selected.src}
                alt={selected.alt}
                fill
                sizes="(max-width: 900px) 100vw, 80vw"
                style={{ objectFit: "contain" }}
                unoptimized={isVector(selected.src)}
              />
            </div>
            <div className="gallery-modal-caption">
              <span>{groupLabels[selected.group]}</span>
              <strong>{selected.label}</strong>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
