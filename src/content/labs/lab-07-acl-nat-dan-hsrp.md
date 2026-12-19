---
title: Lab 07: ACL, NAT/PAT, dan Redundansi Gateway HSRP
track: network
month: 2027-03
order: 7
difficulty: Menengah
duration: 120 menit
tools: Cisco Packet Tracer / GNS3 / EVE-NG, 3 Router Cisco IOS, 2 Switch Layer 2, Server Debian
summary: Menerapkan kebijakan akses dengan ACL, menerjemahkan alamat privat ke publik dengan NAT statis dan PAT, serta menyediakan gateway cadangan dengan HSRP pada jaringan dua router tepi.
---

## Tujuan Lab

- Peserta mampu menerapkan kebijakan akses lalu lintas antar segmen menggunakan ACL.
- Peserta mampu menyediakan akses internet bagi jaringan privat dan publikasi server internal lewat NAT.
- Peserta mampu menyediakan gateway yang tetap tersedia saat salah satu router mati.

## Alat yang Dibutuhkan

- Simulator jaringan **Cisco Packet Tracer** atau **GNS3 / EVE-NG**
- 2 Router tepi (`R1`, `R2`), 1 Router ISP (`ISP`), 2 Switch Layer 2 (`SW1`, `SW2`)
- 1 Server (`srv1`), 1 Host Internet (`NET-HOST`), 2 PC (`PC-GURU`, `PC-SISWA`)

## Topologi dan Lingkungan

`R1` dan `R2` terhubung ke `SW1` pada sisi LAN dan masing-masing terhubung ke `ISP` pada sisi luar. `SW1` melayani `PC-GURU` (VLAN 10) dan `PC-SISWA` (VLAN 20), dan `SW2` melayani `srv1`. `NET-HOST` berada di belakang `ISP` untuk menguji akses dari luar.

```topology
title: Lab 07 — ACL, NAT/PAT & HSRP
subtitle: Gateway ganda menuju ISP dengan pemisahan akses VLAN dan NAT Overload
node ext [pc] "NET-HOST" ip: Penguji Luar @ 1,0
node isp [cloud] "ISP" @ 1,1
node r1 [router] "R1 (Active)" ip: NAT + HSRP @ 0,2
node r2 [router] "R2 (Standby)" ip: NAT + HSRP @ 2,2
node sw1 [switch] "SW1" ip: VLAN 10 / 20 @ 1,3
node srv [linux] "srv1" ip: via SW2 @ 2,3
link ext -- isp "WAN"
link isp -- r1 "Outside"
link isp -- r2 "Outside"
link r1 == sw1 "Trunk"
link r2 == sw1 "Trunk"
link sw1 -- srv "SW2"
note: Uji failover dengan mematikan interface LAN/WAN R1 dan pastikan trafik tetap lewat R2.
```

Pengalamatan:

| Segmen | Jaringan | Alamat perangkat |
|---|---|---|
| GURU (VLAN 10) | `192.168.10.0/26` | `R1` `.2`, `R2` `.3`, `PC-GURU` `.20`, gateway virtual `.1` |
| SISWA (VLAN 20) | `192.168.10.64/26` | `R1` `.66`, `R2` `.67`, `PC-SISWA` `.100`, gateway virtual `.65` |
| SERVER | `192.168.30.0/24` | `R1` `.1`, `R2` `.2`, `srv1` `.10` |
| `R1` ke `ISP` | `203.0.113.0/29` | `R1` `.2`, `ISP` `.1` |
| `R2` ke `ISP` | `198.51.100.0/29` | `R2` `.2`, `ISP` `.1` |
| Jaringan internet | `8.8.8.0/24` | `NET-HOST` `.8` |

Kebijakan yang harus dipenuhi:

| Asal | Tujuan | Kebijakan |
|---|---|---|
| GURU | Semua | Diizinkan |
| SISWA | `srv1` | Hanya DNS (53), HTTP (80), HTTPS (443), dan ping |
| SISWA | Sisa jaringan SERVER | Ditolak |
| SISWA | Internet | Diizinkan |
| Remote login ke router | Semua jaringan | Hanya dari GURU |
| Internet | `srv1` | Hanya web port 80 |

