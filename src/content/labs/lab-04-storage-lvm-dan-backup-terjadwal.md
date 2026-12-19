---
title: Lab 04: Storage LVM, Mount Permanen, dan Backup Terjadwal
track: linux
month: 2027-01
order: 4
difficulty: Menengah
duration: 90 menit
tools: VMware Workstation / ESXi, ISO Debian 12, Terminal SSH
summary: Menambah beberapa disk virtual pada server Debian, membangun volume LVM, memasangnya secara permanen, mengelola layanan dengan systemd, dan mengotomasi backup dengan skrip Bash yang dijadwalkan.
---

## Tujuan Lab

- Peserta mampu menyediakan penyimpanan fleksibel menggunakan LVM dan memasangnya secara permanen.
- Peserta mampu mengotomasi tugas berulang dengan skrip Bash dan penjadwalan.
- Peserta mampu memverifikasi kondisi storage, layanan, dan log secara mandiri.

## Alat yang Dibutuhkan

- 1 VM Debian 12 Server (`srv1`) dengan akses SSH
- 3 disk virtual tambahan berukuran 2 GB (`sdb`, `sdc`, `sdd`)
- Terminal SSH pada komputer peserta

## Topologi dan Lingkungan

Server `srv1` memakai IP `192.168.10.10/26` dan sudah dapat diakses lewat SSH. Selain disk sistem, tersedia tiga disk kosong yang belum dipartisi. Tidak ada data penting pada ketiga disk tersebut.

```topology
title: Lab 04 — Storage LVM & Backup Terjadwal
subtitle: Server Debian dengan tiga disk tambahan untuk LVM dan penjadwalan backup otomatis
node admin [pc] "Admin SSH" ip: Remote CLI @ 0,0
node srv [linux] "srv1" ip: 192.168.10.10/26 @ 1,0
node d1 [server] "Disk 1-3" ip: PV → VG → LV @ 2,0
link admin -. srv "SSH :22"
link srv -- d1 "LVM / fstab"
note: Pastikan seluruh mount point LVM tetap terpasang otomatis setelah server di-reboot.
```

| Elemen | Nilai |
|---|---|
| Volume group | `vg_data` |
| Logical volume data | `lv_data` (3 GB, ext4) |
| Logical volume backup | `lv_backup` (2 GB, ext4) |
| Titik mount data | `/data` |
| Titik mount backup | `/backup` |
| Direktori sumber backup | `/data` dan `/etc` |
| Jadwal backup | Setiap hari pukul 02.00 |
| Retensi backup | 5 hari terakhir |

## Soal Praktik

Kerjakan seluruh konfigurasi secara mandiri. Peserta bebas menentukan cara dan urutan kerja.

- Gabungkan ketiga disk tambahan menjadi satu volume group bernama `vg_data`.
- Buat dua logical volume sesuai tabel, lalu beri filesystem ext4.
- Pasang kedua volume pada `/data` dan `/backup` sehingga tetap terpasang setelah reboot.
- Pastikan boot tetap berhasil walaupun salah satu disk tidak tersedia pada volume yang bukan sistem.
- Buat direktori `/data/dokumen` dan isi dengan beberapa berkas contoh.
- Buat skrip backup yang mengarsipkan `/data` dan `/etc` ke `/backup` dengan nama berkas memuat tanggal pembuatan.
- Skrip harus menghapus arsip yang lebih lama dari 5 hari dan mencatat hasil proses pada log sistem.
- Pasang skrip pada lokasi yang dapat dijalankan administrator dan jadwalkan sesuai tabel.
- Tambahkan kapasitas `lv_data` sebesar 500 MB tanpa kehilangan data yang sudah ada.
- Pastikan layanan penjadwalan aktif dan otomatis berjalan saat boot.
- Verifikasi isi arsip dengan memulihkan satu berkas ke lokasi sementara.

## Hasil yang Diharapkan

- Ketiga disk tergabung dalam `vg_data`, dan kedua logical volume tampil pada daftar volume.
- `/data` dan `/backup` terpasang dan tetap terpasang setelah `reboot`.
- Ukuran `lv_data` bertambah 500 MB, dan berkas pada `/data/dokumen` tetap utuh.
- Menjalankan skrip secara manual menghasilkan arsip bertanggal pada `/backup`, dan arsip lebih dari 5 hari tidak ada.
- Pencatatan hasil backup dapat ditemukan pada log sistem.
- Layanan penjadwalan berstatus aktif, dan entri jadwal tercantum untuk pukul 02.00.
- Satu berkas contoh dapat dipulihkan dari arsip dengan isi identik dengan aslinya.

## Kriteria Penilaian

- [ ] Volume group `vg_data` dibangun dari tiga disk dan kedua logical volume sesuai ukuran awal
- [ ] `/data` dan `/backup` terpasang permanen dan sistem tetap boot normal
- [ ] Pembesaran `lv_data` berhasil tanpa kehilangan data
- [ ] Skrip backup membuat arsip bertanggal, menerapkan retensi 5 hari, dan mencatat ke log sistem
- [ ] Jadwal harian pukul 02.00 terpasang dan layanan penjadwalan aktif saat boot
- [ ] Restore satu berkas dari arsip berhasil dan isinya identik
