# Audit UI/UX LMS LKS TJK (Phase 1)

Tanggal: 24 Desember 2026. Tidak ada kode yang diubah.

## Ringkasan

Fondasinya sehat: token warna terang/gelap, komponen bersama (`Page`, `Dialog`, `Field`), ikon Lucide, label form, fokus terlihat, `prefers-reduced-motion`, dan tidak ada halaman yang melebar ke samping di 375, 768, atau 1280 px. Masalah terbesar ada di **halaman baca materi**, karena memakai gaya milik situs statis (`src/materials.css`).

## Cara memeriksa

- Membaca kode `resources/js`, `resources/css`, dan bagian terkait di `src/`, dibandingkan dengan Web Interface Guidelines, React Best Practices, dan UI UX Pro Max.
- Mengukur 16 halaman (peran admin) di lebar 375, 768, dan 1280 px dengan data uji.
- Menghitung kontras warna token.

**Belum diperiksa:** tampilan peran siswa dan instruktur di browser, mode gelap di browser, pembaca layar, uji keyboard menyeluruh, dan screenshot comparison (belum ada acuan "sesudah").

## Inventaris

- **Layout:** `components/AppLayout.jsx` (tamu: bilah atas; masuk: menu samping / laci di HP).
- **Komponen:** `Page`, `Dialog`, `DeleteButton`, `Toast`, `ClassTabs`, `Widgets`, `ItemMetaFields`, `MarkdownPreview`, `MenuCard`.
- **Halaman:** tamu (Home, Login, Aktivasi), Beranda, siswa (Kelas diikuti, Materi, Baca, Roadmap), instruktur (Kelas saya, Siswa, Kiriman, Penilaian, Rekap, Aktivitas), admin (Bidang, Materi, Editor, Akun, Kelas), Ganti password.
- **Gaya:** `resources/css/app.css` (427 baris), `resources/css/markdown.css`, `src/materials.css` (1.497 baris, dipakai juga situs statis).

## Temuan

### Tinggi

1. **Teks materi berwarna biru.** `resources/css/markdown.css:4` memetakan `--text-secondary` ke warna aksen, sehingga paragraf dan daftar berwarna sama dengan tautan. Membaca panjang jadi lelah dan tautan tidak bisa dibedakan.
2. **Gaya situs statis bocor ke LMS.** Sesudah membuka satu materi, kartu di daftar Materi berubah (padding 16 → 10 px, sudut 12 → 6 px) sampai halaman dimuat ulang. Kelas yang bertabrakan: `.lesson-card`, `.lesson-meta`, `.lesson-arrow`, `.module-grid`, `.shell`.
3. **Checklist di materi tidak bisa dicentang.** Di LMS kotaknya tampil nonaktif dan tanpa label (`src/components/MarkdownRenderer.jsx:74-93`; LMS tidak mengirim `checklistKey`). Di situs statis bisa dicentang.
4. **Petunjuk di beranda tamu sudah salah.** `pages/Home.jsx` masih menyuruh "pakai email dan password awal", padahal sekarang memakai tautan aktivasi.

### Sedang

5. **Batas kolom isian terlalu samar:** 1,6:1 (terang) dan 2,0:1 (gelap), di bawah 3:1 (WCAG 1.4.11). `app.css` `--line-strong`.
6. **Label "Menengah" di roadmap:** putih di `#b7791f` hanya 3,6:1 pada huruf 10 px.
7. **Huruf terlalu kecil di roadmap:** sekitar 97 teks di bawah 12 px (`.rm-*`, 10–11 px), berat dibaca di HP.
8. **Halaman sangat panjang di HP:** Materi ±8.000 px dan Roadmap ±6.800 px, tanpa lompat ke bulan berjalan di daftar Materi.
9. **Tidak ada tautan "lewati ke isi"** untuk pengguna keyboard (`AppLayout.jsx`).
10. **Urutan judul melompat** (`h1` → `h3`) di halaman berbentuk daftar.
11. **Galat form tidak memindahkan fokus** ke isian pertama yang salah.
12. **Editor materi tidak memperingatkan** saat pindah halaman dengan perubahan belum disimpan (`Admin/EditItem.jsx`).
13. **Daftar data admin berbentuk kartu bertumpuk.** Untuk ratusan akun, tabel lebih mudah dipindai (Akun, Rekap).

### Rendah

14. `...` seharusnya `…` pada teks memuat dan menyimpan (5 tempat).
15. Filter di daftar Materi (kata cari, jenis) tidak tersimpan di alamat.
16. `.app-menu` memakai `transition-all`.
17. Tautan jejak halaman dan tautan kecil setinggi < 32 px di HP.
18. Warna ditulis langsung di luar token (`#cc9900`, warna level dan titik roadmap).
19. Isian belum punya `name`; isian email belum `spellCheck={false}`.
20. Belum ada `<meta name="theme-color">`.

### Performa dan kebersihan

21. Semua halaman digabung satu berkas 448 KB (`inertia.jsx` memakai `import.meta.glob` dengan `eager: true`). Memuat per halaman akan lebih ringan.
22. Font diambil lewat `@import` di CSS, yang menunda tampilan pertama.
23. `pages/Admin.jsx`, `components/MenuCard.jsx`, dan `pages/InertiaCheck.jsx` sudah tidak dipakai menu.

## Catatan untuk Phase 2

- Rekomendasi otomatis UI UX Pro Max (huruf Baloo 2 / Comic Neue, warna teal) **tidak disarankan**: gayanya untuk anak-anak dan mengabaikan identitas sekolah. Pertahankan biru `#005599` dan emas `#ffcc00` serta Plus Jakarta Sans.
- Temuan 2 sebaiknya diselesaikan dengan membatasi gaya materi ke `.markdown-scope`, **tanpa** mengubah tampilan situs statis.

## Usulan urutan Phase 3 (satu per satu)

1. Halaman baca materi (temuan 1, 2, 3).
2. Token dan komponen dasar (5, 6, 9, 10).
3. Roadmap (7, 8).
4. Daftar Materi (8, 15).
5. Halaman admin (11, 12, 13).
6. Beranda tamu (4).
