---
title: Spanning Tree Protocol (STP/RSTP) dan EtherChannel
month: 2027-01
order: 3
difficulty: Menengah
duration: 60 menit
prerequisites: VLAN, trunking 802.1Q, dan Inter-VLAN routing
summary: Memahami pencegahan loop Layer 2 dengan STP/RSTP (root bridge, port role, PortFast, BPDU Guard) dan menggabungkan link fisik dengan EtherChannel LACP/PAgP.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan mengapa loop Layer 2 berbahaya dan bagaimana STP mencegahnya.
- Menentukan root bridge, port role, dan port state, serta mengatur prioritas bridge.
- Mengaktifkan Rapid PVST+, PortFast, dan BPDU Guard.
- Mengonfigurasi EtherChannel dengan LACP dan memverifikasinya.

## Prasyarat

- Materi VLAN dan Trunking 802.1Q.
- Topologi dengan minimal 3 switch yang saling terhubung membentuk segitiga.

## Penjelasan Konsep

Pada jaringan switch dengan link redundan, frame broadcast dapat berputar tanpa henti (**broadcast storm**) dan tabel MAC menjadi tidak stabil. **STP** (IEEE 802.1D) memblokir sebagian link secara logis sehingga topologi menjadi pohon tanpa loop, tetapi link cadangan siap dipakai saat link utama gagal.

### Proses STP

1. Pilih satu **root bridge**: switch dengan **Bridge ID** terkecil (prioritas lalu MAC address). Prioritas bawaan `32768` ditambah VLAN ID.
2. Setiap switch non-root memilih satu **root port** (jalur dengan biaya terkecil ke root).
3. Setiap segmen memilih satu **designated port**.
4. Sisanya menjadi **alternate/blocked port**.

| Kecepatan link | Biaya STP (klasik) |
|---|---|
| 10 Mbps | 100 |
| 100 Mbps | 19 |
| 1 Gbps | 4 |
| 10 Gbps | 2 |

### Varian STP

| Mode | Standar | Konvergensi | Keterangan |
|---|---|---|---|
| PVST+ | 802.1D | 30-50 detik | Bawaan Cisco, satu instance per VLAN |
| Rapid PVST+ | 802.1w | Beberapa detik | Disarankan untuk lomba |
| MST | 802.1s | Cepat | Menggabungkan VLAN ke beberapa instance |

Port role pada RSTP: root, designated, alternate, backup. Port state: discarding, learning, forwarding.

### EtherChannel

**EtherChannel** menggabungkan beberapa link fisik menjadi satu link logis (`Port-channel`). Bandwidth bertambah, redundan, dan STP memperlakukannya sebagai satu link sehingga tidak ada port yang diblokir.

| Protokol | Standar | Mode |
|---|---|---|
| LACP | IEEE 802.3ad | `active`, `passive` |
| PAgP | Cisco | `desirable`, `auto` |
| Statis | - | `on` |

Kombinasi yang membentuk channel: `active-active`, `active-passive`, `desirable-desirable`, `desirable-auto`, dan `on-on`. Kombinasi `passive-passive` atau `auto-auto` tidak akan membentuk channel.

## Contoh Praktis

Tiga switch `SW1`, `SW2`, `SW3` membentuk segitiga. `SW1` harus menjadi root bridge VLAN 10, 20, 30, dan `SW2` menjadi root cadangan. Link `SW1`-`SW2` memakai dua kabel (`Gi0/1` dan `Gi0/2`) yang digabung menjadi `Port-channel1`. Port PC harus langsung forwarding dan terlindung dari switch liar.

```topology
title: STP/RSTP dan EtherChannel (LACP)
subtitle: SW1 sebagai Root Bridge, SW2 sebagai cadangan, dan bundle Po1 antar SW1–SW2
node sw1 [switch] "SW1 (Root)" ip: Priority Primary @ 1,0
node sw2 [switch] "SW2 (Backup)" ip: Priority Secondary @ 0,1
node sw3 [switch] "SW3 (Access)" ip: Edge PortFast @ 2,1
node pc [pc] "PC-Client" ip: BPDU Guard @ 2,2
link sw1 == sw2 "Po1 (Gi0/1-2 LACP)"
link sw1 -- sw3 "Forwarding"
link sw2 -. sw3 "Blocked (Alt)"
link sw3 -- pc "PortFast"
note: STP memblokir satu jalur logis agar tidak terjadi broadcast storm pada topologi segitiga.
```

## Perintah dan Konfigurasi

### 1. Mengaktifkan Rapid PVST+

Lakukan di semua switch:

```text
configure terminal
spanning-tree mode rapid-pvst
end
```

### 2. Menentukan root bridge

Cara otomatis (prioritas diatur ke 24576 atau lebih rendah):

```text
configure terminal
spanning-tree vlan 10,20,30 root primary
end
```

Pada root cadangan:

```text
configure terminal
spanning-tree vlan 10,20,30 root secondary
end
```

