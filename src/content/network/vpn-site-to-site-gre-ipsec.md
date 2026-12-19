---
title: VPN Site-to-Site dengan GRE dan IPsec
month: 2027-03
order: 4
difficulty: Menengah
duration: 70 menit
prerequisites: Static/default route, OSPF single-area, NAT/PAT, dan ACL
summary: Menghubungkan dua situs lewat jaringan publik dengan tunnel GRE yang diamankan IPsec (ISAKMP policy, transform set, crypto map atau tunnel protection), routing melalui tunnel, serta verifikasi dan troubleshooting.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan fungsi VPN site-to-site dan perbedaan GRE, IPsec, dan GRE over IPsec.
- Mengonfigurasi tunnel GRE antara dua router.
- Mengamankan tunnel GRE dengan IPsec (IKEv1, transform set, dan IPsec profile).
- Merutekan jaringan kedua situs melalui tunnel dengan routing statis atau OSPF.
- Memverifikasi tunnel dan memperbaiki kesalahan umum.

## Prasyarat

- Materi Static dan Default Route serta OSPF Single-Area.
- Materi NAT, Statis, Dinamis, dan PAT.
- Router Cisco dengan image yang mendukung fitur keamanan (`securityk9`) pada simulator.

## Penjelasan Konsep

**VPN site-to-site** menghubungkan dua jaringan internal yang berjauhan lewat jaringan publik seolah-olah berada pada satu jaringan privat. Dua teknologi yang sering digabung:

| Teknologi | Kelebihan | Keterbatasan |
|---|---|---|
| GRE | Dapat membawa multicast sehingga mendukung routing dinamis (OSPF) | Tidak terenkripsi |
| IPsec | Enkripsi, autentikasi, dan integritas data | Pada mode dasar hanya membawa unicast IP |
| GRE over IPsec | Routing dinamis dan data terenkripsi | Konfigurasi lebih panjang dan overhead lebih besar |

IPsec dengan IKEv1 bekerja dua fase:

| Fase | Tujuan | Komponen konfigurasi |
|---|---|---|
| Fase 1 (ISAKMP) | Membangun kanal aman antar router dan autentikasi | `crypto isakmp policy`, pre-shared key |
| Fase 2 (IPsec) | Mengamankan data yang melewati tunnel | `crypto ipsec transform-set`, `crypto ipsec profile` |

Parameter fase 1 harus **identik** di kedua router: enkripsi, hash, autentikasi, grup Diffie-Hellman, dan pre-shared key.

> [!WARNING]
> Jika router dipasangi ACL atau NAT di interface sisi ISP, izinkan protokol GRE (IP protocol 47), ISAKMP (UDP 500), dan ESP (IP protocol 50). Tanpa izin ini, tunnel tidak akan terbentuk.

## Contoh Praktis

Kantor pusat (`R1`) dan kantor cabang (`R3`) terhubung melalui router ISP (`ISP`).

```topology
title: VPN Site-to-Site (GRE over IPsec)
subtitle: Tunnel terenkripsi menghubungkan LAN Kantor Pusat dan Kantor Cabang melewati jaringan publik
node isp [cloud] "ISP / Internet" @ 1,0
node r1 [router] "R1 (Pusat)" ip: Tunnel0 + IPsec @ 0,1
node r3 [router] "R3 (Cabang)" ip: Tunnel0 + IPsec @ 2,1
node lan1 [switch] "LAN Pusat" @ 0,2
node lan3 [switch] "LAN Cabang" @ 2,2
link r1 -- isp "WAN Pusat"
link r3 -- isp "WAN Cabang"
link r1 -. r3 "GRE / IPsec Tunnel"
link r1 -- lan1 "Privat Pusat"
link r3 -- lan3 "Privat Cabang"
note: Garis putus-putus menggambarkan tunnel logis terenkripsi yang berjalan di atas jaringan ISP publik.
```

