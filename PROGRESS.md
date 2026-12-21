# PROGRESS — LMS ITNSA / Multi-Kompetisi

> Dokumen kesinambungan proyek. Perbarui setiap kali satu tugas agent dimulai, selesai, tertunda, atau gagal. Model AI berikutnya wajib membaca `AGENTS.md` dan file ini sebelum bekerja.

## 1. Status Saat Ini

- **Status:** Audit repository selesai; MySQL Laragon berjalan di port 3306 setelah folder `dtks` dipindahkan dari datadir aktif ke karantina.
- **Fase aktif:** Fase 0 — Tugas 0.3, merancang strategi mempertahankan konten Markdown dan diagram topologi.
- **Implementasi LMS:** Repository saat ini belum memiliki backend Laravel atau integrasi database.
- **Development lokal:** PHP 8.3.30 dan MySQL Laragon 8.4.3 aktif pada port 3306; koneksi baca-saja berhasil dengan `root@localhost` melalui MySQL client dan PHP PDO. Folder `dtks` tidak aktif, tetapi tetap dicadangkan.
- **Hosting target:** Hostinger shared hosting tetap menjadi target deployment berikutnya; spesifikasi paket belum diverifikasi.
- **Prioritas:** Bangun LMS inti terlebih dahulu.
- **Virtual Lab:** Rencana tahap akhir; belum diimplementasikan.

## 2. Gambaran Proyek

Repository proyek: `https://github.com/ardifjar443/learning-itnsa`

Website saat ini diketahui menggunakan React + Vite dan sebelumnya ditujukan untuk GitHub Pages. Konten pembelajaran telah disusun dalam Markdown dan mencakup modul Linux/Client Server, Network Systems, Troubleshooting, dan Infrastructure Automation. Detail kondisi repository terkini wajib diverifikasi langsung oleh agent.

Tujuan produk adalah mengubah website statis menjadi LMS yang mendukung:
- Admin, instructor/guru, dan student.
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
| Development lokal | PHP 8.3.30 dan MySQL Laragon 8.4.3; akun default menunggu uji koneksi |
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
- [ ] Identifikasi strategi mempertahankan konten Markdown dan diagram topology.
- [ ] Buat rancangan arsitektur dan data model awal.
- [ ] Verifikasi kebutuhan hosting Hostinger.

### Fase 1 — Fondasi aplikasi
- [ ] Tentukan strategi integrasi Laravel dengan proyek React/Vite yang sudah ada.
- [ ] Siapkan Laravel dan Inertia secara bertahap.
- [ ] Pastikan satu halaman React dapat dirender melalui Inertia.
- [ ] Siapkan konfigurasi database MySQL lokal.
- [ ] Dokumentasikan cara development dan build.

### Fase 2 — Autentikasi dan role
- [ ] Rancang user dan role.
- [ ] Implementasikan login/logout.
- [ ] Implementasikan role admin, instructor, student.
- [ ] Implementasikan middleware/policies.
- [ ] Uji pembatasan akses antar-role.

### Fase 3 — Fondasi multi-kompetisi dan kelas
- [ ] Rancang entitas kompetisi.
- [ ] Rancang kelas dan keanggotaan.
- [ ] Hubungkan materi dengan kompetisi/kelas sesuai kebutuhan.
- [ ] Implementasikan pengelolaan kompetisi dan kelas secara bertahap.

### Fase 4 — Materi dan pembelajaran
- [ ] Audit format konten Markdown yang sudah ada.
- [ ] Tentukan strategi migrasi atau pembacaan konten.
- [ ] Implementasikan katalog kompetisi/modul/materi.
- [ ] Pertahankan slug, tautan, diagram, aset, dan konten lama.
- [ ] Implementasikan status progress materi.

### Fase 5 — Tugas, submission, dan penilaian
- [ ] Rancang tipe tugas dan format submission.
- [ ] Implementasikan satu alur tugas sederhana terlebih dahulu.
- [ ] Implementasikan pengumpulan jawaban.
- [ ] Implementasikan penilaian manual oleh instruktur.
- [ ] Tambahkan auto-grading hanya untuk tipe soal yang dapat diverifikasi.
- [ ] Catat feedback, nilai, status, dan riwayat perubahan secara aman.

### Fase 6 — Dashboard dan monitoring
- [ ] Dashboard siswa.
- [ ] Dashboard instruktur.
- [ ] Monitoring progress per kelas/siswa.
- [ ] Rekap nilai dan aktivitas.
- [ ] Dashboard admin.

