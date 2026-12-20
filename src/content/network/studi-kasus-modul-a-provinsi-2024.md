---
title: Studi Kasus Integrasi Modul A Provinsi 2024 (Cisco Packet Tracer)
month: 2027-06
order: 1
difficulty: Lanjutan
duration: 120 menit
prerequisites: Seluruh materi Network, termasuk VTPv2, link serial dan loopback, HSRP v1/v2, PAT ACL bernama, dan konfigurasi dasar seluruh perangkat
summary: Membedah soal Modul A LKS Provinsi 2024 (Network Systems - Cisco Packet Tracer) menjadi rencana kerja berurutan: dasar perangkat, L2 (EtherChannel LACP, trunk, VTPv2, STP per VLAN, PortFast/BPDU Guard), L3 (IPv4/IPv6, OSPF process 5, HSRP), layanan (DHCP, PAT, SSH), dan matriks verifikasi.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Mengubah dokumen soal Modul A menjadi tabel pengalamatan, rencana urutan kerja, dan matriks uji.
- Menerapkan seluruh fitur soal secara berurutan dari dasar perangkat sampai layanan.
- Mengenali persyaratan yang sering terlewat pada soal sejenis.
- Memverifikasi setiap lapisan sebelum berpindah ke lapisan berikutnya.

## Prasyarat

- Materi: Konfigurasi Dasar Seluruh Perangkat, VTP Versi 2, STP/RSTP dan EtherChannel, Link WAN Serial dan Loopback, OSPF, HSRP v1/v2, DHCP Router, PAT dengan ACL Bernama, dan SSH.

## Penjelasan Konsep

Soal Modul A 2024 memuat lima kelompok pekerjaan. Setiap kelompok dipetakan ke materi yang sudah tersedia di modul ini.

| Kelompok soal | Isi yang diminta | Materi rujukan |
|---|---|---|
| Basic | Hostname, domain `lksn2022.id`, enable secret, user `admin` ter-hash privilege 15 | Konfigurasi Dasar Seluruh Perangkat |
| L2 | EtherChannel LACP SW1-SW2 (SW1 inisiator, SW2 pasif), trunk, VTPv2, VLAN 10 dan 20, STP root per VLAN, BPDU Guard dan PortFast di SW3 | STP/RSTP dan EtherChannel, VTP Versi 2 |
| L3 | IPv4 dan IPv6, OSPF process 5, passive interface, HSRP VLAN 10 (v1, grup 104) dan VLAN 20 (v2, grup 20) | Link WAN Serial dan Loopback, OSPF, HSRP v1/v2 |
| Service | DHCP di R3 (VLAN 20) dan R1, PAT ACL `INTERNET-ACCESS` di R3, R2, R1, SSH v2 di ISP | DHCP Router, PAT ACL Bernama dan SSH v2 |
| Tabel alamat | Alamat setiap interface dan loopback | IPv4/IPv6 serta Link Serial |

### Peta persyaratan yang mudah terlewat

| Persyaratan soal | Detail yang dinilai |
|---|---|
| User `admin` hanya hash | Gunakan `secret`, bukan `password` |
| LACP: SW1 inisiator | SW1 `mode active`, SW2 `mode passive` |
| VTP primary di SW3 | Domain `wsc2022.id`, password `Skills39`, versi 2 |
| Nama VLAN | VLAN 10 `HQ10`, VLAN 20 `HQ20` pada semua switch |
| STP root silang | SW1 root VLAN 10 dan cadangan VLAN 20; SW2 sebaliknya |
| Port PC di SW3 | PortFast aktif dan BPDU Guard aktif |
| OSPF process ID | Harus `5`, bukan `1` |
| Passive interface | Pada interface yang menghadap ISP |
| HSRP VLAN 10 | Versi 1, grup `104`, VIP `192.168.10.254`, preempt |
| HSRP VLAN 20 | Versi 2, grup `20`, VIP `192.168.20.254`, preempt |
| DHCP excluded | `192.168.20.1-10` di R3 dan `172.16.10.1-10` di R1 |
| Nama ACL PAT | Persis `INTERNET-ACCESS` |
| SSH ISP | Versi 2, akun lokal, langsung masuk mode exec |

