# PROGRESS — LMS LKS TJK (Multi-Bidang)

> Dokumen kesinambungan proyek. Perbarui setiap kali satu tugas agent dimulai, selesai, tertunda, atau gagal. Model AI berikutnya wajib membaca `AGENTS.md` dan file ini sebelum bekerja.

## 1. Status Saat Ini

- **Status:** Laravel 13.48.0 + Inertia React berjalan lokal berdampingan dengan build statis; Laravel terhubung ke database `lms_kompetisi` (tabel sudah dimigrasi, belum ada data) di MySQL Laragon (port 3306).
- **Fase aktif:** Fase 7, Tugas 7.2 (panduan deployment) selesai ditulis (23 Desember 2026); deployment belum dilakukan.
- **Implementasi LMS:** Laravel dan Inertia tersedia dengan satu halaman uji `/uji-inertia`; tabel user/role sudah ada; login/logout tersedia di `/login`; middleware `role:` melindungi `/admin`; policies belum ada.
- **Development lokal:** PHP 8.3.30 dan MySQL Laragon 8.4.3 aktif pada port 3306; koneksi baca-saja berhasil dengan `root@localhost` melalui MySQL client dan PHP PDO. Folder `dtks` tidak aktif, tetapi tetap dicadangkan.
- **Hosting target:** Hostinger shared hosting tetap menjadi target deployment berikutnya; spesifikasi paket belum diverifikasi.
- **Prioritas:** Bangun LMS inti terlebih dahulu.
- **Virtual Lab:** Rencana tahap akhir; belum diimplementasikan.

## 2. Gambaran Proyek

Repository proyek: `https://github.com/ardifjar443/learning-itnsa`

Website saat ini diketahui menggunakan React + Vite dan sebelumnya ditujukan untuk GitHub Pages. Konten pembelajaran telah disusun dalam Markdown dan mencakup modul Linux/Client Server, Network Systems, Troubleshooting, dan Infrastructure Automation. Detail kondisi repository terkini wajib diverifikasi langsung oleh agent.

Tujuan produk adalah mengubah website statis menjadi LMS yang mendukung:
- Admin, instructor/guru, dan student.
- LMS LKS TJK multi-bidang (keputusan 23 Desember 2026): ITNSA bidang pertama, IT Cabling dan bidang lain menyusul. Di UI "kompetisi" disebut **Bidang**; nama tabel, model, dan rute tetap `competitions`.
- Multi-kompetisi; ITNSA menjadi kompetisi pertama.
- Kelas dan keanggotaan siswa.
- Materi dan modul.
- Tugas/latihan dan pengumpulan jawaban.
- Penilaian instruktur dan penilaian otomatis untuk tugas yang memungkinkan.
- Dashboard progress siswa dan monitoring instruktur.
- Pengelolaan pengguna dan kompetisi oleh admin.

## 3. Keputusan Teknis yang Disepakati

| Area | Keputusan |
|---|---|
| Backend | Laravel 13.x (target constraint `^13.17`) |
| Frontend | React JSX + Inertia.js |
| Database | MySQL |
| Build | Vite + npm |
| Bahasa frontend | JavaScript JSX, bukan TypeScript |
| Package manager | npm, bukan Yarn |
| Development lokal | PHP 8.3.30 dan MySQL Laragon 8.4.3; `root@localhost` telah terverifikasi |
| Hosting | Hostinger shared hosting (detail paket dan dukungan environment harus diverifikasi) |
| Authentication | Laravel session authentication |
| Authorization | Middleware + Policies + validasi backend |
| Pola aplikasi | Satu aplikasi Laravel + Inertia, bukan SPA terpisah sebagai default |
| Virtual Lab | Ditunda sampai LMS inti stabil |

Laravel 13 mendukung PHP 8.3 dan MySQL 5.7+; versi lokal yang diperiksa kompatibel. Jangan menganggap detail paket Hostinger (PHP, ekstensi, SSH, Composer, cron, atau batas resource) telah diverifikasi sebelum deployment.

## 4. Rencana Produk dan Urutan Fase

### Fase 0 — Audit dan perencanaan
- [x] Audit struktur repository, branch, dan perubahan lokal.
- [x] Audit package/dependency dan cara build/deploy saat ini.
- [x] Petakan halaman, route, komponen, konten, dan penyimpanan progress yang sudah ada.
- [x] Identifikasi strategi mempertahankan konten Markdown dan diagram topology.
- [x] Buat rancangan arsitektur dan data model awal.
- [ ] Verifikasi kebutuhan hosting Hostinger.

### Fase 1 — Fondasi aplikasi
- [x] Tentukan strategi integrasi Laravel dengan proyek React/Vite yang sudah ada.
- [x] Siapkan skeleton Laravel 13 tanpa menimpa aplikasi statis.
- [x] Siapkan Inertia dan integrasikan React secara bertahap.
- [x] Pastikan satu halaman React dapat dirender melalui Inertia.
- [x] Siapkan konfigurasi database MySQL lokal.
- [x] Dokumentasikan cara development dan build.

### Fase 2 — Autentikasi dan role
- [x] Rancang user dan role.
- [x] Implementasikan login/logout.
- [x] Implementasikan role admin, instructor, student.
- [x] Implementasikan middleware/policies.
- [x] Uji pembatasan akses antar-role.

### Fase 3 — Fondasi multi-kompetisi dan kelas
- [x] Rancang entitas kompetisi.
- [x] Rancang kelas dan keanggotaan.
- [x] Hubungkan materi dengan kompetisi/kelas sesuai kebutuhan.
- [x] Implementasikan pengelolaan kompetisi dan kelas secara bertahap.

### Fase 4 — Materi dan pembelajaran
- [x] Audit format konten Markdown yang sudah ada.
- [x] Tentukan strategi migrasi atau pembacaan konten.
- [x] Implementasikan katalog kompetisi/modul/materi.
- [x] Pertahankan slug, tautan, diagram, aset, dan konten lama.
- [x] Implementasikan status progress materi.

### Fase 5 — Tugas, submission, dan penilaian
- [x] Rancang tipe tugas dan format submission.
- [x] Implementasikan satu alur tugas sederhana terlebih dahulu.
- [x] Implementasikan pengumpulan jawaban.
- [x] Implementasikan penilaian manual oleh instruktur.
- [x] Tambahkan auto-grading hanya untuk tipe soal yang dapat diverifikasi.
- [x] Catat feedback, nilai, status, dan riwayat perubahan secara aman.

### Fase 6 — Dashboard dan monitoring
- [x] Dashboard siswa.
- [x] Dashboard instruktur.
- [x] Monitoring progress per kelas/siswa.
- [x] Rekap nilai dan aktivitas.
- [x] Dashboard admin.

### Fase 7 — Hardening dan deployment LMS
- [x] Pengujian otorisasi dan keamanan.
- [x] Pengujian alur utama end-to-end.
- [x] Optimasi query dan pagination.
- [ ] Siapkan deployment Hostinger.
- [ ] Verifikasi backup, environment, HTTPS, storage, queue/cron bila dibutuhkan.
- [ ] Uji deployment dan prosedur pemulihan.

### Fase 8 — Rencana akhir: Virtual Lab (belum dikerjakan)
- [ ] Validasi hardware server sekolah (CPU, core/thread, RAM, NVMe).
- [ ] Validasi IP publik statis, router, firewall, ISP, dan bandwidth upload.
- [ ] Rancang Virtual Lab Manager terpisah dari LMS.
- [ ] Cisco Lab provider (rencana: GNS3/QEMU; image Cisco harus legal dan berlisensi sesuai ketentuan).
- [ ] Linux Lab provider (rencana: Docker/container).
- [ ] Lab Gateway untuk terminal/console browser.
- [ ] Isolasi sesi, resource quota, timeout, cleanup, audit log.
- [ ] Integrasi hasil lab ke LMS.
- [ ] Uji kapasitas bertahap sebelum membuka akses banyak siswa.

**Penting:** Fase 8 hanya rencana. Jangan mengerjakan atau memasang komponen Virtual Lab selama fase LMS inti, kecuali pengguna secara eksplisit mengubah prioritas.

## 5. Konteks Konten Existing yang Harus Dipertahankan

Menurut `AGENTS.md` yang diberikan:
- `src/content/linux/`: Client Server Environment.
- `src/content/network/`: Network Systems - Cisco Packet Tracer.
- `src/content/troubleshooting/`: Network Troubleshooting - Packet Tracer.
- `src/content/devops/`: Infrastructure Programmable & Automation.
- `src/content/labs/`: soal latihan.
- `src/content/roadmap.md`: roadmap.
- `src/content/kompetensi.md`: kompetensi.
- `src/content/_template.md` dan `src/content/labs/_template.md`: template.
- `src/lib/content.js`: parser konten.
- Diagram ` ```topology ` / ` ```topologi ` didukung oleh `src/components/TopologyDiagram.jsx` dan `src/components/MarkdownRenderer.jsx`.

Riwayat konten dan perubahan sebelumnya tercatat di bagian **Log Perubahan Terbaru** dalam `AGENTS.md`. Baca bagian tersebut sebelum mengubah konten.

Aturan penting:
- Jangan menghapus atau menulis ulang konten lama tanpa alasan dan rencana migrasi.
- Jangan mengubah slug folder/rute atau key LocalStorage tanpa kebutuhan dan strategi migrasi.
- Jangan menaruh konten panjang langsung di komponen React jika dapat dikelola sebagai Markdown.
- Jalankan `npm run build` setelah perubahan konten/parser yang relevan.

## 6. Hasil Verifikasi dan Catatan Terbuka

