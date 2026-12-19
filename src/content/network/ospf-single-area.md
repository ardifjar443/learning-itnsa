---
title: Dynamic Routing OSPF Single-Area
month: 2027-02
order: 2
difficulty: Menengah
duration: 55 menit
prerequisites: Static route dan default route, pengalamatan IPv4 dan VLSM
summary: Memahami cara kerja OSPFv2, membentuk adjacency, mengonfigurasi OSPF single-area 0 dengan router-id, passive-interface, default route propagation, serta memverifikasi dan memecahkan masalah neighbor.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan cara kerja OSPF: neighbor, LSA, LSDB, dan algoritma SPF.
- Mengonfigurasi OSPF single-area dengan perintah `network` dan wildcard mask.
- Mengatur router-id, passive-interface, cost, dan propagasi default route.
- Memverifikasi neighbor dan tabel routing, serta memecahkan masalah adjacency.

## Prasyarat

- Materi Static Route dan Default Route.
- Topologi tiga router `R1 - R2 - R3` dengan LAN di `R1` dan `R3`.

## Penjelasan Konsep

**OSPF** (*Open Shortest Path First*) adalah protokol routing **link-state** berstandar terbuka. Setiap router menyebarkan informasi link (LSA), membangun database topologi yang sama (**LSDB**), lalu menghitung jalur terpendek dengan algoritma **SPF (Dijkstra)**.

| Istilah | Keterangan |
|---|---|
| Area 0 | Backbone, semua area lain terhubung ke sini |
| Router ID | Identitas 32-bit router (tampil seperti IPv4) |
| Neighbor | Router di link yang sama dengan parameter cocok |
| Adjacency | Hubungan penuh untuk bertukar LSA (state `FULL`) |
| DR/BDR | Router terpilih pada jaringan multi-access (Ethernet) |
| Cost | Metric OSPF, berdasarkan bandwidth: `100 Mbps / bandwidth` |
| AD | 110 |

Router ID dipilih dengan urutan: (1) perintah `router-id`, (2) IP loopback tertinggi, (3) IP interface aktif tertinggi.

Syarat dua router menjadi neighbor: satu subnet, area ID sama, hello dan dead interval sama (bawaan 10 dan 40 detik pada Ethernet), serta autentikasi yang cocok.

| State | Arti |
|---|---|
| Down / Init | Belum ada atau baru menerima Hello |
| 2-Way | Saling melihat; pada multi-access, non-DR/BDR berhenti di sini |
| ExStart / Exchange / Loading | Pertukaran database |
| Full | Database sinkron |

> [!NOTE]
> Pada link Ethernet, OSPF memilih DR/BDR kecuali interface diatur `ip ospf network point-to-point`. Untuk link antar router berdua, mode point-to-point mempercepat konvergensi.

**Wildcard mask** adalah kebalikan subnet mask: `/26` (255.255.255.192) menjadi `0.0.0.63`, `/30` menjadi `0.0.0.3`.

## Contoh Praktis

Topologi dari materi sebelumnya, semua dalam area 0:

```topology
title: Topologi OSPF Single-Area (Area 0)
subtitle: Seluruh router bertukar rute secara dinamis dalam satu area backbone
zone "OSPF Area 0" 0,0 2,0
node r1 [router] "R1" ip: Area 0 @ 0,0
node r2 [router] "R2" ip: Area 0 @ 1,0
node r3 [router] "R3" ip: Area 0 @ 2,0
node lan1 [switch] "LAN-R1" ip: Segmen 1 @ 0,1
node lan2 [switch] "LAN-R2" ip: Segmen 2 @ 1,1
node lan3 [switch] "LAN-R3" ip: Segmen 3 @ 2,1
link r1 -- r2 "P2P OSPF"
link r2 -- r3 "P2P OSPF"
link r1 -- lan1 "Passive-int"
link r2 -- lan2 "Passive-int"
link r3 -- lan3 "Passive-int"
note: Gunakan passive-interface pada link ke LAN agar paket Hello OSPF tidak dikirim ke client.
```

| Router | Router ID | Jaringan |
|---|---|---|
| R1 | 1.1.1.1 | 192.168.10.0/26, 10.0.12.0/30 |
| R2 | 2.2.2.2 | 10.0.12.0/30, 10.0.23.0/30 |
| R3 | 3.3.3.3 | 10.0.23.0/30, 192.168.20.0/26 |

Static route lama dihapus dan diganti OSPF.

## Perintah dan Konfigurasi

### 1. Menghapus static route (bila ada)

```text
configure terminal
no ip route 192.168.20.0 255.255.255.192 10.0.12.2
no ip route 10.0.23.0 255.255.255.252 10.0.12.2
end
```

### 2. Konfigurasi OSPF

`R1`:

```text
configure terminal
router ospf 1
 router-id 1.1.1.1
 network 192.168.10.0 0.0.0.63 area 0
 network 10.0.12.0 0.0.0.3 area 0
 passive-interface GigabitEthernet0/0
 end
```