> [!WARNING]
> Pada soal terdapat aturan bahwa HSRP VLAN 10 dikonfigurasi di R3 dan R2 dengan R3 Active. Bila `Gi0/1` R3 gagal, R2 harus Active. Pastikan hal ini dibuktikan dengan menonaktifkan interface, bukan hanya dibaca dari konfigurasi.

## Contoh Praktis

Topologi soal terdiri atas empat router tepi, satu router ISP, tiga switch, dan beberapa host.

```topology
title: Topologi Modul A Provinsi 2024
subtitle: R3 dan R2 sebagai gateway HQ, R1 dan R4 sebagai cabang, ISP di tengah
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
link isp -- r3 "Se0/0/0 â†” Se0/0/0"
link isp -- r2 "Se0/0/1 â†” Se0/0/1"
link r3 -- r2 "Se0/0/1 â†” Se0/0/0"
link r3 -- sw1 "Gi0/1 â†” Fa0/4"
link r2 -- sw2 "Gi0/1 â†” Fa0/4"
link sw1 == sw2 "Po1 Â· LACP Â· Fa0/23-24"
link sw1 -- sw3 "Fa0/22 Â· Trunk"
link sw2 -- sw3 "Fa0/21 Â· Trunk"
link sw3 -- cli "Fa0/2 Â· VLAN 20"
link sw3 -- srv "Fa0/1 Â· VLAN 10"
note: Alamat lengkap setiap interface mengikuti tabel pada dokumen soal.
```

### Urutan pengerjaan yang disarankan

| Tahap | Pekerjaan | Verifikasi |
|---|---|---|
| 1 | Hostname, domain, enable secret, user `admin` di semua perangkat | `show running-config \| include hostname\|domain\|enable\|username` |
| 2 | Alamat IPv4/IPv6, serial `clock rate`, dan loopback | `show ip interface brief` |
| 3 | EtherChannel LACP SW1-SW2, trunk antar switch | `show etherchannel summary`, `show interfaces trunk` |
| 4 | VTPv2 dan VLAN (nama) dari SW3, penempatan port | `show vtp status`, `show vlan brief` |
| 5 | STP root per VLAN, PortFast dan BPDU Guard di SW3 | `show spanning-tree vlan 10`, `vlan 20` |
| 6 | Subinterface router HQ, lalu HSRP v1 dan v2 | `show standby brief` |
| 7 | OSPF process 5 dan passive interface | `show ip ospf neighbor`, `show ip route` |
| 8 | DHCP R3 dan R1 | Klien memperoleh alamat dan gateway VIP |
| 9 | PAT `INTERNET-ACCESS` di R3, R2, R1 | `show ip nat translations` |
| 10 | SSH v2 di ISP dan uji login | `show ip ssh`, login `admin` |
| 11 | Simpan konfigurasi, uji failover, dan uji akhir | Matriks uji di bawah |

## Perintah dan Konfigurasi

### 1. Fragmen L2 yang paling sering salah

`SW1` (inisiator LACP):

```text
configure terminal
interface range FastEthernet0/23 - 24
 switchport mode trunk
 channel-group 1 mode active
 exit
interface Port-channel1
 switchport mode trunk
 end
```

`SW2` (pendengar):

```text
configure terminal
interface range FastEthernet0/23 - 24
 switchport mode trunk
 channel-group 1 mode passive
 exit
interface Port-channel1
 switchport mode trunk
 end
```

STP root silang pada `SW1` dan `SW2`:

```text
! SW1
spanning-tree vlan 10 root primary
spanning-tree vlan 20 root secondary

! SW2
spanning-tree vlan 20 root primary
spanning-tree vlan 10 root secondary
```

Perlindungan port PC pada `SW3`:

```text
interface range FastEthernet0/1 - 2
 spanning-tree portfast
 spanning-tree bpduguard enable
```

### 2. Fragmen L3 dan layanan

OSPF memakai process ID `5`, loopback diumumkan, dan interface menuju ISP dibuat pasif:

```text
router ospf 5
 network 3.3.3.3 0.0.0.0 area 0
 network 192.168.10.0 0.0.0.255 area 0
 network 192.168.20.0 0.0.0.255 area 0
 passive-interface Serial0/0/0
```