- Branch aktif `main`; remote `origin` menunjuk ke `ardifjar443/learning-itnsa`. Sebelum audit, hanya `AGENTS.md` dan `PROGRESS.md` yang sudah berubah di worktree; audit tidak mengubah kode aplikasi.
- Struktur aktif: `src/pages/` berisi Home, Roadmap, Materials, Labs, dan SoalLks; `src/components/`, `src/lib/content.js`, `src/content/`, `public/`, serta konfigurasi Vite di root.
- Route memakai `HashRouter`: `/`, `/roadmap`, `/materi`, `/materi/:track/:slug`, `/lab`, `/lab/:slug`, dan `/soal`.
- Konten dibaca dari Markdown dengan eager `import.meta.glob` dan dimasukkan ke bundle saat build. Jumlah file Markdown saat audit: root `src/content` 3; Linux 36; Network 26; Troubleshooting 2; DevOps 7; Labs 18. File modul/template termasuk dalam hitungan folder tersebut.
- Progress, checklist, tema, dan aktivitas masih disimpan per browser melalui LocalStorage; belum ada sinkronisasi akun/server. Key utama yang ditemukan mencakup `itnsa-done-lessons`, `itnsa-done-labs`, `itsna-training-progress-v1`, `itnsa-recent-activity`, dan `itnsa-theme`.
- Deployment saat ini ditujukan ke GitHub Pages: `vite.config.js` memakai `base: '/learning-itnsa/'` dan script `deploy` menjalankan `gh-pages -d dist`. Tidak ditemukan workflow GitHub Actions. README masih menyebut nama repository `itsna-training-hub`, berbeda dari remote aktual.
- `package.json` menyediakan `dev`, `build`, `preview`, dan `deploy`; tidak menyediakan script test/lint. Versi package dalam manifest banyak memakai `latest`, sedangkan `package-lock.json` mengunci versi yang terpasang.
- Runtime lokal terverifikasi: Node.js 24.14.1, npm 11.11.0, PHP 8.3.30, Composer 2.9.5, MySQL client 8.4.3. Ekstensi PHP `PDO`, `pdo_mysql`, dan `mysqli` tersedia. Query baca-saja berhasil ke MySQL Laragon asli di port 3306 (`8.4.3`, `root@localhost`).
- Pemetaan konten untuk Tugas 0.3: ada 92 file Markdown di `src/content/` (Linux 36, Network 26, Troubleshooting 2, DevOps 7, Labs 18, root 3); 67 materi dan 17 latihan setelah file `_modul.md`/template dikecualikan. Ada 64 file konten yang memuat fenced block `topology` atau `topologi`. Dua referensi gambar Markdown—di Network dan Lab 02—menunjuk ke aset yang sama, `public/images/topologi-dasar.svg`.
- Strategi konten: pertahankan `src/content/` sebagai sumber berversi dan format Markdown selama fondasi LMS dibangun; jangan memindah atau mengonversi seluruh konten ke database sekaligus. Integrasi dilakukan per jenis konten dan dapat diverifikasi. Pertahankan `track` + `slug` materi dan `slug` latihan sebagai identitas stabil; perubahan rute atau penyimpanan hanya setelah kompatibilitas lama diuji.
- Strategi diagram/aset: simpan fenced block `topology`/`topologi` apa adanya dan gunakan kembali renderer `TopologyDiagram`; jangan rasterisasi atau mengganti diagram dengan gambar. Pertahankan `topologi-dasar.svg` dan pastikan URL tetap menunjuk ke aset publik `/images/topologi-dasar.svg` saat base path Vite/GitHub Pages tidak lagi berlaku. Inventaris saat ini tidak menemukan referensi gambar Markdown lain.
- Strategi progress: jangan mengganti slug atau key LocalStorage yang sudah ada saat transisi awal. Sebelum menonaktifkan penyimpanan browser, tentukan pemetaan serta mekanisme pemindahan progress ke akun server yang dapat diuji.
- Rancangan integrasi Tugas 0.4: Laravel menjadi aplikasi utama untuk routing, session, validasi, dan akses database; React JSX dirender melalui Inertia, bukan frontend SPA terpisah yang berkomunikasi lewat REST API. File yang ada di `src/pages/` dan `src/components/` dapat diadopsi bertahap; `HashRouter` tidak dijadikan router untuk halaman Inertia.
- Transisi build: pertahankan build statis dan deploy GitHub Pages yang ada sebagai fallback selama migrasi. Build Laravel/Inertia perlu memakai entry Vite sendiri agar `base: '/learning-itnsa/'` dari website statis tidak merusak URL aset Laravel. Satukan/hapus jalur legacy hanya setelah halaman inti dan tautan lama diuji.
- Batas implementasi awal yang disepakati: siapkan skeleton Laravel 13 pada root repository dengan cara yang tidak menimpa `package.json`, `vite.config.js`, `index.html`, `src/`, atau `public/`; belum memasang fitur LMS, mengubah konten, menambah schema/migration, maupun memakai database bisnis yang sudah ada. Konfigurasi koneksi lokal nantinya memakai `.env` yang tidak dilacak Git dan `.env.example` tanpa kredensial.
- Kompatibilitas rute: rute legacy `/#/...` tetap dilayani oleh build statis selama transisi. Halaman Inertia memakai route Laravel path-based; pemetaan atau pengalihan tautan legacy ke route baru perlu ditangani eksplisit sebelum cutover.
- Model data konseptual Tugas 0.5 (belum berupa schema): satu `Competition` memiliki banyak `Module` dan `Class`; `Module` menyimpan slug modul stabil (sekarang `linux`, `network`, `troubleshooting`, `devops`) dan memiliki banyak `LearningItem` bertipe `lesson` atau `exercise`. `Class` wajib terkait ke satu `Competition`; daftar modul yang dipakai kelas melalui relasi kelas-modul, instruktur ditugaskan melalui relasi kelas-instruktur, dan siswa bergabung melalui `ClassMembership`.
- Pemetaan konten: kompetisi pertama adalah ITNSA; `track` pada file latihan saat ini menunjuk ke slug modul, bukan slug kompetisi. Karena itu nilai `linux`, `network`, atau `devops` harus dipetakan ke `Module` milik ITNSA, bukan dijadikan kompetisi. Setiap `LearningItem` mempertahankan slug dan referensi sumber Markdown; materi dikenali dengan pasangan modul + slug, sedangkan slug latihan juga dipertahankan untuk rute lama.
- Ketersediaan tugas: latihan menjadi `LearningItem` bertipe `exercise`; relasi penugasan kelas menyimpan status publikasi dan tenggat kelas tanpa mengubah file Markdown asal. Submission dan progress server belum dirancang pada tugas ini dan tidak termasuk schema awal.
- Otorisasi konseptual: peran akun (`admin`, `instructor`, `student`) tidak menggantikan pemeriksaan relasi kelas. Admin dapat memiliki lingkup global; instructor hanya mengelola kelas yang ditugaskan; student hanya mengakses kelas yang memiliki keanggotaan aktif. Kompetisi, kelas, modul, dan item konten tetap memiliki relasi eksplisit agar tidak mengunci aplikasi pada ITNSA.
- Asumsi yang perlu dikonfirmasi sebelum migration: satu akun boleh memiliki lebih dari satu peran (dikonfirmasi 23 Desember 2026); instruktur boleh ditugaskan ke beberapa kelas; siswa boleh terdaftar pada beberapa kelas; satu latihan dapat ditugaskan ke beberapa kelas. Struktur relasi mendukung pengulangan kelas lintas kompetisi, tetapi belum ada pendaftaran kompetisi di luar kelas.
- Skeleton Laravel 13.48.0 tersedia di root (`artisan`, `app/`, `bootstrap/`, `config/`, `routes/`, `resources/`, `database/`, `storage/`, `tests/`, `composer.json`/lock). Framework constraint `^13.17`; Inertia belum dipasang. `public/index.php` dan aturan Apache berada di `laravel-public/`, sementara `public/` lama tetap khusus aset statis karena Vite menyalin seluruh isi folder itu ke build.
- `bootstrap/app.php` mengarahkan Laravel ke `laravel-public/`; Hostinger harus mendukung document root tersebut atau strategi public path perlu diselaraskan sebelum deployment. `public/` lama, entry Vite, `package.json`, dan semua konten tetap dipertahankan.
- `.env.example` tidak berisi kredensial dan memakai session/cache file serta queue sync agar skeleton bisa diuji tanpa database. `.env` lokal dibuat dan diabaikan Git; tidak ada file SQLite dibuat atau koneksi MySQL dijalankan. Migration default Laravel ada sebagai template, tetapi tidak dieksekusi. Script Composer bawaan yang memicu migration otomatis (`setup`/`post-create-project-cmd`) dihapus dari konfigurasi proyek.
- Composer autoloader optimization dinonaktifkan untuk instalasi lokal Windows karena proses classmap teroptimasi tidak selesai dalam batas waktu; jalankan instalasi production dengan optimasi autoloader setelah target hosting diverifikasi. Composer 2.9.5 juga memberi peringatan bahwa versinya perlu diperbarui; belum diubah pada tugas ini.
- README mendapat petunjuk menjalankan Laravel lokal tanpa mengubah perintah static Vite/GitHub Pages.
- `npm run build` berhasil pada 21 Desember 2026, tetapi Vite memperingatkan chunk `ProgressIndicator` berukuran 648.27 kB setelah minifikasi.
- Pengguna menetapkan development saat ini memakai PHP laptop dan MySQL Laragon default. Laravel 13.x dipilih sebagai target awal: release notes mensyaratkan PHP 8.3; database docs mendukung MySQL 5.7+; skeleton 13.x meminta `php:^8.3` dan `laravel/framework:^13.17`.
- MySQL Laragon 8.4.3 awalnya gagal startup karena ID tablespace InnoDB duplikat (100, 103, 108) pada file lama `dtks` dan tabel `medicore`. Atas izin pengguna, folder `dtks` dipindahkan dari datadir aktif ke `C:\laragon\backup\mysql-8.4-original-dtks-quarantine-20261222` (25 file, hash cocok), bukan dihapus permanen. Backup penuh sebelum perbaikan tetap ada di `C:\laragon\backup\mysql-8.4-before-recovery-20261222`.
- MySQL kini berjalan dengan binary dan konfigurasi Laragon pada port 3306. Query `SELECT VERSION(), CURRENT_USER()` berhasil dari MySQL client dan PHP PDO: `8.4.3`, `root@localhost`. `medicore` memiliki 30 tabel; `dtks` tidak aktif.
- Startup masih mencetak pesan gagal memuat `component_reference_cache.dll`; registry `mysql.component` kosong dan server tetap menerima koneksi. Ini non-fatal untuk koneksi yang diuji; warning tersebut belum ditangani.
- Backup SQL terbaru yang tidak kosong bertanggal 20 November 2026 memuat `mysql`, `bangunan`, `dtsen`, `kos`, `resep`, dan `sakila`, tetapi tidak mencakup `dtks` atau `medicore`. Backup bertanggal 16 Desember berukuran 0 byte. Pemulihan dari dump yang tersedia saja tidak akan mengembalikan dua database tersebut.
- Pada salinan kerja, mengarantina `dtks` (25 file, hash cocok dengan salinan dasar) mengizinkan MySQL 8.4.3 berjalan normal pada port 3307. Query baca-saja berhasil dan `medicore` menampilkan 30 tabel; dump lokalnya ada di `C:\laragon\backup\mysql-8.4-salvaged-medicore-20261222.sql` (54,269 byte, 30 pernyataan `CREATE TABLE`, 9 `INSERT`, selesai tanpa error). Dump ini memuat data sensitif; jangan dibagikan.
- File `dtks` menggunakan `.frm` lama dan tool `ibd2sdi` MySQL 8.4 tidak dapat mengambil metadata dari tiga tabel yang diuji. Tidak ditemukan MySQL versi lama atau `mysqlfrm.exe` di `C:\laragon\bin`; salinan kerja eksperimen tetap ada di `C:\laragon\backup\mysql-8.4-salvage-working-20261222`, dengan salinan folder `dtks` terpisah di `C:\laragon\backup\mysql-8.4-salvage-quarantine-20261222`.
- Detail paket Hostinger (versi PHP, ekstensi, SSH/Composer, MySQL, document root, dan batas resource) belum diverifikasi; untuk saat ini bukan target development aktif.

### Desain user dan role (Tugas 2.1, disetujui 23 Desember 2026)

Keputusan pengguna (23 Desember 2026): satu akun boleh punya beberapa peran; akun hanya dibuat admin; login memakai email.

- `users`: tetap seperti migration bawaan Laravel, tanpa kolom baru.
- Tabel baru `user_roles`: `user_id` (FK `users.id`, cascade on delete), `role` (string 20), primary key (`user_id`, `role`). Tanpa tabel `roles`, karena tiga peran bersifat tetap.
- Nilai `role` dijaga enum PHP `App\Enums\UserRole`: `admin`, `instructor`, `student`.
- Aturan backend: akun minimal punya satu peran; hanya admin yang membuat akun dan mengubah peran; admin terakhir tidak boleh kehilangan peran admin atau dihapus; peran tidak diisi lewat mass assignment `User`.
- Tidak ada halaman daftar publik. Admin pertama dibuat lewat perintah Artisan dengan password diketik interaktif (tidak disimpan di repository).
- `DatabaseSeeder` bawaan membuat `test@example.com` dengan password `password`; harus dibatasi ke environment lokal sebelum dipakai.
- Ditunda: nonaktifkan akun (`is_active`), reset password lewat email, verifikasi email.

### Desain kompetisi (Tugas 3.1, disetujui 23 Desember 2026)

Keputusan pengguna (23 Desember 2026): satu modul hanya milik satu kompetisi; tingkat Kabupaten/Provinsi dicatat di tiap materi; kompetisi punya status aktif/nonaktif.

