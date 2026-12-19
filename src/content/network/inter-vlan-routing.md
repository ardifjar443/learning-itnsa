---
title: Inter-VLAN Routing: Router-on-a-Stick dan SVI
month: 2027-01
order: 2
difficulty: Menengah
duration: 50 menit
prerequisites: VLAN, access port, dan trunking 802.1Q
summary: Menghubungkan VLAN yang berbeda dengan router-on-a-stick (subinterface dot1Q) dan SVI pada switch Layer 3, serta memverifikasi dan memecahkan masalah routing antar VLAN.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan mengapa VLAN berbeda membutuhkan perangkat Layer 3 untuk berkomunikasi.
- Mengonfigurasi router-on-a-stick dengan subinterface 802.1Q.
- Mengonfigurasi SVI dan mengaktifkan `ip routing` pada switch Layer 3.
- Memverifikasi dan memecahkan masalah routing antar VLAN.

## Prasyarat

- Materi VLAN, Access Port, dan Trunking 802.1Q.
- Topologi dengan router, switch, dan PC di VLAN 10, 20, dan 30.

## Penjelasan Konsep

Perangkat pada VLAN berbeda berada di subnet berbeda dan domain broadcast berbeda. Agar saling berkomunikasi, paket harus melewati **gateway Layer 3**. Ada dua metode umum:

| Metode | Perangkat | Cara kerja | Kelebihan | Kekurangan |
|---|---|---|---|---|
| Router-on-a-stick | Router + switch Layer 2 | Satu link trunk, satu subinterface per VLAN | Murah, mudah | Satu link menjadi bottleneck |
| SVI | Switch Layer 3 | Interface VLAN virtual sebagai gateway | Cepat (hardware) | Perlu switch Layer 3 |

Rencana alamat:

| VLAN | Subnet | Gateway |
|---|---|---|
| 10 GURU | 192.168.10.0/26 | 192.168.10.1 |
| 20 SISWA | 192.168.10.64/26 | 192.168.10.65 |
| 30 SERVER | 192.168.10.128/26 | 192.168.10.129 |

Gateway setiap VLAN adalah IP subinterface atau SVI untuk VLAN tersebut.

## Contoh Praktis

`R1` terhubung ke `SW1` lewat `Gi0/0` (router) ke `Gi0/1` (trunk di switch). PC GURU di VLAN 10 harus dapat ping server di VLAN 30. Pada skenario kedua, `SW-L3` menggantikan router dan memakai SVI.

```topology
title: Inter-VLAN Routing (Router-on-a-Stick)
subtitle: Satu interface fisik router dipecah menjadi subinterface untuk masing-masing VLAN
node r1 [router] "R1 (ROAS)" ip: Gi0/0.10 / .30 @ 1,0
node sw1 [switch] "SW1" ip: Gi0/1 Trunk @ 1,1
node guru [pc] "PC-GURU" ip: VLAN 10 @ 0,2
node srv [linux] "Server" ip: VLAN 30 @ 2,2
link r1 == sw1 "Gi0/0 ↔ Gi0/1 (802.1Q)"
link sw1 -- guru "Access VLAN 10"
link sw1 -- srv "Access VLAN 30"
note: Trafik dari VLAN 10 ke VLAN 30 naik ke R1 lewat trunk, dirutekan, lalu turun kembali ke VLAN 30.
```

## Perintah dan Konfigurasi

### 1. Router-on-a-stick

Switch: pastikan port ke router adalah trunk.

```text
configure terminal
interface GigabitEthernet0/1
 switchport mode trunk
 switchport trunk allowed vlan 10,20,30,99
 end
```

Router:

```text
configure terminal
interface GigabitEthernet0/0
 no shutdown
interface GigabitEthernet0/0.10
 encapsulation dot1Q 10
 ip address 192.168.10.1 255.255.255.192
interface GigabitEthernet0/0.20
 encapsulation dot1Q 20
 ip address 192.168.10.65 255.255.255.192
interface GigabitEthernet0/0.30
 encapsulation dot1Q 30
 ip address 192.168.10.129 255.255.255.192
 end
copy running-config startup-config
```

Jika memakai native VLAN pada router, gunakan `encapsulation dot1Q 99 native` pada subinterface yang sesuai.

> [!IMPORTANT]
> Interface fisik `Gi0/0` tidak diberi IP, tetapi **harus** `no shutdown`. Jika tidak, semua subinterface ikut mati.

