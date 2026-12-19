# Panduan Agen untuk Mengelola Konten

Dokumen ini dipakai oleh AI agent atau kontributor saat menambah atau mengubah materi, soal latihan, modul, roadmap, atau kompetensi.

## Sumber Kebenaran Konten

- Materi inti ada di `src/content/linux/` dan `src/content/network/`; materi tambahan Provinsi ada di `src/content/troubleshooting/` dan `src/content/devops/`.
- Soal latihan ada di `src/content/labs/`.
- Roadmap ada di `src/content/roadmap.md`.
- Kompetensi ada di `src/content/kompetensi.md`.
- Template materi ada di `src/content/_template.md`.
- Template soal latihan ada di `src/content/labs/_template.md`.
- Parser konten ada di `src/lib/content.js`; ubah hanya jika format frontmatter atau Markdown perlu ditambah.

Jangan menambahkan konten langsung ke komponen React saat konten dapat dikelola sebagai Markdown.

## Menambah Materi atau Sub Bab

1. Salin `src/content/_template.md`.
2. Simpan ke folder modul yang sesuai di `src/content/` dengan nama file huruf kecil dan pemisah `-`.
3. Isi frontmatter: `title`, `month`, `order`, `difficulty`, `duration`, `prerequisites`, dan `summary`.
4. Pertahankan struktur pembelajaran yang ada pada template.
5. Pastikan seluruh perintah dan contoh sesuai lingkungan Debian/Cisco yang dipakai aplikasi.
6. Jangan mengubah slug secara sembarang karena slug juga dipakai untuk riwayat selesai dan tautan.

## Menambah atau Mengubah Soal Latihan

1. Salin `src/content/labs/_template.md`.
2. Simpan ke `src/content/labs/` dengan nama `lab-XX-nama-latihan.md`.
3. Isi frontmatter: `title`, `track`, `month`, `order`, `difficulty`, `duration`, `tools`, dan `summary`.
4. Gunakan istilah `Latihan` pada antarmuka. Isi soal menggunakan format:
   - `## Tujuan Lab`
   - `## Alat yang Dibutuhkan`
   - `## Topologi dan Lingkungan`
   - `## Soal Praktik`
   - `## Hasil yang Diharapkan`
   - `## Kriteria Penilaian`
5. Bagian `Soal Praktik` harus menyebutkan tugas yang harus dikerjakan, bukan urutan langkah atau perintah selesai.
6. `Hasil yang Diharapkan` harus mendeskripsikan kondisi akhir yang dapat diamati atau diuji.
7. Jangan menyertakan contoh command, konfigurasi, atau walkthrough solusi.
8. Jika soal membutuhkan aset topologi, simpan gambar ke `src/content/labs/images/` atau folder aset publik yang sudah dipakai.

## Menambah atau Mengubah Modul

- Modul Linux, Network, Troubleshooting, dan DevOps masing-masing didefinisikan oleh file `_modul.md` di foldernya.
- Frontmatter wajib minimal berisi `title`, `shortTitle`, `difficulty`, dan `summary`.
- Daftar kurikulum modul ditulis sebagai daftar Markdown `- Nama topik`.
- Jika menambah modul baru, daftarkan foldernya pada glob dan urutan modul di `src/lib/content.js`.

## Mengubah Roadmap

Roadmap memakai format:

```markdown
## 2027-01 | Judul Bulan

### Tingkat
Kabupaten

### Level
Pemula

### Tujuan
Tulis tujuan fase dalam satu paragraf.

### Linux
- Topik Linux

### Network
- Topik Network

### Troubleshooting
- Topik Troubleshooting, bila masuk tahap Provinsi

### DevOps
- Topik DevOps, bila masuk tahap Provinsi

### Praktik
- Tugas latihan

### Output
Tuliskan output yang diharapkan pada akhir bulan.
```

Urutan bulan ditentukan oleh urutan blok di file. `Tingkat` membedakan Kabupaten dan Provinsi, sedangkan `Level` mengatur warna node pada peta visual. Tautan materi hanya muncul jika modul memiliki sub bab dengan bulan yang sama.

## Mengubah Kompetensi

Format di `src/content/kompetensi.md` adalah:

```text
- id | Deskripsi kompetensi
```

Pertahankan ID agar status checklist yang tersimpan di browser tidak berubah.

## Batas Perubahan

- Buat perubahan terkecil yang lengkap.
- Jangan mengganti rute `/lab` atau key LocalStorage seperti `itnsa-done-labs` tanpa kebutuhan yang jelas.
- Jangan menghapus konten lama atau membuang aset yang masih dirujuk.
- Setelah mengubah konten atau parser, jalankan `npm run build`.
- Jika mengubah format parser atau menambah data yang dibaca React, update dokumentasi dan `PROGRESS.md`.