- `competitions`: `id`, `slug` (string 50, unique), `name`, `description` (text, nullable), `is_active` (boolean, default false), timestamps.
- `modules` (rancangan relasi): `competition_id` (FK, restrict on delete), `slug`, `title`, `short_title`, `summary`, `sort_order`; unique (`competition_id`, `slug`). Isi materi tetap di Markdown.
- Kelas: tabel `classrooms` dengan model `Classroom` (`Class` kata terlarang di PHP), `competition_id` (FK, restrict on delete). Kolom lain, penugasan instruktur, dan keanggotaan siswa dirancang di tugas kelas.
- Kelas hanya boleh memakai modul dari kompetisi yang sama (diperiksa di backend).
- Kompetisi yang sudah dipakai dinonaktifkan, bukan dihapus. Hanya admin yang mengelola.
- Siswa hanya melihat kompetisi aktif.
- ITNSA diisi lewat seeder khusus yang aman untuk produksi (`DatabaseSeeder` hanya jalan di lokal).
- Tingkat: disimpan di tabel materi nanti. Frontmatter materi belum punya field tingkat; `month` materi bisa dipetakan ke `Tingkat` di `roadmap.md` (perlu diverifikasi saat itu).

### Desain kelas dan keanggotaan (Tugas 3.4, disetujui 23 Desember 2026)

Keputusan pengguna (23 Desember 2026): admin dan instruktur mengelola siswa; keanggotaan yang keluar disimpan sebagai nonaktif; kelas punya kolom periode.

- `classrooms`: `id`, `competition_id` (FK, restrict), `name`, `period` (string 20, mis. `2027` atau `2026/2027`), `is_active` (boolean, default true), timestamps; unique (`competition_id`, `period`, `name`).
- `classroom_instructor`: `classroom_id`, `user_id`; primary key keduanya.
- `classroom_student`: `classroom_id`, `user_id` (FK users, restrict agar riwayat tidak hilang), `status` (`active`/`inactive`, default `active`), timestamps; primary key (`classroom_id`, `user_id`).
- `classroom_module`: menyusul setelah tabel `modules` ada.
- Admin membuat/mengubah kelas dan menugaskan instruktur (akun berperan `instructor`).
- Instruktur hanya mengelola siswa di kelas yang ditugaskan (`ClassroomPolicy`: cek peran dan penugasan). Siswa ditambahkan lewat email persis dari akun berperan `student`, sehingga instruktur tidak melihat daftar semua pengguna.
- Mengeluarkan siswa hanya mengubah status; menambahkan lagi mengaktifkan baris yang sama.
- Siswa hanya melihat kelas jika keanggotaan, kelas, dan kompetisinya aktif.
- Kelas tidak dihapus, hanya dinonaktifkan.

### Desain modul dan materi (Tugas 4.1, disetujui 23 Desember 2026)

Hasil audit (23 Desember 2026): 67 materi dan 17 latihan, total sekitar 614 kB; semua punya `month`. Frontmatter materi: `title`, `month`, `order`, `difficulty`, `duration`, `prerequisites`, `summary`; latihan memakai `track` dan `tools`. Satu aset gambar: `images/topologi-dasar.svg`.

Keputusan pengguna: isi materi pindah ke database; modul dipilih per kelas; tingkat diturunkan dari bulan.

- `modules`: `id`, `competition_id` (FK, restrict), `slug`, `title`, `short_title`, `difficulty`, `summary`, `syllabus` (text), `sort_order`, timestamps; unique (`competition_id`, `slug`).
- `learning_items`: `id`, `module_id` (FK, restrict), `type` (`lesson`/`exercise`), `slug`, `title`, `month` (string 7), `sort_order`, `difficulty`, `duration`, `prerequisites` (nullable), `tools` (nullable), `summary`, `body` (mediumText), `is_published` (default true), timestamps; unique (`module_id`, `type`, `slug`).
- `classroom_module`: `classroom_id`, `module_id`; primary key keduanya. Modul harus dari kompetisi yang sama dengan kelas (dicek di backend).
- Tingkat tidak disimpan: dihitung dari `month` (>= `2027-06` Provinsi, lainnya Kabupaten).
- Impor lewat `php artisan content:import` dari `src/content/` ke kompetisi ITNSA; aman diulang dan tidak menimpa baris yang sudah ada (perubahan file sesudah impor tidak ikut masuk).
- Hanya admin yang mengedit materi (asumsi). Isi disimpan sebagai Markdown, dirender dengan `MarkdownRenderer`/`TopologyDiagram` yang ada (HTML mentah tidak dirender).
- Siswa hanya membaca materi terbit dari modul kelas aktifnya.
- **Dampak:** untuk LMS, database menjadi sumber isi; situs statis tetap membaca file, sehingga keduanya bisa berbeda setelah materi diedit di LMS. Ini mengubah strategi lama di bagian 6 dan aturan "Sumber Kebenaran Konten" di `AGENTS.md`.
- Urutan tugas: 4.2 tabel, model, dan impor; 4.3 halaman admin edit materi; 4.4 pilih modul per kelas; 4.5 baca materi untuk siswa dan instruktur.

### Desain pengumpulan jawaban (Tugas 5.1, disetujui 23 Desember 2026)

Keputusan pengguna (23 Desember 2026): jawaban berupa teks dan satu berkas; tanpa tenggat; boleh kirim ulang sampai dinilai (instruktur dapat membuka lagi); semua latihan terbit dari modul kelas bisa dikumpulkan, tanpa tabel penugasan.

- Tabel `submissions`: `id`, `classroom_id` (FK, restrict), `learning_item_id` (FK, restrict), `user_id` (FK, restrict), `answer` (text, nullable), `file_path`, `file_name` (nullable), `file_size` (unsigned int, nullable), `submitted_at`, `score` (0-100, nullable), `feedback` (text, nullable), `graded_by` (FK users, nullable), `graded_at` (nullable), timestamps; unique (`classroom_id`, `learning_item_id`, `user_id`).
- Status diturunkan: `graded_at` kosong = terkirim (bisa diubah), terisi = dinilai (terkunci). Membuka lagi = mengosongkan `graded_at`.
- Minimal salah satu dari teks atau berkas harus ada.
- Akses: siswa anggota aktif (kelas dan kompetisi aktif) hanya melihat dan mengirim miliknya, hanya untuk latihan terbit dari modul kelas; instruktur kelas dan admin melihat serta menilai.
- Berkas disimpan di disk privat (`storage/app/private`), bukan folder publik; diunduh lewat rute yang memeriksa akses; nama simpan acak.
- Disetujui: maksimal 10 MB; jenis `pkt, pka, zip, pdf, png, jpg, txt, conf, cfg`; nilai 0-100. Batas unggah Hostinger **belum diverifikasi**.
- Urutan tugas: 5.2 tabel dan pengiriman siswa; 5.3 daftar kiriman dan penilaian manual instruktur. Penilaian otomatis tidak dibuat.

### Audit otorisasi dan keamanan (Tugas 7.1, 23 Desember 2026)

Sudah baik: semua rute admin di bawah `role:admin`; rute kelas memanggil Policy di controller; CSRF dan regenerasi session aktif; berkas jawaban di disk privat dan diunduh sebagai attachment; Markdown tidak merender HTML mentah; tidak ada raw SQL dari input; `composer audit` dan `npm audit --omit=dev` bersih.

Temuan yang diperbaiki di kode:
1. Ganti password tidak memutus session lain.
2. Batas login hanya per email + IP, sehingga satu IP bisa mencoba banyak email.
3. Disk `local` memakai `serve => true` (membuka rute `storage/{path}` bertanda tangan yang tidak dipakai).
4. Header keamanan (`X-Frame-Options`, `nosniff`, `Referrer-Policy`) belum ada.
5. `/uji-inertia` terbuka untuk umum dan menampilkan versi Laravel.

Temuan untuk deployment (belum dikerjakan):
- **Penting:** `lms_kompetisi` berisi admin uji dari seeder dengan password contoh. Ganti password atau jangan bawa data itu ke produksi; buat admin dengan `php artisan app:create-admin`.
- `.env` produksi: `APP_ENV=production`, `APP_DEBUG=false`, `SESSION_SECURE_COOKIE=true`, `LOG_LEVEL=warning`.
- Document root harus `laravel-public/`, bukan akar proyek. HTTPS wajib.

Diterima dulu (risiko rendah): berkas diperiksa dari ekstensinya saja (tidak pernah dieksekusi); akun tidak bisa dinonaktifkan (cabut peran atau ganti password); instruktur bisa mengetahui apakah sebuah email adalah akun siswa.

## 7. Riwayat Pengerjaan

### 21 Desember 2026 — Penyusunan rencana LMS
- **Jenis pekerjaan:** Perencanaan.
- **Hasil:** Menetapkan arah Laravel + Inertia React JSX + MySQL untuk LMS pada Hostinger.
- **Hasil lain:** Menetapkan bahwa Virtual Lab Cisco dan Linux menjadi rencana tahap akhir, bukan fokus implementasi LMS sekarang.
- **File kode aplikasi yang diubah:** Tidak ada.
- **Pengujian:** Tidak ada; belum ada implementasi kode yang diuji.

### 21 Desember 2026 — Tugas 0.1 Audit repository
- **Jenis pekerjaan:** Audit tanpa perubahan kode aplikasi.
- **Hasil:** Memverifikasi stack React/Vite, route HashRouter, sumber konten Markdown, LocalStorage, strategi deploy GitHub Pages, branch, dependency lokal, serta ketiadaan backend Laravel.
- **Runtime lokal:** Node.js 24.14.1, npm 11.11.0, PHP 8.3.30, Composer 2.9.5, MySQL client 8.4.3; ekstensi PDO MySQL tersedia. Listener database lokal dan detail Hostinger belum terverifikasi.
- **File aplikasi yang diubah:** Tidak ada. `AGENTS.md` yang sudah berubah sebelumnya tidak disentuh; catatan audit ini memperbarui `PROGRESS.md`.
- **Pemeriksaan:** `npm run build` berhasil; Vite tetap memberi peringatan chunk 648.27 kB. `npm ls --depth=0` berhasil. Script test/lint tidak tersedia di `package.json`.
- **Risiko utama:** Konten dan progress masih terikat ke build statis/perangkat pengguna; migrasi perlu mempertahankan Markdown, slug, route, dan key LocalStorage sampai pengganti diuji. Dukungan Hostinger harus dipastikan sebelum memilih versi Laravel.

### 21 Desember 2026 — Penetapan environment lokal
- **Jenis pekerjaan:** Verifikasi kompatibilitas dan penyesuaian rencana berdasarkan instruksi pengguna.
- **Keputusan:** Development lokal memakai PHP laptop 8.3.30 dan MySQL Laragon 8.4.3 dengan akun default; Hostinger tetap menjadi target deployment di tahap berikutnya.
- **Target backend:** Laravel 13.x (`^13.17`) sesuai requirement PHP `^8.3`; dokumentasi 13.x mendukung MySQL 5.7+. Versi PHP dan MySQL lokal memenuhi requirement tersebut.
- **Pemeriksaan:** Composer 2.9.5 tersedia. Percobaan memulai MySQL saja dari Laragon belum menghasilkan proses `mysqld` atau listener 3306; query baca-saja ke `127.0.0.1` gagal karena server tidak aktif. Kredensial default belum diuji.
- **File aplikasi yang diubah:** Tidak ada. Hanya catatan `PROGRESS.md` yang diperbarui; tidak ada `.env`, dependency, schema, atau database yang dibuat/diubah.
- **Langkah tertunda:** MySQL perlu dinyalakan dari Laragon dan akun default diverifikasi sebelum dipakai oleh aplikasi.

