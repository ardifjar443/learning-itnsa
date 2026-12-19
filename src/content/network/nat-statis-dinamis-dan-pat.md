---
title: NAT Statis, NAT Dinamis, dan PAT (NAT Overload)
month: 2027-03
order: 2
difficulty: Menengah
duration: 60 menit
prerequisites: Static/default route, ACL standard, dan dasar Cisco IOS CLI
summary: Menerjemahkan alamat privat ke alamat publik pada router Cisco dengan NAT statis, NAT dinamis (pool), dan PAT overload, termasuk port forwarding statis, verifikasi tabel translasi, dan troubleshooting.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan fungsi NAT dan istilah inside local, inside global, outside local, dan outside global.
- Membedakan NAT statis, NAT dinamis, dan PAT (overload).
- Mengonfigurasi ketiga jenis NAT pada router Cisco sesuai kebutuhan soal.
- Membuat port forwarding statis agar server internal dapat diakses dari luar.
- Memverifikasi tabel translasi dan memperbaiki kesalahan umum.

## Prasyarat

- Materi Static dan Default Route.
- Materi ACL Standard dan Extended (ACL dipakai untuk memilih alamat yang di-NAT).

## Penjelasan Konsep

Alamat IPv4 privat (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) tidak dapat dirutekan di internet. **NAT (Network Address Translation)** mengubah alamat privat menjadi alamat publik saat paket keluar dari jaringan internal, dan mengembalikannya saat balasan masuk.

Istilah alamat pada NAT Cisco:

| Istilah | Arti | Contoh |
|---|---|---|
| Inside local | Alamat host internal sebelum translasi | `192.168.10.10` |
| Inside global | Alamat host internal setelah translasi (terlihat dari luar) | `203.0.113.10` |
| Outside local | Alamat host eksternal sebagaimana terlihat dari dalam | `198.51.100.10` |
| Outside global | Alamat host eksternal sebenarnya | `198.51.100.10` |

Jenis NAT:

| Jenis | Pemetaan | Kegunaan |
|---|---|---|
| NAT statis | Satu alamat privat ke satu alamat publik, tetap | Server internal yang harus dapat diakses dari luar |
| NAT dinamis | Alamat privat ke alamat publik yang diambil dari pool | Jumlah alamat publik cukup banyak |
| PAT / overload | Banyak alamat privat ke satu alamat publik, dibedakan oleh nomor port | Kasus paling umum: seluruh jaringan memakai satu IP publik |

Router perlu mengetahui sisi mana yang **inside** dan mana yang **outside**:

- `ip nat inside` dipasang pada interface yang menghadap jaringan internal.
- `ip nat outside` dipasang pada interface yang menghadap ISP.

> [!WARNING]
> NAT hanya berjalan jika ada interface inside dan outside, serta router memiliki rute ke tujuan. Tanpa default route ke ISP, paket tidak akan pernah sampai ke proses NAT.

## Contoh Praktis

Router `R1` melanjutkan topologi materi ACL dan kini terhubung ke ISP:

```topology
title: Skema NAT / PAT pada Router Tepi
subtitle: Pemisahan zona Inside (jaringan lokal) dan Outside (ISP/Internet)
zone "Inside (Privat)" 0,0 0,1
zone "Outside (Publik)" 2,0 2,0
node r1 [router] "R1-Edge (NAT)" ip: Inside ↔ Outside @ 1,0
node isp [cloud] "ISP / Internet" ip: IP Publik @ 2,0
node lan [switch] "SW-LAN" ip: ip nat inside @ 0,0
node srv [linux] "Server Internal" ip: NAT Statis @ 0,1
link lan -- r1 "ip nat inside"
link r1 -- isp "ip nat outside"
link lan -- srv "Server LAN"
note: PAT (NAT Overload) dipakai agar banyak client privat dapat berbagi satu IP publik ke arah ISP.
```

| Segmen | Interface | Jaringan / IP | Peran NAT |
|---|---|---|---|
| GURU (VLAN 10) | `Gi0/0.10` | `192.168.10.0/26` | inside |
| SISWA (VLAN 20) | `Gi0/0.20` | `192.168.10.64/26` | inside |
| SERVER | `Gi0/1` | `192.168.30.0/24` | inside |
| ISP | `Gi0/2` | `203.0.113.2/29` (gateway ISP `203.0.113.1`) | outside |

Kebutuhan:

- `srv1` (`192.168.30.10`) selalu dikenal sebagai `203.0.113.3` dari luar (NAT statis).
- Seluruh segmen GURU dan SISWA keluar ke internet memakai IP interface `Gi0/2` (PAT).
- Port `8080` pada `203.0.113.2` diteruskan ke web server internal `192.168.30.10:80`.

## Perintah dan Konfigurasi

### 1. Menandai interface inside dan outside serta default route

```text
configure terminal
interface range GigabitEthernet0/0.10, GigabitEthernet0/0.20, GigabitEthernet0/1
 ip nat inside
 exit
interface GigabitEthernet0/2
 ip address 203.0.113.2 255.255.255.248
 ip nat outside
 no shutdown
 exit
ip route 0.0.0.0 0.0.0.0 203.0.113.1
end
```

### 2. NAT statis

```text
configure terminal
ip nat inside source static 192.168.30.10 203.0.113.3
end
```

### 3. PAT (overload) memakai IP interface

