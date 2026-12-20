---
title: HSRP Versi 1 dan Versi 2 dengan Preempt dan Interface Tracking
month: 2027-03
order: 6
difficulty: Menengah
duration: 50 menit
prerequisites: Inter-VLAN routing, HSRP dasar, OSPF single-area, dan link WAN serial
summary: Membedakan HSRP versi 1 dan versi 2 pada satu topologi (nomor grup, virtual MAC, multicast), mengatur virtual IP, priority, preempt, dan tracking interface agar router cadangan mengambil alih saat uplink gagal, serta memverifikasi failover.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan perbedaan HSRP versi 1 dan versi 2 serta konsekuensinya pada nomor grup dan kompatibilitas.
- Mengonfigurasi HSRP versi 1 untuk satu VLAN dan versi 2 untuk VLAN lain pada router yang sama.
- Mengatur priority, preempt, dan tracking sehingga router cadangan menjadi Active saat interface yang dipantau gagal.
- Mengarahkan host agar memakai virtual IP sebagai default gateway.
- Memverifikasi peran Active/Standby dan menguji failover.

## Prasyarat

- Materi Redundansi Default Gateway dengan HSRP.
- Materi Inter-VLAN Routing (subinterface) dan OSPF Single-Area.
- Materi PAT dengan ACL Bernama (agar jalur keluar tersedia saat failover).

## Penjelasan Konsep

HSRP dapat berjalan pada **versi 1** (bawaan) atau **versi 2**. Versi dipilih **per interface**, sehingga VLAN yang berbeda boleh memakai versi berbeda pada router yang sama. Dua router pada satu grup harus memakai versi yang sama.

| Aspek | Versi 1 | Versi 2 |
|---|---|---|
| Nomor grup | 0-255 | 0-4095 |
| Multicast | `224.0.0.2` | `224.0.0.102` |
| Virtual MAC | `0000.0C07.ACxx` | `0000.0C9F.Fxxx` |
| IPv6 | Tidak | Ya |
| Perintah | bawaan | `standby version 2` pada interface |

> [!WARNING]
> Nomor grup di atas 255 hanya valid pada versi 2. Jika soal menetapkan grup `104` untuk VLAN 10 tanpa menyebut versi, grup itu valid pada versi 1 (batas 255). Grup besar seperti `1040` memaksa versi 2.

Komponen yang selalu diminta soal failover:

| Komponen | Fungsi |
|---|---|
| `priority` | Router bernilai tertinggi menjadi Active (bawaan 100) |
| `preempt` | Router berprioritas lebih tinggi merebut kembali peran Active |
| `track` | Menurunkan priority bila interface yang dipantau mati |

Skenario soal: R3 harus Active, dan bila `Gi0/1` pada R3 gagal, R2 menjadi Active. Ada dua cara yang sah:

1. **Tracking ke interface sendiri**: pantau interface uplink. Saat mati, priority R3 turun di bawah R2.
2. **Priority statis**: R3 lebih tinggi daripada R2 sehingga jika subinterface R3 mati, hello berhenti dan R2 otomatis mengambil alih.

Jika interface fisik `Gi0/1` mati, seluruh subinterface (`Gi0/1.10`, `Gi0/1.20`) ikut mati, sehingga router tidak lagi mengirim hello dan lawannya menjadi Active walau tanpa tracking. Tracking tetap dipakai bila yang gagal adalah **jalur lain** (misalnya serial ke ISP) namun interface LAN masih hidup.

## Contoh Praktis

`R3` dan `R2` menjadi gateway VLAN 10 (HSRP versi 1, grup 104) dan VLAN 20 (HSRP versi 2, grup 20). Keduanya terhubung ke switch distribusi lewat trunk `Gi0/1`.

```topology
title: Topologi HSRP Versi 1 dan Versi 2
subtitle: R3 Active untuk VLAN 10 dan 20, R2 Standby
zone "VLAN 10 Â· HSRP v1 Â· Grup 104" 0,1 0,2
zone "VLAN 20 Â· HSRP v2 Â· Grup 20" 2,1 2,2
node r3 [router] "R3" ip: 192.168.10.253/24 @ 0,0
node r2 [router] "R2" ip: 192.168.10.252/24 @ 2,0
node sw [switch] "SW1" @ 1,1
node srv [server] "HQ-SRV" ip: 192.168.10.1/24 @ 0,2
node cli [pc] "HQ-CLI" ip: DHCP @ 2,2
link r3 -- sw "Gi0/1 Â· Trunk"
link r2 -- sw "Gi0/1 Â· Trunk"
link sw -- srv "VLAN 10"
link sw -- cli "VLAN 20"
note: VIP VLAN 10 192.168.10.254, VIP VLAN 20 192.168.20.254.
```

| VLAN | Versi | Grup | Virtual IP | `R3` | `R2` | Active |
|---|---|---|---|---|---|---|
| 10 | 1 | 104 | `192.168.10.254` | `.253` (priority 110) | `.252` (priority 100) | `R3` |
| 20 | 2 | 20 | `192.168.20.254` | `.253` (priority 110) | `.252` (priority 100) | `R3` |

## Perintah dan Konfigurasi

### 1. Konfigurasi pada `R3`

```text
configure terminal
interface GigabitEthernet0/1.10
 encapsulation dot1Q 10
 ip address 192.168.10.253 255.255.255.0
 standby 104 ip 192.168.10.254
 standby 104 priority 110
 standby 104 preempt
 exit
interface GigabitEthernet0/1.20
 encapsulation dot1Q 20
 ip address 192.168.20.253 255.255.255.0
 standby version 2
 standby 20 ip 192.168.20.254
 standby 20 priority 110
 standby 20 preempt
 end
```