### 22 Desember 2026 — Diagnosa startup MySQL Laragon
- **Jenis pekerjaan:** Diagnosa lokal baca-saja; tidak ada implementasi aplikasi.
- **Hasil:** Tombol MySQL Laragon aktif tetapi server tidak berjalan. Menjalankan `mysqld` dengan konfigurasi Laragon menunjukkan konflik ID tablespace InnoDB antara `dtks` dan `medicore`, sehingga data dictionary gagal dimuat. Query `SELECT VERSION(), CURRENT_USER()` tidak dapat dijalankan.
- **Keamanan data:** Salinan data directory dibuat sebelum investigasi dan diverifikasi dengan SHA-256 (294 file, tanpa mismatch). Tidak ada query SQL, schema, atau migration yang dijalankan. Tidak dilakukan penghapusan, inisialisasi ulang, atau recovery paksa; percobaan startup gagal dan menghasilkan diagnostic log.
- **Backup yang tersedia:** Dump SQL valid terbaru bertanggal 20 November tidak mencakup `dtks` dan `medicore`; dump 16 Desember kosong.
- **File aplikasi yang diubah:** Tidak ada; hanya catatan `PROGRESS.md`.
- **Langkah tertunda:** Minta keputusan pengguna sebelum memulihkan database dari salinan atau memakai instance baru; dump lama tidak memulihkan semua database yang terdampak.

### 22 Desember 2026 — Salvage salinan MySQL
- **Hasil:** Recovery level 1 tetap gagal pada konflik tablespace yang sama. Setelah folder `dtks` dipindahkan hanya dari salinan kerja ke karantina, MySQL 8.4.3 berjalan normal pada port 3307. Query baca-saja mengonfirmasi `8.4.3` dan `root@localhost`; `medicore` memiliki 30 tabel.
- **Dump:** `C:\laragon\backup\mysql-8.4-salvaged-medicore-20261222.sql` berhasil dibuat (54,269 byte, 30 `CREATE TABLE`, 9 `INSERT`, completion marker ada; SHA-256 `9E878F5683EF9EB4315617D5B76470135E9BC74E2CA90FEA7DE877C4D22D57B9`). Isi tidak ditampilkan; file memuat data sensitif.
- **Integritas:** Semua 294 file pada data directory asli tetap cocok SHA-256 dengan salinan dasar. Folder `dtks` pada karantina cocok dengan 25 file sumbernya. Server uji dihentikan normal; port 3306 dan 3307 sekarang tidak mendengarkan.
- **Batas:** Dump SQL yang ada tidak memuat `dtks`; tidak tersedia versi MySQL lama atau `mysqlfrm.exe` di Laragon untuk membaca metadata `.frm` tersebut.
- **Kode aplikasi:** Tidak ada file aplikasi, konfigurasi, schema LMS, atau migration yang diubah.
- **Pilihan pengguna:** `dtks` tetap dikarantina; pengguna menolak memakai salinan kerja pada port 3307 untuk aplikasi.

### 22 Desember 2026 — Perbaikan startup MySQL
- **Perubahan:** Atas izin pengguna, `dtks` dipindahkan dari datadir aktif ke karantina setelah percobaan pada salinan membuktikan bahwa konflik tablespace hilang jika folder itu tidak dipindai.
- **Hasil:** MySQL 8.4.3 aktif pada port 3306; MySQL client dan PHP PDO berhasil sebagai `root@localhost`. `medicore` tetap tersedia dengan 30 tabel.
- **Perlindungan data:** `dtks` tidak dihapus permanen. Folder karantina dan backup penuh diverifikasi terhadap SHA-256; server asli tetap menyimpan `medicore` dan database lain.
- **Sisa:** Pesan `component_reference_cache.dll` masih muncul, tetapi server menerima koneksi; registry komponen kosong. Tidak ada schema LMS atau migration dibuat.
- **Konfigurasi aplikasi:** Tidak ada file aplikasi atau `.env` yang diubah. MySQL dijalankan dengan konfigurasi Laragon.

### 22 Desember 2026 — Tugas 0.3 strategi konten dan diagram
- **Jenis pekerjaan:** Audit dan perancangan, tanpa perubahan kode aplikasi atau database.
- **Hasil:** Memetakan 92 file Markdown, 67 materi, 17 latihan, 64 file dengan fenced block topology, serta dua referensi gambar ke satu aset `public/images/topologi-dasar.svg`.
- **Keputusan:** Pertahankan Markdown dan slug sebagai sumber/identitas selama integrasi; gunakan ulang `TopologyDiagram`; tangani konten bertahap dan pertahankan rute/key LocalStorage sampai pengganti progress server diuji. Rincian ada pada bagian 6.
- **File aplikasi yang diubah:** Tidak ada. `PROGRESS.md` diperbarui untuk hasil audit dan langkah berikutnya.
- **Pemeriksaan:** Pemeriksaan struktur melalui `glob`/`rg` dan pembacaan parser, renderer, rute, serta halaman konten. Tidak menjalankan build karena tidak ada kode aplikasi yang diubah.
- **Langkah berikutnya:** Tugas 0.4, merancang integrasi Laravel + Inertia dengan aplikasi saat ini sebelum implementasi.

### 22 Desember 2026 — Tugas 0.4 rancangan integrasi Laravel + Inertia
- **Jenis pekerjaan:** Perancangan integrasi, tanpa perubahan kode aplikasi atau database.
- **Hasil:** Menetapkan Laravel sebagai runtime/router/session/database utama dan Inertia sebagai jembatan React JSX, tanpa REST API terpisah. Build statis GitHub Pages dipertahankan sementara sebagai fallback; Laravel/Inertia memakai build entry terpisah agar base path statis tidak mencemari asset URL.
- **Keputusan:** Jangan menimpa file React/Vite yang ada saat menyiapkan Laravel; pertahankan sumber Markdown, aset, track/slug dan LocalStorage sampai migrasi masing-masing diuji. Path-based Laravel routes diperkenalkan bertahap, dengan perhatian khusus pada URL lama berbasis HashRouter.
- **Batas tahap pertama:** Siapkan skeleton Laravel 13 di root repository tanpa fitur LMS, schema, migration, atau perubahan database.
- **File aplikasi yang diubah:** Tidak ada. `PROGRESS.md` diperbarui sebagai catatan desain.
- **Pemeriksaan:** Membaca status Git dan konfigurasi package/Vite/entry React; tidak menjalankan build karena tidak ada kode aplikasi yang diubah.
- **Langkah berikutnya:** Tugas 0.5, merancang model data konseptual LMS inti sebelum schema/migration.

### 22 Desember 2026 — Tugas 0.5 model data konseptual
- **Jenis pekerjaan:** Perancangan model konseptual, tanpa perubahan kode aplikasi atau database.
- **Hasil:** Memetakan kompetisi → modul → item konten; kelas terkait satu kompetisi dan menggunakan modul; akses instructor/student dibatasi melalui penugasan kelas dan keanggotaan siswa; latihan dapat ditugaskan ke kelas.
- **Keputusan konten:** `track` yang ada adalah slug modul (`linux`, `network`, `devops`), bukan slug kompetisi. Slug dan referensi Markdown tetap menjadi identitas untuk migrasi konten.
- **Asumsi terbuka:** Akun punya satu peran utama; instruktur dapat menangani banyak kelas; siswa dapat mengikuti banyak kelas; latihan dapat ditugaskan di banyak kelas. Validasi asumsi ini sebelum migration. Submission/progress server belum masuk rancangan rinci.
- **File aplikasi yang diubah:** Tidak ada. `PROGRESS.md` diperbarui sebagai catatan desain.
- **Pemeriksaan:** Meninjau daftar nilai `track` pada file latihan, metadata modul, roadmap, dan status Git. Tidak menjalankan build/SQL karena perubahan dokumentasi saja.
- **Langkah berikutnya:** Tugas 1.1, menyiapkan skeleton Laravel 13 di root repository tanpa menimpa jalur statis.

### 22 Desember 2026 — Tugas 1.1 skeleton Laravel
- **Jenis pekerjaan:** Menyiapkan backend framework tanpa fitur LMS dan tanpa operasi database.
- **Hasil:** Laravel Framework 13.48.0 berjalan dengan PHP 8.3.30; composer constraint `^13.17`. File aplikasi statis dan deployment GitHub Pages dipertahankan. Laravel memakai `laravel-public/` agar front controller PHP tidak masuk ke Vite `dist/`.
- **Keputusan keamanan/transisi:** Tidak menyalin `.env` temporer; `.env` lokal dibuat dari `.env.example`, diabaikan Git, dan APP_KEY lokal dihasilkan. Session/cache memakai file, queue sync. Script Composer yang otomatis menjalankan migration dihapus. Migration framework hanya berupa file template dan tidak pernah dijalankan.
- **File dibuat/diubah:** Skeleton Laravel (`artisan`, `app/`, `bootstrap/`, `config/`, `database/`, `resources/`, `routes/`, `storage/`, `tests/`, `laravel-public/`, `composer.json`, `composer.lock`, `phpunit.xml`, `.editorconfig`, `.gitattributes`, `.env.example`); `.gitignore`, `README.md`, dan `PROGRESS.md` diperbarui. `package.json`, `vite.config.js`, `index.html`, `src/`, dan aset `public/` tidak diubah.
- **Pemeriksaan:** `composer validate --strict --no-check-publish` lulus; Pint `--test bootstrap/app.php` lulus; `php artisan test` lulus (2 tes, 2 assertion); `php artisan --version` menunjukkan Laravel Framework 13.48.0; `route:list` menunjukkan route root; server lokal menjawab HTTP 200 pada `/` dan `/up`; `npm run build` lulus dengan peringatan chunk lama `ProgressIndicator` 648.27 kB. Build `dist/` tetap memuat SVG/PDF dan tidak memuat `index.php`/`.htaccess` Laravel.
- **Database:** Tidak ada koneksi MySQL, query, SQLite file, atau migration yang dijalankan. `composer install` berhasil; tidak ada advisory kerentanan pada pemeriksaan lock yang dilaporkan Composer.
- **Risiko/masalah:** Composer 2.9.5 memberi peringatan versi usang; document root `laravel-public/` belum divalidasi terhadap paket Hostinger; autoloader lokal tidak dioptimasi.
- **Langkah berikutnya:** Tugas 1.2, memasang integrasi Inertia React dan merender satu halaman uji melalui Laravel tanpa schema/migration, sambil menjaga build statis tetap lulus.

### 22 Desember 2026 - Tugas 1.2 integrasi Inertia React
- **Hasil:** `inertiajs/inertia-laravel` 3.8.0, `@inertiajs/react` 3.12.0, dan `laravel-vite-plugin` 3.2.1 terpasang. Route `/uji-inertia` merender halaman `InertiaCheck`.
- **Keputusan:** Build Laravel memakai `vite.laravel.config.js` (output `laravel-public/build`), terpisah dari `vite.config.js`. Halaman Inertia berada di `resources/js/pages/` (huruf kecil, sesuai default adapter). Script baru: `npm run dev:laravel` dan `npm run build:laravel`.
- **File dibuat/diubah:** `composer.json`, `composer.lock`, `package.json`, `package-lock.json`, `bootstrap/app.php`, `routes/web.php`, `app/Http/Middleware/HandleInertiaRequests.php`, `resources/views/app.blade.php`, `resources/js/inertia.jsx`, `resources/js/pages/InertiaCheck.jsx`, `vite.laravel.config.js`, `tests/Feature/InertiaPageTest.php`, `PROGRESS.md`.
- **Pemeriksaan:** `php artisan test` lulus (3 tes, 12 assertion); `npm run build:laravel` lulus; server PHP lokal menjawab 200 untuk `/uji-inertia` dan aset JS hasil build; `npm run build` statis lulus (peringatan chunk lama 648.27 kB tetap ada).
- **Belum diverifikasi:** Render dan interaksi di browser; mode `dev:laravel` (HMR).
- **Database:** Tidak ada koneksi, query, atau migration yang dijalankan.
- **Git:** Belum di-commit.

