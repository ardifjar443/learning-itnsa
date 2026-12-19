---
title: Pengantar Prinsip dan Alur DevOps
month: 2027-06
order: 1
difficulty: Pemula
duration: 40 menit
prerequisites: Memahami dasar sistem operasi, jaringan, dan tujuan version control
summary: Mengenal hubungan Dev dan Ops, version control, CI/CD, otomasi, Infrastructure as Code, serta praktik dasar keamanan perubahan.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta mampu:

- Menjelaskan tujuan DevOps sebagai cara kerja kolaboratif, bukan satu produk tertentu.
- Menggambarkan alur perubahan dari version control hingga deployment dan pemantauan.
- Membedakan konsep CI, continuous delivery, dan continuous deployment.
- Mengenali manfaat otomasi, Infrastructure as Code, dan container pada tingkat pengantar.

## Prasyarat

- Memahami dasar administrasi sistem dan jaringan.
- Mengenal tujuan version control seperti Git, tanpa perlu mengelola pipeline produksi.

## Penjelasan Konsep

DevOps menyatukan praktik pengembangan perangkat lunak (Development) dan operasi sistem (Operations) agar perubahan dapat dirilis dengan kolaborasi, umpan balik, dan verifikasi yang lebih baik. DevOps bukan hanya penggunaan tools atau pembuatan pipeline; komunikasi tim, pengulangan proses, pengukuran, dan tanggung jawab terhadap layanan juga penting.

Alur umum perubahan:

1. Perubahan dibuat dan ditinjau menggunakan version control.
2. **Continuous Integration (CI)** menjalankan pemeriksaan otomatis seperti build dan test.
3. **Continuous Delivery** menyiapkan perubahan yang lolos pemeriksaan agar siap dirilis dengan persetujuan yang sesuai.
4. **Continuous Deployment** secara otomatis merilis perubahan yang lolos ke lingkungan tujuan.
5. Sistem dipantau; temuan operasional menjadi umpan balik untuk perubahan berikutnya.

**Infrastructure as Code (IaC)** mendeskripsikan konfigurasi infrastruktur dalam bentuk yang dapat ditinjau dan diulang. **Container** mengemas aplikasi dan dependensinya agar lingkungan eksekusi lebih konsisten. Keduanya adalah konsep pendukung, bukan pengganti pemahaman sistem dan jaringan.

> [!WARNING]
> Credential, private key, token, dan data sensitif tidak boleh dimasukkan ke repository atau log pipeline. Gunakan mekanisme secret yang disediakan platform dan batasi hak aksesnya.

## Contoh Praktis

Tim memperbarui situs dokumentasi internal. Perubahan disimpan di repository, ditinjau oleh rekan, lalu pemeriksaan otomatis membangun situs dan memeriksa tautan. Jika lolos, hasilnya dapat dipromosikan ke staging untuk diperiksa sebelum deployment yang disetujui.

## Perintah dan Konfigurasi

### Mengenal repository

```bash
git status
git log --oneline -5
```

Perintah tersebut membantu melihat status kerja dan riwayat commit. Pada tahap pengantar ini, tidak ada konfigurasi pipeline atau deployment produksi yang perlu dibuat.

### Peta istilah

| Istilah | Peran pada alur |
|---|---|
| Version control | Menyimpan perubahan, riwayat, dan konteks peninjauan |
| CI | Menjalankan build dan pemeriksaan otomatis atas perubahan |
| Artifact | Hasil build yang dapat diuji atau diteruskan ke tahap rilis |
| Staging | Lingkungan pra-produksi untuk verifikasi tambahan |
| Deployment | Merilis versi aplikasi atau konfigurasi ke lingkungan tujuan |
| Monitoring | Mengamati kesehatan layanan setelah perubahan dirilis |
| IaC | Mengelola deskripsi konfigurasi infrastruktur secara terstruktur |
| Container | Mengemas aplikasi beserta dependensi runtime-nya |

## Output yang Diharapkan

- Peserta dapat menggambar alur version control → CI → pemeriksaan → staging/approval → deployment → monitoring.
- Peserta dapat menjelaskan perbedaan CI, continuous delivery, dan continuous deployment.
- Peserta memahami bahwa perubahan otomatis tetap memerlukan pengujian, kontrol akses, dan rencana pemulihan.
- Tidak ada credential atau data sensitif yang disimpan di dalam repository.

## Kesalahan Umum

- **Menganggap DevOps hanya tools:** perubahan cara kerja dan umpan balik lintas tim adalah bagian pentingnya.
- **Menganggap CI sama dengan deployment:** CI memeriksa perubahan; deployment adalah proses merilisnya.
- **Mengirim langsung ke produksi tanpa verifikasi:** pemeriksaan dan persetujuan harus sesuai dengan dampak perubahan.
- **Menyimpan token di repository:** rahasia dapat tersebar melalui riwayat commit dan log.
- **Menganggap container otomatis aman:** image dan hak akses tetap perlu diperiksa dan dikelola.

## Troubleshooting

Jika alur otomatis gagal, pada tahap pengantar cukup identifikasi bagian yang gagal:

1. Tentukan apakah kegagalan terjadi saat checkout, build, test, penyimpanan artifact, atau deployment.
2. Baca pesan error dan log yang relevan tanpa menyalin rahasia ke laporan.
3. Bandingkan perubahan terakhir dengan build yang diketahui berhasil.
4. Hindari mengulang deployment produksi sebelum dampak dan kondisi target dipastikan.

## Latihan Praktik

1. Gambar alur perubahan situs dokumentasi dari commit sampai monitoring setelah rilis.
2. Tandai tahap yang memerlukan pemeriksaan otomatis dan tahap yang memerlukan persetujuan manusia.
3. Buat daftar tiga risiko saat otomasi deployment dan cara menguranginya.
4. Jelaskan mengapa credential tidak boleh disimpan pada repository.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan tujuan kerja DevOps.
- [ ] Saya memahami urutan version control, CI, delivery/deployment, dan monitoring.
- [ ] Saya dapat membedakan CI, continuous delivery, dan continuous deployment.
- [ ] Saya memahami risiko credential dan kebutuhan verifikasi sebelum rilis.
