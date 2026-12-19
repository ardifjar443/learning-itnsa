---
title: Pengenalan IPv6 dan Static Routing IPv6
month: 2027-02
order: 4
difficulty: Menengah
duration: 50 menit
prerequisites: Pengalamatan IPv4, static routing IPv4, dasar Cisco IOS CLI
summary: Memahami format dan jenis alamat IPv6, mengonfigurasi alamat global unicast dan link-local pada router Cisco dan Debian, mengaktifkan ipv6 unicast-routing, serta membuat static route IPv6.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menulis dan menyingkat alamat IPv6 dengan aturan yang benar.
- Membedakan alamat global unicast, link-local, unique local, dan multicast.
- Mengonfigurasi IPv6 pada interface router Cisco dan server Debian.
- Membuat static route dan default route IPv6, lalu memverifikasinya.

## Prasyarat

- Materi Static Route dan Default Route (IPv4).
- Topologi dua atau tiga router dengan satu server Debian.

## Penjelasan Konsep

Alamat **IPv6** berukuran **128 bit**, ditulis dalam 8 kelompok heksadesimal 16 bit dipisah titik dua. Prefix ditulis seperti IPv4 (misalnya `/64`).

Aturan penyingkatan:

1. Nol di depan setiap kelompok boleh dihilangkan (`0db8` menjadi `db8`).
2. Satu urutan kelompok nol berturut-turut boleh diganti `::` (**hanya sekali** per alamat).

| Bentuk penuh | Bentuk singkat |
|---|---|
| `2001:0db8:0000:0000:0000:0000:0000:0001` | `2001:db8::1` |
| `2001:0db8:0010:0000:0000:0000:0000:0001` | `2001:db8:10::1` |
| `fe80:0000:0000:0000:0202:b3ff:fe1e:8329` | `fe80::202:b3ff:fe1e:8329` |

| Jenis | Prefix | Keterangan |
|---|---|---|
| Global unicast | `2000::/3` | Dapat dirutekan di internet |
| Link-local | `fe80::/10` | Hanya pada satu link, dibuat otomatis, dipakai next-hop |
| Unique local | `fc00::/7` (praktiknya `fd00::/8`) | Setara alamat privat IPv4 |
| Multicast | `ff00::/8` | Pengganti broadcast (`ff02::1` semua node, `ff02::2` semua router) |
| Loopback | `::1/128` | Setara `127.0.0.1` |

Pada IPv6 **tidak ada broadcast** dan **tidak ada ARP**; fungsi serupa dijalankan oleh **NDP** (*Neighbor Discovery Protocol*) lewat ICMPv6. Subnet LAN standar memakai `/64`.

Cara client mendapat alamat: **SLAAC** (otomatis dari Router Advertisement), **DHCPv6**, atau statis. Pada lomba, alamat statis paling sering diminta.

> [!NOTE]
> Router Cisco tidak merutekan IPv6 sebelum perintah `ipv6 unicast-routing` diaktifkan, walaupun interface sudah memiliki alamat IPv6.

## Contoh Praktis

Tiga router `R1 - R2 - R3` memakai rencana berikut:

```topology
title: Topologi Static Routing IPv6 (/64)
subtitle: Tiga router terhubung berurutan menggunakan alamat Global Unicast IPv6
node r1 [router] "R1" ip: IPv6 Routing On @ 0,0
node r2 [router] "R2" ip: IPv6 Routing On @ 1,0
node r3 [router] "R3" ip: IPv6 Routing On @ 2,0
node pc1 [pc] "Host LAN R1" ip: Prefix /64 @ 0,1
node pc3 [pc] "Host LAN R3" ip: Prefix /64 @ 2,1
link r1 -- r2 "P2P IPv6 /64"
link r2 -- r3 "P2P IPv6 /64"
link r1 -- pc1 "LAN R1"
link r3 -- pc3 "LAN R3"
note: Wajib mengaktifkan ipv6 unicast-routing di setiap router sebelum rute statis IPv6 dapat meneruskan paket.
```

| Segmen | Prefix | Alamat |
|---|---|---|
| LAN-A | `2001:db8:10:a::/64` | R1 `::1`, server `::10` |
| Link R1-R2 | `2001:db8:10:12::/64` | R1 `::1`, R2 `::2` |
| Link R2-R3 | `2001:db8:10:23::/64` | R2 `::1`, R3 `::2` |
| LAN-B | `2001:db8:10:b::/64` | R3 `::1` |

Tujuan: server di LAN-A dapat `ping` ke alamat `R3` di LAN-B.

## Perintah dan Konfigurasi

### 1. Alamat IPv6 pada router

Pada `R1`:

```text
configure terminal
ipv6 unicast-routing
interface GigabitEthernet0/0
 description LAN-A
 ipv6 address 2001:db8:10:a::1/64
 no shutdown
interface GigabitEthernet0/1
 description KE-R2
 ipv6 address 2001:db8:10:12::1/64
 no shutdown
 end
```

Pada `R2`:

```text
configure terminal
ipv6 unicast-routing
interface GigabitEthernet0/0
 ipv6 address 2001:db8:10:12::2/64
 no shutdown
interface GigabitEthernet0/1
 ipv6 address 2001:db8:10:23::1/64
 no shutdown
 end
```

Pada `R3`:

```text
configure terminal
ipv6 unicast-routing
interface GigabitEthernet0/0
 ipv6 address 2001:db8:10:23::2/64
 no shutdown
interface GigabitEthernet0/1
 ipv6 address 2001:db8:10:b::1/64
 no shutdown
 end
```

