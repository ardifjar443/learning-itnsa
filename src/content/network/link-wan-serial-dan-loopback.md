---
title: Link WAN Serial Point-to-Point dan Interface Loopback
month: 2027-02
order: 5
difficulty: Menengah
duration: 45 menit
prerequisites: Pengalamatan IPv4 dan subnetting /30, dasar Cisco IOS, static route, dan OSPF single-area
summary: Mengonfigurasi link serial antar router (DCE/DTE, clock rate, enkapsulasi HDLC dan PPP, alamat /30), membuat interface loopback sebagai alamat uji dan router ID, serta memverifikasi dan memperbaiki masalah link serial.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan perbedaan sisi DCE dan DTE pada link serial dan fungsi `clock rate`.
- Mengonfigurasi alamat IP `/30` pada interface serial dan memilih enkapsulasi HDLC atau PPP.
- Membuat interface loopback untuk alamat uji, router ID, dan simulasi jaringan.
- Memverifikasi status link serial dan memperbaiki penyebab `down` atau `up/down`.

## Prasyarat

- Materi IPv4, Subnetting, dan VLSM (subnet `/30` untuk link antar router).
- Materi Static dan Default Route serta OSPF Single-Area.

## Penjelasan Konsep

Link **serial** menghubungkan dua router pada koneksi WAN point-to-point. Pada simulator, kabel serial memiliki dua ujung dengan peran berbeda:

| Sisi | Peran | Kewajiban konfigurasi |
|---|---|---|
| DCE | Penyedia sinyal clock | Wajib `clock rate` |
| DTE | Mengikuti clock dari DCE | Tidak perlu `clock rate` |

Sisi DCE dapat dikenali dengan `show controllers serial 0/0/0`, yang menampilkan `DCE cable` atau `DTE cable`. Pada simulator, ikon jam kecil pada kabel menandai ujung DCE.

Enkapsulasi serial:

| Enkapsulasi | Keterangan |
|---|---|
| HDLC | Bawaan Cisco, hanya antar perangkat Cisco |
| PPP | Standar terbuka, mendukung autentikasi PAP dan CHAP |

Kedua ujung link harus memakai enkapsulasi yang sama. Jika berbeda, interface berstatus `up/down`.

Link antar router hanya membutuhkan dua alamat host, sehingga memakai subnet `/30` (mask `255.255.255.252`).

**Interface loopback** adalah interface virtual yang selalu `up/up` selama router hidup. Kegunaannya:

- Alamat uji yang tidak ikut mati bila satu link fisik putus.
- Sumber router ID OSPF (loopback tertinggi dipilih jika `router-id` tidak diatur).
- Mensimulasikan jaringan lain, misalnya alamat internet `8.8.8.8/32` pada router ISP.

> [!NOTE]
> Loopback memakai mask `/32` agar hanya mewakili satu alamat host.

## Contoh Praktis

Tiga router terhubung dengan dua link serial. Setiap router memiliki satu loopback.

```topology
title: Topologi Link Serial dan Loopback
subtitle: R1 sisi DCE ke R2, R2 sisi DCE ke R3
node r1 [router] "R1" ip: Lo0 1.1.1.1/32 @ 0,0
node r2 [router] "R2" ip: Lo0 2.2.2.2/32 @ 1,0
node r3 [router] "R3" ip: Lo0 3.3.3.3/32 @ 2,0
link r1 -- r2 "Se0/0/0 â†” Se0/0/1 Â· 10.0.12.0/30"
link r2 -- r3 "Se0/0/0 â†” Se0/0/1 Â· 10.0.23.0/30"
note: Sisi DCE pada setiap link wajib diberi clock rate.
```

| Link | Router | Interface | Alamat | Peran |
|---|---|---|---|---|
| R1-R2 | `R1` | `Se0/0/0` | `10.0.12.1/30` | DCE |
| R1-R2 | `R2` | `Se0/0/1` | `10.0.12.2/30` | DTE |
| R2-R3 | `R2` | `Se0/0/0` | `10.0.23.1/30` | DCE |
| R2-R3 | `R3` | `Se0/0/1` | `10.0.23.2/30` | DTE |

## Perintah dan Konfigurasi

### 1. Memeriksa sisi DCE

```text
show controllers serial 0/0/0
```

### 2. Konfigurasi serial pada `R1` (DCE)

```text
configure terminal
interface Serial0/0/0
 description Link ke R2
 ip address 10.0.12.1 255.255.255.252
 clock rate 128000
 no shutdown
 end
```

### 3. Konfigurasi serial pada `R2`

Sisi DTE ke `R1`:

