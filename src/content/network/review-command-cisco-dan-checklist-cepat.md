---
title: Review Command Cisco IOS dan Checklist Verifikasi Cepat
month: 2027-05
order: 1
difficulty: Lanjutan
duration: 60 menit
prerequisites: Seluruh materi Network Desember sampai April
summary: Ringkasan cepat perintah konfigurasi dan verifikasi Cisco IOS per topik (dasar, VLAN, trunk, STP, EtherChannel, routing, DHCP, ACL, NAT, HSRP, VPN, keamanan), daftar kesalahan yang paling sering menghilangkan poin, dan checklist akhir sebelum waktu habis.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menyebutkan kerangka perintah konfigurasi untuk setiap topik tanpa membuka catatan.
- Memilih perintah `show` yang tepat untuk membuktikan setiap konfigurasi.
- Mengenali topik yang masih lambat atau rawan keliru dan menjadwalkan remedial.
- Menjalankan checklist akhir sebelum waktu pengerjaan habis.

## Prasyarat

- Seluruh materi Network Desember sampai April, termasuk Integrasi Topologi dan Troubleshooting.

## Penjelasan Konsep

Pada tahap akhir, kecepatan dan akurasi lebih menentukan daripada pemahaman baru. Peserta yang hafal kerangka perintah dan perintah verifikasi dapat memakai waktu untuk menguji, bukan mengingat.

Prinsip kerja cepat:

- Setiap konfigurasi dipasangkan dengan **satu perintah `show` pembuktinya**.
- Simpan konfigurasi setelah tiap tahap stabil.
- Gunakan `?` dan `Tab` untuk melengkapi perintah, serta `show running-config | section <kata>` untuk memeriksa satu bagian saja.
- Salin nama, VLAN, dan IP persis seperti pada dokumen soal.

## Contoh Praktis

Soal meminta VLAN, trunk, EtherChannel, HSRP, OSPF, ACL, dan NAT pada satu topologi. Peserta yang hafal pasangan konfigurasi dan verifikasi mengerjakan tiap tahap, membuktikannya dengan satu perintah, lalu melanjutkan tanpa kembali mencari kesalahan di akhir.

## Perintah dan Konfigurasi

### 1. Pasangan konfigurasi dan verifikasi per topik

| Topik | Kerangka konfigurasi | Verifikasi |
|---|---|---|
| Dasar perangkat | `hostname`, `enable secret`, `banner motd`, `service password-encryption`, `copy running-config startup-config` | `show running-config` |
| SSH | `ip domain-name`, `crypto key generate rsa`, `username ... secret`, `ip ssh version 2`, `line vty 0 4` dengan `login local` dan `transport input ssh` | `show ip ssh` |
| IP interface | `ip address`, `no shutdown` | `show ip interface brief` |
| VLAN | `vlan <id>`, `name`, `switchport mode access`, `switchport access vlan` | `show vlan brief` |
| Trunk | `switchport mode trunk`, `switchport trunk allowed vlan`, `switchport trunk native vlan` | `show interfaces trunk` |
| EtherChannel | `channel-group <n> mode active` (LACP) | `show etherchannel summary` |
| STP | `spanning-tree mode rapid-pvst`, `spanning-tree vlan <id> root primary`, `portfast`, `bpduguard` | `show spanning-tree` |
| Router-on-a-stick | `interface Gi0/0.<vlan>`, `encapsulation dot1Q <vlan>`, `ip address` | `show ip interface brief` |
| HSRP | `standby version 2`, `standby <grup> ip`, `priority`, `preempt` | `show standby brief` |
| Static dan default route | `ip route <jaringan> <mask> <next-hop>` | `show ip route` |
| OSPF | `router ospf 1`, `router-id`, `network ... area 0`, `passive-interface` | `show ip ospf neighbor` |
| DHCP relay | `ip helper-address <server>` pada interface gateway | `show running-config \| include helper` |
| ACL | `ip access-list extended <nama>`, aturan, `ip access-group <nama> in` | `show access-lists` |
| NAT dan PAT | `ip nat inside`, `ip nat outside`, `ip nat inside source list <n> interface <int> overload` | `show ip nat translations` |
| Port security | `switchport port-security`, `maximum`, `mac-address sticky`, `violation` | `show port-security` |
| VPN GRE over IPsec | `interface Tunnel0`, `crypto isakmp policy`, `crypto ipsec profile`, `tunnel protection` | `show crypto isakmp sa` |
| IPv6 | `ipv6 unicast-routing`, `ipv6 address`, `ipv6 route` | `show ipv6 interface brief` |

> [!TIP]
> Hafalkan **pasangan**-nya. Jika Anda menulis konfigurasi tanpa langsung mengingat perintah pembuktinya, topik itu belum siap untuk lomba.

### 2. Perintah bantu yang menghemat waktu

```text
show running-config | section ospf
show running-config | include ip route
show running-config interface GigabitEthernet0/0
show ip interface brief | exclude unassigned
show interfaces status
show ip route | begin Gateway
terminal length 0
```

