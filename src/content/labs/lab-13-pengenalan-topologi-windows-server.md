---
title: Lab 13: Pengenalan Topologi & Kesiapan Windows Server
track: linux
month: 2026-12
order: 13
difficulty: Pemula
duration: 60 menit
tools: VMware/VirtualBox, ISO Windows Server Evaluation (opsional), 1 Client Windows/Linux
summary: Latihan pengenalan lingkungan Client Server berbasis Windows Server sebagai bekal jaga-jaga tingkat Kabupaten dan persiapan menuju Provinsi.
---

## Tujuan Lab

- Peserta mampu merancang dan memverifikasi kesiapan dasar sebuah server Windows pada topologi client-server.
- Peserta mampu membandingkan konfigurasi layanan inti Windows Server dengan padanan di Debian Linux.

## Alat yang Dibutuhkan

- 1 VM Windows Server (`WIN-DC01`) atau lembar kerja rancangan apabila perangkat belum mencukupi RAM.
- 1 VM Client Windows untuk pengujian resolusi DNS dan keanggotaan domain.

## Topologi dan Lingkungan

```topology
title: Lab 13 — Kesiapan Dasar Windows Server
subtitle: Domain Controller tunggal melayani client pada satu segmen LAN
node r1 [router] "GW-Kantor" ip: 192.168.50.1/24 @ 1,0
node sw1 [switch] "SW-LAN" @ 1,1
node ws [winserver] "WIN-DC01" ip: 192.168.50.10/24 @ 0,2
node pc1 [pc] "PC-STAFF01" ip: 192.168.50.25/24 @ 2,2
link r1 -- sw1 "G0/0"
link sw1 -- ws "Fa0/1 · DNS/AD"
link sw1 -- pc1 "Fa0/2 · Client"
note: Pastikan alamat DNS pada PC-STAFF01 mengarah ke 192.168.50.10 sebelum bergabung ke domain.
```

| Perangkat | Alamat IP | Gateway | DNS Server |
|---|---|---|---|
| `GW-Kantor` | `192.168.50.1/24` | — | — |
| `WIN-DC01` | `192.168.50.10/24` | `192.168.50.1` | `192.168.50.10` |
| `PC-STAFF01` | `192.168.50.25/24` | `192.168.50.1` | `192.168.50.10` |

## Soal Praktik

Selesaikan tugas berikut secara mandiri:

- Tetapkan hostname `WIN-DC01`, alamat IP statis, gateway, dan DNS lokal pada server sesuai tabel lingkungan.
- Pasang peran layanan direktori dan DNS untuk sebuah domain internal bernama `kantor.local`.
- Buat minimal satu unit organisasi (OU) bernama `Staff` serta dua akun pengguna uji di dalamnya.
- Siapkan alamat IP dan DNS pada `PC-STAFF01` sehingga mampu mengenali domain `kantor.local`, lalu gabungkan client tersebut ke dalam domain.
- Susun catatan singkat yang memetakan tiga peran yang digunakan pada lab ini ke padanannya di sistem Debian Linux.

## Hasil yang Diharapkan

- `WIN-DC01` berjalan dengan hostname dan alamat IP statis yang persisten setelah restart.
- Resolusi nama domain `kantor.local` dan host `WIN-DC01.kantor.local` berhasil dari sisi client.
- `PC-STAFF01` berhasil bergabung ke domain `kantor.local` dan dapat melakukan login menggunakan salah satu akun di OU `Staff`.
- Catatan perbandingan layanan Windows Server dan Debian Linux lengkap serta mudah dibaca.

## Kriteria Penilaian

- [ ] Hostname dan pengalamatan IP statis `WIN-DC01` sesuai tabel lingkungan
- [ ] Layanan direktori dan DNS untuk domain `kantor.local` aktif tanpa galat kritis
- [ ] OU `Staff` dan minimal dua akun pengguna uji tersedia
- [ ] `PC-STAFF01` berhasil melakukan resolusi DNS internal dan bergabung ke domain
- [ ] Tabel perbandingan peran Windows Server vs Debian Linux telah dibuat
