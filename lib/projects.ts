export type LensKey = "hrd" | "teknis" | "produk";

export type ProjectMetric = {
  label: string;
  value: string;
};

export type Project = {
  slug: string;
  name: string;
  repoName: string;
  tagline: string;
  category: string;
  updated: string;
  featured: boolean;
  monogram: string;
  accent: string;
  stack: string[];
  live?: string;
  liveLabel?: string;
  repo: string;
  role: string;
  problem: string;
  approach: string[];
  result: string[];
  metrics: ProjectMetric[];
  lenses: Record<LensKey, string>;
  note?: string;
};

const REPO_BASE = "https://github.com/kenzobakpo123-cell";

export const projects: Project[] = [
  {
    slug: "harga-pasar",
    name: "Harga Pasar",
    repoName: "harga-pasar",
    tagline: "Perbandingan harga bahan pokok di 54 pasar tradisional Semarang.",
    category: "Layanan publik",
    updated: "Nov 2026",
    featured: true,
    monogram: "HP",
    accent: "#c65f36",
    stack: ["Next.js 16", "React 19", "TypeScript", "Prisma 6", "MySQL", "Zod 4", "jose", "bcryptjs", "Arcjet", "Vitest", "Vercel"],
    live: "https://harga-pasar.vercel.app",
    liveLabel: "Buka aplikasi",
    repo: `${REPO_BASE}/harga-pasar`,
    role: "Full-stack, riset data, keamanan, deploy",
    problem:
      "Info harga bahan pokok tersebar di grup chat dan cepat basi. Data resmi SIHARPA hanya memberi rentang tertinggi dan terendah per komoditas, bukan harga per lapak.",
    approach: [
      "Mengumpulkan 54 pasar dari daftar resmi Dinas Perdagangan Kota Semarang dan 14 komoditas dari SIHARPA.",
      "Membuat alur laporan warga berstatus PENDING, lalu disetujui atau ditolak admin, lalu bisa dikonfirmasi pengguna lain.",
      "Menambahkan sesi dengan refresh rotation, 2FA TOTP, kode cadangan, audit log, dan pembatasan laju request.",
      "Memakai foto produk dan foto pasar yang benar-benar sesuai, lengkap dengan penulis dan lisensinya.",
    ],
    result: [
      "Aplikasi bisa dipakai publik tanpa login untuk membaca harga.",
      "Semua angka awal punya sumber resmi; tidak ada harga per pasar yang direka-reka.",
      "Lint, typecheck, test, dan build lolos; deployment produksi berstatus Ready.",
    ],
    metrics: [
      { label: "pasar resmi", value: "54" },
      { label: "komoditas", value: "14" },
      { label: "titik harga resmi", value: "28" },
    ],
    lenses: {
      hrd: "Menyelesaikan masalah warga nyata dengan data yang bisa dipertanggungjawabkan, lalu menyerahkan produk yang langsung bisa dipakai.",
      teknis: "Merancang schema relasional, alur moderasi berbasis peran, sesi aman, audit log, dan pipeline deploy otomatis.",
      produk: "Membedakan harga resmi, laporan warga, dan konfirmasi pengguna supaya pembaca tidak salah mengartikan angka.",
    },
  },
  {
    slug: "saji",
    name: "Saji",
    repoName: "saji",
    tagline: "Buku resep Indonesia yang enak dipakai sambil memasak.",
    category: "Kebutuhan sehari-hari",
    updated: "Nov 2026",
    featured: true,
    monogram: "SA",
    accent: "#b8842f",
    stack: ["Next.js", "React", "TypeScript", "PWA", "Vercel"],
    live: "https://saji-resep.vercel.app",
    liveLabel: "Buka aplikasi",
    repo: `${REPO_BASE}/saji`,
    role: "Full-stack, UX dapur, PWA",
    problem:
      "Resep di kebanyakan situs ditulis untuk dibaca dari awal sampai akhir. Di dapur, tangan basah, api menyala, dan layar bisa mati.",
    approach: [
      "Membuat takaran yang mengikuti jumlah porsi, termasuk gram, sendok, butir, dan pecahan.",
      "Menyediakan mode masak satu langkah per layar dengan timer dan kontrol keyboard.",
      "Menambahkan daftar belanja tanpa memaksa pengunjung membuat akun.",
      "Memasang aplikasi sebagai PWA agar bisa dipakai berulang dari layar utama.",
    ],
    result: [
      "Resep bisa diikuti langkah demi langkah tanpa menggulir halaman.",
      "Pengguna bisa mengubah porsi dan langsung melihat takaran baru.",
      "Aplikasi tetap ringan dan bisa dipakai publik.",
    ],
    metrics: [
      { label: "takaran adaptif", value: "Ya" },
      { label: "mode masak", value: "1 langkah" },
      { label: "daftar belanja", value: "Tanpa akun" },
    ],
    lenses: {
      hrd: "Melihat kebutuhan kecil di dapur lalu menerjemahkannya menjadi pengalaman yang benar-benar lebih cepat dipakai.",
      teknis: "Membangun antarmuka yang ringan, state yang sederhana, dan kemampuan PWA tanpa ketergantungan berat.",
      produk: "Mengurangi gesekan: tidak ada paksaan login hanya untuk menyusun daftar belanja.",
    },
  },
  {
    slug: "kasirku",
    name: "Kasirku",
    repoName: "kasirku",
    tagline: "Kasir dan stok untuk UMKM, dikelola dari satu dashboard agency.",
    category: "UMKM & bisnis",
    updated: "Nov 2026",
    featured: true,
    monogram: "KK",
    accent: "#2f6f63",
    stack: ["Next.js", "TypeScript", "Prisma", "MySQL", "PWA", "Vercel"],
    live: "https://kasirku-kafa10.vercel.app",
    liveLabel: "Buka aplikasi",
    repo: `${REPO_BASE}/kasirku`,
    role: "Full-stack, model tenant, alur kasir",
    problem:
      "UMKM sering mencatat penjualan dan stok terpisah. Agensi atau freelancer yang melayani banyak toko butuh satu tempat untuk mengelola tenant klien.",
    approach: [
      "Memisahkan tenant, outlet, dan kasir dalam satu model data yang jelas.",
      "Menyusun alur kasir PWA: keranjang, diskon, pembayaran, struk cetak, dan struk email otomatis.",
      "Menambahkan stok minimum, riwayat mutasi, member, dan laporan gabungan untuk agensi.",
      "Menerjemahkan paket harga menjadi batas fitur yang bisa dipahami calon pelanggan.",
    ],
    result: [
      "Alur kasir dan stok berada dalam satu dashboard yang sama.",
      "Model paket Gratis, Pro, dan Agency sudah dirumuskan dengan jelas.",
      "Aplikasi tersedia secara publik untuk dicoba.",
    ],
    metrics: [
      { label: "tenant", value: "Multi" },
      { label: "struk", value: "Email otomatis" },
      { label: "paket", value: "3" },
    ],
    lenses: {
      hrd: "Mampu memahami model bisnis, bukan hanya menulis fitur: tenant, paket harga, dan pengguna akhir dibedakan sejak awal.",
      teknis: "Membangun batas data antar-tenant, alur transaksi, mutate stok, dan integrasi pengiriman struk.",
      produk: "Merancang paket harga dan batasan fitur yang masuk akal untuk agensi maupun pemilik toko.",
    },
  },
  {
    slug: "finwise",
    name: "Finwise / MyWallet",
    repoName: "mywallet",
    tagline: "Catatan keuangan pribadi yang rapi, aman, dan bisa dipakai seperti aplikasi.",
    category: "Keuangan pribadi",
    updated: "Nov 2026",
    featured: true,
    monogram: "FW",
    accent: "#3d5a80",
    stack: ["Next.js 16", "React 19", "TypeScript", "Prisma 6", "MySQL", "PWA", "Vitest"],
    live: "https://mywallet-kafa10.vercel.app",
    liveLabel: "Buka aplikasi",
    repo: `${REPO_BASE}/mywallet`,
    role: "Full-stack, keamanan data, CI",
    problem:
      "Catatan keuangan pribadi sering berantakan di spreadsheet atau aplikasi yang harus dipasang dari toko aplikasi.",
    approach: [
      "Menyajikan pencatatan keuangan sebagai PWA yang bisa dipasang dari browser.",
      "Menambahkan backup terenkripsi agar data tidak hanya bergantung pada satu perangkat.",
      "Menyiapkan workflow CI dan backup otomatis di GitHub Actions.",
      "Menjaga urusan deploy tetap terpisah dari project lain.",
    ],
    result: [
      "Aplikasi bisa dipakai seperti aplikasi native tanpa rilis ke toko aplikasi.",
      "Backup dan pemeriksaan kode berjalan otomatis lewat GitHub Actions.",
      "Fokus keamanan dan kerapian data menjadi ciri utama proyek ini.",
    ],
    metrics: [
      { label: "mode", value: "PWA" },
      { label: "backup", value: "Terenkripsi" },
      { label: "otomasi", value: "CI + backup" },
    ],
    lenses: {
      hrd: "Peduli pada kerapian dan keamanan data pengguna, dengan otomasi yang membuat perkembangan proyek tetap terlihat.",
      teknis: "Menggabungkan PWA, Prisma, enkripsi backup, test otomatis, dan workflow GitHub Actions.",
      produk: "Memilih browser sebagai media utama agar aplikasi mudah dipakai tanpa halaman toko aplikasi.",
    },
    note: "Repo bernama mywallet; produk yang ditampilkan bernama Finwise sesuai README repo.",
  },
  {
    slug: "stokpintar",
    name: "StokPintar",
    repoName: "stokpintar",
    tagline: "Inventaris dengan rekomendasi restock dan prediksi stok habis.",
    category: "Algoritma & inventaris",
    updated: "Nov 2026",
    featured: false,
    monogram: "SP",
    accent: "#8a5a44",
    stack: ["Python", "Flask", "Bootstrap 5", "SQLite/MySQL", "CRUD"],
    repo: `${REPO_BASE}/stokpintar`,
    role: "Backend, algoritma, UI",
    problem:
      "Pencatatan stok sering berhenti di daftar barang. Pemilik usaha butuh tahu mana yang harus segera di-restok dan kira-kira habis kapan.",
    approach: [
      "Membuat CRUD produk dan transaksi stok masuk serta stok keluar.",
      "Menerapkan merge sort buatan sendiri untuk mengurutkan urgensi restock.",
      "Menambahkan prediksi hari habis berdasarkan pola pemakaian.",
      "Menjaga login, hash password, rate limiting, dan CSRF protection.",
    ],
    result: [
      "Dashboard menampilkan produk yang paling mendesak di-restok.",
      "Perhitungan urgensi dibuat sendiri, bukan sekadar memanggil sorted().",
      "Struktur kode Flask rapi dan mudah dikembangkan.",
    ],
    metrics: [
      { label: "sortir", value: "Merge sort" },
      { label: "prediksi", value: "Hari habis" },
      { label: "akses", value: "Login + CSRF" },
    ],
    lenses: {
      hrd: "Menunjukkan kemampuan berpikir algoritmik sekaligus memahami kebutuhan lapangan.",
      teknis: "Menerapkan merge sort manual, pengamanan login, dan pemisahan struktur Flask.",
      produk: "Mengubah data transaksi menjadi rekomendasi yang bisa langsung ditindaklanjuti.",
    },
  },
  {
    slug: "docket-helpdesk",
    name: "Docket",
    repoName: "docket-helpdesk",
    tagline: "Portal helpdesk internal dengan tiket, SLA, dan tiga peran pengguna.",
    category: "Internal tools",
    updated: "Okt 2026",
    featured: false,
    monogram: "DK",
    accent: "#5d5f79",
    stack: ["Python", "Flask", "Flask-Login", "SQLAlchemy", "Flask-Limiter", "Jinja2"],
    repo: `${REPO_BASE}/docket-helpdesk`,
    role: "Full-stack, alur tiket, notifikasi",
    problem:
      "Permintaan bantuan IT lewat chat atau lisan mudah terlewat dan sulit dilacak sampai selesai.",
    approach: [
      "Membuat alur tiket dari karyawan ke tim IT dalam satu antrean yang sama.",
      "Membedakan peran karyawan, IT, dan super admin dengan batas akses jelas.",
      "Menambahkan kategori kendala, percakapan per tiket, dan pengingat SLA.",
      "Menyiapkan walidata super admin sebelum akun karyawan diberi akses.",
    ],
    result: [
      "Status dan percakapan tiket bisa dilihat oleh kedua pihak.",
      "Pengajuan akses melalui proses persetujuan, bukan langsung aktif.",
      "Pengingat SLA membantu tiket tidak berlarut.",
    ],
    metrics: [
      { label: "peran", value: "3" },
      { label: "status", value: "Terlacak" },
      { label: "SLA", value: "Ada pengingat" },
    ],
    lenses: {
      hrd: "Paham bahwa alur kerja internal butuh jejak, tanggung jawab, dan status yang jelas.",
      teknis: "Mengelola autentikasi, otorisasi per peran, rate limiting, dan penjadwalan pengingat.",
      produk: "Menyatukan pelapor dan penangani dalam satu objek tiket yang sama.",
    },
    note: "Belum dipasang domain produksi; hanya kode dan README yang tersedia di GitHub.",
  },
  {
    slug: "ticketing-apps",
    name: "Ticketing Apps",
    repoName: "ticketing-apps",
    tagline: "Aplikasi tiket acara dengan panel admin, kategori, dan pembayaran.",
    category: "E-commerce tiket",
    updated: "Nov 2026",
    featured: false,
    monogram: "TA",
    accent: "#7a4e7e",
    stack: ["Laravel", "Blade", "Tailwind CSS", "MySQL", "Docker"],
    repo: `${REPO_BASE}/ticketing-apps`,
    role: "Backend, panel admin, deployment",
    problem:
      "Penjualan tiket acara membutuhkan pemisahan antara pengelola acara dan pembeli, termasuk kategori tiket dan metode pembayaran.",
    approach: [
      "Membangun panel admin untuk event, kategori, tiket, tipe pembayaran, dan riwayat.",
      "Menyediakan halaman pengguna untuk memilih acara, memesan, dan melihat order.",
      "Menambahkan middleware admin untuk memisahkan hak akses.",
      "Menyiapkan Dockerfile dan konfigurasi deployment.",
    ],
    result: [
      "Alur admin dan pembeli terpisah dengan jelas.",
      "Struktur Laravel memakai controller, model, request, dan middleware yang konsisten.",
      "Proyek bisa dijalankan dengan konfigurasi container.",
    ],
    metrics: [
      { label: "panel", value: "Admin + user" },
      { label: "tiket", value: "Berkategori" },
      { label: "deploy", value: "Docker" },
    ],
    lenses: {
      hrd: "Bisa bekerja pada aplikasi yang menyentuh transaksi dan hak akses, bukan hanya tampilan.",
      teknis: "Menggunakan pola Laravel standar: controller, model, request, middleware, dan migrasi.",
      produk: "Memisahkan pengelola acara dari pembeli agar alur pemesanan tidak membingungkan.",
    },
  },
  {
    slug: "smart-cold-storage",
    name: "Smart Cold Storage",
    repoName: "Smart-Cold-Storage",
    tagline: "Aplikasi Android untuk memantau dan memberi peringatan cold storage.",
    category: "Android & IoT",
    updated: "Nov 2026",
    featured: false,
    monogram: "CS",
    accent: "#2d728f",
    stack: ["Kotlin", "Jetpack Compose", "Android", "Firebase", "Foreground Service"],
    repo: `${REPO_BASE}/Smart-Cold-Storage`,
    role: "Android, UI, monitoring service",
    problem:
      "Kondisi cold storage perlu dipantau terus-menerus agar perubahan suhu atau status perangkat segera diketahui.",
    approach: [
      "Membangun layar Home, Monitoring, Alert, dan Settings dengan Jetpack Compose.",
      "Menambahkan MonitoringService untuk pemantauan di latar belakang.",
      "Menyiapkan konfigurasi Firebase melalui google-services.json.",
      "Memisahkan state monitoring ke dalam ViewModel.",
    ],
    result: [
      "Antarmuka Android modern dengan beberapa layar yang saling terhubung.",
      "Pemantauan tidak berhenti ketika pengguna berpindah layar.",
      "Struktur project Gradle Kotlin DSL rapi dan siap dikembangkan.",
    ],
    metrics: [
      { label: "layar", value: "4" },
      { label: "bahasa", value: "Kotlin" },
      { label: "mode", value: "Foreground service" },
    ],
    lenses: {
      hrd: "Berani masuk ke platform Android dan memahami kebutuhan pemantauan berkelanjutan.",
      teknis: "Menggunakan Compose, ViewModel, foreground service, dan konfigurasi Firebase.",
      produk: "Memisahkan monitoring harian dari pengaturan dan notifikasi penting.",
    },
  },
  {
    slug: "todo-app",
    name: "Todo App",
    repoName: "todo-app",
    tagline: "Latihan CRUD tugas sederhana dengan Flask dan Docker.",
    category: "Dasar & latihan",
    updated: "Okt 2026",
    featured: false,
    monogram: "TD",
    accent: "#6b705c",
    stack: ["Python", "Flask", "HTML", "Docker"],
    repo: `${REPO_BASE}/todo-app`,
    role: "Full-stack dasar",
    problem:
      "Latihan kecil untuk memastikan alur dasar aplikasi web: membuat, membaca, mengubah, dan menghapus data berjalan rapi.",
    approach: [
      "Membuat server Flask dengan aplikasi Python yang ringkas.",
      "Menyiapkan template HTML untuk antarmuka daftar tugas.",
      "Membungkus aplikasi dengan Dockerfile agar mudah dijalankan ulang.",
      "Menjaga struktur tetap minimal agar mudah dibaca.",
    ],
    result: [
      "CRUD dasar berjalan dari awal sampai akhir.",
      "Aplikasi bisa dijalankan dengan satu container.",
      "Menjadi contoh bahwa proyek kecil pun perlu kerapian.",
    ],
    metrics: [
      { label: "operasi", value: "CRUD" },
      { label: "ukuran", value: "Ringkas" },
      { label: "jalankan", value: "Docker" },
    ],
    lenses: {
      hrd: "Menunjukkan konsistensi: bahkan latihan kecil pun disiapkan dengan rapi dan bisa dijalankan ulang.",
      teknis: "Menguasai dasar Flask, template HTML, dan containerisasi.",
      produk: "Fokus pada satu kebutuhan saja tanpa menambahkan fitur yang tidak perlu.",
    },
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
export const archiveProjects = projects.filter((project) => !project.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export const lensLabels: Record<LensKey, string> = {
  hrd: "HRD",
  teknis: "Tech Lead",
  produk: "Product",
};

export const totalLiveProjects = projects.filter((project) => project.live).length;
