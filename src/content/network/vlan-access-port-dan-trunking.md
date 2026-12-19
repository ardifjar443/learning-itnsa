---
title: VLAN, Access Port, dan Trunking 802.1Q
month: 2027-01
order: 1
difficulty: Menengah
duration: 50 menit
prerequisites: Dasar Cisco IOS CLI, subnetting dan VLSM, cara kerja switch Layer 2
summary: Memahami konsep VLAN, membuat VLAN dan access port, mengatur trunk 802.1Q antar switch dengan native VLAN, serta memverifikasi dan memecahkan masalah VLAN.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan fungsi VLAN dan manfaat segmentasi Layer 2.
- Membuat VLAN, memberi nama, dan menetapkan access port.
- Mengonfigurasi trunk 802.1Q antar switch dan mengatur allowed VLAN serta native VLAN.
- Memverifikasi dan memecahkan masalah VLAN dan trunk.

## Prasyarat

- Materi Dasar Cisco IOS CLI dan Pengalamatan IPv4 serta VLSM.
- Simulator dengan minimal 2 switch dan 4 PC.

## Penjelasan Konsep

**VLAN** (*Virtual LAN*) membagi satu switch fisik menjadi beberapa domain broadcast logis. Perangkat di VLAN berbeda tidak dapat berkomunikasi langsung di Layer 2; diperlukan perangkat Layer 3 (lihat materi Inter-VLAN Routing).

Manfaat VLAN: mengurangi broadcast, meningkatkan keamanan, dan memudahkan pengelolaan berdasarkan fungsi (bukan lokasi fisik).

| Jenis port | Fungsi | Tag VLAN |
|---|---|---|
| Access | Terhubung ke PC atau server, satu VLAN | Tanpa tag |
| Trunk | Terhubung antar switch atau ke router, membawa banyak VLAN | Tag 802.1Q |

**802.1Q** menyisipkan 4 byte tag ke frame Ethernet yang berisi VLAN ID (1-4094). Frame dari **native VLAN** dikirim tanpa tag (bawaan VLAN 1).

| Rentang VLAN | Keterangan |
|---|---|
| 1 | Default, tidak dapat dihapus |
| 2-1001 | Normal range |
| 1002-1005 | Cadangan (FDDI/Token Ring) |
| 1006-4094 | Extended range |

> [!NOTE]
> Praktik baik: pindahkan semua port yang tidak dipakai ke VLAN khusus dan matikan (`shutdown`), serta ubah native VLAN ke VLAN yang tidak dipakai pengguna.

## Contoh Praktis

Dua switch `SW1` dan `SW2` terhubung lewat port trunk `Gi0/1`. Rencana VLAN:

```topology
title: Topologi Multi-VLAN dan Trunk 802.1Q
subtitle: Dua switch terhubung melalui satu link trunk untuk membawa trafik semua VLAN
node sw1 [switch] "SW1" ip: Mgmt VLAN 99 @ 0,0
node sw2 [switch] "SW2" ip: Mgmt VLAN 99 @ 2,0
node g1 [pc] "PC-GURU1" ip: VLAN 10 @ 0,1
node s1 [pc] "PC-SISWA1" ip: VLAN 20 @ 1,1
node srv [linux] "Server" ip: VLAN 30 @ 2,1
link sw1 == sw2 "Gi0/1 ↔ Gi0/1 (802.1Q Trunk)"
link sw1 -- g1 "Access VLAN 10"
link sw1 -- s1 "Access VLAN 20"
link sw2 -- srv "Access VLAN 30"
note: Link trunk (garis ganda) membawa seluruh tag VLAN yang diizinkan antar switch.
```

| VLAN | Nama | Subnet | Port |
|---|---|---|---|
| 10 | GURU | 192.168.10.0/26 | Fa0/1 - Fa0/5 |
| 20 | SISWA | 192.168.10.64/26 | Fa0/6 - Fa0/10 |
| 30 | SERVER | 192.168.10.128/26 | Fa0/11 - Fa0/12 |
| 99 | NATIVE | - | Native VLAN trunk |

PC di VLAN yang sama pada switch berbeda harus saling ping, sedangkan antar VLAN belum bisa sebelum ada routing.

## Perintah dan Konfigurasi

### 1. Membuat VLAN

```text
enable
configure terminal
vlan 10
 name GURU
vlan 20
 name SISWA
vlan 30
 name SERVER
vlan 99
 name NATIVE
 exit
```

### 2. Access port

```text
interface range FastEthernet0/1 - 5
 switchport mode access
 switchport access vlan 10
interface range FastEthernet0/6 - 10
 switchport mode access
 switchport access vlan 20
interface range FastEthernet0/11 - 12
 switchport mode access
 switchport access vlan 30
 end
```

