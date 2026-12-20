---
title: Lab 16: Simulasi Modul A Provinsi 2024 (Network Systems - Cisco Packet Tracer)
track: network
month: 2027-06
order: 16
difficulty: Lanjutan
duration: 180 menit
tools: Cisco Packet Tracer, 4 Router (R1-R4), 1 Router ISP, 3 Switch (SW1-SW3), HQ-SRV, HQ-CLI, BR-CLI, Remote
summary: Simulasi soal Modul A LKS Provinsi 2024 yang mencakup konfigurasi dasar, Layer 2 (EtherChannel, VTPv2, VLAN, STP), Layer 3 (IPv4/IPv6, OSPF, HSRP), serta layanan DHCP, PAT, dan SSH.
---

## Tujuan Lab

- Peserta mampu mengerjakan proyek jaringan lengkap pada Cisco Packet Tracer dari dokumen requirement tanpa panduan langkah.
- Peserta mampu membuktikan seluruh persyaratan dengan perintah verifikasi dan uji failover.

## Alat yang Dibutuhkan

- Cisco Packet Tracer dengan perangkat: 4 router (`R1`-`R4`), 1 router `ISP`, 3 switch (`SW1`-`SW3`), `HQ-SRV`, `HQ-CLI`, `BR-CLI`, `Remote`.
- Kabel serial dan Ethernet sesuai topologi.

## Topologi dan Lingkungan

```topology
title: Topologi Lab 16 (Modul A Provinsi 2024)
subtitle: HQ dengan R3 dan R2, cabang R1 dan R4, ISP di tengah
zone "HQ" 3,0 5,2
node remote [laptop] "Remote" ip: 210.103.7.1/24 @ 0,0
node r4 [router] "R4" ip: lo0 4.4.4.4/32 @ 1,0
node br [laptop] "BR-CLI" ip: DHCP @ 0,2
node r1 [router] "R1" ip: 172.16.10.254/24 @ 1,2
node isp [router] "ISP" ip: lo0 8.8.8.8/32 @ 2,1
node r3 [router] "R3" ip: lo0 3.3.3.3/32 @ 3,0
node r2 [router] "R2" ip: lo0 2.2.2.2/32 @ 3,2
node sw1 [switch] "SW1" @ 4,0
node sw2 [switch] "SW2" @ 4,2
node sw3 [switch] "SW3" @ 5,1
node cli [pc] "HQ-CLI" ip: DHCP @ 6,0
node srv [server] "HQ-SRV" ip: 192.168.10.1/24 @ 6,2
link remote -- r4 "Gi0/1"
link br -- r1 "Gi0/1"
link r4 -- isp "Gi0/0 â†” Gi0/1"
link r1 -- isp "Gi0/0 â†” Gi0/0"
link isp -- r3 "Se0/0/0"
link isp -- r2 "Se0/0/1"
link r3 -- r2 "Se0/0/1 â†” Se0/0/0"
link r3 -- sw1 "Gi0/1 â†” Fa0/4"
link r2 -- sw2 "Gi0/1 â†” Fa0/4"
link sw1 == sw2 "Fa0/23-24"
link sw1 -- sw3 "Fa0/22"
link sw2 -- sw3 "Fa0/21"
link sw3 -- cli "Fa0/2"
link sw3 -- srv "Fa0/1"
```

Tabel alamat:

| Perangkat | Interface | Alamat |
|---|---|---|
| `HQ-SRV` | Fe0 | `192.168.10.1/24`, `2001:1010::1/64` |
| `HQ-CLI`, `BR-CLI` | Ethernet0 | DHCP |
| `SW1` | Vlan10 / Vlan20 | `192.168.10.10/24`, `2001:1010::10/64` / `192.168.20.10/24` |
| `SW2` | Vlan10 / Vlan20 | `192.168.10.20/24`, `2001:1010::20/64` / `192.168.20.20/24` |
| `SW3` | Vlan10 / Vlan20 | `192.168.10.30/24`, `2001:1010::30/64` / `192.168.20.30/24` |
| `R3` | Gi0/1.10 / Gi0/1.20 | `192.168.10.253/24`, `2001:1010::253/64` / `192.168.20.253/24` |
| `R3` | Se0/0/0, Se0/0/1, Lo0 | `210.103.5.1/30`, `210.103.6.2/30`, `3.3.3.3/32` |
| `R2` | Gi0/1.10 / Gi0/1.20 | `192.168.10.252/24`, `2001:1010::252/64` / `192.168.20.252/24` |
| `R2` | Se0/0/1, Se0/0/0, Lo0 | `210.103.5.5/30`, `210.103.6.1/30`, `2.2.2.2/32` |
| `R1` | Gi0/0, Gi0/1, Lo0 | `210.103.5.13/30`, `172.16.10.254/24`, `1.1.1.1/32` |
| `ISP` | Se0/0/0, Se0/0/1, Gi0/1, Gi0/2, Gi0/0, Lo0 | `210.103.5.2/30`, `210.103.5.6/30`, `210.103.5.10/30`, `210.103.5.254/25`, `210.103.5.14/30`, `8.8.8.8/32` |
| `R4` | Gi0/0, Gi0/1, Lo0 | `210.103.5.9/30`, `210.103.7.254/24`, `4.4.4.4/32` |
| `Remote` | Ethernet0 | `210.103.7.1/24` |