`R2`:

```text
configure terminal
router ospf 1
 router-id 2.2.2.2
 network 10.0.12.0 0.0.0.3 area 0
 network 10.0.23.0 0.0.0.3 area 0
 end
```

`R3`:

```text
configure terminal
router ospf 1
 router-id 3.3.3.3
 network 10.0.23.0 0.0.0.3 area 0
 network 192.168.20.0 0.0.0.63 area 0
 passive-interface GigabitEthernet0/0
 end
```

> [!TIP]
> `passive-interface` pada interface LAN menghentikan pengiriman Hello ke arah PC, tetapi jaringan LAN tetap diumumkan. Ini praktik baik untuk keamanan dan efisiensi.

Ubah ID setelah proses berjalan dengan `clear ip ospf process` (konfirmasi `yes`) agar router-id baru dipakai.

### 3. Link point-to-point dan cost (opsional)

```text
configure terminal
interface GigabitEthernet0/1
 ip ospf network point-to-point
 ip ospf cost 10
 end
```

Atur referensi bandwidth agar link Gigabit tidak bernilai cost sama dengan FastEthernet (lakukan konsisten di semua router):

```text
configure terminal
router ospf 1
 auto-cost reference-bandwidth 1000
 end
```

### 4. Menyebarkan default route

Pada router tepi yang memiliki default route statis:

```text
configure terminal
ip route 0.0.0.0 0.0.0.0 10.0.99.2
router ospf 1
 default-information originate
 end
```

### 5. Menyimpan dan verifikasi

```text
copy running-config startup-config
show ip ospf neighbor
show ip route ospf
show ip protocols
show ip ospf interface brief
show ip ospf database
ping 192.168.20.10
```

## Output yang Diharapkan

```text
R1#show ip ospf neighbor
Neighbor ID     Pri   State           Dead Time   Address         Interface
2.2.2.2           1   FULL/BDR        00:00:33    10.0.12.2       GigabitEthernet0/1
```

```text
R1#show ip route ospf
      10.0.0.0/8 is variably subnetted, 3 subnets, 2 masks
O        10.0.23.0/30 [110/2] via 10.0.12.2, 00:02:10, GigabitEthernet0/1
O     192.168.20.0/26 [110/3] via 10.0.12.2, 00:01:45, GigabitEthernet0/1
```

Kode `O` menandakan rute dipelajari dari OSPF, dengan AD 110 dan metric berupa cost total.

## Kesalahan Umum

- **Wildcard mask salah:** Memakai subnet mask pada perintah `network`, sehingga interface tidak ikut OSPF.
- **Area berbeda di kedua sisi link:** Neighbor tidak terbentuk.
- **Hello atau dead interval tidak cocok:** Neighbor tidak terbentuk atau putus-putus.
- **Router ID kembar:** Database kacau; periksa dengan `show ip ospf`.
- **Lupa passive-interface:** Hello dikirim ke LAN pengguna.
- **Interface `shutdown` atau subnet tidak sama:** Adjacency gagal.
- **Reference bandwidth berbeda antar router:** Pemilihan jalur tidak konsisten.
- **Static route lama tetap ada:** AD 1 mengalahkan OSPF (AD 110) sehingga OSPF seolah tidak bekerja.

## Troubleshooting

Jika neighbor tidak terbentuk:

1. `show ip ospf interface brief`: pastikan interface ikut OSPF, area benar, dan state tidak `DOWN`.
2. `show ip ospf neighbor`: jika kosong, periksa konektivitas link dengan `ping`.
3. `show ip ospf interface GigabitEthernet0/1`: bandingkan Hello/Dead interval dan area kedua sisi.
4. `show ip protocols`: periksa router-id dan jaringan yang diumumkan.
5. Jika state macet di `2-Way`, itu normal untuk non-DR/BDR pada jaringan multi-access; jika macet di `ExStart`, curigai MTU tidak sama.
6. `debug ip ospf adj` hanya untuk keadaan darurat; matikan dengan `undebug all`.

Jika neighbor `FULL` tetapi rute tidak muncul, periksa perintah `network` pada router asal dan cek `show ip ospf database`.

## Latihan Praktik

1. Ganti seluruh static route pada topologi tiga router dengan OSPF area 0 dan buktikan ping antar LAN.
2. Atur router-id manual dan passive-interface pada LAN, lalu buktikan dengan `show ip protocols`.
3. Tambahkan jalur kedua dan ubah `ip ospf cost` untuk memaksa lalu lintas lewat jalur tertentu.
4. Sebarkan default route dari `R1` dengan `default-information originate` dan periksa kode `O*E2` di router lain.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan syarat dua router menjadi OSPF neighbor
- [ ] Saya dapat menulis perintah network dengan wildcard mask yang benar
- [ ] Saya dapat mengatur router-id, passive-interface, dan cost
- [ ] Saya dapat memecahkan masalah neighbor yang tidak mencapai state FULL
