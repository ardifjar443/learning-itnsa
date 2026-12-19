---
title: Pengantar Troubleshooting Sistem dan Jaringan
month: 2027-06
order: 1
difficulty: Pemula
duration: 40 menit
prerequisites: Memahami perintah dasar Debian, alamat IP, dan konsep jaringan dasar
summary: Mengenal alur troubleshooting yang sistematis, pemeriksaan berlapis, penggunaan bukti baca-saja, dan pencatatan hasil sebelum mengubah konfigurasi.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta mampu:

- Menjelaskan tahapan troubleshooting dari gejala hingga verifikasi pemulihan.
- Mengelompokkan gangguan berdasarkan lapisan jaringan atau komponen sistem.
- Memilih pemeriksaan baca-saja yang sesuai sebelum mengubah konfigurasi.
- Mencatat temuan, hipotesis, tindakan, dan hasil secara ringkas.

## Prasyarat

- Mengenal perintah CLI dasar Debian dan status layanan `systemd`.
- Memahami alamat IP, gateway, DNS, interface, dan konsep dasar OSI/TCP-IP.
- Mengetahui perintah verifikasi dasar Cisco IOS.

## Penjelasan Konsep

Troubleshooting adalah proses mencari penyebab gangguan berdasarkan bukti, bukan menebak konfigurasi lalu mengubah banyak hal sekaligus. Mulailah dengan mendefinisikan masalah yang dapat diamati: layanan apa yang gagal, siapa yang terdampak, kapan masalah dimulai, dan apakah gangguan terjadi terus-menerus atau sesekali.

Alur dasar yang dapat digunakan:

1. **Tentukan dampak dan ruang lingkup:** satu client, satu VLAN, satu server, atau seluruh jaringan.
2. **Kumpulkan gejala dan kondisi awal:** catat pesan error, waktu kejadian, perubahan terakhir, dan perangkat yang masih berfungsi.
3. **Periksa dari lapisan terendah yang relevan:** koneksi fisik/link, interface dan IP, routing, DNS, lalu layanan/aplikasi.
4. **Buat hipotesis yang bisa diuji:** pilih pemeriksaan yang dapat membuktikan atau menolak satu kemungkinan.
5. **Ubah satu hal pada satu waktu:** minta persetujuan bila perubahan berdampak, catat nilai awal, dan siapkan cara mengembalikan perubahan.
6. **Verifikasi dari sisi yang terdampak:** pastikan layanan pulih, uji ulang alur yang gagal, dan dokumentasikan hasilnya.

> [!IMPORTANT]
> Pada tahap pengumpulan bukti, utamakan perintah baca-saja. Jangan menjalankan perintah yang mengubah konfigurasi atau menghapus data sebelum dampak dan rencana pemulihannya dipahami.

## Contoh Praktis

Client tidak dapat mengakses situs internal melalui nama `portal.lab`. Server terlihat hidup, tetapi penyebabnya belum diketahui. Jangan langsung mengganti DNS atau me-restart semua perangkat. Catat client yang terdampak, alamat server yang diharapkan, hasil resolusi nama, konektivitas IP, status web server, dan perubahan terakhir.

## Perintah dan Konfigurasi

### Pemeriksaan awal Debian

Perintah berikut mengumpulkan informasi tanpa mengubah konfigurasi:

```bash
ip -br link
ip -br address
ip route
getent hosts portal.lab
ss -tulpn
systemctl status nginx --no-pager
journalctl -u nginx -n 30 --no-pager
```

Pilih pemeriksaan sesuai gejala. Contohnya, `ip route` membantu memeriksa gateway, `getent hosts` menunjukkan hasil resolusi nama yang digunakan sistem, dan `journalctl` menampilkan log layanan.

### Pemeriksaan awal Cisco IOS

```text
show ip interface brief
show ip route
show interfaces status
show vlan brief
```

Hasil perintah perlu dibaca dalam konteks topologi dan kondisi normal yang diharapkan. Satu keluaran saja biasanya belum cukup untuk memastikan akar masalah.

### Catatan investigasi

| Waktu | Gejala dan dampak | Pemeriksaan/bukti | Hipotesis | Tindakan dan verifikasi |
|---|---|---|---|---|
| Catat waktu | Apa yang gagal dan siapa yang terdampak | Perintah atau pesan yang diamati | Kemungkinan yang akan diuji | Isi setelah tindakan disetujui |

## Output yang Diharapkan

- Peserta memiliki urutan pemeriksaan yang dimulai dari gejala dan bukti.
- Gangguan dapat dikelompokkan sebagai masalah link, IP/routing, DNS, layanan, atau aplikasi.
- Catatan investigasi memisahkan fakta yang diamati dari hipotesis.
- Sebelum perubahan dilakukan, kondisi awal dan rencana verifikasi/pemulihan sudah diketahui.

## Kesalahan Umum

- **Mengubah banyak konfigurasi sekaligus:** penyebab sebenarnya menjadi sulit ditemukan dan perubahan yang membantu tidak dapat diidentifikasi.
- **Menganggap ping gagal selalu berarti server mati:** ICMP dapat dibatasi, sementara layanan tertentu tetap berjalan.
- **Langsung me-restart layanan:** bukti awal bisa hilang dan gangguan sementara dapat tertutup tanpa akar masalah diketahui.
- **Tidak mencatat kondisi awal:** perubahan tidak dapat dibandingkan atau dikembalikan dengan yakin.
- **Mengambil kesimpulan dari satu perintah:** pemeriksaan perlu saling mendukung dan sesuai dengan ruang lingkup gangguan.

## Troubleshooting

Jika hasil pemeriksaan belum cukup untuk menentukan penyebab:

1. Persempit ruang lingkup dengan membandingkan satu client/perangkat yang gagal dan satu yang berfungsi.
2. Catat output, waktu, alamat sumber/tujuan, dan pesan error yang tepat.
3. Lanjutkan ke lapisan berikutnya hanya setelah lapisan yang lebih rendah menunjukkan kondisi yang diharapkan.
4. Minta bantuan atau hentikan perubahan jika tindakan berisiko memutus akses atau menghilangkan data.

## Latihan Praktik

1. Gunakan skenario: satu client tidak dapat membuka `portal.lab`, sedangkan client lain berhasil.
2. Susun daftar pemeriksaan baca-saja untuk client, jalur IP, DNS, dan status layanan web.
3. Isi tabel investigasi dengan minimal tiga fakta yang perlu dikumpulkan dan dua hipotesis yang dapat diuji.
4. Jelaskan cara memverifikasi pemulihan tanpa mengubah lebih dari satu hal pada satu waktu.

## Checklist Pengetahuan

- [ ] Saya dapat memisahkan gejala, fakta, dan hipotesis.
- [ ] Saya dapat memilih pemeriksaan awal Debian atau Cisco IOS yang bersifat baca-saja.
- [ ] Saya memahami urutan pemeriksaan dari link/IP hingga layanan.
- [ ] Saya selalu menyiapkan verifikasi dan rencana pemulihan sebelum mengubah konfigurasi.