Untuk menetapkan link-local manual agar mudah dibaca:

```text
interface GigabitEthernet0/1
 ipv6 address fe80::1 link-local
```

### 2. Static route IPv6

Pada `R1`:

```text
configure terminal
ipv6 route 2001:db8:10:b::/64 2001:db8:10:12::2
ipv6 route 2001:db8:10:23::/64 2001:db8:10:12::2
end
```

Pada `R2`:

```text
configure terminal
ipv6 route 2001:db8:10:a::/64 2001:db8:10:12::1
ipv6 route 2001:db8:10:b::/64 2001:db8:10:23::2
end
```

Pada `R3`:

```text
configure terminal
ipv6 route 2001:db8:10:a::/64 2001:db8:10:23::1
ipv6 route 2001:db8:10:12::/64 2001:db8:10:23::1
end
```

Default route IPv6 (misalnya `R3` menuju `R2`):

```text
configure terminal
ipv6 route ::/0 2001:db8:10:23::1
end
```

> [!TIP]
> Bila next-hop berupa alamat link-local, wajib sertakan interface keluar: `ipv6 route 2001:db8:10:b::/64 GigabitEthernet0/1 fe80::2`.

### 3. Alamat IPv6 pada Debian

Edit `/etc/network/interfaces`, tambahkan stanza IPv6 pada interface yang sama dengan IPv4:

```text
iface ens33 inet6 static
    address 2001:db8:10:a::10/64
    gateway 2001:db8:10:a::1
```

Terapkan dari konsol VM, lalu verifikasi:

```bash
systemctl restart networking
ip -6 address show ens33
ip -6 route
ping -6 -c 3 2001:db8:10:a::1
ping -6 -c 3 2001:db8:10:b::1
```

Percobaan sementara tanpa mengubah file:

```bash
ip -6 address add 2001:db8:10:a::10/64 dev ens33
ip -6 route add default via 2001:db8:10:a::1
```

### 4. Menyimpan dan verifikasi

```text
copy running-config startup-config
show ipv6 interface brief
show ipv6 route
show ipv6 route static
show ipv6 neighbors
ping 2001:db8:10:b::1
traceroute 2001:db8:10:b::1
```

## Output yang Diharapkan

```text
R1#show ipv6 interface brief
GigabitEthernet0/0     [up/up]
    FE80::C801:1FF:FE2C:8
    2001:DB8:10:A::1
GigabitEthernet0/1     [up/up]
    FE80::C801:1FF:FE2C:1C
    2001:DB8:10:12::1
```

```text
R1#show ipv6 route static
S   2001:DB8:10:B::/64 [1/0]
     via 2001:DB8:10:12::2
S   2001:DB8:10:23::/64 [1/0]
     via 2001:DB8:10:12::2
```

```text
$ ping -6 -c 3 2001:db8:10:b::1
3 packets transmitted, 3 received, 0% packet loss
```

Setiap interface memiliki dua alamat: satu **link-local** (`FE80::`) dan satu **global**.

## Kesalahan Umum

- **Lupa `ipv6 unicast-routing`:** Router tidak merutekan IPv6; ping antar LAN gagal.
- **Memakai `::` dua kali dalam satu alamat:** Alamat tidak valid.
- **Salah panjang prefix:** LAN selain `/64` merusak SLAAC dan NDP.
- **Rute berhenti di satu arah:** Sama seperti IPv4, router tujuan harus punya rute kembali.
- **Next-hop link-local tanpa interface keluar:** Perintah ditolak.
- **Menulis `ping` tanpa `-6` di Linux untuk nama atau alamat IPv6:** Perintah salah atau memakai IPv4.
- **Lupa menambahkan gateway IPv6 pada server:** Server hanya dapat berkomunikasi di segmennya.
- **Firewall menutup ICMPv6:** NDP gagal sehingga komunikasi putus.

## Troubleshooting

Jika ping IPv6 gagal:

1. `show ipv6 interface brief` untuk memeriksa interface `up/up` dan alamat benar.
2. Ping gateway terdekat, lalu next-hop, lalu tujuan.
3. `show ipv6 route` pada setiap router di jalur, pastikan ada rute dua arah.
4. `show ipv6 neighbors` (Cisco) atau `ip -6 neigh` (Linux) untuk memeriksa NDP.
5. Pastikan `ipv6 unicast-routing` aktif di semua router.
6. Di Linux, `ip -6 route` untuk memeriksa default gateway dan `sysctl net.ipv6.conf.all.disable_ipv6` bernilai `0`.

## Latihan Praktik

1. Singkatkan dan perluas lima alamat IPv6 yang diberikan, lalu jelaskan jenis tiap alamat.
2. Konfigurasikan IPv6 pada topologi tiga router dengan prefix `2001:db8:10::/48` dan buktikan ping antar LAN.
3. Tambahkan server Debian dengan alamat IPv6 statis dan buktikan server dapat dijangkau dari LAN-B.
4. Ganti seluruh static route pada `R3` dengan satu default route IPv6 dan buktikan konektivitas tetap berjalan.

## Checklist Pengetahuan

- [ ] Saya dapat menyingkat dan memperluas alamat IPv6 dengan benar
- [ ] Saya dapat membedakan global unicast, link-local, unique local, dan multicast
- [ ] Saya dapat mengonfigurasi IPv6 pada router Cisco dan server Debian
- [ ] Saya dapat membuat static route IPv6 dan memverifikasinya