```text
configure terminal
interface Serial0/0/1
 description Link ke R1
 ip address 10.0.12.2 255.255.255.252
 no shutdown
 exit
interface Serial0/0/0
 description Link ke R3
 ip address 10.0.23.1 255.255.255.252
 clock rate 128000
 no shutdown
 end
```

### 4. Konfigurasi serial pada `R3` (DTE)

```text
configure terminal
interface Serial0/0/1
 description Link ke R2
 ip address 10.0.23.2 255.255.255.252
 no shutdown
 end
```

### 5. Mengubah enkapsulasi menjadi PPP (opsional)

Lakukan di **kedua** ujung link:

```text
configure terminal
interface Serial0/0/0
 encapsulation ppp
 end
```

### 6. Membuat interface loopback

```text
configure terminal
interface Loopback0
 description Alamat uji dan router ID
 ip address 1.1.1.1 255.255.255.255
 end
```

Ulangi pada `R2` (`2.2.2.2`) dan `R3` (`3.3.3.3`). Bila memakai OSPF, umumkan loopback agar dapat diping dari router lain:

```text
configure terminal
router ospf 5
 network 1.1.1.1 0.0.0.0 area 0
 end
```

### 7. Verifikasi

```text
show ip interface brief
show interfaces Serial0/0/0
show controllers serial 0/0/0
show running-config interface Serial0/0/0
ping 10.0.12.2
ping 3.3.3.3 source 1.1.1.1
```

> [!TIP]
> `ping <tujuan> source <loopback>` menguji bahwa rute balik ke loopback sudah ada, bukan hanya rute menuju tujuan.

## Output yang Diharapkan

```text
R1#show ip interface brief
Interface              IP-Address      OK? Method Status                Protocol
Serial0/0/0            10.0.12.1       YES manual up                    up
Loopback0              1.1.1.1         YES manual up                    up
```

```text
R1#show interfaces Serial0/0/0
Serial0/0/0 is up, line protocol is up
  Hardware is HD64570
  Internet address is 10.0.12.1/30
  Encapsulation HDLC, loopback not set
```

```text
R1#show controllers serial 0/0/0
Interface Serial0/0/0
Hardware is PowerQUICC MPC860
DCE V.35, clock rate 128000
```

## Kesalahan Umum

- **Lupa `clock rate` di sisi DCE:** Interface `up/down` atau `down/down`.
- **`clock rate` dipasang di sisi DTE:** Perintah ditolak atau tidak berpengaruh.
- **Enkapsulasi berbeda di kedua ujung:** Status `up/down`.
- **Lupa `no shutdown`:** Interface tetap `administratively down`.
- **Alamat kedua ujung tidak satu subnet `/30`:** Ping antar ujung link gagal.
- **Loopback memakai mask bukan `/32`:** Router mengumumkan jaringan yang lebih besar dari yang dimaksud.
- **Loopback tidak diumumkan di routing:** Router lain tidak dapat menjangkau alamat tersebut.
- **Salah menukar nomor interface serial pada dua ujung:** Konfigurasi terpasang pada interface yang tidak terhubung.

## Troubleshooting

Jika link serial tidak naik:

1. `show ip interface brief`: periksa apakah status `administratively down`, `down/down`, atau `up/down`.
2. `down/down`: periksa kabel dan nomor interface pada topologi.
3. `up/down`: bandingkan enkapsulasi dengan `show interfaces` di kedua router, lalu periksa `clock rate` di sisi DCE.
4. `show controllers serial` untuk memastikan sisi DCE benar-benar memiliki `clock rate`.
5. `ping` alamat ujung seberang untuk memastikan satu subnet `/30`.
6. Jika link naik tetapi rute tidak ada, periksa `show ip route` dan pernyataan `network` pada routing.

## Latihan Praktik

1. Hubungkan tiga router dengan dua link serial `/30`, atur `clock rate` di sisi DCE, dan buktikan status `up/up`.
2. Ubah enkapsulasi satu ujung menjadi PPP, amati status `up/down`, lalu samakan kedua ujung.
3. Buat loopback pada setiap router, umumkan lewat OSPF process ID `5`, dan buktikan ping antar loopback.
4. Hapus `clock rate` di sisi DCE, amati perubahan status, lalu pulihkan.
5. Gunakan `ping ... source Loopback0` untuk membuktikan rute balik ke loopback.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan perbedaan sisi DCE dan DTE
- [ ] Saya dapat mengonfigurasi serial dengan `clock rate` dan alamat `/30`
- [ ] Saya dapat mengubah dan menyamakan enkapsulasi HDLC atau PPP
- [ ] Saya dapat membuat loopback dan mengumumkannya di routing
- [ ] Saya dapat memperbaiki link serial yang `down` atau `up/down`