### 3. Trunk 802.1Q

Lakukan di kedua switch:

```text
configure terminal
interface GigabitEthernet0/1
 switchport mode trunk
 switchport trunk native vlan 99
 switchport trunk allowed vlan 10,20,30,99
 end
```

Pada switch Layer 3 atau model yang mendukung beberapa enkapsulasi, tambahkan `switchport trunk encapsulation dot1q` sebelum `switchport mode trunk`.

### 4. Menonaktifkan DTP dan mengamankan port kosong

```text
configure terminal
interface GigabitEthernet0/1
 switchport nonegotiate
interface range FastEthernet0/13 - 24
 switchport mode access
 switchport access vlan 999
 shutdown
 end
```

> [!WARNING]
> Kedua ujung trunk harus memakai native VLAN yang sama. Jika berbeda, muncul pesan `CDP native VLAN mismatch` dan trafik dapat bocor antar VLAN.

### 5. Menyimpan dan verifikasi

```text
copy running-config startup-config
show vlan brief
show interfaces trunk
show interfaces GigabitEthernet0/1 switchport
show mac address-table
```

### 6. Mengatur IP manajemen switch

```text
configure terminal
interface vlan 30
 ip address 192.168.10.130 255.255.255.192
 no shutdown
exit
ip default-gateway 192.168.10.129
end
```

## Output yang Diharapkan

```text
SW1#show vlan brief
VLAN Name                             Status    Ports
---- -------------------------------- --------- -------------------------------
1    default                          active    Fa0/13, Fa0/14, Fa0/15 ...
10   GURU                             active    Fa0/1, Fa0/2, Fa0/3, Fa0/4, Fa0/5
20   SISWA                            active    Fa0/6, Fa0/7, Fa0/8, Fa0/9, Fa0/10
30   SERVER                           active    Fa0/11, Fa0/12
99   NATIVE                           active
```

```text
SW1#show interfaces trunk
Port        Mode         Encapsulation  Status        Native vlan
Gi0/1       on           802.1q         trunking      99

Port        Vlans allowed on trunk
Gi0/1       10,20,30,99
```

## Kesalahan Umum

- **VLAN belum dibuat sebelum dipasang ke port:** Pada beberapa perangkat, VLAN dibuat otomatis tetapi tanpa nama; periksa dengan `show vlan brief`.
- **Mengatur trunk hanya di satu sisi:** Link tidak membawa VLAN, PC antar switch tidak bisa saling ping.
- **Allowed VLAN tidak mencakup VLAN yang dipakai:** Trafik VLAN tersebut tidak melewati trunk.
- **Native VLAN berbeda di dua ujung:** Peringatan mismatch dan kebocoran VLAN.
- **Lupa `copy running-config startup-config`:** Konfigurasi hilang setelah reload.
- **Port PC dibiarkan mode dynamic:** Berisiko menjadi trunk tak sengaja. Tetapkan `switchport mode access`.
- **Menambah VLAN ke allowed list dengan `allowed vlan 40`:** Perintah ini **mengganti** daftar. Gunakan `allowed vlan add 40`.

## Troubleshooting

Jika PC di VLAN yang sama tidak dapat saling ping:

1. `show vlan brief` pada kedua switch: pastikan port berada di VLAN yang benar.
2. `show interfaces trunk`: pastikan trunk aktif dan VLAN termasuk allowed dan tidak ter-prune.
3. Pastikan IP dan mask PC satu subnet.
4. `show mac address-table vlan 10` untuk melihat apakah MAC PC terpelajari.
5. `show interfaces status` untuk mencari port `err-disabled` atau `notconnect`.
6. Cek native VLAN dan `show cdp neighbors` bila ada pesan mismatch.

## Latihan Praktik

1. Bangun topologi 2 switch dengan VLAN 10, 20, dan 30, lalu pasang PC pada masing-masing VLAN di kedua switch.
2. Konfigurasikan trunk dengan native VLAN 99 dan allowed VLAN terbatas, buktikan dengan `show interfaces trunk`.
3. Buktikan PC satu VLAN beda switch saling ping, sedangkan antar VLAN gagal.
4. Pindahkan semua port tidak terpakai ke VLAN 999 dan matikan, lalu tunjukkan hasilnya di `show interfaces status`.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan fungsi VLAN dan perbedaan access serta trunk
- [ ] Saya dapat membuat VLAN dan menetapkan access port
- [ ] Saya dapat mengonfigurasi trunk 802.1Q dengan native dan allowed VLAN
- [ ] Saya dapat memverifikasi dan memecahkan masalah VLAN