Perhatikan: `standby version 2` hanya dipasang pada subinterface VLAN 20. Subinterface VLAN 10 tetap memakai versi 1.

### 2. Konfigurasi pada `R2`

```text
configure terminal
interface GigabitEthernet0/1.10
 encapsulation dot1Q 10
 ip address 192.168.10.252 255.255.255.0
 standby 104 ip 192.168.10.254
 standby 104 priority 100
 standby 104 preempt
 exit
interface GigabitEthernet0/1.20
 encapsulation dot1Q 20
 ip address 192.168.20.252 255.255.255.0
 standby version 2
 standby 20 ip 192.168.20.254
 standby 20 priority 100
 standby 20 preempt
 end
```

### 3. Tracking jalur lain (opsional)

Jika uplink serial R3 ke ISP mati padahal LAN hidup, turunkan priority agar R2 mengambil alih:

```text
configure terminal
interface GigabitEthernet0/1.10
 standby 104 track Serial0/0/0 20
interface GigabitEthernet0/1.20
 standby 20 track Serial0/0/0 20
 end
```

Saat `Serial0/0/0` mati, priority R3 turun 20 (110 menjadi 90) sehingga lebih rendah dari R2 (100) dan R2 menjadi Active. Tracking hanya efektif bila `preempt` aktif.

### 4. Pengaturan host

| Host | Gateway |
|---|---|
| `HQ-SRV` (`192.168.10.1/24`) | `192.168.10.254` |
| `HQ-CLI` (DHCP) | `192.168.20.254` (dibagikan oleh DHCP pool VLAN 20) |

Pada DHCP pool router, perintah `default-router 192.168.20.254` menetapkan VIP sebagai gateway client.

### 5. Verifikasi dan uji failover

```text
show standby brief
show standby GigabitEthernet0/1.10
show standby GigabitEthernet0/1.20
show running-config | section standby
```

Uji dari `HQ-CLI`:

```text
ping -t 192.168.20.254
```

Matikan `Gi0/1` pada `R3` (`shutdown`) dan amati ping beralih melalui `R2`. Aktifkan kembali dan amati `R3` merebut kembali peran Active karena `preempt`.

## Output yang Diharapkan

```text
R3#show standby brief
                     P indicates configured to preempt.
Interface   Grp  Pri P State   Active          Standby         Virtual IP
Gi0/1.10    104  110 P Active  local           192.168.10.252  192.168.10.254
Gi0/1.20    20   110 P Active  local           192.168.20.252  192.168.20.254
```

```text
R2#show standby brief
Interface   Grp  Pri P State   Active          Standby         Virtual IP
Gi0/1.10    104  100 P Standby 192.168.10.253  local           192.168.10.254
Gi0/1.20    20   100 P Standby 192.168.20.253  local           192.168.20.254
```

Setelah `Gi0/1` pada `R3` dimatikan, `R2` menampilkan `Active` untuk kedua grup.

## Kesalahan Umum

- **`standby version 2` hanya di satu router:** Dua router pada grup yang sama sama-sama Active.
- **Versi dipasang pada interface yang salah:** VLAN 10 ikut berubah ke versi 2 sehingga tidak cocok dengan router lawan.
- **Grup di atas 255 pada versi 1:** Perintah ditolak.
- **Lupa `preempt`:** R3 tidak merebut kembali peran Active setelah pulih.
- **Selisih priority tracking terlalu kecil:** Priority turun tetapi tetap lebih tinggi dari lawan.
- **Host memakai IP router asli sebagai gateway:** Failover tidak terasa oleh host.
- **Virtual IP berbeda antar router:** Grup tidak terbentuk.
- **Subinterface belum `up` atau VLAN tidak ada pada trunk:** Status HSRP tetap `Init`.

## Troubleshooting

Jika failover tidak berjalan sesuai soal:

1. `show standby brief` pada kedua router. Dua Active berarti hello tidak saling sampai atau versi berbeda.
2. `show standby <interface>` untuk membaca versi, grup, dan timer.
3. `show ip interface brief` untuk memastikan subinterface `up/up`.
4. `show interfaces trunk` pada switch untuk memastikan VLAN diteruskan.
5. Periksa priority setelah interface yang dilacak mati dengan `show standby`.
6. `debug standby events` sebentar, lalu `undebug all`.

## Latihan Praktik

1. Konfigurasikan HSRP versi 1 grup `104` untuk VLAN 10 dan versi 2 grup `20` untuk VLAN 20, dengan R3 Active.
2. Matikan `Gi0/1` pada R3 dan buktikan R2 menjadi Active untuk kedua VLAN.
3. Hidupkan kembali dan buktikan R3 kembali Active berkat `preempt`.
4. Tambahkan tracking ke interface serial dan buktikan priority turun saat serial dimatikan.
5. Arahkan `HQ-SRV` ke `192.168.10.254` dan `HQ-CLI` ke VIP VLAN 20 lewat DHCP, lalu buktikan ping.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan perbedaan HSRP versi 1 dan 2
- [ ] Saya dapat memasang versi berbeda pada VLAN berbeda di router yang sama
- [ ] Saya dapat mengatur priority, preempt, dan tracking
- [ ] Saya dapat mengarahkan host ke virtual IP
- [ ] Saya dapat menguji dan memverifikasi failover
