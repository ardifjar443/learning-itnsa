---
title: Pengalamatan IPv4, Subnetting, dan VLSM
month: 2026-12
order: 2
difficulty: Pemula â†’ Menengah
duration: 50 menit
prerequisites: Memahami model OSI/TCP-IP dan konversi biner dasar
summary: Menguasai struktur alamat IPv4, kelas dan alamat privat, perhitungan subnet dengan block size, serta perancangan VLSM untuk kebutuhan host yang berbeda-beda.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan struktur alamat IPv4, subnet mask, dan notasi prefix.
- Menghitung network address, rentang host, broadcast, dan jumlah host sebuah subnet.
- Membagi satu blok jaringan menjadi beberapa subnet sama besar.
- Merancang pembagian VLSM dari kebutuhan host yang berbeda-beda secara efisien.

## Prasyarat

- Memahami lapisan Network pada model OSI.
- Dapat mengubah angka desimal 0-255 ke biner dan sebaliknya.

## Penjelasan Konsep

Alamat IPv4 terdiri dari **32 bit**, ditulis dalam 4 oktet desimal (contoh `192.168.10.10`). Subnet mask menentukan bagian **network** dan bagian **host**. Notasi prefix `/26` berarti 26 bit pertama adalah bagian network.

### Alamat privat dan khusus

| Rentang | Prefix | Keterangan |
|---|---|---|
| `10.0.0.0` - `10.255.255.255` | `10.0.0.0/8` | Privat (RFC 1918) |
| `172.16.0.0` - `172.31.255.255` | `172.16.0.0/12` | Privat (RFC 1918) |
| `192.168.0.0` - `192.168.255.255` | `192.168.0.0/16` | Privat (RFC 1918) |
| `127.0.0.0/8` | - | Loopback |
| `169.254.0.0/16` | - | APIPA (gagal mendapat DHCP) |

### Tabel prefix penting (oktet terakhir)

| Prefix | Subnet mask | Block size | Jumlah host usable |
|---|---|---|---|
| /24 | 255.255.255.0 | 256 | 254 |
| /25 | 255.255.255.128 | 128 | 126 |
| /26 | 255.255.255.192 | 64 | 62 |
| /27 | 255.255.255.224 | 32 | 30 |
| /28 | 255.255.255.240 | 16 | 14 |
| /29 | 255.255.255.248 | 8 | 6 |
| /30 | 255.255.255.252 | 4 | 2 |

Rumus: jumlah host usable = `2^h - 2`, dengan `h` adalah jumlah bit host. Dikurangi 2 karena alamat pertama adalah **network address** dan alamat terakhir adalah **broadcast**.

### Metode block size

1. Tentukan oktet yang berubah (oktet tempat mask tidak `255` dan tidak `0`).
2. Block size = `256 - nilai mask pada oktet tersebut`.
3. Network address adalah kelipatan block size.
4. Broadcast = network berikutnya dikurangi 1.
5. Host pertama = network + 1, host terakhir = broadcast - 1.

## Contoh Praktis

### Contoh 1: Membagi menjadi 8 subnet sama besar

Blok `172.16.5.0/24` dibagi 8 subnet. Dibutuhkan 3 bit tambahan (2^3 = 8), jadi prefix baru `/27` (mask `255.255.255.224`, block size 32, 30 host).

| Subnet | Network | Host pertama | Host terakhir | Broadcast |
|---|---|---|---|---|
| 1 | 172.16.5.0/27 | .1 | .30 | .31 |
| 2 | 172.16.5.32/27 | .33 | .62 | .63 |
| 3 | 172.16.5.64/27 | .65 | .94 | .95 |
| 4 | 172.16.5.96/27 | .97 | .126 | .127 |
| 5 | 172.16.5.128/27 | .129 | .158 | .159 |
| 6 | 172.16.5.160/27 | .161 | .190 | .191 |
| 7 | 172.16.5.192/27 | .193 | .222 | .223 |
| 8 | 172.16.5.224/27 | .225 | .254 | .255 |

### Contoh 2: Menentukan subnet sebuah host

Host `192.168.10.77/26`. Block size 64, kelipatan 64 terdekat di bawah 77 adalah 64. Jadi network `192.168.10.64`, broadcast `192.168.10.127`, rentang host `.65` - `.126`.

### Contoh 3: VLSM

**VLSM** (*Variable Length Subnet Mask*) memakai prefix berbeda-beda agar alamat tidak terbuang. Kebutuhan pada blok `192.168.50.0/24`:

| Segmen | Kebutuhan host | Prefix yang dipilih |
|---|---|---|
| LAN A | 100 | /25 (126 host) |
| LAN B | 50 | /26 (62 host) |
| LAN C | 25 | /27 (30 host) |
| Link WAN R1-R2 | 2 | /30 (2 host) |