### Fase 7 — Hardening dan deployment LMS
- [ ] Pengujian otorisasi dan keamanan.
- [ ] Pengujian alur utama end-to-end.
- [ ] Optimasi query dan pagination.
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
- Runtime lokal terverifikasi: Node.js 24.14.1, npm 11.11.0, PHP 8.3.30, Composer 2.9.5, MySQL client 8.4.3. Ekstensi PHP `PDO`, `pdo_mysql`, dan `mysqli` tersedia. Query baca-saja berhasil pada salinan kerja di port 3307 (`8.4.3`, `root@localhost`); MySQL Laragon asli masih gagal membuka port 3306.
- Tidak ditemukan `composer.json`, `artisan`, file PHP, atau direktori Laravel pada repository. Versi Laravel dan integrasi Inertia belum ada.
- `npm run build` berhasil pada 21 Desember 2026, tetapi Vite memperingatkan chunk `ProgressIndicator` berukuran 648.27 kB setelah minifikasi.
- Pengguna menetapkan development saat ini memakai PHP laptop dan MySQL Laragon default. Laravel 13.x dipilih sebagai target awal: release notes mensyaratkan PHP 8.3; database docs mendukung MySQL 5.7+; skeleton 13.x meminta `php:^8.3` dan `laravel/framework:^13.17`.
- MySQL Laragon 8.4.3 awalnya gagal startup karena ID tablespace InnoDB duplikat (100, 103, 108) pada file lama `dtks` dan tabel `medicore`. Atas izin pengguna, folder `dtks` dipindahkan dari datadir aktif ke `C:\laragon\backup\mysql-8.4-original-dtks-quarantine-20261222` (25 file, hash cocok), bukan dihapus permanen. Backup penuh sebelum perbaikan tetap ada di `C:\laragon\backup\mysql-8.4-before-recovery-20261222`.
- MySQL kini berjalan dengan binary dan konfigurasi Laragon pada port 3306. Query `SELECT VERSION(), CURRENT_USER()` berhasil dari MySQL client dan PHP PDO: `8.4.3`, `root@localhost`. `medicore` memiliki 30 tabel; `dtks` tidak aktif.
- Startup masih mencetak pesan gagal memuat `component_reference_cache.dll`; registry `mysql.component` kosong dan server tetap menerima koneksi. Ini non-fatal untuk koneksi yang diuji; warning tersebut belum ditangani.
- Backup SQL terbaru yang tidak kosong bertanggal 20 November 2026 memuat `mysql`, `bangunan`, `dtsen`, `kos`, `resep`, dan `sakila`, tetapi tidak mencakup `dtks` atau `medicore`. Backup bertanggal 16 Desember berukuran 0 byte. Pemulihan dari dump yang tersedia saja tidak akan mengembalikan dua database tersebut.
- Pada salinan kerja, mengarantina `dtks` (25 file, hash cocok dengan salinan dasar) mengizinkan MySQL 8.4.3 berjalan normal pada port 3307. Query baca-saja berhasil dan `medicore` menampilkan 30 tabel; dump lokalnya ada di `C:\laragon\backup\mysql-8.4-salvaged-medicore-20261222.sql` (54,269 byte, 30 pernyataan `CREATE TABLE`, 9 `INSERT`, selesai tanpa error). Dump ini memuat data sensitif; jangan dibagikan.
- File `dtks` menggunakan `.frm` lama dan tool `ibd2sdi` MySQL 8.4 tidak dapat mengambil metadata dari tiga tabel yang diuji. Tidak ditemukan MySQL versi lama atau `mysqlfrm.exe` di `C:\laragon\bin`; salinan kerja eksperimen tetap ada di `C:\laragon\backup\mysql-8.4-salvage-working-20261222`, dengan salinan folder `dtks` terpisah di `C:\laragon\backup\mysql-8.4-salvage-quarantine-20261222`.
- Detail paket Hostinger (versi PHP, ekstensi, SSH/Composer, MySQL, document root, dan batas resource) belum diverifikasi; untuk saat ini bukan target development aktif.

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

## 8. NEXT TASK — Kerjakan Hanya Ini

**Tugas 0.3: Rancang strategi migrasi konten dan topologi.**

Agent harus:
1. Audit `src/content/`, parser `src/lib/content.js`, route, dan aset topologi yang digunakan.
2. Tentukan strategi mempertahankan Markdown, slug, tautan, gambar, dan diagram saat integrasi Laravel + Inertia.
3. Jangan mengubah file aplikasi dalam tugas audit ini.
4. Jangan membuat schema atau menjalankan migration.
5. Catat temuan dan satu tugas berikutnya di `PROGRESS.md`.

**Output tugas:** pemetaan sumber konten/aset dan strategi migrasi terdokumentasi tanpa perubahan kode.

## 9. Jangan Dikerjakan Dahulu

- Jangan membuat seluruh LMS sekaligus.
- Jangan langsung membuat semua migration atau seluruh database schema.
- Jangan melakukan migrasi seluruh konten sekaligus.
- Jangan menambahkan AI agent/generator konten sebelum alur LMS dasar stabil.
- Jangan memasang GNS3, EVE-NG, Docker lab, atau Cisco image untuk Virtual Lab sekarang.
- Jangan membuat Linux Lab atau Cisco Lab sekarang.
- Jangan menghapus fitur statis yang sudah berjalan sebelum penggantinya diuji.
- Jangan deploy ke hosting produksi sebelum fondasi dan pengujian lokal selesai.
