---
title: Lab 08: Keamanan Server, File Sharing Samba, dan VPN OpenVPN
track: linux
month: 2027-03
order: 8
difficulty: Menengah
duration: 120 menit
tools: VMware Workstation / ESXi, ISO Debian 12, Terminal SSH, PC Client Linux dan Windows
summary: Mengamankan server Debian dengan firewall nftables dan hardening SSH, menyediakan file sharing Samba berbasis grup, membangun VPN remote access OpenVPN, serta menyiapkan backup dan pemulihan.
---

## Tujuan Lab

- Peserta mampu menerapkan kebijakan keamanan jaringan pada server menggunakan firewall dan hardening SSH.
- Peserta mampu menyediakan layanan berbagi berkas dengan hak akses berbeda per grup.
- Peserta mampu menyediakan akses jarak jauh yang aman ke jaringan internal melalui VPN.
- Peserta mampu membuktikan kesiapan backup dan pemulihan.

## Alat yang Dibutuhkan

- 1 VM Debian 12 Server (`srv1`) dengan akses konsol VM dan SSH
- 1 VM Debian 12 sebagai host internal (`srv2`)
- 1 PC Client Linux atau Windows (`PC-Client`) sebagai pengguna VPN dan Samba
- Terminal SSH dan klien OpenVPN pada `PC-Client`

## Topologi dan Lingkungan

`srv1` dan `srv2` berada pada jaringan `192.168.30.0/24`. `PC-Client` berada di luar jaringan tersebut dan hanya dapat menjangkau `srv1` lewat alamat `192.168.30.10`.

```topology
title: Lab 08 — Keamanan Server, Samba & OpenVPN
subtitle: Client jarak jauh mengakses jaringan internal dan file share melalui tunnel VPN
node cli [pc] "PC-Client" ip: Jaringan Luar @ 0,0
node fw [firewall] "srv1 (VPN + FW)" ip: 192.168.30.10 @ 1,0
node srv2 [linux] "srv2 (Internal)" ip: 192.168.30.0/24 @ 2,0
link cli -. fw "OpenVPN Tunnel"
link fw -- srv2 "LAN 192.168.30.0/24"
note: Firewall host di srv1 wajib hanya membuka layanan yang dibutuhkan sesuai kebijakan soal.
```

| Perangkat | Interface | IP Address | Keterangan |
|---|---|---|---|
| `srv1` | `ens33` | `192.168.30.10/24` | Server utama (gateway `192.168.30.1`) |
| `srv2` | `ens33` | `192.168.30.20/24` | Host internal untuk pengujian VPN |
| `PC-Client` | NIC | `192.168.60.20/24` | Pengguna eksternal |

Kebutuhan layanan dan kebijakan:

| Elemen | Nilai |
|---|---|
| Subnet tunnel VPN | `10.8.0.0/24` |
| Port VPN | UDP `1194` |
| Nama CA VPN | `LKS-VPN-CA` |
| Akun VPN | `client1` |
| User administrator | `admin` dan `peserta` |
| Grup Samba | `guru` (user `guru1`), `siswa` (user `siswa1`) |
| Share | `publik`, `guru`, `siswa` |
| Direktori backup | `/backup` |

Kebijakan akses pada `srv1`:

| Layanan | Siapa yang boleh mengakses |
|---|---|
| SSH | Hanya dari jaringan `192.168.30.0/24` dan jaringan tunnel `10.8.0.0/24` |
| Samba | Hanya dari jaringan `192.168.30.0/24` dan jaringan tunnel `10.8.0.0/24` |
| VPN | Dari mana saja |
| Layanan lain yang tidak disebut | Ditolak |

## Soal Praktik

Kerjakan seluruh konfigurasi secara mandiri. Peserta bebas menentukan cara dan urutan kerja. Pastikan akses konsol VM tersedia sebelum mengubah aturan keamanan.