### 22 Desember 2026 - Tugas 1.3 konfigurasi database MySQL lokal
- **Hasil:** Database kosong `lms_kompetisi` (utf8mb4_unicode_ci) dibuat. `.env` lokal dan `.env.example` (tanpa kredensial) memakai `DB_CONNECTION=mysql`. `php artisan db:show` tersambung ke MySQL 8.4.3; tidak ada tabel di `lms_kompetisi`. Database lain tidak diubah.
- **Perbaikan regresi Tugas 1.2:** Setelah `build:laravel`, route `/` membalas 500 karena `resources/css/app.css` tidak ada di manifest. `vite.laravel.config.js` kini menyertakan `app.css`, `app.js`, dan `inertia.jsx` dengan plugin Tailwind. Impor `./bootstrap` (butuh `axios`, tidak terpasang) dilepas dari `resources/js/app.js`.
- **File diubah:** `.env` (tidak dilacak Git), `.env.example`, `vite.laravel.config.js`, `resources/js/app.js`, `PROGRESS.md`.
- **Pemeriksaan:** `npm run build:laravel` lulus; setelah itu `php artisan test` lulus (3 tes, 12 assertion). Test memakai SQLite in-memory sesuai `phpunit.xml`, jadi tidak menyentuh MySQL.
- **Catatan:** Jalankan test setelah build agar manifest ikut teruji. Tidak ada migration yang dijalankan. Belum di-commit.

### 23 Desember 2026 - Tugas 1.4 dokumentasi development dan build
- **Hasil:** `README.md` ditulis ulang: jalur statis dan Laravel + Inertia, persiapan, database, development, build, test, deploy, struktur project. Nama repository dan `base` lama yang salah diperbaiki.
- **File diubah:** `README.md`, `PROGRESS.md`. Kode aplikasi dan database tidak diubah.
- **Pemeriksaan:** `dev`, `preview`, `php artisan serve`, dan modul dari `dev:laravel` menjawab 200; `build` dan `build:laravel` lulus; `php artisan test` lulus (3 tes, 12 assertion).
- **Kendala pengujian:** Start pertama `dev:laravel` sekitar 12 detik. Dalam beberapa percobaan berikutnya `php artisan serve` dari skrip uji tidak merespons, dan satu kali `php artisan test` melewati 30 detik lalu lulus saat diulang; penyebab belum diketahui.
- **Belum diverifikasi:** Persiapan dari clone baru, tampilan di browser, HMR, halaman Inertia saat `dev:laravel` aktif, `npm run deploy`.
- **Git:** Belum di-commit.

### 23 Desember 2026 - Pemasangan skill ponytail (tooling agent)
- **Hasil:** 7 skill dari `DietrichGebert/ponytail` (commit `c018488`, MIT) disalin ke `.claude/skills/`. Hook dan plugin tidak dipasang, jadi mode tidak aktif otomatis. NEXT TASK tidak berubah.
- **File dibuat/diubah:** `.claude/skills/ponytail*/`, `PROGRESS.md`.
- **Pemeriksaan:** `diff -r` terhadap sumber: identik. Kode aplikasi tidak diubah, sehingga build/test tidak dijalankan.
- **Git:** Belum di-commit.

### 23 Desember 2026 - Tugas 2.1 desain user dan role
- **Hasil:** Desain tercatat di bagian 6 berdasarkan tiga jawaban pengguna. Desain disetujui pengguna.
- **File diubah:** `PROGRESS.md`. Tidak ada migration, kode, atau database yang diubah; test tidak dijalankan.

### 23 Desember 2026 - Tugas 2.2 migration dan model role
- **Hasil:** Enum `UserRole`, tabel `user_roles`, model `RoleAssignment`, `User::roleAssignments()` dan `hasRole()`. `DatabaseSeeder` hanya jalan di environment `local`.
- **File dibuat/diubah:** `app/Enums/UserRole.php`, `app/Models/RoleAssignment.php`, `app/Models/User.php`, `database/migrations/2026_12_23_000000_create_user_roles_table.php`, `database/seeders/DatabaseSeeder.php`, `tests/Feature/UserRoleTest.php`, `PROGRESS.md`.
- **Pemeriksaan:** `php artisan test` lulus (6 tes, 17 assertion, SQLite in-memory); `pint --test app database tests` lulus.
- **Database:** `php artisan migrate` dijalankan ke `lms_kompetisi` atas persetujuan pengguna (batch 1, 4 migration). Primary key dan FK cascade `user_roles` terverifikasi. Belum ada data.
- **Git:** Belum di-commit.

### 23 Desember 2026 - Tugas 2.3 login dan logout
- **Hasil:** `/login`, `/logout`, halaman `/dashboard` sederhana, rate limit 5 kali gagal per email + IP selama 60 detik, regenerasi session, dan perintah `php artisan app:create-admin`.
- **File dibuat/diubah:** `app/Http/Controllers/Auth/LoginController.php`, `routes/web.php`, `routes/console.php`, `resources/js/pages/Auth/Login.jsx`, `resources/js/pages/Dashboard.jsx`, `resources/views/app.blade.php`, `resources/css/app.css`, `tests/Feature/AuthTest.php`, `README.md`, `PROGRESS.md`.
- **Pemeriksaan:** `php artisan test` lulus (14 tes, 65 assertion); `pint --test app database tests routes` lulus; `build:laravel` dan `build` lulus (peringatan chunk lama tetap ada). Di browser dengan database SQLite sementara: login gagal, login berhasil, logout, dan penolakan tamu berjalan; tidak ada error console.
- **Belum:** Akun admin di `lms_kompetisi` belum dibuat (dijalankan pengguna). Belum di-commit.

### 23 Desember 2026 - Tugas 2.4 middleware role
- **Hasil:** Middleware `EnsureUserHasRole` (alias `role:`, cukup salah satu role) dan halaman contoh `/admin` khusus admin. Policies belum dibuat karena belum ada entitas yang dimiliki (kelas, submission).
- **File dibuat/diubah:** `app/Http/Middleware/EnsureUserHasRole.php`, `bootstrap/app.php`, `routes/web.php`, `resources/js/pages/Admin.jsx`, `tests/Feature/RoleMiddlewareTest.php`, `PROGRESS.md`.
- **Pemeriksaan:** `php artisan test` lulus (18 tes, 80 assertion); `pint` pada file yang diubah dan `build:laravel` lulus. Halaman `/admin` belum dicek di browser.
- **Git:** Belum di-commit.

### 23 Desember 2026 - Tugas 3.1 desain kompetisi
- **Hasil:** Desain tercatat di bagian 6. Desain disetujui pengguna.
- **File diubah:** `PROGRESS.md`. Tidak ada kode, migration, atau database yang diubah; test tidak dijalankan.

### 23 Desember 2026 - Tugas 3.2 kompetisi (kode)
- **Hasil:** Migration `competitions`, model `Competition`, `CompetitionSeeder` (ITNSA, aman diulang).
- **File dibuat/diubah:** `database/migrations/2026_12_23_000001_create_competitions_table.php`, `app/Models/Competition.php`, `database/seeders/CompetitionSeeder.php`, `tests/Feature/CompetitionTest.php`, `PROGRESS.md`.
- **Pemeriksaan:** `php artisan test` lulus (21 tes, 84 assertion, SQLite in-memory); `pint --test app database tests` lulus.
- **Database:** Atas persetujuan pengguna, migration dan `CompetitionSeeder` dijalankan ke `lms_kompetisi`; ITNSA ada dengan status nonaktif. Belum di-commit.
- **Git:** Tugas 2.1 sampai 3.1 sudah di-commit ke `main` (belum di-push). Atas permintaan pengguna, commit tidak mencantumkan Claude sebagai co-author.

### 23 Desember 2026 - Tugas 3.3 halaman admin kompetisi
- **Hasil:** `/admin/competitions`: daftar, tambah, ubah, aktif/nonaktif; tanpa hapus. Slug tidak bisa diubah; kompetisi baru selalu nonaktif. Belum ada pagination.
- **File dibuat/diubah:** `app/Http/Controllers/Admin/CompetitionController.php`, `resources/js/pages/Admin/Competitions.jsx`, `resources/js/pages/Admin.jsx`, `routes/web.php`, `tests/Feature/AdminCompetitionTest.php`, `PROGRESS.md`.
- **Pemeriksaan:** `php artisan test` lulus (26 tes, 120 assertion); `pint --test app database tests routes` dan `build:laravel` lulus. Di browser dengan SQLite sementara: aktifkan, tambah, dan ubah berjalan; tidak ada error console.
- **Git:** Tugas 3.2 sudah di-commit; Tugas 3.3 belum.

### 23 Desember 2026 - Tugas 3.4 desain kelas
- **Hasil:** Desain tercatat di bagian 6. Desain disetujui pengguna.
- **File diubah:** `PROGRESS.md`. Tidak ada kode, migration, atau database yang diubah; test tidak dijalankan.
- **Git:** Tugas 3.3 sudah di-commit.

### 23 Desember 2026 - Tugas 3.5 kelas (kode)
- **Hasil:** Tabel `classrooms`, `classroom_instructor`, `classroom_student`; model `Classroom`; `ClassroomPolicy` (`create`, `update`, `manageStudents`, `view`).
- **File dibuat/diubah:** `database/migrations/2026_12_23_000002_create_classrooms_tables.php`, `app/Models/Classroom.php`, `app/Policies/ClassroomPolicy.php`, `tests/Feature/ClassroomTest.php`, `PROGRESS.md`.
- **Pemeriksaan:** `php artisan test` lulus (32 tes, 139 assertion, SQLite in-memory); `pint --test app database tests` lulus.
- **Database:** Migration kelas sudah dijalankan ke `lms_kompetisi`. Pemeriksaan bahwa instruktur/siswa yang ditambahkan punya peran yang sesuai dilakukan di halaman kelas nanti.

### 23 Desember 2026 - Tugas 3.6 kelola akun
- **Hasil:** `/admin/users`: daftar (20 per halaman), tambah, ubah nama/email/peran, ganti password. Admin terakhir tidak bisa dicabut. Dashboard menampilkan tautan admin. `DatabaseSeeder` (khusus lokal) membuat akun admin uji dan sudah dijalankan ke `lms_kompetisi`.
- **File dibuat/diubah:** `app/Http/Controllers/Admin/UserController.php`, `resources/js/pages/Admin/Users.jsx`, `resources/js/pages/Admin.jsx`, `resources/js/pages/Dashboard.jsx`, `routes/web.php`, `database/seeders/DatabaseSeeder.php`, `tests/Feature/AdminUserTest.php`, `README.md`, `PROGRESS.md`.
- **Pemeriksaan:** `php artisan test` lulus (38 tes, 176 assertion); `pint --test app database tests routes` dan `build:laravel` lulus. Di browser dengan SQLite sementara: daftar dan tambah akun berjalan; ubah akun hanya diuji lewat test.
- **Catatan:** Ganti password tidak mengakhiri sesi lain milik akun tersebut. Tidak ada hapus akun.
- **Git:** Tugas 3.5 dan 3.6 belum di-commit.