### 2. SVI pada switch Layer 3

```text
configure terminal
ip routing
vlan 10
 name GURU
vlan 20
 name SISWA
vlan 30
 name SERVER
interface vlan 10
 ip address 192.168.10.1 255.255.255.192
 no shutdown
interface vlan 20
 ip address 192.168.10.65 255.255.255.192
 no shutdown
interface vlan 30
 ip address 192.168.10.129 255.255.255.192
 no shutdown
 end
copy running-config startup-config
```

SVI akan `up/up` bila VLAN tersebut ada dan setidaknya satu port aktif berada di VLAN itu (access atau trunk).

### 3. Pengaturan pada PC dan server

Contoh server Debian di VLAN 30 (`/etc/network/interfaces`):

```text
auto ens33
iface ens33 inet static
    address 192.168.10.130/26
    gateway 192.168.10.129
```

PC GURU: IP `192.168.10.10`, mask `255.255.255.192`, gateway `192.168.10.1`.

### 4. Verifikasi

```text
show ip interface brief
show ip route
show vlan brief
show interfaces trunk
show interfaces GigabitEthernet0/0.10
ping 192.168.10.130
```

Dari PC (Linux):

```bash
ping -c 3 192.168.10.1
ping -c 3 192.168.10.130
traceroute 192.168.10.130
```

## Output yang Diharapkan

```text
R1#show ip route
C    192.168.10.0/26 is directly connected, GigabitEthernet0/0.10
L    192.168.10.1/32 is directly connected, GigabitEthernet0/0.10
C    192.168.10.64/26 is directly connected, GigabitEthernet0/0.20
C    192.168.10.128/26 is directly connected, GigabitEthernet0/0.30
```

```text
$ traceroute 192.168.10.130
 1  192.168.10.1  1.2 ms
 2  192.168.10.130  2.5 ms
```

Satu hop menuju gateway lalu tujuan menandakan paket dirutekan oleh router atau switch Layer 3.

> [!TIP]
> Samakan nomor subinterface dengan VLAN ID (misalnya `Gi0/0.10` untuk VLAN 10). Ini memudahkan pembacaan konfigurasi saat troubleshooting.

## Kesalahan Umum

- **Interface fisik router `shutdown`:** Semua subinterface down.
- **VLAN ID pada `encapsulation dot1Q` tidak cocok dengan VLAN di switch:** Trafik tidak diteruskan.
- **Port switch ke router masih mode access:** Hanya satu VLAN yang lewat.
- **Lupa `ip routing` pada switch Layer 3:** SVI naik tetapi tidak merutekan.
- **Gateway PC salah:** Ping dalam subnet berhasil, antar VLAN gagal.
- **VLAN tidak ada di database switch:** SVI tetap down.
- **Allowed VLAN pada trunk tidak mencakup semua VLAN:** VLAN tersebut tidak sampai ke router.

## Troubleshooting

Jika PC di VLAN berbeda tidak bisa saling ping:

1. Ping gateway dari PC. Bila gagal, periksa IP, mask, dan VLAN port PC.
2. `show ip interface brief` pada router atau switch Layer 3: subinterface atau SVI harus `up/up`.
3. `show interfaces trunk` pada switch: VLAN harus ada di daftar allowed dan forwarding.
4. `show ip route`: pastikan ada rute connected untuk tiap subnet.
5. Periksa gateway default pada kedua host.
6. Jika ping hanya gagal pertama kali lalu berhasil, itu normal (proses ARP).

## Latihan Praktik

1. Bangun router-on-a-stick untuk VLAN 10, 20, dan 30, lalu buktikan ping antar VLAN dari tiap PC.
2. Ganti router dengan switch Layer 3 yang memakai SVI, lalu ulangi pengujian.
3. Sengaja ubah `encapsulation dot1Q` menjadi VLAN yang salah, catat gejalanya, lalu perbaiki.
4. Bandingkan hasil `traceroute` pada kedua metode dan jelaskan perbedaan jalurnya.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan mengapa antar VLAN butuh perangkat Layer 3
- [ ] Saya dapat mengonfigurasi router-on-a-stick dengan subinterface dot1Q
- [ ] Saya dapat mengonfigurasi SVI dan mengaktifkan ip routing
- [ ] Saya dapat memverifikasi dan memecahkan masalah routing antar VLAN
