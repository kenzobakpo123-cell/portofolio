---
version: alpha
name: Kafa — Cinematic Bento
description: >
  Portofolio Muhammad Noer Kafabik. Gelap, sinematik, dan berbasis bukti:
  hero sinematik, bento aplikasi live, rail karya horizontal, lalu section
  vertikal untuk tentang, pengalaman, arsip, dan kontak.
updated: 2026-12-06
source_of_truth:
  tokens: app/globals.css
  identity: lib/site.ts
  projects: lib/projects.ts
  profile: lib/profile.ts
  media: lib/media.ts
  hero: components/ui/elias-author-hero.tsx

colors:
  base:
    ink: "#070911"
    ink-2: "#0b1120"
    panel: "#121c2f"
    panel-2: "#18263e"
    panel-3: "#20304c"
  text:
    cream: "#e3e1d4"
    cream-dim: "#cbbca9"
    muted: "#8d98ab"
    blue-soft: "#9dbce8"
  lines:
    line: "rgb(227 225 212 / 14%)"
    line-strong: "rgb(227 225 212 / 28%)"
  brand:
    gold: "#caba50"
    gold-hover: "#ded09a"
    navy: "#1b318c"
    blue: "#325f9a"
    white-soft: "rgb(255 255 255 / 2%)"
  section_accents:
    proof: "#caba50"
    about: "#5fd0e6"
    experience: "#7bd88f"
    work: "#b39cff"
    archive: "#ff9f80"
    contact: "#caba50"
  status:
    live: "#7bd88f"
    danger: "#ff6b5e"
    warning: "#f5c451"
  project_accents:
    harga-pasar: "#c65f36"
    saji: "#b8842f"
    kasirku: "#2f6f63"
    finwise: "#3d5a80"
    stokpintar: "#8a5a44"
    docket: "#5d5f79"
    ticketing-apps: "#7a4e7e"
    smart-cold-storage: "#2d728f"
    todo-app: "#6b705c"

typography:
  display:
    family: "Inter"
    fallback: ["Segoe UI", "ui-sans-serif", "system-ui", "sans-serif"]
    weights: [700, 800, 900]
    tracking: "-0.055em"
    line_height: 1.03
  body:
    family: "Inter"
    fallback: ["Segoe UI", "ui-sans-serif", "system-ui", "sans-serif"]
    size: "15px"
    line_height: 1.6
  mono:
    family: "DM Mono"
    fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"]
    use: "label, metadata, angka, navigasi"
  scale:
    hero_name: "container-scoped: 14.35cqw (first) / 21.4cqw (last)"
    section_title: "clamp(2rem, 4.4vw, 3.9rem)"
    contact_title: "clamp(3rem, 7vw, 7rem)"
    lead: "0.9rem"
    body: "0.78rem–0.86rem"
    mono_label: "0.5rem–0.62rem"
    eyebrow_tracking: "0.16em"
    mono_label_tracking: "0.05em–0.12em"

layout:
  shell: "min(1320px, calc(100% - 48px))"
  shell_gutter: "24px"
  section_padding: "clamp(72px, 8.5vw, 124px) 0"
  section_scroll_margin: "92px"
  hero_min_height: "100svh"
  bento_columns: "minmax(0, 1.6fr) minmax(280px, 0.85fr)"
  bento_aside_rows: "1fr auto 1fr"
  about_columns: "minmax(240px, 320px) minmax(0, 1fr)"
  contact_columns: "minmax(0, 1.2fr) minmax(300px, 0.8fr)"
  rail_card_width: "clamp(280px, 32vw, 412px)"
  rail_gap: "16px"
  breakpoints:
    wide: "1080px"
    tablet: "900px"
    nav: "760px"
    mobile: "640px"
    small: "520px"

spacing:
  scale: [2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 28, 32, 40, 48, 60, 72, 96, 124]
  card_padding: "18px–28px"
  card_gap: "16px"
  stack_gap: "8px–24px"

radii:
  card: "20px"
  panel: "18px"
  window: "13px"
  tile: "14px–16px"
  row: "8px"
  pill: "999px"
  legacy_sharp: "2px–3px"

borders:
  hairline: "1px solid rgb(227 225 212 / 14%)"
  strong: "1px solid rgb(227 225 212 / 28%)"
  accent: "1px solid color-mix(in srgb, var(--accent) 52%, transparent)"

elevation:
  card: "linear-gradient(150deg, #121c2f, #0b1120 82%)"
  card_hover_shadow: "0 30px 60px -42px color-mix(in srgb, var(--accent) 65%, black)"
  dock_background: "rgb(7 9 17 / 82%)"
  dock_blur: "blur(18px) saturate(130%)"
  dock_shadow: "0 24px 60px -34px rgb(0 0 0 / 90%)"
  glow_strength: "6%–28% accent mixed into transparent"

