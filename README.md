# Portofolio Kerja — @kenzobakpo123-cell

Portofolio berbentuk **studio portofolio**: foto profil, tipografi besar, kartu proyek berbasis gambar, dan galeri aset asli dari repo. Semua proyek diambil dari repo GitHub publik `kenzobakpo123-cell`; empat di antaranya ditampilkan lebih dulu karena sudah live atau punya keputusan teknis yang menarik. Tidak ada metrik, foto, atau screenshot rekaan.

- **Live:** https://portofolio-kafa10.vercel.app
- **GitHub:** https://github.com/kenzobakpo123-cell/portofolio
- **Sumber data proyek:** GitHub REST API akun `kenzobakpo123-cell`, diperbarui manual di `lib/projects.ts`

## Yang ditampilkan

| bagian | isi |
| --- | --- |
| Hero | foto profil, identitas, peran, status terbuka, dan 4 angka bukti |
| Pilihan kerja | 4 proyek unggulan dengan gambar asli + toggle sudut pandang HRD / Tech Lead / Product |
| Galeri visual | 45 aset dari repo, bisa difilter per proyek dan diperbesar |
| Cara kerja | tiga prinsip: sumber dulu, bangun untuk dipakai, sampai produksi |
| Tentang | foto, data diri, fokus, dan bahasa |
| Arsip | 5 proyek lain termasuk latihan dan yang belum punya domain produksi |
| Studi kasus | halaman `/proyek/[slug]` untuk kesembilan proyek, lengkap dengan aset visual yang tersedia |
| Kontak | email, GitHub, dan tombol salin email |

## Stack

Next.js 16 App Router, React 19, TypeScript, ESLint 9, `next/image`, dan CSS global tanpa framework UI. Tidak ada database: konten proyek ada di `lib/projects.ts`, daftar aset visual ada di `lib/media.ts`, sehingga halaman bisa dirender statis dan cepat. Foto profil dan aset proyek disimpan lokal di `public/images/`.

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

## Menambah atau mengubah proyek

Edit `lib/projects.ts`. Setiap entri punya:

- identitas: `slug`, `name`, `repoName`, `tagline`, `category`, `updated`
- tautan: `repo`, opsional `live`
- cerita: `problem`, `role`, `approach`, `result`, `metrics`
- tiga sudut pandang: `lenses.hrd`, `lenses.teknis`, `lenses.produk`
- `featured: true` untuk memasukkan proyek ke bagian atas

`generateStaticParams()` di `app/proyek/[slug]/page.tsx` otomatis membuat halaman untuk setiap slug. Sitemap juga mengikuti data yang sama.

## Identitas & kontak

Nama tampilan (`kafabik`), handle GitHub, peran, lokasi, fokus, bahasa, status, dan email ada di `lib/site.ts`. Foto profil ada di `public/images/profile/foto.jpg` dan dirujuk dari `lib/media.ts`. Sesuaikan jika data diri yang lebih lengkap sudah tersedia.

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
