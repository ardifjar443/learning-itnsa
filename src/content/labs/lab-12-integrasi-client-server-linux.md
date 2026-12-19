---
title: Lab 12: Integrasi Penuh Layanan Client Server Linux
track: linux
month: 2027-04
order: 12
difficulty: Lanjutan
duration: 120 menit
tools: VMware/VirtualBox, Debian 12 Server (minimal 2 VM), Client Linux/Windows
summary: Simulasi integrasi layanan Client Server Linux dari nol mencakup DNS, DHCP, Web HTTPS, firewall, file sharing, dan backup otomatis terjadwal.
---

## Tujuan Lab

- Peserta mampu merancang dan mengintegrasikan seluruh layanan inti server Linux dalam satu topologi terpadu.
- Peserta mampu menerapkan kebijakan keamanan host dan mekanisme backup otomatis yang dapat diverifikasi.
- Peserta mampu melakukan pengujian end-to-end dari sisi client tanpa panduan langkah demi langkah.

## Alat yang Dibutuhkan

- 1 VM Debian 12 Server (`SRV-CORE`) dengan dua interface (atau satu interface LAN dan satu interface NAT/manajemen).
- 1 VM atau host Client untuk pengujian otomatis DHCP, DNS, HTTPS, dan file sharing.
- Terminal SSH untuk administrasi jarak jauh.

## Topologi dan Lingkungan

```topology
title: Lab 12 — Integrasi Layanan Client Server Linux
subtitle: Seluruh layanan inti berjalan pada segmen server dan melayani segmen client
zone "Segmen Server (192.168.40.0/24)" 0,1 1,2
zone "Segmen Client" 2,1 2,2
node r1 [router] "GW-LAN" ip: 192.168.40.1/24 @ 1,0
node srv [linux] "SRV-CORE" ip: 192.168.40.10/24 @ 0,1
node bk [server] "Storage / Backup" ip: /backup (LVM) @ 0,2
node cli1 [pc] "Client-A" ip: DHCP Pool @ 2,1
node cli2 [laptop] "Client-B" ip: DHCP Pool @ 2,2
link r1 -- srv "LAN Server"
link srv -- bk "Disk Kedua"
link r1 -- cli1 "Jaringan Client"
link r1 -- cli2 "Jaringan Client"
note: SRV-CORE menyediakan DNS, DHCP, Web HTTPS, Samba, Firewall, dan penjadwalan backup otomatis.
```

| Perangkat | Alamat IP | Peran |
|---|---|---|
| `GW-LAN` | `192.168.40.1/24` | Gateway jaringan lokal |
| `SRV-CORE` | `192.168.40.10/24` | DNS, DHCP, Web HTTPS, Samba, Firewall |
| `Client-A` / `Client-B` | Otomatis (DHCP) | Host penguji layanan |

## Soal Praktik

Selesaikan seluruh kebutuhan berikut secara mandiri pada `SRV-CORE` dan verifikasi dari sisi client:

- Konfigurasikan pengalamatan IP statis, hostname `srv-core`, dan akses administrasi SSH yang aman menggunakan akun non-root.
- Siapkan penyimpanan tambahan berbasis LVM yang terpasang permanen di `/srv/data` dan direktori arsip di `/srv/backup`.
- Aktifkan layanan DHCP Server untuk membagikan alamat IP pada rentang khusus client lengkap dengan gateway dan alamat DNS internal.
- Bangun zona DNS internal `lks.local` (forward dan reverse lookup) untuk minimal hostname `srv-core`, `portal`, dan `files`.
- Sediakan situs Web pada domain `portal.lks.local` yang dapat diakses melalui HTTPS menggunakan sertifikat dari Certificate Authority internal, dengan pengalihan otomatis dari HTTP.
- Konfigurasikan berbagi berkas Samba yang hanya dapat diakses oleh akun staf terautentikasi untuk menyimpan dokumen di dalam `/srv/data`.
- Terapkan kebijakan firewall host yang hanya membuka port layanan yang dibutuhkan dan menolak trafik masuk lain yang tidak diizinkan.
- Buat skrip dan jadwal otomatis harian untuk mengarsipkan konfigurasi layanan inti serta isi `/srv/data` ke `/srv/backup`.

## Hasil yang Diharapkan

- Client menerima IP, gateway, dan DNS otomatis sesuai rentang yang ditentukan.
- Resolusi DNS forward dan reverse untuk seluruh record internal berhasil.
- Situs `https://portal.lks.local` terbuka dengan validasi sertifikat internal yang tepercaya di client.
- Berkas pada Samba dapat dibaca/ditulis oleh akun berwenang dan ditolak untuk akses anonim.
- Arsip backup terbentuk di `/srv/backup` dan dapat diekstrak kembali tanpa error.

## Kriteria Penilaian

- [ ] Akses SSH aman berjalan pada akun non-root dan konfigurasi jaringan persisten setelah reboot
- [ ] LVM terpasang otomatis di `/srv/data` setelah server dinyalakan ulang
- [ ] DHCP membagikan IP, gateway, dan DNS secara benar kepada client
- [ ] DNS forward dan reverse zone mengembalikan alamat dan nama host yang tepat
- [ ] Web HTTPS `portal.lks.local` aktif dan mengalihkan akses HTTP ke HTTPS
- [ ] Layanan Samba membatasi akses hanya bagi user yang diizinkan
- [ ] Firewall host memblokir port yang tidak digunakan tanpa memutus layanan inti
- [ ] Jadwal backup otomatis menghasilkan file arsip yang valid di `/srv/backup`