- Konfigurasikan firewall pada `srv1` sehingga seluruh lalu lintas masuk ditolak kecuali yang diizinkan oleh tabel kebijakan, dengan tetap mengizinkan balasan koneksi yang sah dan ping.
- Pastikan aturan firewall bersifat permanen dan tetap aktif setelah reboot.
- Amankan SSH sehingga login memakai kunci, login `root` ditolak, dan hanya user `admin` serta `peserta` yang dapat masuk.
- Batasi jumlah percobaan autentikasi dan waktu tunggu login pada SSH.
- Buat grup dan user Samba sesuai tabel serta tiga share dengan aturan berikut: `publik` dapat dibaca tanpa login tetapi tidak dapat ditulis, `guru` hanya untuk grup `guru`, dan `siswa` dapat dibaca grup `guru` tetapi hanya dapat ditulis grup `siswa`.
- Pastikan berkas baru pada setiap share mewarisi kepemilikan grup share tersebut.
- Bangun CA internal bernama `LKS-VPN-CA` dan terbitkan sertifikat untuk server VPN dan `client1`.
- Konfigurasikan server VPN sehingga `client1` menerima alamat dari subnet tunnel dan memperoleh rute ke jaringan `192.168.30.0/24`.
- Siapkan penerusan lalu lintas dan aturan firewall agar `client1` dapat menjangkau `srv1` dan `srv2` lewat VPN.
- Buat profil client untuk `client1` dan sambungkan dari `PC-Client`.
- Buat skrip backup yang mengarsipkan `/etc` dan direktori share Samba ke `/backup` dengan nama berkas memuat tanggal, menghapus arsip yang lebih lama dari 7 hari, dan mencatat hasilnya pada log sistem. Jadwalkan skrip tersebut setiap hari pukul 01.00.
- Cabut hak akses `client1` pada VPN dan pastikan koneksi berikutnya ditolak.
- Verifikasi seluruh kebijakan dari `PC-Client`, dari host di dalam jaringan, dan dari server.

## Hasil yang Diharapkan

- Pemindaian port dari host di luar kebijakan hanya menunjukkan port yang diizinkan.
- SSH ke `srv1` berhasil memakai kunci oleh `admin` dan `peserta` dari jaringan yang diizinkan, dan gagal untuk `root`, untuk user lain, serta untuk login berbasis password.
- SSH dari jaringan di luar kebijakan gagal.
- Daftar share pada `srv1` menampilkan `publik`, `guru`, dan `siswa`.
- Pengguna tanpa login dapat membaca `publik` tetapi gagal menulis, `guru1` dapat menulis di `guru` dan `siswa1` ditolak di sana, dan `guru1` dapat membaca `siswa` tetapi gagal menulis di sana.
- Berkas yang dibuat pada share memiliki grup pemilik sesuai share masing-masing.
- `PC-Client` yang tersambung ke VPN memperoleh alamat dari subnet tunnel dan memiliki rute ke `192.168.30.0/24`.
- Dari VPN, `PC-Client` dapat melakukan ping ke `srv1` dan `srv2` serta mengakses share Samba pada `srv1`.
- Arsip backup bertanggal muncul pada `/backup` setelah skrip dijalankan, dan arsip lebih dari 7 hari tidak ada.
- Pencatatan hasil backup ada pada log sistem, dan entri jadwal harian pukul 01.00 terpasang.
- Setelah akses `client1` dicabut, koneksi VPN berikutnya gagal.
- Seluruh layanan dan aturan keamanan aktif kembali setelah `srv1` di-reboot.

## Kriteria Penilaian

- [ ] Firewall menolak semua lalu lintas masuk kecuali yang diizinkan, permanen, dan tetap mengizinkan balasan koneksi serta ping
- [ ] SSH hanya dapat diakses dengan kunci oleh `admin` dan `peserta` dari jaringan yang diizinkan, dengan batas percobaan login
- [ ] Tiga share Samba berfungsi sesuai hak akses per grup dan berkas baru mewarisi grup share
- [ ] CA, sertifikat server, dan sertifikat `client1` dibuat dan dipakai oleh VPN
- [ ] Client VPN menerima alamat tunnel dan rute, serta dapat menjangkau `srv1` dan `srv2`
- [ ] Akses Samba dari VPN dan dari jaringan internal berjalan, tetapi ditolak dari luar kebijakan
- [ ] Skrip backup membuat arsip bertanggal, menerapkan retensi 7 hari, mencatat ke log sistem, dan dijadwalkan pukul 01.00
- [ ] Pencabutan akses `client1` membuat koneksi VPN berikutnya gagal
- [ ] Seluruh layanan dan aturan keamanan aktif setelah reboot