### 23 Desember 2026 - Tugas 3.7 halaman admin kelas
- **Hasil:** `/admin/classrooms`: daftar (20 per halaman), tambah, ubah, aktif/nonaktif, tugaskan instruktur. Kompetisi kelas tidak bisa dipindah; tidak ada hapus.
- **File dibuat/diubah:** `app/Http/Controllers/Admin/ClassroomController.php`, `resources/js/pages/Admin/Classrooms.jsx`, `resources/js/pages/Admin.jsx`, `routes/web.php`, `tests/Feature/AdminClassroomTest.php`, `PROGRESS.md`.
- **Pemeriksaan:** `php artisan test` lulus (43 tes, 208 assertion); `pint --test app database tests routes` dan `build:laravel` lulus. Di browser dengan SQLite sementara: tambah dan nonaktifkan kelas berjalan; ubah hanya diuji lewat test.
- **Git:** Tugas 3.5 sampai 3.7 belum di-commit.

### 23 Desember 2026 - Tugas 3.8 kelas instruktur dan penyamaan tampilan
- **Hasil:** `/classrooms` (kelas milik instruktur) dan `/classrooms/{id}` (tambah siswa lewat email, keluarkan, aktifkan lagi). Semua halaman Inertia memakai layout dan `src/styles.css` situs statis (logo, topbar, mode gelap, kartu, tombol). `/` mengarah ke `/dashboard`.
- **Keputusan:** `src/styles.css` menjadi sumber gaya bersama; tambahan khusus LMS di `resources/css/lms.css`. Perubahan pada `src/styles.css` ikut memengaruhi LMS.
- **File dibuat/diubah:** `app/Http/Controllers/ClassroomStudentController.php`, `app/Http/Middleware/HandleInertiaRequests.php`, `routes/web.php`, `resources/css/lms.css`, `resources/js/inertia.jsx`, `resources/js/components/`, `resources/js/pages/`, `resources/views/app.blade.php`, `tests/Feature/ClassroomStudentTest.php`, `tests/Feature/ExampleTest.php`, `PROGRESS.md`.
- **Pemeriksaan:** `php artisan test` lulus (47 tes, 252 assertion); `pint --test app database tests routes`, `build:laravel`, dan `build` lulus. Di browser dengan SQLite sementara: tambah siswa, mode gelap, dan lebar ponsel tampil benar; tidak ada error console.
- **Git:** Tugas 3.5 sampai 3.8 belum di-commit.

### 23 Desember 2026 - Gaya Tailwind untuk LMS dan Tugas 3.9
- **Keputusan:** Atas permintaan pengguna, LMS tidak lagi memakai `src/styles.css`; semua gaya ada di `resources/css/app.css` (Tailwind, hanya memindai `resources/js` dan `resources/views`). Situs statis tidak berubah. Perubahan warna harus disalin ke kedua tempat.
- **Hasil:** CSS build LMS dari sekitar 125 kB (dua berkas) menjadi 16,7 kB; logo LMS dari 387 kB menjadi 12 kB. `/my-classes` menampilkan kelas aktif milik siswa. `welcome.blade.php`, `resources/js/app.js`, dan `resources/css/lms.css` dihapus karena tidak dipakai.
- **File dibuat/diubah:** `resources/css/app.css`, `resources/images/logo.png`, `resources/js/`, `vite.laravel.config.js`, `app/Http/Controllers/StudentClassroomController.php`, `app/Http/Middleware/HandleInertiaRequests.php`, `routes/web.php`, `tests/Feature/StudentClassroomTest.php`, `PROGRESS.md`.
- **Pemeriksaan:** `php artisan test` lulus (49 tes, 266 assertion); `pint --test app database tests routes` dan `build:laravel` lulus. Di browser dengan SQLite sementara: tampilan terang, gelap, lebar ponsel, dan menu ponsel benar; tidak ada error console.
- **Git:** Tugas 3.5 sampai 3.8 sudah di-commit; perubahan sesi ini belum.

### 23 Desember 2026 - Tugas 4.1 desain materi
- **Hasil:** Desain tercatat di bagian 6. Desain disetujui pengguna.
- **File diubah:** `PROGRESS.md`. Tidak ada kode, migration, atau database yang diubah; test tidak dijalankan.
- **Git:** Tailwind dan Tugas 3.9 sudah di-commit.

### 23 Desember 2026 - Tugas 4.2 tabel dan impor materi (kode)
- **Hasil:** Tabel `modules`, `learning_items`, `classroom_module`; model `Module`, `LearningItem`; `Classroom::modules()`; perintah `php artisan content:import`.
- **File dibuat/diubah:** `database/migrations/2026_12_23_000003_create_content_tables.php`, `app/Models/`, `app/Console/Commands/ImportContent.php`, `tests/Feature/ImportContentTest.php`, `AGENTS.md`, `PROGRESS.md`.
- **Pemeriksaan:** `php artisan test` lulus (51 tes, 279 assertion); `pint --test app database tests routes` lulus. Impor percobaan ke SQLite sementara: 4 modul, 67 materi, 17 latihan.
- **Database:** Atas persetujuan pengguna, migration dan `content:import` dijalankan ke `lms_kompetisi`: 4 modul, 67 materi, 17 latihan (linux 43, network 33, troubleshooting 1, devops 7). Belum di-commit.
- **Catatan:** Aset `images/topologi-dasar.svg` ditangani saat halaman baca dibuat.

### 23 Desember 2026 - Tugas 4.3 halaman admin materi
- **Hasil:** `/admin/modules`, daftar materi per modul (20 per halaman), dan `/admin/items/{item}/edit` (judul, ringkasan, isi Markdown, status terbit, pratinjau). Slug tidak bisa diubah.
- **Keputusan:** Pratinjau memakai `MarkdownRenderer` situs statis dan `src/materials.css`, dimuat hanya saat dibuka; warnanya dipetakan di `resources/css/markdown.css`. `useStored` dipindah ke `src/lib/useStored.js` agar LMS tidak ikut membundel seluruh materi. `laravel-public/images/topologi-dasar.svg` adalah salinan dari `public/images/`.
- **File dibuat/diubah:** `app/Http/Controllers/Admin/`, `routes/web.php`, `resources/js/`, `resources/css/`, `src/components/MarkdownRenderer.jsx`, `src/lib/`, `laravel-public/images/`, `tests/Feature/AdminContentTest.php`, `PROGRESS.md`.
- **Pemeriksaan:** `php artisan test` lulus (55 tes, 324 assertion); `pint`, `build:laravel`, dan build situs statis lulus. Di browser dengan SQLite sementara: daftar modul, pratinjau (topologi, gambar), mode gelap topologi, dan simpan berjalan; tidak ada error console. Situs statis hanya diperiksa lewat build.
- **Belum:** Tambah/hapus materi; unggah gambar. Belum di-commit.

### 23 Desember 2026 - Tugas 4.4 modul per kelas
- **Hasil:** Halaman admin kelas punya pilihan modul sesuai kompetisi; daftar kelas menampilkannya. Backend menolak modul kompetisi lain. Kompetisi kelas memang tidak bisa diganti. Kelas yang sudah ada belum punya modul.
- **File diubah:** `app/Http/Controllers/Admin/ClassroomController.php`, `resources/js/pages/Admin/Classrooms.jsx`, `tests/Feature/AdminClassroomTest.php`, `PROGRESS.md`.
- **Pemeriksaan:** `php artisan test` lulus (57 tes, 334 assertion); `pint` dan `build:laravel` lulus. Di browser dengan SQLite sementara: tambah kelas dengan dua modul berhasil, tidak ada error console.
- **Git:** Tugas 4.3 sudah di-commit; Tugas 4.4 belum.

### 23 Desember 2026 - Tugas 4.5 halaman baca materi
- **Hasil:** `/classrooms/{classroom}/materials` dan `.../{item}` untuk siswa aktif, instruktur kelas, dan admin. Hanya materi terbit dari modul kelas; akses lain 403/404. Tautan ada di "Kelas Diikuti" dan "Kelas Saya".
- **File dibuat/diubah:** `app/Http/Controllers/ClassroomMaterialController.php`, `routes/web.php`, `resources/js/pages/`, `tests/Feature/ClassroomMaterialTest.php`, `PROGRESS.md`.
- **Pemeriksaan:** `php artisan test` lulus (61 tes, 368 assertion); `pint` dan `build:laravel` lulus. Di browser dengan SQLite sementara: daftar materi, halaman baca, dan lebar ponsel benar; tidak ada error console.
- **Git:** Tugas 4.4 sudah di-commit; Tugas 4.5 belum.

### 23 Desember 2026 - Tugas 5.1 desain pengumpulan jawaban
- **Hasil:** Desain tercatat di bagian 6. Belum ada kode atau migration; test tidak dijalankan. Tugas 4.5 sudah di-commit.

### 23 Desember 2026 - Tugas 5.2 pengiriman jawaban siswa
- **Hasil:** Tabel `submissions`; form jawaban (teks dan satu berkas) di halaman latihan untuk siswa; kirim ulang sampai dinilai; unduhan lewat `/submissions/{submission}/file`. Berkas di `storage/app/private/submissions`.
- **File dibuat/diubah:** `database/migrations/2026_12_23_000004_create_submissions_table.php`, `app/Models/`, `app/Http/Controllers/`, `app/Policies/ClassroomPolicy.php`, `routes/web.php`, `resources/js/pages/Classroom/`, `tests/Feature/SubmissionTest.php`, `PROGRESS.md`.
- **Pemeriksaan:** `php artisan test` lulus (66 tes, 413 assertion); `pint` dan `build:laravel` lulus. Di browser dengan SQLite sementara: kirim teks dan berkas, unduh ulang berhasil, tidak ada error console.
- **Database:** Atas persetujuan pengguna, migration dijalankan ke `lms_kompetisi`.
- **Belum:** Batas unggah Hostinger belum diverifikasi.
- **Saat deployment:** `upload_max_filesize` dan `post_max_size` PHP harus di atas 10 MB, dan `storage/app/private` ikut dicadangkan.

### 23 Desember 2026 - Tugas 5.3 penilaian manual
- **Hasil:** `/classrooms/{classroom}/submissions` (belum dinilai di atas, 20 per halaman) dan halaman nilai untuk instruktur kelas dan admin: nilai 0-100, catatan, buka lagi. Penilaian ditolak bila siswa mengirim ulang sesudah halaman dibuka.
- **File dibuat/diubah:** `app/Http/Controllers/GradingController.php`, `app/Models/Submission.php`, `routes/web.php`, `resources/js/pages/`, `tests/Feature/GradingTest.php`, `PROGRESS.md`.
- **Pemeriksaan:** `php artisan test` lulus (70 tes, 466 assertion); `pint` dan `build:laravel` lulus. Di browser dengan SQLite sementara: daftar kiriman dan simpan nilai berhasil, tidak ada error console.
- **Belum:** Riwayat perubahan nilai tidak disimpan; auto-grading tidak dibuat. Belum di-commit.

### 23 Desember 2026 - Tugas 6.1 dashboard siswa
- **Hasil:** Beranda siswa menampilkan per kelas aktif: jumlah latihan, dikirim, dinilai, dan tiga nilai terbaru bertautan. Syarat "kelas aktif milik siswa" kini satu scope `Classroom::activeForStudent`.
- **File dibuat/diubah:** `app/Http/Controllers/DashboardController.php`, `StudentClassroomController.php`, `app/Models/Classroom.php`, `routes/web.php`, `resources/js/pages/Dashboard.jsx`, `tests/Feature/DashboardTest.php`, `PROGRESS.md`.
- **Pemeriksaan:** `php artisan test` lulus (71 tes, 490 assertion); `pint` dan `build:laravel` lulus. Di browser dengan SQLite sementara: ringkasan dan nilai tampil benar, tidak ada error console.
- **Git:** Tugas 5.3 sudah di-commit; Tugas 6.1 belum.

