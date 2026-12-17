---
title: Subnetting dan Konfigurasi Dasar Cisco
month: 2026-12
order: 1
summary: Membagi jaringan /24, memberi IP pada router, dan mengaktifkan SSH.
---

## Tujuan

- Menghitung subnet dari sebuah jaringan /24
- Memberi IP pada interface router Cisco
- Mengakses router lewat SSH

## Topologi

![Topologi lab dasar](images/topologi-dasar.svg)

## Subnetting

Jaringan `192.168.10.0/24` dibagi menjadi 4 subnet `/26` (mask `255.255.255.192`). Tiap subnet punya 62 host.

| Network | Host pertama | Host terakhir | Broadcast |
|---|---|---|---|
| 192.168.10.0 | .1 | .62 | .63 |
| 192.168.10.64 | .65 | .126 | .127 |
| 192.168.10.128 | .129 | .190 | .191 |
| 192.168.10.192 | .193 | .254 | .255 |

## IP pada router

Nama interface bisa berbeda pada tiap tipe router. Cek dengan `show ip interface brief`.

```text
enable
configure terminal
hostname R1
interface GigabitEthernet0/0
 ip address 192.168.10.1 255.255.255.192
 no shutdown
 exit
```

## Mengaktifkan SSH

Ganti password contoh dengan milik Anda sendiri.

```text
ip domain-name lks.local
username admin privilege 15 secret GantiPasswordIni
crypto key generate rsa modulus 2048
ip ssh version 2
line vty 0 4
 login local
 transport input ssh
 end
copy running-config startup-config
```

## Verifikasi

```text
show ip interface brief
show ip ssh
```

Dari server: `ssh admin@192.168.10.1`

## Latihan

1. Bagi `172.16.0.0/24` menjadi 8 subnet. Berapa prefix dan jumlah host tiap subnet?
2. Bangun topologi di atas, lalu ping dari PC ke router dan server.