Ketentuan umum: gunakan pengaturan bawaan bila detail tidak diberikan, dan gunakan `Skills39` sebagai password bawaan.

## Soal Praktik

Kerjakan seluruh konfigurasi secara mandiri. Peserta menentukan urutan pengerjaan.

**Basic**

- Atur hostname seluruh perangkat sesuai topologi dan domain name `lksn2022.id`.
- Atur enable secret `Skills39` pada seluruh perangkat.
- Buat user `admin` dengan password `Skills39` pada seluruh perangkat. Password hanya boleh tersimpan sebagai hash dan user memiliki hak akses maksimum.

**Layer 2**

- Bangun EtherChannel antara `SW1` dan `SW2` dengan grup `1` memakai LACP. `SW1` yang memulai negosiasi, `SW2` hanya mendengarkan.
- Jadikan seluruh link antar switch, termasuk EtherChannel, sebagai trunk.
- Sinkronkan VLAN dengan VTP versi 2, domain `wsc2022.id`, password `Skills39`, dengan `SW3` sebagai primary server.
- Buat VLAN 10 (`HQ10`) dan VLAN 20 (`HQ20`) pada seluruh switch. `Fa0/1` `SW3` berada di VLAN 10 dan `Fa0/2` `SW3` di VLAN 20.
- Atur STP: `SW1` root VLAN 10 dengan `SW2` sebagai cadangan, dan `SW2` root VLAN 20 dengan `SW1` sebagai cadangan.
- Port `SW3` yang terhubung ke PC harus langsung forwarding dan ditutup bila menerima BPDU.

**Layer 3**

- Konfigurasikan alamat IPv4 dan IPv6 seluruh interface sesuai tabel.
- Aktifkan OSPF dengan process ID `5`, dan atur interface menuju ISP sebagai pasif.
- HSRP VLAN 10 pada `R3` dan `R2`: `R3` Active, `R2` mengambil alih bila `Gi0/1` `R3` gagal, grup `104`, VIP `192.168.10.254`, preempt aktif, dan `HQ-SRV` memakai VIP sebagai gateway.
- HSRP VLAN 20 pada `R3` dan `R2`: `R3` Active, `R2` mengambil alih bila `Gi0/1` `R3` gagal, versi 2, grup `20`, VIP `192.168.20.254`, preempt aktif, dan `HQ-CLI` memakai VIP sebagai gateway.

**Layanan**

- DHCP server pada `R3` untuk VLAN 20 dengan alamat `192.168.20.1`-`.10` dikecualikan dan gateway `192.168.20.254`.
- DHCP server pada `R1` dengan alamat `172.16.10.1`-`.10` dikecualikan dan gateway `172.16.10.254`.
- Konfigurasikan PAT pada `R3`, `R2`, dan `R1` memakai ACL bernama `INTERNET-ACCESS`.
- Aktifkan SSH versi 2 pada `ISP` dengan akun lokal, dan pengguna `admin` langsung berada di mode exec setelah autentikasi.
- Simpan seluruh konfigurasi dan verifikasi hasilnya, termasuk uji failover.

## Hasil yang Diharapkan

- Seluruh perangkat memiliki hostname, domain, enable secret, dan user `admin` ter-hash sesuai soal.
- Bundel LACP antar switch aktif dengan peran inisiator dan pendengar yang benar, dan seluruh link switch berstatus trunk.
- Seluruh switch memiliki VLAN `HQ10` dan `HQ20` tanpa dibuat manual di semua switch, serta VTP berjalan versi 2.
- `SW1` menjadi root VLAN 10 dan `SW2` root VLAN 20, dengan cadangan silang.
- Port PC di `SW3` langsung forwarding dan menjadi `err-disabled` bila menerima BPDU.
- Tetangga OSPF terbentuk dan seluruh loopback dapat dijangkau.
- `R3` Active untuk kedua VLAN, dan `R2` menjadi Active saat `Gi0/1` `R3` dimatikan.
- `HQ-CLI` dan `BR-CLI` memperoleh alamat otomatis, dan keduanya dapat mengakses `8.8.8.8` lewat PAT.
- Login SSH ke `ISP` sebagai `admin` langsung berada di mode privileged EXEC.
- Konfigurasi tetap ada setelah perangkat dimuat ulang.

## Kriteria Penilaian

- [ ] Hostname, domain, enable secret, dan user `admin` ter-hash pada seluruh perangkat
- [ ] EtherChannel LACP dengan peran inisiator dan pendengar sesuai soal, serta trunk antar switch
- [ ] VTPv2 dengan domain, password, dan primary server sesuai soal, serta nama VLAN benar
- [ ] STP root dan cadangan silang untuk VLAN 10 dan VLAN 20
- [ ] Port PC `SW3` dengan fast forwarding dan perlindungan BPDU
- [ ] Alamat IPv4 dan IPv6 seluruh perangkat sesuai tabel
- [ ] OSPF process ID `5` dengan interface pasif menuju ISP
- [ ] HSRP VLAN 10 dan VLAN 20 sesuai versi, grup, VIP, preempt, dan failover
- [ ] DHCP pada `R3` dan `R1` dengan pengecualian dan gateway yang benar
- [ ] PAT `INTERNET-ACCESS` pada `R3`, `R2`, dan `R1` berfungsi
- [ ] SSH versi 2 pada `ISP` dengan akun lokal yang langsung masuk mode exec
- [ ] Konfigurasi tersimpan dan tetap aktif setelah reload