### 23 Desember 2026 - Tugas 6.2 dashboard instruktur
- **Hasil:** Beranda instruktur menampilkan per kelas yang diajar: siswa aktif, kiriman belum dinilai, dan tautan ke daftar kiriman.
- **File diubah:** `app/Http/Controllers/DashboardController.php`, `app/Models/Classroom.php`, `resources/js/pages/Dashboard.jsx`, `tests/Feature/DashboardTest.php`, `PROGRESS.md`.
- **Pemeriksaan:** `php artisan test` lulus (72 tes, 514 assertion); `pint` dan `build:laravel` lulus. Di browser dengan SQLite sementara: ringkasan tampil benar.
- **Git:** Tugas 6.1 sudah di-commit; Tugas 6.2 belum.

### 23 Desember 2026 - Tambah modul dan materi untuk bidang apa pun
- **Alasan:** LMS multi-bidang, tetapi konten baru sebelumnya hanya bisa masuk lewat impor file ITNSA.
- **Hasil:** Admin bisa menambah dan mengubah modul, serta menambah materi/latihan (selalu draf, slug otomatis) dan mengisi bulan, kesulitan, durasi. Materi tanpa bulan berlabel Kabupaten.
- **File dibuat/diubah:** `app/Http/Controllers/Admin/`, `app/Models/`, `routes/web.php`, `resources/js/`, `tests/Feature/AdminContentTest.php`, `PROGRESS.md`.
- **Pemeriksaan:** `php artisan test` lulus (74 tes, 532 assertion); `pint` dan `build:laravel` lulus. Di browser dengan SQLite sementara: tambah modul IT Cabling dan materi berhasil.
- **Belum:** Hapus modul/materi; urutkan manual; unggah gambar. Belum di-commit.

### 23 Desember 2026 - Tugas 6.3 rekap nilai per kelas
- **Hasil:** `/classrooms/{classroom}/grades` untuk instruktur kelas dan admin: per siswa aktif jumlah latihan dikirim, dinilai, rata-rata; 30 per halaman; tautan ke kirimannya (`?student=`).
- **File dibuat/diubah:** `app/Http/Controllers/GradingController.php`, `app/Models/User.php`, `routes/web.php`, `resources/js/pages/`, `tests/Feature/RecapTest.php`, `PROGRESS.md`.
- **Pemeriksaan:** `php artisan test` lulus (75 tes, 567 assertion); `pint` dan `build:laravel` lulus. Di browser dengan SQLite sementara: rekap tampil benar.
- **Belum:** Rekap aktivitas dan ekspor berkas. Belum di-commit.

### 23 Desember 2026 - Tugas 6.4, roadmap bidang, halaman depan, dan perapian UI
- **Hasil:** Halaman depan untuk tamu di `/` (bidang aktif dan jumlah konten, tanpa isi materi); beranda baru per role dengan ringkasan admin; pencarian dan filter di daftar materi; roadmap per bidang di `/classrooms/{classroom}/roadmap`, diubah admin di menu Bidang.
- **Keputusan:** Roadmap disimpan sebagai Markdown di kolom `competitions.roadmap` dengan format `src/content/roadmap.md`; `content:import` mengisinya untuk ITNSA bila kosong.
- **File dibuat/diubah:** `database/migrations/2026_12_23_000005_add_roadmap_to_competitions.php`, `app/`, `routes/web.php`, `resources/`, `tests/Feature/` (`ExampleTest` diganti `HomeTest`, tambah `RoadmapTest`), `PROGRESS.md`.
- **Pemeriksaan:** `php artisan test` lulus (77 tes, 595 assertion); `pint` dan `build:laravel` lulus. Di browser dengan SQLite sementara: halaman depan (terang, gelap), beranda, roadmap (desktop, ponsel); tidak ada error console.
- **Database:** Atas persetujuan pengguna, migration dan `content:import` dijalankan ke `lms_kompetisi`.

### 23 Desember 2026 - Tugas 7.1 audit keamanan
- **Hasil:** Temuan di bagian 6; lima temuan kode diperbaiki.
- **File dibuat/diubah:** `bootstrap/app.php`, `app/Http/`, `config/filesystems.php`, `routes/web.php`, `tests/Feature/SecurityTest.php`, `PROGRESS.md`.
- **Pemeriksaan:** `php artisan test` lulus (81 tes, 613 assertion); `pint` lulus; header keamanan terlihat di server lokal port 8000.

### 23 Desember 2026 - Perombakan tampilan roadmap, materi, navigasi, dan beranda (permintaan pengguna)
- **Hasil:** Roadmap bergaris tengah dan berpenghubung seperti situs statis, klik kotak bulan membuka materi bulan itu. Daftar materi per modul dan per bulan sesuai roadmap, dengan status kiriman. Halaman baca punya daftar isi modul, daftar bab, serta tombol sebelumnya/berikutnya. Menu kelas, jejak halaman, dan tombol kembali baru. Beranda berisi sapaan, progres, fokus bulan ini, latihan berikutnya, nilai terbaru, dan kiriman yang menunggu dinilai.
- **File:** `app/Http/Controllers/`, `resources/`, `tests/Feature/DashboardTest.php`, `PROGRESS.md`.
- **Pemeriksaan:** `php artisan test` lulus (81 tes, 621 assertion); `pint` dan `build:laravel` lulus. Dicek di browser dengan SQLite sementara (desktop, ponsel, mode gelap); tidak ada error console.

### 23 Desember 2026 - Tugas 7.2 panduan deployment
- **Hasil:** `DEPLOYMENT.md` (Hostinger shared hosting, lewat SSH). Belum pernah dicoba di server.
- **Pemeriksaan:** `php artisan route:cache` berhasil (lalu dibersihkan).
- **Belum diverifikasi:** paket hosting, SSH, versi PHP, domain, kemampuan symlink `public_html`, CDN/proxy.

### 23 Desember 2026 - Progres materi siswa (dipilih pengguna)
- **Hasil:** Siswa aktif menandai materi selesai (bisa dibatalkan). Progres tampil di beranda, daftar materi, halaman baca, dan roadmap.
- **Keputusan:** Tabel `lesson_progress` (unik per `user_id` + `learning_item_id`), berlaku lintas kelas. Latihan tetap diukur dari kiriman.
- **Pemeriksaan:** `php artisan test` lulus (82 tes, 668 assertion); `pint` dan `build:laravel` lulus; dicek di browser dengan SQLite sementara.
- **Database:** Atas persetujuan pengguna, migration `2026_12_23_000006` dijalankan ke `lms_kompetisi`.

### 23 Desember 2026 - Rekap aktivitas siswa
- **Hasil:** Halaman Rekap menampilkan materi selesai dan aktivitas terakhir tiap siswa; halaman rincian per siswa di `/classrooms/{classroom}/students/{user}/activity`. Hanya instruktur kelas dan admin, hanya isi kelas tersebut.
- **File:** `app/Http/Controllers/GradingController.php`, `routes/web.php`, `resources/`, `tests/Feature/RecapTest.php`, `PROGRESS.md`. Tanpa migration.
- **Pemeriksaan:** `php artisan test` lulus (82 tes, 685 assertion); `pint` dan `build:laravel` lulus; dicek di browser (desktop, ponsel).

### 23 Desember 2026 - Uji alur end-to-end
- **Alur yang dijalankan di browser (SQLite baru):** admin membuat akun instruktur dan siswa serta kelas, mendaftarkan siswa; siswa menandai materi dan mengirim jawaban dengan berkas; instruktur menilai dan membuka rekap; siswa melihat nilai.
- **Temuan dan perbaikan:**
  1. Regresi sejak `8d7cb1e`: gaya formulir terhapus sehingga kotak isian tidak terlihat. Dipulihkan.
  2. Bidang hasil impor nonaktif, jadi siswa mendapat 403 tanpa petunjuk. Daftar kelas admin sekarang memberi tahu; langkahnya ditambahkan di `DEPLOYMENT.md`.
  3. Halaman siswa kelas belum memakai menu kelas dan jejak halaman. Disamakan.
- **Pemeriksaan:** `php artisan test` lulus (82 tes, 685 assertion); `pint` dan `build:laravel` lulus. Peringatan bidang nonaktif (temuan 2) belum dicek di browser.

### 23 Desember 2026 - Ganti password sendiri
- **Hasil:** Semua peran bisa mengganti password di `/password` (ikon kunci di header); wajib password lama, dibatasi 6 percobaan per menit, perangkat lain keluar.
- **File:** `app/Http/Controllers/PasswordController.php`, `routes/web.php`, `resources/`, `tests/Feature/PasswordTest.php`, `PROGRESS.md`. Tanpa migration.
- **Pemeriksaan:** `php artisan test` lulus (84 tes, 706 assertion); `pint` dan `build:laravel` lulus; dicek di browser (desktop, ponsel).

### 23 Desember 2026 - Impor siswa sekaligus
- **Hasil:** Di halaman Siswa kelas, tempel satu siswa per baris (`Nama, email`; koma, titik koma, atau tab; maksimal 100). Semua baris diproses atau tidak sama sekali.
- **Keputusan:** Hanya admin yang membuat akun baru (satu password awal untuk semuanya); instruktur hanya mendaftarkan akun siswa yang sudah ada. Akun lama tidak diubah.
- **File:** `app/Http/Controllers/StudentImportController.php`, `routes/web.php`, `resources/`, `tests/Feature/StudentImportTest.php`, `PROGRESS.md`. Tanpa migration.
- **Pemeriksaan:** `php artisan test` lulus (85 tes, 726 assertion); `pint` dan `build:laravel` lulus; dicek di browser sebagai admin.

### 23 Desember 2026 - Instruktur mengelola materi
- **Hasil:** Instruktur menambah dan mengubah materi/latihan pada modul yang dipakai kelas aktifnya (menu **Kelola Materi**). Peringatan tampil bila modul dipakai lebih dari satu kelas.
- **Keputusan:** Membuat/mengubah modul tetap khusus admin. Batas akses di `ModulePolicy`. Dua orang yang menyunting materi yang sama: simpanan terakhir yang berlaku.
- **File:** `app/Policies/ModulePolicy.php`, `app/Models/Module.php`, `app/Http/Controllers/Admin/`, `routes/web.php`, `resources/`, `tests/Feature/`. Tanpa migration.
- **Pemeriksaan:** `php artisan test` lulus (86 tes, 761 assertion); `pint` dan `build:laravel` lulus; dicek di browser sebagai instruktur.

### 23 Desember 2026 - Optimasi query dan perapian checklist
- **Hasil:** Peran dibaca sekali per pengguna per permintaan; query halaman turun 3-6 (misalnya beranda 24 ke 18, materi 11 ke 7). Tidak ditemukan N+1.
- **Penjaga:** `tests/Feature/QueryCountTest.php` (`SHOW_QUERIES=1` untuk melihat angkanya).
- **Checklist:** enam butir yang sudah dikerjakan dicentang. Belum: verifikasi hosting, auto-grading, riwayat perubahan nilai, deployment dan pemulihan.
- **Pemeriksaan:** `php artisan test` lulus (87 tes, 788 assertion); `pint` lulus.

### 23 Desember 2026 - Hapus data, riwayat nilai, gambar materi, kuis otomatis
- **Hapus (admin):** akun, kelas, modul, materi. Ditolak bila sudah ada kiriman/nilai; akun sendiri tidak bisa; modul harus kosong dan tidak dipakai kelas.
- **Riwayat nilai:** tabel `grade_histories` (dinilai, dibuka lagi, kuis); nilai lama di-backfill oleh migration. Terlihat di halaman nilai.
- **Gambar materi:** png/jpg/gif/webp maks. 2 MB, disimpan di `storage/app/private/materials`, disajikan lewat `/media/...` hanya untuk yang sudah masuk. Tanpa SVG. Gambar tidak ikut terhapus saat materinya dihapus.
- **Kuis:** kolom `learning_items.quiz` (teks: `?` soal, `-` pilihan, `*` benar, `=` isian). Boleh mengulang; disimpan percobaan terakhir; kunci tidak dikirim ke siswa. Nilai manual instruktur tertimpa bila siswa mengulang (tercatat di riwayat).
- **Migration:** `000007`, `000008`. Sudah dijalankan di `lms_kompetisi` (23 Des 2026).
- **Pemeriksaan:** `php artisan test` lulus (91 tes, 853 assertion); `pint` dan `build:laravel` lulus; dicek di browser (hapus, unggah gambar, kuis, riwayat).

