---
title: Instalasi Debian Server di Virtual Machine
month: 2026-12
order: 3
difficulty: Pemula
duration: 45 menit
prerequisites: VMware Workstation atau hypervisor lain sudah terpasang dan file ISO Debian 12 tersedia
summary: Memasang Debian 12 sebagai server tanpa desktop grafis, membuat akun administrator, mengatur partisi dasar, dan memverifikasi instalasi awal.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta mampu:

- Menyiapkan VM dan media instalasi Debian Server.
- Menyelesaikan instalasi Debian 12 dengan partisi dasar dan akun pengguna.
- Memilih komponen server yang diperlukan tanpa memasang desktop grafis.
- Memastikan sistem dapat boot dan siap dikonfigurasi untuk materi berikutnya.

## Prasyarat

- VMware Workstation atau hypervisor sejenis sudah terpasang.
- VM memiliki minimal 1 vCPU, RAM 1 GB, disk virtual 20 GB, dan satu adapter jaringan.
- ISO Debian 12 tersedia. Gunakan ISO DVD-1 bila lab tidak memiliki internet; ISO netinst memerlukan koneksi jaringan saat instalasi.

## Penjelasan Konsep

Debian Server dapat dipasang tanpa desktop grafis agar sumber daya VM digunakan untuk layanan jaringan. Untuk lab, instalasi dilakukan ke disk virtual kosong. Opsi partisi otomatis cukup untuk server awal; partisi dan storage khusus akan dibahas pada materi terpisah.

Installer meminta konfigurasi identitas sistem, akun, zona waktu, partisi, repositori paket, komponen perangkat lunak, dan bootloader. Pilihan seperti nama host, akun administrator, serta adapter jaringan akan digunakan kembali saat mengatur IP statis dan SSH.

> [!WARNING]
> Opsi partisi otomatis akan menghapus data pada disk yang dipilih. Gunakan disk virtual kosong dan pastikan disk target benar sebelum menyetujui perubahan partisi.

## Contoh Praktis

Siapkan VM `srv1` untuk lab ITNSA dengan Debian 12, hostname `srv1`, akun pengguna `peserta`, disk virtual 20 GB, dan akses SSH. Untuk instalasi awal, gunakan DHCP dari jaringan NAT atau repositori yang tersedia; IP statis akan dikonfigurasi pada sub bab berikutnya.

## Perintah dan Konfigurasi

### 1. Menyiapkan VM dan ISO

1. Buat VM Linux 64-bit dengan 1 vCPU, RAM minimal 1 GB, dan disk virtual baru berukuran 20 GB.
2. Hubungkan CD/DVD virtual ke ISO Debian 12.
3. Hubungkan adapter jaringan ke NAT jika instalasi memerlukan repositori internet, atau siapkan media DVD-1 untuk lab offline.
4. Nyalakan VM dan pilih **Graphical install** pada menu boot Debian.

### 2. Mengatur bahasa, lokasi, dan jaringan

1. Pilih bahasa, lokasi, dan layout keyboard yang digunakan.
2. Masukkan hostname, misalnya `srv1`. Domain boleh dikosongkan untuk lab mandiri.
3. Jika installer meminta konfigurasi jaringan dan DHCP tersedia, gunakan konfigurasi otomatis. Jika tidak, lanjutkan instalasi tanpa jaringan dan siapkan repositori lokal/media instalasi.

### 3. Membuat akun

1. Atur kata sandi `root` khusus untuk VM lab dan jangan gunakan kata sandi akun lain.
2. Buat pengguna biasa, misalnya `peserta`, beserta kata sandinya.
3. Pilih zona waktu yang sesuai, misalnya `WIB` untuk wilayah Indonesia bagian barat.

### 4. Membuat partisi sistem

1. Pilih **Guided - use entire disk** untuk disk virtual yang kosong.
2. Pilih disk virtual VM yang telah disiapkan, bukan disk fisik host.
3. Untuk server awal, pilih skema semua file dalam satu partisi.
4. Tinjau ringkasan partisi, lalu setujui penulisan perubahan ke disk.

