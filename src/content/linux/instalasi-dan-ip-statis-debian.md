---
title: Debian Server: Perintah Dasar, IP Statis, dan SSH
month: 2026-12
order: 1
summary: Perintah dasar, konfigurasi IP statis, dan remote access dengan SSH.
---

## Tujuan

- Memakai perintah dasar Linux
- Mengatur hostname dan IP statis
- Mengelola server lewat SSH

## Perintah dasar

| Perintah | Fungsi |
|---|---|
| `pwd` | Lokasi saat ini |
| `ls -l` | Daftar file beserta permission |
| `cd /etc` | Pindah folder |
| `ip address` | Melihat IP |

## Hostname

Jalankan sebagai root.

```bash
hostnamectl set-hostname srv1
```

## IP statis

Ini untuk Debian yang memakai `/etc/network/interfaces` (ifupdown). Nama interface bisa berbeda, cek dengan `ip link`.

```text
auto ens33
iface ens33 inet static
    address 192.168.10.10/26
    gateway 192.168.10.1
```

Terapkan dari console VM (bukan dari sesi SSH):

```bash
systemctl restart networking
ip address show ens33
```

## SSH

```bash
apt update
apt install openssh-server
systemctl enable --now ssh
systemctl status ssh
```

Dari client:

```bash
ssh namauser@192.168.10.10
```

## Latihan

1. Buat user `peserta` dengan `adduser peserta`.
2. Login SSH memakai user tersebut.
3. Cek log SSH dengan `journalctl -u ssh`.