Buat ACL standard untuk memilih jaringan yang boleh di-NAT:

```text
configure terminal
access-list 1 permit 192.168.10.0 0.0.0.63
access-list 1 permit 192.168.10.64 0.0.0.63
ip nat inside source list 1 interface GigabitEthernet0/2 overload
end
```

### 4. NAT dinamis dengan pool (bentuk lain)

```text
configure terminal
ip nat pool PUBLIK 203.0.113.4 203.0.113.6 netmask 255.255.255.248
ip nat inside source list 1 pool PUBLIK
end
```

Jika alamat di pool habis, host berikutnya tidak mendapat translasi. Tambahkan kata `overload` di akhir perintah agar pool dipakai bersama dengan PAT.

> [!NOTE]
> Jangan mengaktifkan NAT dinamis dan PAT dengan ACL yang sama secara bersamaan. Pilih salah satu agar aturan tidak saling bertabrakan.

### 5. Port forwarding statis

```text
configure terminal
ip nat inside source static tcp 192.168.30.10 80 203.0.113.2 8080
end
```

Perintah ini meneruskan koneksi ke `203.0.113.2:8080` menuju `192.168.30.10:80`. Port forwarding memakai alamat dan port yang berbeda dari NAT statis satu-ke-satu, sehingga keduanya dapat hidup berdampingan.

### 6. Verifikasi

```text
show ip nat translations
show ip nat statistics
show ip interface brief
show access-lists 1
clear ip nat translation *
debug ip nat
```

> [!TIP]
> Jalankan `debug ip nat` hanya sebentar, lalu matikan dengan `undebug all`. Debug menghasilkan banyak keluaran dan membebani router.

## Output yang Diharapkan

```text
R1#show ip nat translations
Pro Inside global         Inside local          Outside local         Outside global
--- 203.0.113.3           192.168.30.10         ---                   ---
tcp 203.0.113.2:8080      192.168.30.10:80      ---                   ---
icmp 203.0.113.2:1        192.168.10.20:1       198.51.100.10:1       198.51.100.10:1
tcp 203.0.113.2:1025      192.168.10.66:49512   198.51.100.10:443     198.51.100.10:443
```

```text
R1#show ip nat statistics
Total active translations: 4 (2 static, 2 dynamic; 2 extended)
Outside interfaces:
  GigabitEthernet0/2
Inside interfaces:
  GigabitEthernet0/0.10, GigabitEthernet0/0.20, GigabitEthernet0/1
Hits: 36  Misses: 4
```

Ping dari client GURU atau SISWA ke host internet berhasil dan tampak sebagai alamat `203.0.113.2` di sisi luar. Akses dari luar ke `203.0.113.3` dan `203.0.113.2:8080` mencapai `srv1`.

## Kesalahan Umum

- **Lupa `ip nat inside` atau `ip nat outside`:** Tabel translasi kosong.
- **Peran inside dan outside tertukar:** Paket diproses di arah yang salah.
- **ACL NAT tidak mencakup jaringan:** Host tertentu tidak di-NAT. Periksa wildcard mask dan `show access-lists`.
- **Lupa kata `overload`:** Hanya satu host yang dapat keluar pada satu waktu.
- **Tidak ada default route ke ISP:** Paket dibuang sebelum diterjemahkan.
- **Menerapkan ACL (bagian materi sebelumnya) yang memblokir lalu lintas sebelum NAT:** Paket dibuang sebelum sampai ke proses translasi. Periksa ACL inbound pada interface inside.
- **Alamat NAT statis bertabrakan dengan alamat interface atau pool:** Translasi tidak stabil.
- **Tabel translasi lama:** Setelah mengubah aturan, jalankan `clear ip nat translation *`.

## Troubleshooting

Jika host internal tidak dapat keluar atau server tidak dapat diakses dari luar:

1. `show ip interface brief` untuk memastikan interface inside dan outside `up/up`.
2. `show running-config | include ip nat` untuk memastikan peran inside dan outside sudah benar.
3. `show ip route` untuk memastikan ada default route ke ISP.
4. `show access-lists` dan lihat counter `matches` untuk memastikan ACL NAT cocok dengan sumber paket.
5. `show ip nat translations` setelah mengirim ping, lalu periksa apakah entri baru muncul.
6. `debug ip nat` sebentar untuk melihat paket yang diterjemahkan atau gagal diterjemahkan.
7. Untuk akses dari luar, pastikan firewall atau ACL pada sisi ISP tidak memblokir port yang diteruskan.

## Latihan Praktik

1. Konfigurasikan PAT agar seluruh jaringan GURU dan SISWA keluar memakai IP interface `Gi0/2`, lalu buktikan lewat `show ip nat translations`.
2. Konfigurasikan NAT statis untuk `srv1` ke `203.0.113.3` dan buktikan dapat diping dari host ISP.
3. Konfigurasikan port forwarding `8080` ke web server `srv1` dan buktikan dengan `curl` dari host luar.
4. Ubah PAT menjadi NAT dinamis dengan pool, lalu amati perilakunya saat pool habis.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan perbedaan NAT statis, dinamis, dan PAT
- [ ] Saya dapat menandai interface inside dan outside dengan benar
- [ ] Saya dapat mengonfigurasi PAT memakai ACL dan interface overload
- [ ] Saya dapat membuat port forwarding statis
- [ ] Saya dapat membaca tabel translasi dan memperbaiki kesalahan NAT
