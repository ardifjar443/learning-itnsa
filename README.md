# ITNSA Training Hub

Website pembelajaran dan persiapan LKS SMK bidang IT Network Systems Administration. Proyek sedang dikembangkan menjadi LMS multi-kompetisi.

Saat ini ada dua jalur yang berjalan berdampingan:

| Jalur | Isi | Konfigurasi Vite | Hasil build |
|---|---|---|---|
| Statis (GitHub Pages) | Website React + React Router yang dipakai siswa | `vite.config.js` | `dist/` |
| Laravel + Inertia | Fondasi LMS, baru berisi halaman uji | `vite.laravel.config.js` | `laravel-public/build/` |

## Stack
- React + JSX (tanpa TypeScript), Vite, Tailwind CSS v4, npm
- Jalur statis: React Router, Lucide React, progres disimpan di LocalStorage
- Jalur LMS: Laravel 13, Inertia 3, MySQL

## Kebutuhan
- Node.js 20.19+ atau 22.12+ (diuji dengan 24.14.1)
- Untuk jalur Laravel: PHP 8.3 dengan ekstensi `pdo_mysql`, Composer, dan MySQL (diuji dengan PHP 8.3.30 dan MySQL Laragon 8.4.3)

Semua perintah dijalankan dari folder utama proyek.

## Jalur statis
```bash
npm install
npm run dev
```
Buka `http://localhost:5173/learning-itnsa/`.

Build dan pratinjau:
```bash
npm run build
npm run preview
```
Pratinjau tersedia di `http://localhost:4173/learning-itnsa/`.

## Jalur Laravel + Inertia

### Persiapan pertama kali (PowerShell)
```powershell
composer install
npm install
if (-not (Test-Path .env)) { Copy-Item .env.example .env; php artisan key:generate }
```

Buat database kosong lewat HeidiSQL atau klien MySQL lain:
```sql
CREATE DATABASE lms_kompetisi CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Isi `DB_USERNAME` dan `DB_PASSWORD` di `.env` sesuai MySQL lokal (bawaan Laragon: `root` tanpa password). File `.env` tidak boleh di-commit.

Cek koneksi:
```bash
php artisan db:show
```

Buat tabel, lalu akun admin pertama (password diketik saat diminta):

```powershell
php artisan migrate
```

```powershell
php artisan app:create-admin
```

Untuk mencoba di komputer lokal, `php artisan db:seed` membuat akun admin uji; email dan password-nya ada di `database/seeders/DatabaseSeeder.php`. Seeder ini tidak berjalan di luar `APP_ENV=local`.

Halaman login ada di `/login`. Jangan jalankan `migrate:fresh` atau `db:wipe`.

### Menjalankan dengan hasil build
```bash
npm run build:laravel
php artisan serve
```
Buka `http://127.0.0.1:8000/uji-inertia`.

### Menjalankan mode development
Terminal 1:
```bash
php artisan serve
```
Terminal 2:
```bash
npm run dev:laravel
```
Start pertama bisa memakan waktu lebih dari 10 detik karena Vite menyiapkan dependency. Buka alamat dari Terminal 1, bukan alamat Vite.

Jika halaman tetap mencari server Vite setelah `dev:laravel` dimatikan, hapus file `laravel-public/hot`.

### Test
```bash
npm run build:laravel
php artisan test
```
Build dulu agar halaman yang memakai manifest Vite ikut teruji. Test memakai SQLite in-memory (`phpunit.xml`), bukan database MySQL.

Laravel memakai `laravel-public/` sebagai document root agar front controller PHP tidak ikut tersalin ke build statis dari `public/`.

## Deploy GitHub Pages (jalur statis)
`base` di `vite.config.js` harus sama dengan nama repository (saat ini `/learning-itnsa/`).
```bash
npm run deploy
```
Perintah ini membuat build lalu mem-publish `dist/` ke branch `gh-pages`. Di GitHub: Settings > Pages, pilih branch `gh-pages` dan folder `/ (root)`.

## Struktur project
```text
src/                 website statis
  components/        komponen UI
  content/           materi, latihan, roadmap, kompetensi (Markdown)
  lib/content.js     parser konten
  pages/             Home, Roadmap, Materials, Labs, SoalLks
app/, routes/        backend Laravel
resources/js/pages/  halaman Inertia
resources/views/     view Blade
tests/               test Laravel
public/              aset website statis
laravel-public/      document root Laravel
```

## Menambah materi
- Ikuti [AGENTS.md](AGENTS.md).
- Materi ada di `src/content/linux/`, `network/`, `troubleshooting/`, dan `devops/`.
- Latihan ada di `src/content/labs/`.
- Roadmap di `src/content/roadmap.md`, kompetensi di `src/content/kompetensi.md`.

## Status verifikasi (23 Desember 2026)
Sudah dijalankan: `npm run dev`, `preview`, `build`, `build:laravel`, `dev:laravel`, `php artisan serve`, `php artisan test`. `php artisan db:show` diuji pada 22 Desember 2026.

Belum diverifikasi:
- Persiapan dari clone baru (`composer install`, `npm install`, `key:generate`)
- Tampilan di browser, HMR, serta halaman Inertia saat `dev:laravel` aktif
- `npm run deploy`
- Deployment Laravel ke Hostinger

## Catatan
- Checklist progres tersimpan di browser masing-masing dan belum sinkron antar perangkat.
- Jadwal Mei 2027 adalah target persiapan, bukan tanggal resmi lomba.
- Font Google dimuat secara online; fallback system font dipakai jika tidak tersedia.
