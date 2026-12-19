---
title: Static Route dan Default Route
month: 2027-02
order: 1
difficulty: Menengah
duration: 45 menit
prerequisites: Pengalamatan IPv4 dan VLSM, dasar Cisco IOS CLI, Inter-VLAN routing
summary: Memahami tabel routing, membuat static route, default route, dan floating static route pada router Cisco, serta menghubungkan server Debian ke jaringan multi-router.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Membaca tabel routing dan menjelaskan kode rute (C, L, S, O).
- Mengonfigurasi static route dengan next-hop atau exit interface.
- Mengonfigurasi default route dan floating static route sebagai jalur cadangan.
- Memverifikasi dan memecahkan masalah routing statis.

## Prasyarat

- Materi Pengalamatan IPv4, Subnetting, dan VLSM.
- Materi Inter-VLAN Routing.
- Topologi dengan minimal 3 router yang dihubungkan link point-to-point.

## Penjelasan Konsep

Router meneruskan paket berdasarkan **tabel routing**. Router otomatis mengenal jaringan yang terhubung langsung (kode `C` dan `L`). Jaringan lain harus dipelajari lewat **static route** (ditulis manual) atau **dynamic routing** (misalnya OSPF).

| Jenis rute | Kode | Keterangan |
|---|---|---|
| Connected | `C` | Jaringan pada interface yang aktif |
| Local | `L` | IP interface router sendiri (/32) |
| Static | `S` | Ditulis administrator |
| Default static | `S*` | Rute ke `0.0.0.0/0` |
| OSPF | `O` | Dipelajari dari OSPF |

Router memilih rute berdasarkan urutan: **prefix terpanjang** (longest match), lalu **administrative distance (AD)** terkecil, lalu metric.

| Sumber rute | AD |
|---|---|
| Connected | 0 |
| Static | 1 |
| EIGRP | 90 |
| OSPF | 110 |
| RIP | 120 |

**Floating static route** adalah static route dengan AD lebih besar (misalnya 200) sehingga hanya dipakai saat rute utama hilang.

## Contoh Praktis

Tiga router berurutan `R1 - R2 - R3`:

```topology
title: Static Route & Default Route Antar Tiga Router
subtitle: R1 dan R3 memakai default route ke arah R2, sedangkan R2 menyimpan rute spesifik ke tiap LAN
node r1 [router] "R1" ip: Default → R2 @ 0,0
node r2 [router] "R2 (Core)" ip: Static ke R1 & R3 @ 1,0
node r3 [router] "R3" ip: Default → R2 @ 2,0
node lan1 [switch] "LAN-R1" @ 0,1
node lan3 [switch] "LAN-R3" @ 2,1
link r1 -- r2 "P2P Link 1"
link r2 -- r3 "P2P Link 2"
link r1 -- lan1 "Jaringan Lokal"
link r3 -- lan3 "Jaringan Lokal"
note: Ingat bahwa routing bersifat dua arah: paket balik dari tujuan ke sumber juga harus memiliki rute di tabel routing.
```

| Link | Subnet | Sisi kiri | Sisi kanan |
|---|---|---|---|
| R1-R2 | 10.0.12.0/30 | R1 `.1` | R2 `.2` |
| R2-R3 | 10.0.23.0/30 | R2 `.1` | R3 `.2` |

| LAN | Subnet | Gateway |
|---|---|---|
| LAN-A (di R1) | 192.168.10.0/26 | 192.168.10.1 |
| LAN-B (di R3) | 192.168.20.0/26 | 192.168.20.1 |

Tujuan: host di LAN-A dan LAN-B saling ping. R2 tidak memiliki LAN sendiri.

## Perintah dan Konfigurasi

### 1. Static route

Pada `R1` (menuju LAN-B dan link R2-R3 lewat R2):

```text
configure terminal
ip route 192.168.20.0 255.255.255.192 10.0.12.2
ip route 10.0.23.0 255.255.255.252 10.0.12.2
end
```

Pada `R2` (menuju kedua LAN):

```text
configure terminal
ip route 192.168.10.0 255.255.255.192 10.0.12.1
ip route 192.168.20.0 255.255.255.192 10.0.23.2
end
```

Pada `R3`:

```text
configure terminal
ip route 192.168.10.0 255.255.255.192 10.0.23.1
ip route 10.0.12.0 255.255.255.252 10.0.23.1
end
```