### 5. Memilih mirror dan perangkat lunak

1. Pilih mirror Debian yang tersedia. Lewati mirror jaringan jika memakai media offline tanpa konektivitas.
2. Pada pemilihan perangkat lunak, hilangkan pilihan desktop environment.
3. Pilih **SSH server** dan **standard system utilities** agar VM siap dikelola tanpa antarmuka grafis.

### 6. Memasang bootloader dan menyelesaikan instalasi

1. Setujui pemasangan GRUB saat installer menawarkannya.
2. Pilih disk virtual utama sebagai lokasi bootloader.
3. Setelah instalasi selesai, keluarkan ISO dari CD/DVD virtual dan reboot VM.
4. Login melalui konsol menggunakan akun yang dibuat saat instalasi.

### 7. Memverifikasi sistem

Jalankan perintah berikut setelah login:

```bash
cat /etc/debian_version
hostnamectl
ip link
systemctl status ssh --no-pager
```

Jika SSH server tidak dipilih saat instalasi, paket dapat dipasang setelah repositori tersedia:

```bash
apt update
apt install openssh-server
systemctl enable --now ssh
```

Jalankan perintah instalasi paket sebagai `root` atau melalui `sudo` yang sudah dikonfigurasi.

## Output yang Diharapkan

- VM berhasil boot ke prompt login Debian tanpa masuk ke desktop grafis.
- Versi Debian menunjukkan seri `12`.
- Hostname menampilkan `srv1` dan interface jaringan virtual terlihat.
- Layanan SSH berstatus `active (running)` jika SSH server dipilih atau berhasil dipasang.

## Kesalahan Umum

- **Installer tidak menemukan disk:** Pastikan VM sudah memiliki disk virtual dan controller disk yang didukung.
- **Instalasi netinst berhenti saat mengambil paket:** Periksa koneksi adapter NAT atau gunakan ISO DVD-1/media offline.
- **VM kembali ke installer setelah reboot:** Lepaskan ISO dari CD/DVD virtual atau ubah urutan boot.
- **VM boot ke desktop grafis:** Kembali ke pemilihan perangkat lunak dan pastikan desktop environment tidak dipilih.
- **Disk yang salah dipilih:** Batalkan sebelum menyetujui penulisan partisi; installer akan menghapus isi disk target.

## Troubleshooting

Jika sistem gagal boot setelah instalasi:

1. Pastikan ISO sudah dilepas dan disk virtual menjadi perangkat boot pertama.
2. Buka pengaturan VM dan pastikan disk virtual masih terhubung.
3. Jika GRUB tidak muncul, boot kembali dari ISO Debian dan periksa opsi pemulihan bootloader.
4. Jika instalasi paket gagal, periksa koneksi jaringan atau gunakan media instalasi yang menyediakan paket yang dibutuhkan.
5. Catat pesan error yang tampil sebelum mengulang instalasi agar penyebabnya dapat diperiksa.

## Latihan Praktik

1. Buat VM Debian 12 bernama `srv1` dengan disk virtual kosong.
2. Pasang sistem tanpa desktop environment, buat akun `peserta`, dan pilih SSH server.
3. Reboot tanpa ISO, lalu verifikasi versi Debian, hostname, interface, dan status SSH.
4. Dokumentasikan spesifikasi VM serta pilihan partisi dan perangkat lunak yang digunakan.

## Checklist Pengetahuan

- [ ] Saya dapat menyiapkan VM dan menghubungkan ISO Debian.
- [ ] Saya dapat membedakan kebutuhan instalasi netinst dan DVD-1.
- [ ] Saya dapat memasang Debian Server tanpa desktop environment.
- [ ] Saya dapat memverifikasi hasil boot, hostname, interface jaringan, dan layanan SSH.