motion:
  ease_out: "cubic-bezier(0.16, 1, 0.3, 1)"
  ease_standard: "ease"
  durations:
    hover: "200ms–340ms"
    reveal: "880ms"
    dock: "520ms"
    hero_reveal: "800ms–900ms"
    ambient: "2.4s–18s"
  reveal:
    distance: "32px"
    blur: "7px"
    stagger: "52ms–190ms"
    trigger_threshold: 0.12
  rail:
    interval: "7000ms"
    progress: "7s linear"
    focus_scale: "0.935–1"
    focus_opacity: "0.58–1"
    snap: "x mandatory"
    wrap_behavior: "snap, never glide across the whole rail"
  rules:
    - "Animasi hanya transform, opacity, dan filter."
    - "Auto-advance berhenti saat tab hidden, hover, fokus, atau reduced motion."
    - "Tidak ada tombol play untuk slide ambient."
    - "Reduced motion: semua reveal langsung tampil, animasi dekoratif dimatikan."

components:
  dock: "pill, fixed, muncul setelah hero"
  hero: "signature Elias — jangan dibangun ulang"
  bento_app: "window screenshot + nomor + nama + kategori + open"
  bento_status: "status magang + CTA kontak"
  bento_stats: "09 repo / 04 live / 06 sertifikat"
  section_head: "index pill + eyebrow + title + lead"
  about: "portrait sticky + fakta + stack + pendidikan + keahlian + sertifikat"
  experience: "2 kartu magang + link sertifikat"
  rail: "9 kartu proyek, 4 live, dot + panah + progress"
  archive: "tabel 9 repo"
  contact: "judul besar + sosial + email + copy"
  case_page: "vertikal, kelas case-*, tetap dipertahankan"
---

# DESIGN.md — Kafa, Cinematic Bento

## Overview

Portofolio ini ditujukan untuk dua pembaca: **HR/rekruter** yang butuh penilaian cepat, dan **reviewer teknis** yang ingin memeriksa bukti. Karena itu urutannya sengaja: bukti dulu, cerita kemudian.

Karakter visualnya: **gelap, tenang, sinematik, dan rapi** — bukan ramai. Animasi dipakai untuk memandu perhatian dan memberi rasa premium, bukan untuk pamer. Semua klaim harus punya bukti: aplikasi live, repo, sertifikat, atau pengalaman nyata.

Prinsip:

1. **Bukti lebih penting dari klaim.** Jangan tambah angka, proyek, atau sertifikat yang tidak ada di sumber data.
2. **Satu section, satu aksen.** Aksen berganti per section supaya alur terasa hidup, tapi tidak pernah lebih dari satu warna utama.
3. **Motion mengarahkan, bukan menghalangi.** Tidak ada scroll-jacking. Konten harus tetap terbaca saat animasi dimatikan.
4. **Konsisten dengan hero.** Hero adalah signature; section lain mengikuti bahasanya, bukan sebaliknya.
5. **Mobile tetap utuh.** Tidak ada teks terpotong, tidak ada overflow horizontal, target sentuh tetap nyaman.

## Colors

| Token | Nilai | Pemakaian |
| --- | --- | --- |
| `--ink` | `#070911` | Latar utama halaman |
| `--ink-2` | `#0b1120` | Ujung gradient kartu |
| `--panel` | `#121c2f` | Awal gradient kartu |
| `--panel-2` / `--panel-3` | `#18263e` / `#20304c` | Lapisan sekunder, mark institusi |
| `--cream` | `#e3e1d4` | Teks utama |
| `--cream-dim` | `#cbbca9` | Teks sekunder |
| `--muted` | `#8d98ab` | Metadata, lead, keterangan |
| `--gold` | `#caba50` | Aksen utama, CTA, emphasis |
| `--blue-soft` | `#9dbce8` | Link sekunder, label mono |
| `--line` | `rgb(227 225 212 / 14%)` | Garis pemisah |
| `--line-strong` | `rgb(227 225 212 / 28%)` | Border yang perlu terasa |

Aksen section:

- **Bukti** — gold `#caba50`
- **Tentang** — cyan `#5fd0e6`
- **Pengalaman** — green `#7bd88f`
- **Karya** — violet `#b39cff`
- **Arsip** — coral `#ff9f80`
- **Kontak** — gold `#caba50`

Aturan:

- Latar hanya dari keluarga `ink`/`panel`. Jangan pakai putih penuh atau abu terang sebagai latar section.
- Em/penekanan judul memakai aksen section, bukan gradient text.
- Aksen proyek hanya untuk status/link/glow kartu proyek, bukan untuk seluruh section.
- Status live memakai hijau `#7bd88f`; jangan pakai merah untuk hal yang bukan error.
- Kontras teks body minimal 4.5:1. `--muted` hanya untuk teks pendukung, bukan paragraf utama.
- Glass/blur hanya untuk dock dan tag kecil di atas foto — jangan dipakai di kartu konten.

## Typography

Dua keluarga saja:

- **Inter** — display, judul, body. Bobot 700–900 untuk judul, 400–600 untuk body.
- **DM Mono** — label, metadata, nomor, navigasi kecil, status. Selalu uppercase untuk label.

Skala:

- Hero name: besar, rapat, hampir memenuhi layar.
- Section title: `clamp(2rem, 4.4vw, 3.9rem)`, weight 800, tracking `-0.055em`, line-height `1.03`.
- Contact title: `clamp(3rem, 7vw, 7rem)`.
- Lead: `0.9rem`, line-height `1.8`, maksimal `68ch`.
- Body kartu: `0.78rem–0.86rem`, line-height `1.65–1.8`.
- Mono label: `0.5rem–0.62rem`, tracking `0.05em–0.12em`.
- Eyebrow: `0.62rem`, tracking `0.16em`, uppercase, gold.

Aturan:

- Judul section memakai `<em>` untuk satu frasa penekanan. Jangan lebih dari satu.
- Angka statistik besar boleh weight 800 dan tracking negatif; label di bawahnya mono uppercase.
- Jangan memakai font baru tanpa alasan kuat.
- Jangan menulis paragraf panjang dengan mono; mono hanya untuk metadata.
- Gunakan `font-variant-numeric: tabular-nums` untuk deretan angka yang sejajar.

## Layout

Struktur beranda:

1. **Hero** — `100svh`, memakai komponen Elias apa adanya.
2. **Bukti** (`#bukti`) — bento 4 aplikasi live + aside status/statistik/ringkasan.
3. **Tentang** (`#tentang`) — portrait sticky + isi vertikal.
4. **Pengalaman** (`#pengalaman`) — 2 kartu magang.
5. **Karya** (`#kerja`) — rail horizontal 9 proyek.
6. **Arsip** (`#arsip`) — tabel 9 repo.
7. **Kontak** (`#kontak`) — CTA + info kontak + footer.

Grid:

- Shell: `min(1320px, calc(100% - 48px))`, tengah.
- Section: padding `clamp(72px, 8.5vw, 124px) 0`, border-top hairline, `scroll-margin-top: 92px`.
- Bento: `1.6fr / 0.85fr`; aplikasi 2 kolom; aside 3 baris `1fr auto 1fr` agar tingginya sejajar.
- Tentang: kolom portrait `240–320px` + isi fleksibel; portrait sticky di desktop.
- Rail: kartu `clamp(280px, 32vw, 412px)`, gap `16px`, scroll-snap.
- Arsip: tabel 5 kolom; di mobile kolom jenis/link turun ke baris kedua.
- Kontak: `1.2fr / 0.8fr`; di bawah `900px` menjadi satu kolom.

Breakpoint:

- `1080px` — bento jadi satu kolom; aside 2 kolom.
- `900px` — tentang dan kontak satu kolom; portrait tidak sticky.
- `760px` — nav dock disembunyikan, sisakan brand + GitHub.
- `640px` — kartu bento, fakta, dan sertifikat satu kolom; rail card `min(84vw, 340px)`.
- `520px` — progress rail disembunyikan, kontrol tetap ada.

## Elevation and Depth

Kedalaman dibangun dari **garis tipis + gradient gelap + glow aksen**, bukan drop shadow tebal.

- Kartu: border `--line`, gradient `150deg` dari `--panel` ke `--ink-2`, radius `20px`.
- Hover kartu: naik `-5px`, border menjadi aksen 52–55%, shadow lembut 30–60px dengan aksen 65% dicampur hitam.
- Glow: radial di pojok kartu, opacity `0.5` saat diam dan `1` saat hover.
- Dock: satu-satunya elemen dengan blur + shadow kuat, karena mengambang di atas konten.
- Badge/foto: jangan pakai shadow ganda; cukup border + gradient.

## Shapes