| Perangkat | Interface | IP Address | Keterangan |
|---|---|---|---|
| `R1` | `Gi0/2` | `203.0.113.2/30` | Sisi ISP pusat |
| `R1` | `Gi0/1` | `192.168.30.1/24` | LAN pusat (server) |
| `R3` | `Gi0/2` | `198.51.100.2/30` | Sisi ISP cabang |
| `R3` | `Gi0/1` | `192.168.50.1/24` | LAN cabang |
| `R1` | `Tunnel0` | `10.255.255.1/30` | Ujung tunnel pusat |
| `R3` | `Tunnel0` | `10.255.255.2/30` | Ujung tunnel cabang |

Router `ISP` sudah merutekan antara `203.0.113.0/30` dan `198.51.100.0/30`, sehingga `203.0.113.2` dan `198.51.100.2` dapat saling diping. Kebutuhan: PC cabang (`192.168.50.10`) dapat mengakses `srv1` (`192.168.30.10`) lewat tunnel terenkripsi, tanpa melewati NAT.

## Perintah dan Konfigurasi

### 1. Memastikan konektivitas sisi publik

```text
R1#ping 198.51.100.2 source 203.0.113.2
R3#ping 203.0.113.2 source 198.51.100.2
```

Jangan lanjut sebelum kedua ping berhasil. GRE dan IPsec bergantung pada konektivitas ini.

### 2. Tunnel GRE pada `R1`

```text
configure terminal
interface Tunnel0
 ip address 10.255.255.1 255.255.255.252
 tunnel source GigabitEthernet0/2
 tunnel destination 198.51.100.2
 tunnel mode gre ip
 no shutdown
 end
```

### 3. Tunnel GRE pada `R3`

```text
configure terminal
interface Tunnel0
 ip address 10.255.255.2 255.255.255.252
 tunnel source GigabitEthernet0/2
 tunnel destination 203.0.113.2
 tunnel mode gre ip
 no shutdown
 end
```

Uji sebelum IPsec:

```text
R1#ping 10.255.255.2
```

### 4. Routing melalui tunnel

Dengan routing statis, di `R1`:

```text
configure terminal
ip route 192.168.50.0 255.255.255.0 10.255.255.2
end
```

Di `R3`:

```text
configure terminal
ip route 192.168.30.0 255.255.255.0 10.255.255.1
end
```

Jika ingin memakai OSPF, umumkan jaringan LAN dan tunnel pada area yang sama:

```text
configure terminal
router ospf 1
 network 10.255.255.0 0.0.0.3 area 0
 network 192.168.30.0 0.0.0.255 area 0
 passive-interface GigabitEthernet0/1
 end
```

Di `R3`, ganti dengan `network 192.168.50.0 0.0.0.255 area 0`.

> [!NOTE]
> Jangan merutekan alamat tujuan tunnel (`198.51.100.2` atau `203.0.113.2`) melalui tunnel itu sendiri. Rute tersebut harus tetap lewat jaringan ISP, jika tidak tunnel akan saling bergantung dan terus naik turun (*recursive routing*).

### 5. Mengamankan dengan IPsec pada kedua router

Parameter berikut dipasang **sama** pada `R1` dan `R3`, kecuali alamat peer:

```text
configure terminal
crypto isakmp policy 10
 encryption aes 256
 hash sha256
 authentication pre-share
 group 14
 lifetime 86400
 exit
```

Pada `R1`:

```text
crypto isakmp key RahasiaVPN123 address 198.51.100.2
```

Pada `R3`:

```text
crypto isakmp key RahasiaVPN123 address 203.0.113.2
```

Lalu pada **kedua** router:

```text
crypto ipsec transform-set TS-VPN esp-aes 256 esp-sha256-hmac
 mode transport
 exit
crypto ipsec profile PROFIL-VPN
 set transform-set TS-VPN
 exit
interface Tunnel0
 tunnel protection ipsec profile PROFIL-VPN
 end
copy running-config startup-config
```

`mode transport` cukup karena GRE sudah menambahkan header IP baru, sehingga enkapsulasi IPsec tidak perlu menambah header lagi.

> [!TIP]
> Jika image simulator tidak mendukung algoritma tertentu (misalnya `sha256` atau `group 14`), turunkan ke `sha` dan `group 2`. Nilai ini harus sama di kedua router.

### 6. Verifikasi

```text
show interfaces Tunnel0
show crypto isakmp sa
show crypto ipsec sa
show ip route
show ip ospf neighbor
```

