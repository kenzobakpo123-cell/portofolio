# Portofolio — Muhammad Noer Kafabik

Portofolio berbentuk **studio visual gelap-elektrik**: intro loader, tipografi besar, foto asli, empat kartu aplikasi live dengan screenshot asli, tabel arsip sembilan repo, dan catatan studi kasus per proyek. Identitas, pendidikan, sertifikat, dan riwayat magang diambil dari portofolio sebelumnya di `https://portokafa.netlify.app/`. Semua proyek GitHub tetap diambil dari repo publik `kenzobakpo123-cell`; empat yang sudah live tampil sebagai kartu, semuanya tetap terdaftar di tabel arsip. Tidak ada metrik, foto, atau screenshot rekaan.

- **Live:** https://portofolio-kafa10.vercel.app
- **GitHub:** https://github.com/kenzobakpo123-cell/portofolio
- **Sumber data proyek:** GitHub REST API akun `kenzobakpo123-cell`, diperbarui manual di `lib/projects.ts`
- **Sumber data profil:** portofolio lama Netlify, disusun di `lib/profile.ts`

## Yang ditampilkan

| bagian | isi |
| --- | --- |
| Hero | intro loader, foto profil, nama lengkap, peran, music player, dan 4 angka bukti |
| Tentang | bio asli, pendidikan, dua pengalaman magang, data diri, dan bahasa |
| Bukti live | 4 aplikasi live dengan screenshot asli, langsung bisa dibuka |
| Galeri visual | aset dari repo, bisa difilter per proyek dan diperbesar |
| Catatan & bukti | 6 sertifikat asli, magang, dan keahlian |
| Arsip | tabel 9 repo: status live/repo, link aplikasi, GitHub, dan catatan |
| Studi kasus | halaman `/proyek/[slug]` untuk kesembilan proyek, lengkap dengan aset visual yang tersedia |
| Kontak | email, LinkedIn, GitHub, Instagram, dan tombol salin email |
| CV | `/cv` — CV bahasa Inggris satu halaman A4, plus tautan unduh PDF |

## Stack

Next.js 16 App Router, React 19, TypeScript, ESLint 9, `next/image`, dan CSS global tanpa framework UI. Tidak ada database: konten proyek ada di `lib/projects.ts`, data profil di `lib/profile.ts`, daftar aset visual di `lib/media.ts`, sehingga halaman bisa dirender statis dan cepat. Foto, sertifikat, logo institusi, ilustrasi proyek lama, dan aset repo disimpan lokal di `public/images/`. Pemutar Spotify diizinkan lewat `frame-src` pada CSP.

## Jalankan lokal

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

Pemeriksaan sebelum deploy:

```bash
npm run lint
npm run typecheck
npm run build
```

## CV bahasa Inggris

`/cv` adalah dokumen terpisah dari beranda: latar terang, aksen gold tipis, tipografi serif untuk nama, dan satu kolom baca yang aman untuk ATS. Isinya hanya data yang sudah ada — 4 aplikasi live, 2 magang, sertifikat BNSP, keahlian, pendidikan, dan bahasa. Tidak ada metrik baru.

- Halaman: `app/cv/page.tsx`, gaya di `app/cv/cv.css` (semua kelas `cv-*` di-scope agar tema gelap tidak berubah).
- PDF siap kirim: `public/cv/muhammad-noer-kafabik-cv.pdf` (A4, satu halaman, teks bisa dipilih, tautan aktif).
- QR di halaman mengarah ke portofolio live: `public/cv/qr.svg`.
- Dock beranda disembunyikan di `/cv`; halaman punya bar sendiri (kembali + unduh PDF).
- Tautan masuk ada di bagian Kontak beranda dan footer.

Hasilkan ulang PDF setelah mengubah isi CV (butuh Chrome/Chromium dan server lokal):

```bash
npm run dev
npm run cv:pdf
# atau: npm run cv:pdf -- --url http://localhost:3001/cv
```

Script menolak hasil lebih dari satu halaman. Set `CHROME_PATH` bila Chrome tidak ada di lokasi standar.

## Menambah atau mengubah proyek

Edit `lib/projects.ts`. Setiap entri punya:

- identitas: `slug`, `name`, `repoName`, `tagline`, `category`, `updated`
- tautan: `repo`, opsional `live`
- cerita: `problem`, `role`, `approach`, `result`, `metrics`
- tiga sudut pandang: `lenses.hrd`, `lenses.teknis`, `lenses.produk`
- `featured: true` untuk memasukkan proyek ke bagian atas

`generateStaticParams()` di `app/proyek/[slug]/page.tsx` otomatis membuat halaman untuk setiap slug. Sitemap juga mengikuti data yang sama.

## Identitas & kontak

Nama lengkap (`Muhammad Noer Kafabik`), panggilan (`Kafa`), handle GitHub, LinkedIn, Instagram, peran, lokasi, pendidikan, fokus, bahasa, status, dan email ada di `lib/site.ts`. Pendidikan, magang, 6 sertifikat, keahlian, dan proyek lama ada di `lib/profile.ts`. Foto profil ada di `public/images/profile/foto.jpg` dan dirujuk dari `lib/media.ts`. Sumber aset profil: `https://portokafa.netlify.app/`.

## Keamanan & metadata

- Security headers: CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy, COOP, CORP.
- `X-Powered-By` dimatikan.
- Metadata, Open Graph image, favicon, robots, dan sitemap disiapkan melalui App Router.
- Tidak ada API rahasia atau variabel lingkungan wajib.

## Repo yang tercakup

1. `harga-pasar` — layanan publik, data resmi Semarang
2. `saji` — buku resep dengan mode masak
3. `kasirku` — POS multi-tenant untuk UMKM
4. `mywallet` — Finwise, catatan keuangan PWA
5. `stokpintar` — inventaris + prediksi restock
6. `docket-helpdesk` — helpdesk internal dengan SLA
7. `ticketing-apps` — tiket acara Laravel
8. `Smart-Cold-Storage` — Android Kotlin untuk monitoring
9. `todo-app` — latihan CRUD Flask + Docker

Semua tautan repo mengarah ke akun GitHub yang sama. Proyek tanpa domain produksi sengaja tidak memakai tautan live palsu.