Cara manual:

```text
configure terminal
spanning-tree vlan 10 priority 4096
end
```

Prioritas harus kelipatan 4096.

### 3. PortFast dan BPDU Guard

Hanya untuk port yang terhubung ke PC atau server:

```text
configure terminal
interface range FastEthernet0/1 - 12
 spanning-tree portfast
 spanning-tree bpduguard enable
 end
```

Atau aktifkan global untuk semua port access:

```text
configure terminal
spanning-tree portfast default
spanning-tree portfast bpduguard default
end
```

> [!WARNING]
> Jangan aktifkan PortFast pada port yang terhubung ke switch lain. BPDU Guard akan mematikan port (`err-disabled`) jika menerima BPDU. Pulihkan dengan `shutdown` lalu `no shutdown`.

### 4. EtherChannel dengan LACP

Lakukan di kedua sisi (contoh `SW1`, lalu samakan di `SW2`):

```text
configure terminal
interface range GigabitEthernet0/1 - 2
 channel-group 1 mode active
exit
interface Port-channel1
 switchport mode trunk
 switchport trunk native vlan 99
 switchport trunk allowed vlan 10,20,30,99
 end
```

Sisi lawan memakai `mode active` atau `mode passive`.

Untuk PAgP, ganti dengan `channel-protocol pagp` dan mode `desirable` atau `auto`.

> [!IMPORTANT]
> Semua anggota channel harus memiliki konfigurasi identik: kecepatan, duplex, mode switchport, native VLAN, dan allowed VLAN. Konfigurasi yang berbeda membuat port ditangguhkan (`s`).

### 5. Verifikasi

```text
show spanning-tree
show spanning-tree vlan 10
show spanning-tree summary
show spanning-tree root
show etherchannel summary
show interfaces port-channel 1
show interfaces status err-disabled
```

## Output yang Diharapkan

```text
SW1#show spanning-tree vlan 10
VLAN0010
  Spanning tree enabled protocol rstp
  Root ID    Priority    24586
             This bridge is the root

Interface        Role Sts Cost      Prio.Nbr Type
Gi0/1            Desg FWD 4         128.25   P2p
Gi0/2            Desg FWD 4         128.26   P2p
```

```text
SW1#show etherchannel summary
Group  Port-channel  Protocol    Ports
------+-------------+-----------+----------------------------------------------
1      Po1(SU)         LACP      Gi0/1(P)    Gi0/2(P)
```

`SU` berarti Layer 2 dan in use. `P` berarti anggota bundled di port-channel. Huruf `D` (down) atau `s` (suspended) menandakan masalah.

## Kesalahan Umum

- **Root bridge tidak direncanakan:** Switch tua atau berkinerja rendah terpilih sebagai root karena MAC terkecil.
- **Prioritas bukan kelipatan 4096:** Perintah ditolak.
- **Mode tidak kompatibel (`auto-auto`, `passive-passive`):** Channel tidak terbentuk.
- **Konfigurasi anggota channel berbeda:** Port suspended.
- **Mengonfigurasi `Port-channel` tetapi lupa memasukkan interface ke `channel-group`:** Tidak ada bundling.
- **PortFast pada link antar switch:** Risiko loop sementara.
- **Mencampur protokol LACP dan PAgP di dua sisi:** Channel gagal.

## Troubleshooting

Jika terjadi loop atau jaringan lambat:

1. Cari lampu port berkedip cepat dan CPU switch tinggi (`show processes cpu`).
2. `show spanning-tree` untuk memeriksa root bridge dan port yang diblokir.
3. `show mac address-table` jika alamat MAC berpindah-pindah port.

Jika EtherChannel tidak naik:

1. `show etherchannel summary` dan lihat flag port.
2. `show running-config interface Gi0/1` pada kedua sisi dan bandingkan.
3. Pastikan mode kompatibel dan protokol sama.
4. Pastikan kecepatan dan duplex sama.
5. Matikan dan nyalakan kembali anggota dengan `shutdown` lalu `no shutdown` setelah memperbaiki.

## Latihan Praktik

1. Bangun tiga switch segitiga dengan Rapid PVST+. Jadikan `SW1` root primary dan `SW2` root secondary, lalu buktikan dengan `show spanning-tree root`.
2. Putuskan link utama dan amati perpindahan port role.
3. Aktifkan PortFast dan BPDU Guard di port PC, lalu sambungkan switch liar untuk mengamati `err-disabled`.
4. Gabungkan dua link `SW1`-`SW2` dengan LACP sebagai trunk dan buktikan dengan `show etherchannel summary`.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan bagaimana STP memilih root bridge dan port role
- [ ] Saya dapat mengatur root primary dan secondary dengan Rapid PVST+
- [ ] Saya dapat mengaktifkan PortFast dan BPDU Guard dengan aman
- [ ] Saya dapat membentuk EtherChannel LACP dan memverifikasinya
