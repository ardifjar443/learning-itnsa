# Design System LMS LKS TJK

Arah: **Modern Academic Dashboard**. Tenang, mudah dibaca, dan beridentitas SMKN 1 Garut. Dasarnya token yang sudah ada di `resources/css/app.css`; dokumen ini menetapkan aturannya dan memperbaiki temuan di `UI_AUDIT.md`.

Status 24 Desember 2026: Phase 3 langkah 1 (halaman baca materi) diterapkan; langkah 2–6 belum.

## Prinsip

1. Isi lebih penting daripada hiasan. Tanpa gradient dekoratif, glassmorphism, atau emoji sebagai ikon.
2. Satu aksi utama per bagian layar. Aksi lain memakai tombol sekunder atau tautan.
3. Biru untuk yang bisa diklik. Teks bacaan tidak pernah biru.
4. Emas hanya penanda (menu aktif, kepala halaman, bulan berjalan), bukan teks di latar terang.
5. Status selalu berupa kata, bukan warna saja.

## Warna

| Token | Terang | Gelap | Pemakaian |
|---|---|---|---|
| `--bg` | `#f3f7fb` | `#07111d` | Latar halaman |
| `--surface` | `#ffffff` | `#0e1d2e` | Kartu, panel, isian |
| `--subtle` | `#e9f1f8` | `#162a40` | Sorotan baris, latar netral |
| `--ink` | `#0c1d30` | `#ecf3fa` | Judul dan **teks bacaan** (17:1, 15:1) |
| `--muted` | `#4f627a` | `#97adc5` | Keterangan (6,3:1, 7,4:1) |
| `--line` | `#dae4ef` | `#1f354e` | Pemisah hiasan |
| `--line-strong` | `#bccde0` | `#31506f` | Batas kartu dan tombol sekunder |
| `--field-line` **(baru)** | `#748aa3` | `#557ea8` | Batas isian, pilihan, kotak centang (≥ 3:1) |
| `--accent` | `#005599` | `#6fb5ee` | Aksi utama, tautan (7,6:1, 7,7:1) |
| `--accent-soft` | `#e0edf8` | `#133556` | Pilihan aktif |
| `--gold` | `#ffcc00` | `#ffd633` | Penanda; teks di atasnya `#0c1d30` |
| `--danger` | `#bd1f2d` | `#ff98a0` | Hapus dan galat |

Warna tingkat roadmap (teks putih, semua ≥ 4,5:1): Pemula `#276e47`, Menengah `#8f5e12`, Lanjutan `#b23227`. Penanda latihan: `#8a6a00`. Warna baru ditulis sebagai token, bukan langsung di komponen.

## Tipografi

- **Plus Jakarta Sans** untuk semua teks, **JetBrains Mono** untuk kode dan perintah. Tidak diganti.
- Dimuat lewat `<link rel="preconnect">` dan `<link rel="stylesheet">` di `app.blade.php`, bukan `@import`.

| Peran | Ukuran | Tebal |
|---|---|---|
| Judul halaman `h1` | 24–30 px | 800 |
| Judul bagian `h2` | 18 px | 700 |
| Judul kartu `h3` | 15 px | 700 |
| Teks antarmuka | 15 px | 400 |
| Teks bacaan materi | 16 px, tinggi baris 1,7, lebar ≤ 72 karakter | 400 |
| Keterangan | 13 px | 400 |
| Label kecil (badge, meta) | **minimal 12 px** | 600 |

Tidak ada teks di bawah 12 px, kecuali label di dalam diagram topologi yang bisa diperbesar. Angka yang dibandingkan memakai `tabular-nums`. Urutan judul tidak melompat (`h1` → `h2` → `h3`); ukuran diatur lewat kelas, bukan dengan memilih level judul.

## Jarak, sudut, bayangan, batas

- **Jarak:** kelipatan 4 px. Antar isian 16, dalam kartu 16 (HP) / 24, antar bagian 32. Tepi halaman 16 (HP) / 32.
- **Sudut:** kontrol 8 px; kartu isi dan item 12 px; panel 16 px; badge dan chip bulat penuh.
- **Bayangan:** kartu diam **tanpa** bayangan. Bayangan hanya untuk lapisan di atas halaman (dialog, laci, toast, tooltip) dan kartu yang disorot.
- **Batas:** 1 px. Garis aksen 4 px hanya untuk penanda jenis (materi atau latihan) dan kepala halaman.

## Gerak dan interaksi

- Transisi 150 ms untuk warna, `transform`, dan `opacity` saja; tanpa `transition-all`.
- `prefers-reduced-motion` tetap dipatuhi.
- Tombol dan isian 40 px; di layar sentuh 44 px. Tautan teks minimal 24 px.
- Teks sedang proses memakai `…`: "Menyimpan…".

## Komponen

Pakai yang sudah ada; jangan membuat versi kedua.

| Komponen | Aturan | Perubahan |
|---|---|---|
| `Page` | Jejak, `h1`, keterangan, aksi di kanan | — |
| `AppLayout` | Menu samping; laci di HP | Tambah "Lewati ke isi" dan `id="isi"` pada `main` |
| `Dialog`, `DialogActions` | Laci kanan / bawah; konfirmasi untuk hapus | — |
| `Field`, `FieldError` | Label di atas, galat di bawah isian | Batas `--field-line`; fokus ke isian galat pertama |
| `.btn` | `primary`, `secondary`, `danger`, `gold` (hanya di kepala biru) | — |
| `.badge` | `good`, `warn`, netral; selalu berisi kata | — |
| `.list-panel` | Daftar pendek dengan aksi per baris | Akun dan Rekap menjadi tabel di ≥ 768 px |
| `Empty` | Jelaskan sebabnya dan langkah berikutnya | — |
| `.tabs`, `.crumbs` | Navigasi dalam kelas | Tinggi tautan ≥ 32 px |

Komponen baru hanya bila dipakai di dua tempat atau lebih.

## Gaya materi di dalam LMS

`src/materials.css` milik situs statis **tidak diubah**.

- `resources/css/markdown.css`: teks bacaan memakai `--ink`; biru hanya untuk tautan.
- Kelas LMS yang namanya bertabrakan diganti: `.lesson-card` → `.entry-card`, `.lesson-meta` → `.entry-meta`, `.lesson-arrow` → `.entry-arrow`, `.module-grid` → `.tile-grid`, `.shell` → `.wrap`, beserta turunannya. Ini lebih kecil risikonya daripada membungkus ulang 1.497 baris CSS situs statis. Aturan selanjutnya: kelas LMS baru tidak boleh sama dengan kelas di `src/materials.css`.
- Checklist: LMS mengirim `checklistKey` (per akun dan materi) ke `MarkdownRenderer`, sehingga bisa dicentang. Tanda disimpan di browser, seperti di situs statis, **tidak** di database.

## Keputusan

| Keputusan | Alasan |
|---|---|
| Warna logo dan huruf sekarang dipertahankan | Identitas sekolah; sudah lolos kontras |
| Rekomendasi UI UX Pro Max (Baloo 2 / Comic Neue, teal) tidak dipakai | Bergaya aplikasi anak, tidak cocok untuk siswa SMK dan instruktur |
| Yang diambil dari skill: gaya datar, transisi 150–200 ms, kontras 4,5:1, uji di 375/768/1024/1440 px | Sesuai arah akademik |
| Tanpa pustaka komponen baru | Komponen yang ada cukup |

## Urutan penerapan (Phase 3)

1. Halaman baca materi.
2. Token dan komponen dasar.
3. Roadmap.
4. Daftar Materi.
5. Halaman admin.
6. Beranda tamu.