Aturan VLSM: **urutkan dari kebutuhan terbesar ke terkecil**, lalu alokasikan berurutan tanpa tumpang tindih.

| Segmen | Network | Host usable | Broadcast |
|---|---|---|---|
| LAN A | 192.168.50.0/25 | .1 - .126 | .127 |
| LAN B | 192.168.50.128/26 | .129 - .190 | .191 |
| LAN C | 192.168.50.192/27 | .193 - .222 | .223 |
| WAN | 192.168.50.224/30 | .225 - .226 | .227 |

Sisa ruang `192.168.50.228` ke atas masih bebas untuk pengembangan.

> [!NOTE]
> Link point-to-point antar router cukup memakai `/30` (2 host). Memakai `/24` untuk link WAN adalah pemborosan alamat.

## Perintah dan Konfigurasi

Perhitungan dapat diverifikasi di Linux dengan alat bantu (opsional):

```bash
apt install -y ipcalc
ipcalc 192.168.10.77/26
```

Penerapan alamat hasil VLSM pada interface router Cisco:

```text
interface GigabitEthernet0/0
 description LAN-A
 ip address 192.168.50.1 255.255.255.128
 no shutdown
interface GigabitEthernet0/1
 description LAN-B
 ip address 192.168.50.129 255.255.255.192
 no shutdown
interface Serial0/0/0
 description WAN-ke-R2
 ip address 192.168.50.225 255.255.255.252
 no shutdown
```

Penerapan pada Debian (`/etc/network/interfaces`):

```text
auto ens33
iface ens33 inet static
    address 192.168.50.130/26
    gateway 192.168.50.129
```

## Output yang Diharapkan

```text
$ ipcalc 192.168.10.77/26
Address:   192.168.10.77
Netmask:   255.255.255.192 = 26
Network:   192.168.10.64/26
HostMin:   192.168.10.65
HostMax:   192.168.10.126
Broadcast: 192.168.10.127
Hosts/Net: 62
```

```text
R1#show ip interface brief
Interface              IP-Address      OK? Method Status                Protocol
GigabitEthernet0/0     192.168.50.1    YES manual up                    up
GigabitEthernet0/1     192.168.50.129  YES manual up                    up
```

> [!TIP]
> Saat ujian, buat tabel alokasi di kertas lebih dulu (network, host usable, broadcast, gateway). Kesalahan hitung di awal akan merambat ke seluruh konfigurasi.

## Kesalahan Umum

- **Lupa mengurangi 2 host:** Subnet /26 hanya 62 host, bukan 64.
- **Mengalokasikan dari yang terkecil lebih dulu pada VLSM:** Menyebabkan blok besar tidak muat atau subnet tumpang tindih.
- **Memberi alamat network atau broadcast ke host:** Contoh `192.168.50.127/25` adalah broadcast, tidak dapat dipakai.
- **Salah mask antar perangkat:** Host `/26` dan gateway `/24` pada segmen yang sama menyebabkan routing tidak konsisten.
- **Memakai gateway di luar subnet:** Gateway harus berada dalam rentang host subnet yang sama.

## Troubleshooting

Jika dua perangkat yang seharusnya satu subnet tidak bisa saling ping:

1. Hitung ulang network address kedua IP dengan mask masing-masing. Keduanya harus sama.
2. Pastikan mask kedua perangkat identik.
3. Pastikan IP tidak sama dengan network atau broadcast address.
4. Cek `ip -br address` atau `show ip interface brief` untuk memastikan IP yang terpasang sesuai rencana.
5. Cek tabel ARP: `ip neigh` atau `show arp`.

## Latihan Praktik

1. Bagi `172.16.0.0/24` menjadi 8 subnet. Tuliskan prefix, jumlah host, serta network dan broadcast tiap subnet.
2. Tentukan network, broadcast, dan rentang host untuk `10.10.10.200/28` dan `192.168.1.150/27`.
3. Rancang VLSM dari `192.168.100.0/24` dengan kebutuhan: 60, 28, 12, dan dua link WAN (masing-masing 2 host).
4. Terapkan hasil nomor 3 pada router Cisco dan satu server Debian, lalu uji dengan ping.

## Checklist Pengetahuan

- [ ] Saya hafal tabel prefix /24 sampai /30 beserta block size dan jumlah host
- [ ] Saya dapat menentukan network, broadcast, dan rentang host dari IP/prefix
- [ ] Saya dapat membagi satu blok menjadi subnet sama besar
- [ ] Saya dapat merancang VLSM dengan mengurutkan kebutuhan dari terbesar