- Kartu besar dan panel: `18px–20px`.
- Jendela screenshot: `13px`.
- Tile kecil/fakta: `14px–16px`.
- Baris tabel: `8px` (di dalam container `16px`).
- Pill (status, tag, CTA): `999px`.
- Kotak sharp `2px–3px` hanya untuk elemen legacy/mark institusi; jangan campur dengan kartu rounded dalam satu kelompok.

## Components

### Dock navigasi

- Pill fixed di atas, muncul setelah hero lewat.
- Isi: brand `K.` + nama pendek, 5 anchor section, CTA GitHub.
- Saat tersembunyi: `opacity 0`, `transform translate(-50%, -140%)`, `inert`, dan `aria-hidden`.
- Muncul dengan `520ms` ease-out. Di mobile nav dihilangkan, brand + GitHub tetap.

### Hero

- Komponen Elias adalah signature: nama besar, portrait spotlight, splash, nav sendiri.
- Jangan membangun ulang hero dari nol. Perubahan hero harus lewat props/token, bukan menimpa struktur.
- Hero memakai latar gelap dengan aurora cyan/violet/gold yang sangat halus.

### Kartu aplikasi live (bento)

- Anatomi: window bar (3 titik + host) → screenshot 16:10 → nomor + nama + kategori + tombol open.
- Screenshot harus asli dari aplikasi live, `object-fit: cover`, `object-position: top center`.
- Seluruh kartu adalah link ke aplikasi live. Hover: lift + border aksen + zoom screenshot `1.04`.
- Jangan menaruh teks panjang di dalam kartu; deskripsi ada di section lain.

### Kartu aside

- **Status**: dot hijau berdenyut, “Terbuka untuk magang”, salinan singkat, link ke kontak di bawah.
- **Statistik**: 3 angka (`09`, `04`, `06`) dengan label mono; angka harus dihitung dari data, bukan hardcode baru.
- **Sekilas**: ringkasan 2–3 baris + link ke tentang.

### Section head

- Anatomi: pill index (`00`–`05`) + eyebrow mono + judul + lead.
- Satu `<em>` aksen per judul.
- Lead maksimal `68ch`, warna `--muted`.

### Tentang

- Portrait sticky di desktop, frame 4:5, cutout contain di bawah.
- Tag “Open to internship” dan catatan lokasi.
- Kutipan motto dalam kartu kecil.
- Fakta 3 kolom, stack chip, kartu pendidikan + keahlian, lalu panel sertifikat 2 kolom.

### Pengalaman

- Dua kartu, border kiri gold, mark institusi, periode mono, ringkasan, link sertifikat.
- Jangan menambah pengalaman fiktif.

### Rail karya

- 9 kartu: 4 live (punya screenshot) + 5 repo (monogram).
- Kontrol: panah kiri/kanan, dot, counter `01/09`, progress bar.
- Auto-advance `7s` hanya saat rail terlihat; pause saat hover/focus; berhenti saat tab hidden.
- Reduced motion: tidak auto-advance, progress tidak beranimasi.
- Keyboard: `ArrowLeft` / `ArrowRight` pada track.
- Tidak ada tombol play/pause.

### Arsip

- Tabel 9 repo: nomor, nama, jenis, status, link.
- Link: Aplikasi (jika live), GitHub, Catatan.
- Status live gold, repo muted.

### Kontak & footer

- Judul besar, lead, social row.
- Panel kontak: email, sosial, tombol copy email.
- Footer: copyright + kembali ke atas.
- Email sumber kebenaran: `lib/site.ts`.

### Halaman studi kasus

- Tetap vertikal dan memakai kelas `case-*`.
- Jangan mengubah struktur `app/proyek/[slug]` hanya untuk kebutuhan beranda.
- Visual language (warna, border, tipografi) harus sama dengan beranda.

## Motion

Motion adalah bagian dari identitas, tetapi harus terasa **mahal dan tenang**.

Token:

- Ease utama: `cubic-bezier(0.16, 1, 0.3, 1)`.
- Hover: `200ms–340ms`.
- Reveal on-scroll: `880ms`, jarak `32px`, blur `7px`, stagger `52–190ms`.
- Judul section: kata naik bergantian `1040ms`, langkah `52ms`.
- Rail: interval `7000ms`, progress `7s linear`, fokus kartu `0.935–1` skala / `0.58–1` opacity.
- Dock: `520ms`.
- Ambient: pulse `2.4s`, aurora `18s`.

Aturan:

