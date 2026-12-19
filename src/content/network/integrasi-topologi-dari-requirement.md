---
title: Membangun Topologi Terintegrasi dari Dokumen Requirement
month: 2027-04
order: 1
difficulty: Lanjutan
duration: 90 menit
prerequisites: VLAN, inter-VLAN routing, OSPF, DHCP relay, ACL, NAT/PAT, HSRP, dan VPN site-to-site
summary: Strategi mengubah dokumen requirement menjadi rencana pengalamatan, urutan implementasi berlapis (Layer 2, gateway, routing, layanan, keamanan, NAT), checklist verifikasi bertahap, dan dokumentasi konfigurasi pada soal integrasi jaringan.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Mengekstrak kebutuhan dari dokumen requirement menjadi tabel VLAN, subnet, dan peran perangkat.
- Menyusun urutan implementasi yang meminimalkan kesalahan dan memudahkan verifikasi.
- Mengintegrasikan VLAN, routing OSPF, DHCP relay, ACL, NAT, dan redundansi gateway dalam satu topologi.
- Memverifikasi setiap lapisan sebelum melanjutkan ke lapisan berikutnya.
- Mendokumentasikan hasil konfigurasi secara ringkas dan konsisten.

## Prasyarat

- Seluruh materi Network Desember sampai Maret.
- Materi Integrasi Layanan Server dan Otomasi dengan Bash (untuk strategi membaca requirement).

## Penjelasan Konsep

Soal integrasi tidak menyebutkan langkah. Dokumen hanya memuat **kondisi akhir** yang harus dicapai, sehingga peserta menentukan sendiri apa yang dikonfigurasi dan dalam urutan apa.

### Membaca requirement menjadi rencana

| Yang dicatat | Contoh |
|---|---|
| Daftar perangkat dan peran | `R1` router tepi, `SW1` distribusi, `SW2` akses |
| VLAN dan nama | 10 GURU, 20 SISWA, 30 ADMIN, 99 NATIVE |
| Blok jaringan dan kebutuhan host | `192.168.10.0/24` dibagi sesuai jumlah host (VLSM) |
| Pengalamatan antar router | Link point-to-point `/30` |
| Protokol routing | OSPF area 0, router ID tetap |
| Layanan | DHCP pusat, DNS, web |
| Kebijakan akses | Siapa boleh ke mana (ACL) |
| Akses internet | PAT, NAT statis untuk server |
| Ketersediaan | HSRP, EtherChannel |
| Manajemen | SSH, banner, password terenkripsi |

Tandai kata kunci seperti *hanya*, *tidak boleh*, *harus*, dan *otomatis*. Kalimat itu menjadi butir penilaian.

### Urutan implementasi berlapis

| Tahap | Pekerjaan | Verifikasi sebelum lanjut |
|---|---|---|
| 1 | Rencana: tabel VLAN, subnet VLSM, IP perangkat | Tabel selesai dan tidak ada subnet tumpang tindih |
| 2 | Dasar perangkat: hostname, password, SSH, banner | `show running-config` |
| 3 | Layer 2: VLAN, access, trunk, EtherChannel, STP | `show vlan brief`, `show interfaces trunk`, `show etherchannel summary` |
| 4 | Gateway: router-on-a-stick atau SVI, lalu HSRP | `show ip interface brief`, `show standby brief` |
| 5 | Routing: static/default atau OSPF | `show ip route`, `show ip ospf neighbor` |
| 6 | Layanan: DHCP relay (`ip helper-address`) dan server | Client memperoleh IP otomatis |
| 7 | Kebijakan: ACL | Uji sesuai kebijakan dan lihat counter |
| 8 | NAT/PAT ke ISP | `show ip nat translations` |
| 9 | Keamanan switch: port security, port tidak terpakai | `show port-security` |
| 10 | Simpan konfigurasi dan uji akhir | `reload` lalu ulangi uji kunci |

> [!WARNING]
> Pasang ACL **setelah** konektivitas dasar terbukti berfungsi. Jika ACL dipasang terlalu awal, sulit membedakan masalah routing dari masalah ACL.

Prinsip kerja:

- Bangun dari bawah ke atas: Layer 2, lalu Layer 3, lalu layanan, lalu kebijakan.
- Uji setiap tahap dengan ping sederhana sebelum menambah fitur.
- Simpan konfigurasi (`copy running-config startup-config`) setelah setiap tahap yang stabil.
- Catat IP, VLAN, dan nama interface pada satu tabel agar tidak keliru saat mengetik.