### 23 Desember 2026 - Tampilan dan UX CRUD dirombak
- **Kerangka:** menu samping per peran (laci di HP); tamu memakai bilah atas. Font Plus Jakarta Sans, putih kebiruan, biru tua, aksen emas.
- **CRUD seragam:** tombol Tambah di kanan atas, formulir di panel (`Dialog`), hapus lewat dialog konfirmasi (`DeleteButton`), notifikasi (`Toast`, session `success`). Cari/saring di Akun dan isi modul.
- **Tamu:** halaman depan menampilkan judul materi per modul dan bulan roadmap; isi materi dan rincian roadmap tetap tertutup.
- **Panduan admin:** kartu "Mulai dari sini" di beranda sampai semua langkah terisi.
- **Catatan:** `src/materials.css` ikut dimuat di halaman baca dan tidak berlapis, jadi nama kelas LMS tidak boleh sama dengan kelasnya (`.sidebar`, `.reader` sudah diganti).
- **Pemeriksaan:** `php artisan test` lulus (91 tes, 855 assertion); `pint` dan `build:laravel` lulus; dicek di browser desktop dan HP. Tanpa migration.

### 23 Desember 2026 - Warna logo dan beranda dashboard
- **Warna:** diambil dari logo sekolah (biru `#005599`, emas `#ffcc00`, merah bingkai untuk bahaya); menu samping biru, mode gelap biru tua.
- **Beranda:** admin dan instruktur mendapat kartu angka, grafik kiriman 14 hari, kiriman terbaru, dan progres latihan per kelas (`app/Support/ClassStats.php`; instruktur hanya kelasnya). Siswa mendapat ringkasan angka dan grafik aktivitas belajar. Hari dihitung memakai WIB.
- **Pemeriksaan:** `php artisan test` lulus (92 tes, 887 assertion); `pint` dan `build:laravel` lulus; beranda tiga peran, mode gelap, dan lebar HP dicek di browser. Tanpa migration.

### 23 Desember 2026 - Halaman "Kelas diikuti" siswa
- Daftar satu baris diganti kartu per kelas: kepala biru (bidang, kelas, instruktur, rata-rata), progres materi dan latihan, bacaan dan latihan berikutnya, tombol Buka materi dan Roadmap.
- Hitungan progres siswa dipindah ke `app/Support/StudentProgress.php`, dipakai juga oleh beranda.
- **Pemeriksaan:** `php artisan test` lulus (92 tes, 890 assertion); `pint` dan `build:laravel` lulus; dicek di browser desktop dan HP. Tanpa migration.

### 23 Desember 2026 - Perbaikan dari audit
- Kuis yang sudah dinilai instruktur terkunci; "Buka lagi" membukanya kembali.
- "Belum dinilai" di beranda memakai satu aturan: semua kiriman di kelas aktif.
- **Temuan audit yang belum dikerjakan:** dua pengubah materi saling menimpa; editor tidak memperingatkan perubahan belum tersimpan; `/admin` lama dan `/uji-inertia` tidak terpakai; `roadmap` ikut terkirim ke halaman Kelas diikuti; gambar materi tidak pernah dihapus; versi paket `latest`.
- **Pemeriksaan:** `php artisan test`, `pint`, dan `build:laravel` lulus. Tanpa migration.

### 23 Desember 2026 - Ganti password wajib dan ubah roadmap
- **Password awal impor:** akun baru hasil impor tertahan di `/password` sampai passwordnya diganti (`ForcePasswordChange`, kolom `users.must_change_password`). Akun yang sudah ada tidak terkena.
- **Roadmap:** tombol "Ubah roadmap" di halaman roadmap kelas untuk admin dan instruktur kelas aktif. Berlaku untuk semua kelas bidang itu; simpanan versi lama ditolak.
- **Pemeriksaan:** `php artisan test` lulus (93 tes, 937 assertion); `pint` dan `build:laravel` lulus; keduanya dicek di browser.
- Migration 000009 sudah dijalankan di database lokal.

### 24 Desember 2026 - Tambah siswa dari daftar
- Isian email diganti daftar siswa terdaftar yang belum aktif di kelas: cari, centang, atau pilih semua. "Banyak sekaligus" tetap untuk akun baru.
- **Pemeriksaan:** `php artisan test` lulus (93 tes, 949 assertion); `pint` dan `build:laravel` lulus; dicek di browser. Tanpa migration.

### 24 Desember 2026 - Aktivasi akun lewat email (Brevo)
- Admin mendaftarkan email (nama opsional); akun menerima tautan bertanda tangan, berlaku 7 hari, sekali pakai. Berlaku untuk semua peran, termasuk impor siswa. Password awal bersama dihapus dari form.
- Akun yang belum aktif: badge "Belum aktivasi" dan tombol **Kirim ulang** di menu Akun. Mengganti emailnya mengirim tautan baru; admin yang mengisi password langsung mengaktifkan.
- Pengiriman lewat API Brevo (`app/Support/Invitation.php`), tanpa paket tambahan. Butuh `BREVO_API_KEY`, `MAIL_FROM_ADDRESS`, `APP_URL` (lihat DEPLOYMENT.md).
- Migration `2026_12_24_000010` (`users.invited_at`): **belum dijalankan di database asli**.
- **Pemeriksaan:** `php artisan test` lulus (95 tes); `build:laravel` lulus; aktivasi dan pesan gagal kirim dicek di browser. **Pengiriman asli ke Brevo belum dicoba.**

### 24 Desember 2026 - UI/UX Phase 1: audit
- Laporan di `UI_AUDIT.md` (23 temuan). Kode aplikasi tidak diubah. Skill `ui-ux-pro-max`, `web-design-guidelines`, `react-best-practices` terpasang di `.claude/skills`.
- Phase 2 selesai: design system di `UI_DESIGN_SYSTEM.md` (warna sekolah dipertahankan). **Menunggu persetujuan** sebelum Phase 3, mulai dari halaman baca materi.

### 24 Desember 2026 - UI/UX Phase 3 (1/6): halaman baca materi
- Teks bacaan memakai `--ink`, 16 px, maks. 72 karakter; tautan biru bergaris bawah.
- Gaya `src/materials.css` tidak lagi bocor: kelas LMS `lesson-*` → `entry-*`, `module-grid` → `tile-grid`, `shell` → `wrap`.
- Checklist materi bisa dicentang; disimpan di browser per akun dan materi.
- **Pemeriksaan:** `php artisan test` 95 lulus; `build:laravel` lulus; dicek di browser sebagai siswa (desktop, HP, mode gelap). `src/` tidak diubah.

### 24 Desember 2026 - UI/UX Phase 3 (2/6): token dan komponen dasar
- Token `--field-line` untuk batas isian; warna tingkat roadmap dan penanda latihan digelapkan.
- Tautan "Lewati ke isi"; urutan judul tidak melompat; fokus ke isian galat pertama; sasaran sentuh 44 px; `theme-color`; font dimuat lewat `<link>`; `…`.
- **Pemeriksaan:** `php artisan test` 95 lulus; `build:laravel` lulus; 14 halaman tanpa lompatan judul dan tanpa gulir samping di 375 px. Sasaran sentuh belum diuji di perangkat sentuh.

### 24 Desember 2026 - UI/UX Phase 3 (3/6): roadmap
- Teks minimal 12 px; topik per bulan dilipat di HP (bulan ini dan bulan tujuan terbuka); tombol "Ke bulan ini".
- **Pemeriksaan:** `php artisan test` 95 lulus; `build:laravel` lulus; di 375 px tinggi halaman sekitar 3200 px (sebelumnya sekitar 6800), tanpa gulir samping; desktop tidak berubah susunannya.

### 24 Desember 2026 - UI/UX Phase 3 (4/6): daftar materi
- Di HP tiap bulan bisa dilipat (bulan ini atau bulan pertama terbuka, pilihan diingat saat kembali); saat mencari atau menyaring semua hasil terbuka.
- Modul, kata cari, dan jenis tersimpan di alamat.
- **Pemeriksaan:** `php artisan test` 95 lulus; `build:laravel` lulus; di 375 px tinggi halaman sekitar 3200 px (sebelumnya sekitar 8000); desktop tidak berubah.

### 24 Desember 2026 - UI/UX Phase 3 (5/6): halaman admin
- Daftar Akun dan Rekap menjadi tabel di layar ≥768 px (susunan ke bawah di HP).
- Editor materi memperingatkan sebelum ditinggalkan dengan perubahan belum disimpan (tombol kembali browser belum dicegat).
- **Pemeriksaan:** `php artisan test` 95 lulus; `build:laravel` lulus; tanpa gulir samping di 375, 768, 1280 px; peringatan diuji (batal tetap di halaman, setuju pindah).

### 24 Desember 2026 - UI/UX Phase 3 (6/6): beranda tamu
- "Cara bergabung" mengikuti alur aktivasi lewat email.
- **Pemeriksaan:** `php artisan test` 95 lulus; `build:laravel` lulus; dicek di desktop dan 375 px.
- Phase 3 selesai. Phase 4 (tinjauan kualitas) menunggu persetujuan.

### 24 Desember 2026 - UI/UX Phase 4: tinjauan kualitas
- Diperiksa otomatis: tamu, admin, instruktur, siswa (375 px sampai 1280 px, terang dan gelap) untuk gulir samping, urutan judul, id ganda, kontrol tanpa nama, teks <12 px, dan kontras.
- Diperbaiki: label bahasa blok kode (kontras 1,76), teks <12 px (diagram, tabel kode, jalur belajar, cincin progres), menu HP kini tertutup dengan Escape.
- Diuji: dialog (Escape, fokus kembali), daftar isi modul, zoom topologi.
- **Belum diperiksa:** pembaca layar, tombol "Salin" (papan klip tidak bisa diuji otomatis), perangkat sentuh asli, halaman aktivasi, dan teks di dalam gambar diagram (masih <12 px, bisa diperbesar).
- **Belum dikerjakan (temuan audit):** ukuran bundel, berkas tak terpakai, warna tertanam, `name`/`spellCheck`.

## 8. NEXT TASK — Kerjakan Hanya Ini

**Tugas 7.3: Deploy bersama pengguna mengikuti `DEPLOYMENT.md`.**

Agent harus:
1. Minta paket hosting, domain, versi PHP, dan akses SSH (password diketik pengguna sendiri).
2. Jalankan langkah satu per satu dengan persetujuan, lalu perbaiki panduan bila berbeda dengan kenyataan.

**Di luar tugas ini:** fitur baru.

## 9. Jangan Dikerjakan Dahulu

- Jangan membuat seluruh LMS sekaligus.
- Jangan langsung membuat semua migration atau seluruh database schema.
- Jangan melakukan migrasi seluruh konten sekaligus.
- Jangan menambahkan AI agent/generator konten sebelum alur LMS dasar stabil.
- Jangan memasang GNS3, EVE-NG, Docker lab, atau Cisco image untuk Virtual Lab sekarang.
- Jangan membuat Linux Lab atau Cisco Lab sekarang.
- Jangan menghapus fitur statis yang sudah berjalan sebelum penggantinya diuji.
- Jangan deploy ke hosting produksi sebelum fondasi dan pengujian lokal selesai.