### 3. Daftar kesalahan yang paling sering menghilangkan poin

| Kesalahan | Cara menghindari |
|---|---|
| Lupa `no shutdown` | Cek `show ip interface brief` setelah mengatur interface |
| Lupa menyimpan konfigurasi | `copy running-config startup-config` setelah tiap tahap |
| VLAN belum dibuat sebelum dipakai | Buat VLAN dulu, lalu assign port |
| VLAN tidak diizinkan pada trunk | Cek `show interfaces trunk` |
| Native VLAN berbeda di dua ujung | Samakan nilainya di kedua sisi |
| Mask atau wildcard keliru | Hitung ulang dan cek dengan tabel rencana |
| Lupa `passive-interface` pada LAN client | Tambahkan pada semua interface ke client |
| `ip helper-address` terlupa | Periksa di setiap gateway segmen client |
| ACL salah arah atau urutan | Cek `show ip interface` dan counter |
| Lupa `permit ip any any` di akhir ACL | Periksa akhir daftar |
| NAT tanpa peran inside/outside | `show ip nat statistics` |
| Salah nama atau typo pada dokumen | Salin persis dari soal |

### 4. Remedial topik yang lambat atau rawan keliru

Setelah satu putaran latihan, catat waktu per topik, lalu atur prioritas:

| Topik | Waktu target | Waktu saya | Tindakan |
|---|---|---|---|
| VLAN dan trunk | 10 menit | | |
| EtherChannel dan STP | 10 menit | | |
| HSRP | 10 menit | | |
| OSPF | 10 menit | | |
| DHCP relay | 5 menit | | |
| ACL | 15 menit | | |
| NAT dan PAT | 10 menit | | |
| VPN site-to-site | 20 menit | | |

Topik dengan waktu melampaui target atau kesalahan berulang diulang dari awal tanpa melihat materi sampai lulus dua kali berturut-turut.

### 5. Checklist akhir sebelum waktu habis

```text
[ ] Hostname, password, banner, dan SSH sesuai dokumen
[ ] Semua interface up/up dan IP sesuai tabel
[ ] VLAN, trunk, EtherChannel, dan STP terbukti dengan show
[ ] Gateway dan HSRP: peran Active/Standby benar
[ ] Routing: semua jaringan ada di tabel routing
[ ] DHCP: client memperoleh IP dan gateway yang benar
[ ] ACL: kebijakan diuji dari tiap sisi, counter bertambah
[ ] NAT: tabel translasi terisi, server dipublikasikan sesuai soal
[ ] Port security dan port tidak terpakai sesuai soal
[ ] Konfigurasi disimpan pada semua perangkat
[ ] Uji akhir setelah reload (jika waktu memungkinkan)
```

## Output yang Diharapkan

```text
R1#show ip interface brief | exclude unassigned
Interface              IP-Address      OK? Method Status                Protocol
GigabitEthernet0/0.10  192.168.10.2    YES manual up                    up
GigabitEthernet0/0.20  192.168.10.66   YES manual up                    up
GigabitEthernet0/1     192.168.30.1    YES manual up                    up
GigabitEthernet0/2     203.0.113.2     YES manual up                    up
```

Seluruh baris pada checklist akhir dapat dicentang, dan konfigurasi tetap ada setelah `reload`.

## Kesalahan Umum

- **Menghafal perintah tanpa pasangan verifikasinya:** Konfigurasi tidak terbukti benar.
- **Mengabaikan topik yang lambat:** Waktu habis di topik yang sama saat lomba.
- **Tidak menyimpan konfigurasi:** Seluruh pekerjaan hilang saat `reload`.
- **Tidak melakukan uji akhir:** Kesalahan kecil terbawa sampai penilaian.

## Troubleshooting

Jika hasil `show` tidak sesuai harapan:

1. Periksa status interface lebih dulu.
2. Bandingkan nilai dengan tabel rencana.
3. Lihat bagian terkait dengan `show running-config | section <kata>`.
4. Ubah satu hal pada satu waktu dan uji ulang.

## Latihan Praktik

1. Tulis dari ingatan kerangka perintah untuk lima topik, lalu cocokkan dengan tabel.
2. Isi tabel remedial dengan waktu nyata Anda dan tentukan tiga topik prioritas.
3. Ulangi tiga topik tersebut hingga lulus dua kali berturut-turut tanpa membuka catatan.
4. Kerjakan satu topologi lengkap, simpan, `reload`, lalu lengkapi checklist akhir.

## Checklist Pengetahuan

- [ ] Saya hafal pasangan konfigurasi dan perintah verifikasi untuk setiap topik
- [ ] Saya tahu topik mana yang masih lambat dan sudah menjadwalkan remedial
- [ ] Saya dapat menjalankan checklist akhir dengan cepat
- [ ] Saya selalu menyimpan konfigurasi dan menguji ulang setelah reload