## Contoh Praktis

Requirement ringkas: kantor memiliki dua switch, dua router tepi, satu server, dan koneksi ISP. Kebutuhan: tiga VLAN, gateway cadangan, OSPF antar router, DHCP dari server pusat, kebijakan SISWA dibatasi, dan seluruh jaringan keluar lewat PAT.

```topology
title: Arsitektur Integrasi Penuh (Requirement ke Topologi)
subtitle: Gabungan VLAN, HSRP, OSPF, ACL, NAT/PAT, dan Server terpusat
zone "Edge (HSRP + NAT + OSPF)" 0,1 2,1
zone "LAN Switch (3 VLAN)" 0,2 2,2
node isp [cloud] "ISP / WAN" @ 1,0
node r1 [router] "R1 (Active)" ip: HSRP + PAT @ 0,1
node r2 [router] "R2 (Standby)" ip: HSRP + PAT @ 2,1
node sw1 [switch] "SW1" ip: VLAN 10/20/30 @ 0,2
node sw2 [switch] "SW2" ip: VLAN 10/20/30 @ 2,2
node srv [linux] "Server Pusat" ip: DHCP/DNS/Web @ 2,3
link isp -- r1 "Uplink 1"
link isp -- r2 "Uplink 2"
link r1 -- r2 "OSPF Area 0"
link r1 == sw1 "Trunk"
link r2 == sw2 "Trunk"
link sw1 == sw2 "EtherChannel"
link sw2 -- srv "VLAN 30"
note: Petakan seluruh kebutuhan di dokumen soal menjadi zona, node, dan kebijakan per interface sebelum mulai mengetik konfigurasi.
```

Urutan yang dipakai:

1. Hitung subnet VLSM dan isi tabel pengalamatan.
2. Konfigurasikan dasar perangkat dan SSH pada semua perangkat.
3. Buat VLAN dan trunk, lalu EtherChannel antar switch dan STP root.
4. Pasang subinterface atau SVI, lalu HSRP dengan pembagian peran per VLAN.
5. Aktifkan OSPF, lalu pastikan semua jaringan muncul di tabel routing.
6. Pasang `ip helper-address` dan uji DHCP dari client.
7. Pasang ACL dan uji kebijakan.
8. Pasang default route dan PAT, lalu uji akses ke internet.
9. Pasang port security dan nonaktifkan port tidak terpakai.
10. Simpan, `reload`, dan ulangi uji kunci.

## Perintah dan Konfigurasi

### 1. Kerangka rencana pengalamatan

Buat tabel seperti berikut sebelum mengonfigurasi apa pun:

| Segmen | Jaringan | Gateway virtual | `R1` | `R2` | Jumlah host |
|---|---|---|---|---|---|
| GURU (VLAN 10) | `192.168.10.0/26` | `.1` | `.2` | `.3` | 40 |
| SISWA (VLAN 20) | `192.168.10.64/26` | `.65` | `.66` | `.67` | 50 |
| ADMIN (VLAN 30) | `192.168.10.128/27` | `.129` | `.130` | `.131` | 20 |
| Link `R1`-`R2` | `10.0.12.0/30` | â€” | `.1` | `.2` | 2 |

Pemeriksaan cepat: setiap subnet harus muat jumlah host ditambah dua (alamat jaringan dan broadcast), dan tidak boleh ada rentang yang saling beririsan.

### 2. Daftar verifikasi per lapisan

```text
show vlan brief
show interfaces trunk
show etherchannel summary
show spanning-tree summary
show ip interface brief
show standby brief
show ip route
show ip ospf neighbor
show ip nat translations
show access-lists
show port-security
show running-config | include hostname|ip ssh|helper
```

### 3. Daftar uji konektivitas

Buat matriks uji dan centang setelah masing-masing berhasil:

| Dari | Ke | Hasil yang benar |
|---|---|---|
| PC GURU | Gateway virtual | Berhasil |
| PC GURU | PC SISWA | Berhasil |
| PC SISWA | Server (web) | Berhasil |
| PC SISWA | Server (layanan lain) | Ditolak |
| PC SISWA | Router (SSH) | Ditolak |
| PC GURU | Router (SSH) | Berhasil |
| Semua PC | Host internet | Berhasil |
| Internet | Server (web) | Berhasil |
| Internet | Server (layanan lain) | Ditolak |