- Hanya `transform`, `opacity`, dan `filter` yang dianimasikan.
- Reveal hanya aktif setelah JS berjalan; tanpa JS konten tetap terlihat.
- `prefers-reduced-motion: reduce` → semua reveal langsung tampil, animasi dekoratif `none`, auto-advance berhenti.
- Hentikan timer saat `document.hidden`.
- Jangan mengunci scroll pengguna. Jangan membuat animasi yang menunda akses ke konten.
- Untuk animasi baru yang lebih berani (parallax, teks pecah, transisi section), tetap patuhi aturan di atas dan sediakan fallback reduced motion.
- Setiap kontrol animasi harus punya `aria-label` yang jelas dan bisa dioperasikan keyboard.
- Hero punya timing sendiri (splash, reveal, spotlight) yang ter-scope di komponennya. Jangan menyalin angka hero ke section lain tanpa alasan.
- Nomor bab raksasa di belakang section head adalah lapisan dekoratif (`::before` + `data-chapter`), ikut reveal dan parallax halus; disembunyikan di bawah `1080px`.

## Imagery

- Bukti visual harus asli: screenshot aplikasi live, foto profil, logo institusi, sertifikat.
- Jangan memakai mockup palsu, UI rekaan, atau gambar AI untuk mengklaim produk.
- Screenshot aplikasi: rasio 16:10, crop dari atas, tanpa distorsi.
- Portrait: cutout transparan, `object-fit: contain`, posisi bawah tengah.
- Alt text dalam bahasa Indonesia dan menjelaskan konteks, bukan nama file.
- Semua gambar lewat `next/image` dengan `sizes` yang sesuai.

## Accessibility

- Skip link ke `#main` di semua halaman.
- Fokus terlihat: outline `2px solid var(--gold)`, offset `3px`.
- Dock tersembunyi memakai `inert` + `aria-hidden`, bukan hanya opacity.
- Rail bisa difokuskan dan dioperasikan dengan tombol panah.
- Tombol ikon wajib punya `aria-label`.
- Jangan mengandalkan warna saja untuk status; sertakan teks “Live”/“Repo”.
- Hormati `prefers-reduced-motion`.
- Target sentuh minimal `36px`; ideal `44px` untuk aksi utama.

## Voice and Content

- Bahasa Indonesia santai tapi rapi, sudut pandang orang pertama.
- Kalimat pendek. Hindari buzzword korporat dan klaim tanpa bukti.
- Angka harus bisa dilacak ke `lib/projects.ts`, `lib/profile.ts`, atau `lib/site.ts`.
- Contoh nada: “Empat aplikasi di sini bisa langsung dicoba.” bukan “Solusi inovatif berbasis teknologi terkini.”
- Jangan menyebut teknologi yang tidak dipakai di repo.
- Jangan menambah proyek, sertifikat, atau pengalaman baru tanpa data.

## Do's and Don'ts

**Do**

- Pertahankan hero Elias dan bukti live apa adanya.
- Pakai satu aksen per section.
- Hitung statistik dari data.
- Beri jarak napas lebar antar-section.
- Uji di 390px, 820px, dan 1440px.
- Sediakan fallback reduced motion untuk setiap animasi baru.

**Don't**

- Jangan membangun ulang hero dari nol.
- Jangan menambah library animasi berat tanpa alasan.
- Jangan memakai scroll-jacking atau animasi yang menahan konten.
- Jangan memakai gradient text, neon berlebihan, atau bayangan tebal.
- Jangan mengubah halaman studi kasus menjadi horizontal.
- Jangan menyentuh repo/aplikasi lain (Harga Pasar, Saji, Kasirku, MyWallet, keuangan-pribadi).
- Jangan commit aset yang tidak dipakai.

## Implementation Notes

- Token warna, tipografi, spacing, radius, dan motion tinggal di `app/globals.css`.
- Identitas dan kontak: `lib/site.ts` (sumber kebenaran email).
- Proyek dan aksen: `lib/projects.ts`.
- Pendidikan, magang, sertifikat, skill, sosial: `lib/profile.ts`.
- Path gambar: `lib/media.ts`.
- Gaya hero ter-scope di `components/ui/elias-author-hero.tsx`; jangan timpa tanpa alasan.
- Kelas beranda memakai prefix `pro-*`, `bento-*`, `rail-*`, `about-*`.
- Kelas studi kasus memakai prefix `case-*`.
- Sebelum deploy: `npm run lint`, `npm run typecheck`, `npm run build`, lalu cek 390px / 820px / 1440px dan mode reduced motion.

Checklist section baru:

1. Punya tujuan yang jelas dan tidak menduplikasi section lain.
2. Memakai token yang sudah ada; token baru harus ditambahkan di sini dulu.
3. Punya satu aksen section.
4. Reveal dan hover memakai aturan motion di atas.
5. Lolos reduced motion dan keyboard.
6. Tidak menambah klaim tanpa sumber data.