> [!NOTE]
> Pada link Ethernet, gunakan **next-hop IP** (atau next-hop bersama exit interface). Static route yang hanya memakai exit interface pada Ethernet memicu ARP untuk setiap tujuan dan tidak disarankan.

### 2. Default route

Untuk router tepi yang hanya punya satu jalan keluar (misalnya `R1` mengarah ke `R2`):

```text
configure terminal
ip route 0.0.0.0 0.0.0.0 10.0.12.2
end
```

### 3. Floating static route

Contoh `R1` memiliki jalur cadangan lewat link lain `10.0.13.2`:

```text
configure terminal
ip route 192.168.20.0 255.255.255.192 10.0.12.2
ip route 192.168.20.0 255.255.255.192 10.0.13.2 200
end
```

Rute dengan AD 200 baru masuk tabel routing saat rute AD 1 hilang.

### 4. Menyimpan dan verifikasi

```text
copy running-config startup-config
show ip route
show ip route static
show ip route 192.168.20.0
show running-config | include ip route
ping 192.168.20.10
traceroute 192.168.20.10
```

### 5. Server Debian pada jaringan routing

Server di LAN-A memakai gateway router:

```text
auto ens33
iface ens33 inet static
    address 192.168.10.10/26
    gateway 192.168.10.1
```

Rute tambahan di Linux (sementara dan permanen):

```bash
ip route add 192.168.20.0/26 via 192.168.10.1
ip route
```

Baris permanen di `/etc/network/interfaces` di bawah interface terkait:

```text
    up ip route add 192.168.20.0/26 via 192.168.10.1
```

## Output yang Diharapkan

```text
R1#show ip route
Gateway of last resort is not set

      10.0.0.0/8 is variably subnetted, 3 subnets, 2 masks
C        10.0.12.0/30 is directly connected, GigabitEthernet0/1
L        10.0.12.1/32 is directly connected, GigabitEthernet0/1
S        10.0.23.0/30 [1/0] via 10.0.12.2
      192.168.10.0/26 is subnetted, 1 subnets
C        192.168.10.0 is directly connected, GigabitEthernet0/0
S     192.168.20.0/26 [1/0] via 10.0.12.2
```

```text
$ traceroute 192.168.20.10
 1  192.168.10.1
 2  10.0.12.2
 3  10.0.23.2
 4  192.168.20.10
```

## Kesalahan Umum

- **Rute hanya satu arah:** Ping terkirim tetapi balasan tidak kembali karena router tujuan tidak punya rute kembali.
- **Salah next-hop atau mask:** Rute muncul tetapi paket tidak sampai.
- **Next-hop tidak terjangkau:** Rute tidak masuk tabel routing.
- **Lupa rute ke link point-to-point jauh:** Ping ke interface router jauh gagal.
- **Default route di tempat yang salah:** Terjadi routing loop.
- **Lupa menyimpan konfigurasi:** Rute hilang setelah reload.
- **Server tidak memiliki gateway atau gateway salah:** Server hanya dapat berkomunikasi di segmennya.

## Troubleshooting

Jika dua LAN tidak dapat saling ping:

1. Ping gateway lokal, lalu next-hop, lalu tujuan secara bertahap.
2. `show ip route` pada tiap router di jalur, pastikan ada rute ke kedua arah.
3. `traceroute` untuk melihat hop terakhir yang merespons.
4. `show ip interface brief` untuk memastikan interface `up/up`.
5. Periksa gateway default pada host.
6. Ingat: setiap router di jalur harus tahu cara menuju tujuan **dan** cara kembali ke sumber.

## Latihan Praktik

1. Bangun topologi tiga router dan konfigurasikan static route agar LAN-A dan LAN-B saling ping.
2. Ganti seluruh rute di `R1` dengan satu default route menuju `R2` dan buktikan konektivitas tetap berjalan.
3. Tambahkan jalur cadangan dengan floating static route, putuskan link utama, dan amati perubahan tabel routing.
4. Tambahkan server Debian di LAN-A dan buktikan server dapat diakses dari LAN-B.

## Checklist Pengetahuan

- [ ] Saya dapat membaca tabel routing dan arti kode rute
- [ ] Saya dapat membuat static route dan default route dengan next-hop
- [ ] Saya dapat membuat floating static route dengan AD lebih besar
- [ ] Saya dapat memecahkan masalah routing satu arah