DHCP pada `R3` untuk VLAN 20:

```text
ip dhcp excluded-address 192.168.20.1 192.168.20.10
ip dhcp pool VLAN20
 network 192.168.20.0 255.255.255.0
 default-router 192.168.20.254
```

Sesuaikan seluruh fragmen dengan tabel alamat pada dokumen soal. Detail HSRP, PAT, VTP, SSH, dan link serial mengikuti materi masing-masing.

### 3. Matriks uji akhir

| Dari | Ke | Hasil yang benar |
|---|---|---|
| HQ-SRV | VIP `192.168.10.254` | Berhasil |
| HQ-CLI | Alamat DHCP dan VIP `192.168.20.254` | Berhasil |
| HQ-SRV dan HQ-CLI | `8.8.8.8` | Berhasil lewat PAT |
| BR-CLI | `8.8.8.8` | Berhasil lewat PAT di R1 |
| Remote | ISP | Berhasil |
| Klien | ISP lewat SSH sebagai `admin` | Prompt `#` |
| R3 `Gi0/1` dimatikan | HQ-CLI ke `8.8.8.8` | Tetap berhasil lewat R2 |
| Salah satu kabel EtherChannel dicabut | Antar VLAN | Tetap berjalan |

## Output yang Diharapkan

```text
SW1#show etherchannel summary
Group  Port-channel  Protocol    Ports
------+-------------+-----------+----------------------------------------
1      Po1(SU)         LACP      Fa0/23(P)   Fa0/24(P)
```

```text
R3#show standby brief
Interface   Grp  Pri P State   Active          Standby         Virtual IP
Gi0/1.10    104  110 P Active  local           192.168.10.252  192.168.10.254
Gi0/1.20    20   110 P Active  local           192.168.20.252  192.168.20.254
```

Seluruh baris pada matriks uji sesuai hasil yang benar.

## Kesalahan Umum

- **Memakai OSPF process ID bawaan:** Soal meminta `5` secara eksplisit.
- **Kedua sisi LACP memakai `active`:** Peran inisiator dan pendengar tidak sesuai soal.
- **Nama VLAN tidak sesuai:** `HQ10` dan `HQ20` ikut dinilai.
- **VLAN dibuat di switch client VTP:** Perintah ditolak. Buat VLAN dari server.
- **Versi HSRP tertukar antar VLAN:** Grup tidak terbentuk dengan lawannya.
- **Passive interface terlewat:** OSPF mengirim hello ke arah ISP.
- **ACL PAT salah nama:** `INTERNET-ACCESS` peka huruf besar-kecil.
- **Hanya satu router yang di-PAT:** Jalur lain tidak bisa keluar saat failover.
- **Lupa menyimpan konfigurasi:** Seluruh pekerjaan hilang saat perangkat dimuat ulang.

## Troubleshooting

Jika hasil tidak sesuai soal:

1. Telusuri berurutan: interface, trunk, VLAN, HSRP, routing, layanan.
2. Bandingkan setiap nilai dengan dokumen soal, terutama nama, nomor grup, dan process ID.
3. Pada kegagalan failover, periksa `show standby` serta status interface yang dipantau.
4. Pada PAT, periksa peran inside dan outside serta counter ACL.
5. Ubah satu hal pada satu waktu dan uji ulang.

## Latihan Praktik

1. Susun tabel pengalamatan dari dokumen soal dan tandai setiap persyaratan dengan kata *harus* atau *hanya*.
2. Bangun topologi tanpa melihat materi dan catat waktu setiap tahap.
3. Lengkapi matriks uji, termasuk uji failover dan pencabutan satu kabel EtherChannel.
4. Ulangi dengan batas waktu 2 jam sampai seluruh matriks lulus dua kali berturut-turut.

## Checklist Pengetahuan

- [ ] Saya dapat memetakan setiap butir soal ke materi yang relevan
- [ ] Saya dapat mengerjakan seluruh topologi sesuai urutan yang disarankan
- [ ] Saya hafal persyaratan yang sering terlewat
- [ ] Saya dapat membuktikan failover HSRP dan EtherChannel
