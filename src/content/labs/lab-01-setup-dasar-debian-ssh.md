---
title: Lab 01: Setup Dasar Debian Server, IP Statis, dan SSH
track: linux
month: 2026-12
order: 1
difficulty: Pemula
duration: 45 menit
tools: VirtualBox / VMware, Debian 12 Server, Terminal Client (SSH)
summary: Praktik membangun server Debian awal dengan hostname sesuai ketentuan, IP statis /26, user non-root, dan akses SSH yang terverifikasi.
---

## Tujuan Lab

Pada akhir praktikum ini, peserta harus menyelesaikan konfigurasi dasar server Debian tanpa akses desktop GUI sehingga siap dikelola secara remote menggunakan SSH.

## Alat yang Dibutuhkan

- 1 unit Virtual Machine **Debian 12 Server** (mode network Bridge atau Host-Only/Internal Network yang terhubung ke PC client/simulator)
- 1 unit **PC Client / Host** dengan aplikasi terminal (`ssh`)
- Akses repositori Debian (ISO DVD atau mirror internet) untuk instalasi paket `openssh-server`

## Topologi dan Lingkungan

```topology
title: Lab 01 — Setup Dasar Debian Server & SSH
subtitle: Gateway simulasi terhubung ke Debian Server dalam subnet /26
node r1 [router] "R1 (Gateway)" ip: 192.168.10.1/26 @ 0,0
node srv [linux] "Debian Server" ip: IP Statis /26 @ 1,0
node pc [pc] "PC-Admin" ip: SSH Client @ 2,0
link r1 -- srv "LAN /26"
link srv -. pc "SSH :22"
note: Pastikan akun non-root dapat login SSH dan gateway dapat di-ping dari Debian Server.
```

| Perangkat | Interface | IP Address | Prefix / Mask | Gateway |
|---|---|---|---|---|
| `R1` (Simulasi Gateway) | `Gi0/0` | `192.168.10.1` | `/26` (`255.255.255.192`) | — |
| `srv1` (Debian Server) | `ens33` | `192.168.10.10` | `/26` (`255.255.255.192`) | `192.168.10.1` |
| `PC-Client` | `eth0` | `192.168.10.20` | `/26` (`255.255.255.192`) | `192.168.10.1` |

## Soal Praktik

Kerjakan konfigurasi server Debian sesuai data pada tabel topologi secara mandiri. Peserta bebas menentukan cara dan urutan kerja yang digunakan.

- Ubah identitas server menjadi `srv1`.
- Buat akun administrasi non-root dengan nama `peserta`.
- Konfigurasikan alamat IP statis `192.168.10.10/26` pada interface VM, dengan gateway `192.168.10.1`.
- Pastikan alamat IP dan konfigurasi jaringan tetap aktif setelah server reboot.
- Pasang dan aktifkan layanan SSH server agar dapat digunakan untuk administrasi remote.
- Pastikan SSH dapat menerima koneksi pada port TCP `22`.
- Verifikasi konektivitas dan akses login jarak jauh dari PC Client.

## Hasil yang Diharapkan

- Perintah `hostname` menghasilkan `srv1`.
- Interface `ens33` berstatus `UP` dan memiliki alamat `192.168.10.10/26` dengan `brd 192.168.10.63`.
- Default route mengarah ke `192.168.10.1`.
- Layanan `ssh` berstatus `active` pada port TCP `22`.
- `PC-Client` berhasil melakukan ping dan masuk ke shell Debian menggunakan `ssh peserta@192.168.10.10`.

## Kriteria Penilaian

- [ ] Hostname server terbaca tepat `srv1` secara permanen setelah reboot
- [ ] Alamat IP statis `192.168.10.10/26` dan gateway `192.168.10.1` aktif dan bertahan setelah reboot
- [ ] Akun `peserta` berhasil login jarak jauh melalui SSH dari PC Client
- [ ] Layanan `ssh` aktif (`enabled` dan `active`) serta terverifikasi pada port `22`
