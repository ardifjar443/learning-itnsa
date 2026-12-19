---
title: Lab 10: Troubleshooting Jaringan dan Server Berbatas Waktu
track: network
month: 2027-04
order: 10
difficulty: Lanjutan
duration: 120 menit
tools: Cisco Packet Tracer / GNS3 / EVE-NG, Router dan Switch Cisco IOS, VM Debian 12 Server, PC Client
summary: Latihan troubleshooting terstruktur pada topologi kantor yang sudah dikonfigurasi tetapi mengandung gangguan pada sisi jaringan dan sisi server. Peserta menemukan dan memperbaiki gangguan berdasarkan laporan gejala dalam batas waktu.
---

## Tujuan Lab

- Peserta mampu melokalisasi gangguan dari laporan gejala menggunakan alur diagnosis berlapis.
- Peserta mampu memperbaiki gangguan dengan perubahan sekecil mungkin tanpa merusak konfigurasi lain.
- Peserta mampu membagi waktu dan mendokumentasikan temuan secara singkat.

## Alat yang Dibutuhkan

- Topologi kantor hasil Lab 09 atau topologi serupa yang sudah berjalan normal sebagai kondisi awal
- Rekan atau pengajar yang menanam gangguan tanpa memberi tahu peserta
- Stopwatch untuk mencatat waktu per gejala

## Topologi dan Lingkungan

Topologi yang dipakai sama dengan Lab 09: dua router tepi, dua switch, satu router ISP, satu server Debian `srv1`, dan client pada segmen GURU, SISWA, dan ADMIN. Seluruh perangkat pernah berfungsi sesuai dokumen requirement Lab 09. Setelah itu penanam gangguan mengubah konfigurasi tanpa mencatatnya di dokumen peserta.

```topology
title: Lab 10 — Troubleshooting Berbatas Waktu (8 Gangguan)
subtitle: Acuan topologi normal untuk melacak dan memulihkan konfigurasi yang rusak
node isp [cloud] "ISP" @ 1,0
node r1 [router] "R1" ip: Edge / HSRP @ 0,1
node r2 [router] "R2" ip: Edge / HSRP @ 2,1
node sw1 [switch] "SW1" ip: VLAN GURU/SISWA/ADMIN @ 1,2
node sw2 [switch] "SW2" ip: Server Switch @ 2,2
node srv [linux] "srv1" ip: Layanan Debian @ 2,3
link isp -- r1 "Cek NAT/Route"
link isp -- r2 "Cek NAT/Route"
link r1 == sw1 "Cek Trunk/HSRP"
link r2 == sw1 "Cek Trunk/HSRP"
link sw1 == sw2 "Cek EtherChannel"
link sw2 -- srv "Cek DNS/Web/FW"
note: Catat setiap gejala dan akar masalah secara sistematis sebelum melakukan perbaikan.
```

Penanam gangguan menyiapkan **delapan gangguan**: lima pada sisi jaringan dan tiga pada sisi server. Gangguan harus independen satu sama lain, dapat diperbaiki dengan perubahan kecil, dan tidak menghapus data. Jenis gangguan tidak diberitahukan kepada peserta.

Laporan gejala yang diterima peserta:

| No | Laporan pengguna |
|---|---|
| 1 | Beberapa PC pada satu segmen tidak dapat berkomunikasi dengan PC segmen yang sama di switch lain |
| 2 | Client pada satu segmen tidak memperoleh alamat otomatis |
| 3 | Dua router sama-sama menganggap dirinya gateway utama untuk satu segmen |
| 4 | Seluruh client tidak dapat mengakses internet, padahal jalur ke ISP sehat |
| 5 | Satu segmen dapat membuka layanan yang seharusnya ditolak |
| 6 | Nama `www.cahaya.local` tidak terselesaikan dari client |
| 7 | Situs dapat dibuka, tetapi browser menampilkan peringatan sertifikat |
| 8 | Share Samba ditolak untuk pengguna yang seharusnya berhak |

Peserta tidak diberi akses ke dokumen yang menjelaskan penyebab. Dokumen requirement Lab 09 tetap menjadi acuan kondisi yang benar.

## Soal Praktik

Kerjakan secara mandiri dalam waktu 2 jam. Jangan membuka tutorial eksternal.

- Telusuri setiap laporan gejala, tentukan lapisan yang bermasalah, dan temukan penyebabnya.
- Perbaiki setiap gangguan dengan perubahan sekecil mungkin dan jangan mengubah bagian yang sudah benar.
- Buktikan setiap perbaikan dari sisi pengguna yang melaporkan, bukan hanya dari perangkat yang diubah.
- Catat untuk setiap gangguan: gejala, lokasi dan penyebab, perbaikan, dan bukti verifikasi.
- Catat waktu yang dihabiskan untuk setiap gangguan dan tandai gangguan yang dilewati.
- Simpan konfigurasi pada seluruh perangkat jaringan dan pastikan perbaikan pada server bertahan setelah reboot.
- Setelah seluruh gejala selesai, lakukan uji ulang menyeluruh terhadap semua kebijakan pada dokumen requirement Lab 09 untuk memastikan tidak ada efek samping.

## Hasil yang Diharapkan

- Kedelapan gejala pada laporan tidak lagi muncul bila diuji dari sisi pengguna.
- Seluruh kondisi pada dokumen requirement Lab 09 tetap terpenuhi setelah perbaikan.
- Setiap gangguan memiliki catatan temuan yang lengkap dan konsisten dengan kondisi sebenarnya.
- Konfigurasi perangkat jaringan tersimpan, dan perbaikan pada server tetap ada setelah reboot.
- Tidak ada perubahan pada bagian yang tidak terkait gangguan.

## Kriteria Penilaian

- [ ] Delapan gangguan teridentifikasi dengan penyebab yang benar
- [ ] Setiap perbaikan dilakukan dengan perubahan minimal tanpa efek samping
- [ ] Setiap perbaikan dibuktikan dari sisi pengguna yang melaporkan
- [ ] Catatan temuan lengkap: gejala, penyebab, perbaikan, verifikasi
- [ ] Waktu per gangguan tercatat dan gangguan yang dilewati ditandai
- [ ] Konfigurasi tersimpan dan perbaikan server bertahan setelah reboot
- [ ] Uji ulang menyeluruh terhadap dokumen requirement lulus