> [!TIP]
> Matriks uji sekaligus menjadi checklist penilaian mandiri. Lakukan sebelum waktu habis agar ada kesempatan memperbaiki.

### 4. Dokumentasi konfigurasi

Simpan konfigurasi ke berkas teks untuk setiap perangkat bila diminta, atau gunakan pada tahap akhir:

```text
show running-config
show ip interface brief
show ip route
```

Catat pada dokumen: hostname, tabel IP, VLAN, protokol routing, kebijakan ACL, dan konfigurasi NAT secara ringkas.

## Output yang Diharapkan

```text
R1#show ip ospf neighbor
Neighbor ID     Pri   State           Dead Time   Address         Interface
2.2.2.2           1   FULL/DR         00:00:35    10.0.12.2       GigabitEthernet0/1
```

```text
R1#show standby brief
Interface   Grp  Pri P State   Active          Standby         Virtual IP
Gi0/0.10    10   110 P Active  local           192.168.10.3    192.168.10.1
Gi0/0.20    20   90  P Standby 192.168.10.67   local           192.168.10.65
```

```text
R1#show ip nat translations
Pro Inside global         Inside local          Outside local         Outside global
icmp 203.0.113.2:1        192.168.10.20:1       8.8.8.8:1             8.8.8.8:1
```

Seluruh baris pada matriks uji sesuai hasil yang benar, dan konfigurasi tetap ada setelah `reload`.

## Kesalahan Umum

- **Langsung mengetik konfigurasi tanpa rencana:** Alamat bertabrakan dan banyak perbaikan di tengah jalan.
- **Menghitung subnet keliru:** Rentang host tidak cukup atau tumpang tindih.
- **Memasang ACL sebelum konektivitas dasar terbukti:** Sulit menentukan sumber masalah.
- **Lupa menyimpan konfigurasi:** Hilang setelah `reload`.
- **VLAN tidak diizinkan pada trunk:** Segmen tidak terhubung lintas switch.
- **Native VLAN berbeda antar ujung trunk:** Muncul peringatan dan lalu lintas bocor antar VLAN.
- **Lupa `ip helper-address` pada gateway:** Client lintas segmen tidak mendapat IP.
- **Lupa mengecualikan lalu lintas internal dari NAT:** Komunikasi antar jaringan rusak.
- **Tidak menguji setelah `reload`:** Konfigurasi sementara tidak terdeteksi.
- **Tidak membandingkan hasil dengan requirement:** Butir penilaian terlewat walaupun jaringan tampak berfungsi.

## Troubleshooting

Jika jaringan tidak sesuai requirement:

1. Tentukan lapisan bermasalah dengan uji dari bawah ke atas: link, VLAN, gateway, routing, layanan, kebijakan.
2. Bandingkan hasil `show` dengan tabel rencana, terutama IP, VLAN, dan mask.
3. Pada konektivitas lintas segmen, jalankan `traceroute` untuk melihat hop terakhir yang berhasil.
4. Pada masalah kebijakan, periksa counter ACL dan arah penerapannya.
5. Pada masalah NAT, periksa peran inside dan outside, ACL NAT, dan default route.
6. Ubah satu hal pada satu waktu, lalu uji ulang.

## Latihan Praktik

1. Dari dokumen requirement singkat, susun tabel VLAN, subnet VLSM, dan matriks uji tanpa mengonfigurasi apa pun.
2. Bangun topologi dua switch dan dua router dengan tiga VLAN, HSRP, dan OSPF, lalu verifikasi tiap lapisan.
3. Tambahkan DHCP relay, ACL, dan PAT, lalu lengkapi seluruh matriks uji.
4. Simpan konfigurasi, `reload` seluruh perangkat, dan ulangi uji kunci.
5. Catat waktu pengerjaan tiap tahap untuk menemukan tahap yang paling lambat.

## Checklist Pengetahuan

- [ ] Saya dapat mengubah requirement menjadi tabel pengalamatan, VLAN, dan matriks uji
- [ ] Saya dapat menjelaskan urutan implementasi dan alasannya
- [ ] Saya dapat mengintegrasikan VLAN, HSRP, OSPF, DHCP relay, ACL, dan NAT dalam satu topologi
- [ ] Saya dapat memverifikasi tiap lapisan sebelum melanjutkan
- [ ] Saya dapat mendokumentasikan konfigurasi secara ringkas