## Soal Praktik

Kerjakan seluruh konfigurasi secara mandiri. Peserta bebas menentukan cara dan urutan kerja.

- Konfigurasikan seluruh alamat sesuai tabel dan sediakan rute agar seluruh jaringan dalam dan ISP saling terjangkau.
- Sediakan gateway cadangan untuk VLAN 10 dan VLAN 20 sehingga `R1` menjadi gateway utama VLAN 10 dan `R2` menjadi gateway utama VLAN 20.
- Pastikan peran gateway utama kembali ke router semula saat router tersebut pulih.
- Buat agar router menurunkan prioritas gateway saat jalur ke ISP-nya terputus.
- Konfigurasikan `PC-GURU` dan `PC-SISWA` untuk memakai gateway virtual masing-masing.
- Terapkan kebijakan pada tabel menggunakan daftar kontrol akses dengan penempatan yang efisien.
- Batasi remote login pada kedua router agar hanya dapat dilakukan dari jaringan GURU melalui SSH versi 2.
- Konfigurasikan penerjemahan alamat sehingga seluruh jaringan GURU dan SISWA dapat mengakses `NET-HOST` memakai satu alamat publik per router.
- Publikasikan `srv1` ke internet sehingga web server dapat diakses dari `NET-HOST` hanya pada port 80.
- Pastikan lalu lintas internal tidak ikut diterjemahkan.
- Simpan seluruh konfigurasi pada semua router.
- Verifikasi seluruh kebijakan dari `PC-GURU`, `PC-SISWA`, dan `NET-HOST`, serta uji ketahanan gateway dengan mematikan `R1`.

## Hasil yang Diharapkan

- `PC-GURU` dapat mengakses semua tujuan, termasuk `srv1`, jaringan SISWA, dan `NET-HOST`.
- `PC-SISWA` dapat membuka layanan web dan melakukan ping ke `srv1`, tetapi tidak dapat mengakses layanan atau host lain di jaringan SERVER.
- `PC-SISWA` dapat mengakses `NET-HOST`.
- Remote login ke router berhasil dari GURU dan gagal dari SISWA.
- Tabel penerjemahan alamat pada router menampilkan entri dinamis saat host internal mengakses `NET-HOST`, dan entri statis untuk `srv1`.
- `NET-HOST` dapat membuka halaman web `srv1`, tetapi gagal mengakses layanan lain di `srv1`.
- Status gateway menampilkan `R1` sebagai aktif untuk VLAN 10 dan `R2` untuk VLAN 20.
- Saat `R1` dimatikan, `PC-GURU` tetap dapat mengakses jaringan lain setelah jeda singkat, lalu `R1` kembali aktif setelah dihidupkan.
- Penghitung kecocokan pada daftar kontrol akses bertambah saat kebijakan diuji.
- Konfigurasi tetap ada setelah `reload`.

## Kriteria Penilaian

- [ ] Seluruh alamat sesuai tabel dan semua jaringan saling terjangkau
- [ ] Gateway cadangan berjalan dengan pembagian peran per VLAN, perebutan kembali peran, dan penurunan prioritas saat ISP terputus
- [ ] Kebijakan SISWA ke `srv1` dan ke sisa jaringan SERVER sesuai tabel
- [ ] Remote login SSH versi 2 hanya dapat dilakukan dari jaringan GURU
- [ ] Akses internet bagi jaringan GURU dan SISWA berjalan lewat penerjemahan alamat
- [ ] `srv1` dapat diakses dari internet hanya pada port 80
- [ ] Lalu lintas antar jaringan internal tidak diterjemahkan
- [ ] Ketahanan gateway terbukti saat `R1` dimatikan dan dipulihkan
- [ ] Konfigurasi tersimpan dan tetap aktif setelah `reload`