Dari PC cabang:

```bash
ping 192.168.30.10
tracert 192.168.30.10
```

Pada `tracert`, hop pertama setelah gateway cabang adalah `10.255.255.1`, tanda lalu lintas melewati tunnel.

## Output yang Diharapkan

```text
R1#show crypto isakmp sa
IPv4 Crypto ISAKMP SA
dst             src             state          conn-id status
198.51.100.2    203.0.113.2     QM_IDLE           1001 ACTIVE
```

```text
R1#show crypto ipsec sa | include pkts
    #pkts encaps: 28, #pkts encrypt: 28, #pkts digest: 28
    #pkts decaps: 28, #pkts decrypt: 28, #pkts digest: 28
```

```text
R1#show interfaces Tunnel0 | include Tunnel0|protocol
Tunnel0 is up, line protocol is up
```

Status `QM_IDLE` menandakan fase 1 berhasil. Angka `encaps` dan `decaps` bertambah setiap kali PC cabang mengakses `srv1`. Jika angka tidak naik, lalu lintas tidak melewati tunnel.

## Kesalahan Umum

- **Konektivitas publik belum berfungsi:** Tunnel tidak terbentuk. Uji ping antar alamat sumber dan tujuan tunnel terlebih dahulu.
- **Tujuan dan sumber tunnel tertukar:** Tunnel `up` di satu sisi, tetapi tidak ada balasan.
- **Parameter ISAKMP tidak sama:** `show crypto isakmp sa` kosong atau berstatus `MM_NO_STATE`.
- **Pre-shared key berbeda:** Fase 1 gagal. Periksa ejaan dan alamat peer.
- **Transform set berbeda:** Fase 2 gagal walaupun fase 1 berhasil.
- **Rute menuju alamat tujuan tunnel lewat tunnel:** Tunnel naik turun dan muncul pesan `recursive routing`.
- **Tidak ada rute ke LAN seberang:** Tunnel `up` tetapi ping antar LAN gagal.
- **ACL atau NAT memblokir GRE, ESP, atau UDP 500:** Tunnel tidak mau terbentuk.
- **Lalu lintas tunnel ikut terkena NAT:** Tambahkan pengecualian pada ACL NAT agar jaringan seberang tidak di-NAT.

## Troubleshooting

Jika PC cabang tidak dapat mengakses server pusat:

1. `ping` antar alamat publik (`203.0.113.2` dan `198.51.100.2`). Jika gagal, perbaiki routing ISP.
2. `show interfaces Tunnel0` pada kedua router dan pastikan `up/up`.
3. `ping 10.255.255.2` dari `R1`. Jika gagal, periksa tunnel source/destination serta ACL.
4. `show crypto isakmp sa` untuk memastikan status `QM_IDLE`.
5. `show crypto ipsec sa` dan perhatikan counter `encaps` dan `decaps`.
6. `show ip route` untuk memastikan rute ke LAN seberang mengarah ke alamat tunnel.
7. `debug crypto isakmp` sebentar untuk melihat alasan kegagalan fase 1, lalu `undebug all`.

## Latihan Praktik

1. Bangun tunnel GRE antara `R1` dan `R3`, lalu buktikan kedua ujung tunnel saling ping.
2. Rutekan LAN pusat dan LAN cabang melalui tunnel, lalu buktikan PC cabang dapat mengakses server pusat.
3. Aktifkan IPsec dan buktikan `show crypto isakmp sa` berstatus `QM_IDLE` serta counter `encaps` bertambah.
4. Ubah pre-shared key di salah satu router, amati kegagalannya, lalu pulihkan.
5. Ganti routing statis dengan OSPF melalui tunnel dan buktikan lewat `show ip ospf neighbor`.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan perbedaan GRE, IPsec, dan GRE over IPsec
- [ ] Saya dapat mengonfigurasi tunnel GRE antara dua router
- [ ] Saya dapat mengamankan tunnel dengan ISAKMP, transform set, dan IPsec profile
- [ ] Saya dapat merutekan LAN kedua situs melalui tunnel
- [ ] Saya dapat membaca status SA dan memperbaiki kegagalan tunnel
