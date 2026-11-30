# Portofolio Kerja — @kenzobakpo123-cell

Portofolio berbentuk **catatan kerja**, bukan sekadar daftar tools. Semua proyek diambil dari repo GitHub publik `kenzobakpo123-cell`; empat di antaranya ditampilkan lebih dulu karena sudah live atau punya keputusan teknis yang menarik.

- **Live:** https://portofolio-kafa10.vercel.app
- **GitHub:** https://github.com/kenzobakpo123-cell/portofolio
- **Sumber data proyek:** GitHub REST API akun `kenzobakpo123-cell`, diperbarui manual di `lib/projects.ts`

## Yang ditampilkan

| bagian | isi |
| --- | --- |
| Hero | siapa, peran, 3 angka bukti, dan status terbuka |
| Pilihan kerja | 4 proyek unggulan dengan toggle sudut pandang HRD / Tech Lead / Product |
| Proses | riset → bangun → uji & deploy |
| Stack | alat yang benar-benar dipakai di repo |
| Arsip | 5 proyek lain termasuk latihan dan yang belum punya domain produksi |
| Studi kasus | halaman `/proyek/[slug]` untuk kesembilan proyek |
| Kontak | email, GitHub, dan tombol salin email |

## Stack

Next.js 16 App Router, React 19, TypeScript, ESLint 9, dan CSS global tanpa framework UI. Tidak ada database: seluruh konten proyek berada di `lib/projects.ts` sehingga halaman bisa dirender statis dan cepat.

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

Nama tampilan, email, GitHub, dan lokasi ada di `lib/site.ts`. Nilai awal memakai username GitHub dan email yang terpasang di git lokal. Sesuaikan sebelum membagikan ke HRD jika diperlukan.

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
