---
title: Troubleshooting Konektivitas dan Routing Cisco Secara Terstruktur
month: 2027-04
order: 2
difficulty: Lanjutan
duration: 90 menit
prerequisites: VLAN, trunk, STP, EtherChannel, OSPF, DHCP relay, ACL, NAT/PAT, HSRP, dan integrasi topologi
summary: Metode diagnosis berlapis pada jaringan Cisco (link, VLAN, trunk, gateway, routing, DHCP, ACL, NAT, HSRP), katalog gejala dan penyebab umum, alat verifikasi, serta strategi membagi waktu pada soal troubleshooting berbatas waktu.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menerapkan alur diagnosis berlapis dari lapisan fisik sampai kebijakan akses.
- Memilih perintah `show` yang tepat untuk setiap lapisan.
- Mengenali gejala dan penyebab umum pada VLAN, trunk, routing, DHCP, ACL, NAT, dan HSRP.
- Memperbaiki kesalahan dengan perubahan sekecil mungkin lalu memverifikasinya.
- Membagi waktu dan mendokumentasikan temuan pada soal berbatas waktu.

## Prasyarat

- Seluruh materi Network Desember sampai Maret.
- Materi Membangun Topologi Terintegrasi dari Dokumen Requirement.

## Penjelasan Konsep

Pada soal troubleshooting, topologi sudah dikonfigurasi tetapi sejumlah kesalahan sengaja ditanam. Gejala biasanya berupa "PC tidak dapat mengakses X". Tugas peserta adalah menemukan lapisan yang bermasalah, bukan menebak perintah.

### Alur diagnosis

| Langkah | Pertanyaan | Contoh tindakan |
|---|---|---|
| 1. Gejala | Siapa tidak dapat mengakses apa? | Ulangi masalah, catat sumber dan tujuan |
| 2. Lokalisasi | Di lapisan atau hop mana terputus? | Ping bertahap, `traceroute` |
| 3. Penyebab | Konfigurasi mana yang menyimpang dari rencana? | Bandingkan `show` dengan tabel rencana |
| 4. Perbaikan | Perubahan terkecil apa yang memperbaiki? | Ubah satu hal |
| 5. Verifikasi | Apakah gejala hilang tanpa efek samping? | Uji ulang dan simpan konfigurasi |

### Ping bertahap dari sumber ke tujuan

Uji dengan urutan yang menyempitkan lokasi masalah:

| Urutan | Ping ke | Jika gagal, curigai |
|---|---|---|
| 1 | Alamat sendiri | IP atau interface PC |
| 2 | Gateway | VLAN, port access, trunk, HSRP |
| 3 | Interface router sisi seberang | Routing atau ACL |
| 4 | Host tujuan | Rute balik, ACL, atau firewall host |
| 5 | Nama host | DNS |

> [!TIP]
> Ping berhasil ke satu hop tetapi gagal ke hop berikutnya berarti masalah ada di antara keduanya. Gunakan `traceroute` untuk menemukan hop terakhir yang menjawab.

### Alat per lapisan

| Lapisan | Perintah |
|---|---|
| Interface | `show ip interface brief`, `show interfaces status`, `show interfaces <int>` |
| VLAN dan trunk | `show vlan brief`, `show interfaces trunk`, `show interfaces <int> switchport` |
| EtherChannel dan STP | `show etherchannel summary`, `show spanning-tree`, `show spanning-tree summary` |
| Gateway dan HSRP | `show standby brief`, `show ip interface <int>` |
| Routing | `show ip route`, `show ip protocols`, `show ip ospf neighbor`, `show ip ospf interface brief` |
| DHCP | `show ip dhcp binding`, `show running-config \| include helper` |
| ACL | `show access-lists`, `show ip interface <int> \| include access list` |
| NAT | `show ip nat translations`, `show ip nat statistics` |
| Keamanan switch | `show port-security`, `show interfaces status err-disabled` |
| Perubahan konfigurasi | `show running-config`, `show running-config \| section <kata>` |

### Disiplin waktu

- Batasi waktu per gejala, tandai yang belum ketemu, lalu lanjut.
- Kerjakan gejala yang mudah lebih dulu untuk mengamankan poin.
- Ubah satu hal pada satu waktu dan uji sebelum berpindah.
- Sisakan waktu untuk menyimpan konfigurasi dan uji akhir.

## Contoh Praktis

Gejala: `PC-SISWA` (`192.168.10.100`) tidak dapat mengakses `srv1` (`192.168.30.10`), padahal `PC-GURU` bisa.

```topology
title: Studi Kasus Troubleshooting Konektivitas
subtitle: Bandingkan jalur PC-GURU (normal) dengan PC-SISWA (gagal) untuk melokalisasi gangguan
node r1 [router] "R1 (Gateway/ACL)" @ 1,0
node sw1 [switch] "SW1" @ 1,1
node siswa [pc] "PC-SISWA" ip: 192.168.10.100 (X) @ 0,2
node guru [pc] "PC-GURU" ip: Bisa Akses (OK) @ 1,2
node srv [linux] "srv1" ip: 192.168.30.10 @ 2,2
link r1 == sw1 "Trunk"
link sw1 -. siswa "Cek IP/GW/ACL"
link sw1 -- guru "OK"
link sw1 -- srv "Tujuan"
note: Jika PC-GURU bisa namun PC-SISWA gagal, fokuskan pemeriksaan pada IP/gateway PC-SISWA, port VLAN, atau aturan ACL.
```

1. Ping dari `PC-SISWA` ke gateway `192.168.10.65` berhasil, jadi VLAN dan gateway beres.
2. Ping ke `192.168.30.10` gagal, sedangkan dari `PC-GURU` berhasil. Masalah spesifik pada SISWA.
3. `show ip interface Gi0/0.20` menunjukkan ACL terpasang pada arah masuk.
4. `show access-lists` memperlihatkan aturan `permit` layanan berada di bawah `deny` ke seluruh jaringan SERVER, dan counter aturan `permit` tidak bertambah.
5. Perbaiki urutan dengan memberi nomor urut yang tepat sehingga `permit` berada di atas `deny`.
6. Verifikasi: ping berhasil, counter bertambah.

## Perintah dan Konfigurasi

### 1. Pemeriksaan cepat awal

```text
show ip interface brief
show vlan brief
show interfaces trunk
show ip route
show running-config | include hostname
```

### 2. Katalog gejala dan penyebab umum

| Gejala | Penyebab yang sering ditanam | Pemeriksaan |
|---|---|---|
| Interface `down/down` | Kabel atau port salah; interface `shutdown` | `show ip interface brief`, `show interfaces status` |
| Interface `up/down` | Salah `encapsulation` atau mode | `show interfaces`, `show running-config interface` |
| Port status `err-disabled` | Port security atau BPDU guard | `show interfaces status err-disabled` |
| PC tidak dapat ping gateway | Port pada VLAN salah; VLAN belum dibuat; mask atau gateway PC salah | `show vlan brief`, `show interfaces <int> switchport` |
| VLAN sama beda switch tidak terhubung | VLAN tidak diizinkan pada trunk; native VLAN berbeda; mode trunk tidak sepakat | `show interfaces trunk` |
| Bundel EtherChannel tidak aktif | Mode LACP/PAgP tidak cocok; parameter port berbeda | `show etherchannel summary` |
| Loop atau jaringan lambat | STP tidak berjalan; mode STP berbeda | `show spanning-tree` |
| Ping antar VLAN gagal | Subinterface salah VLAN ID; `no shutdown` terlupa; gateway PC salah | `show ip interface brief`, `show running-config interface` |
| Dua router sama-sama `Active` | Versi HSRP, grup, atau virtual IP berbeda | `show standby brief` |
| Neighbor OSPF tidak terbentuk | Network statement salah; area atau timer berbeda; interface pasif | `show ip ospf neighbor`, `show ip protocols` |
| Neighbor OSPF `EXSTART` atau `2WAY` | MTU berbeda atau prioritas DR | `show ip ospf interface` |
| Rute tidak muncul di tabel | Jaringan belum diumumkan; rute statis salah next-hop | `show ip route`, `show ip protocols` |
| Ping terkirim tetapi tidak ada balasan | Rute balik tidak ada | `show ip route` pada router seberang |
| Client tidak mendapat IP | Tidak ada `ip helper-address`; server DHCP salah rentang | `show running-config \| include helper`, log server |
| Layanan tertentu ditolak | ACL salah arah atau urutan; wildcard mask salah | `show access-lists`, `show ip interface` |
| Internet tidak dapat diakses | Tidak ada default route; peran NAT inside/outside salah; ACL NAT tidak mencakup jaringan | `show ip nat statistics`, `show ip route` |
| SSH ke perangkat gagal | Tidak ada domain name atau kunci RSA; `transport input` salah; akun tidak ada | `show ip ssh`, `show running-config \| section line vty` |
| Konfigurasi hilang setelah `reload` | Lupa menyimpan | `show startup-config` |

### 3. Memeriksa trunk dan native VLAN

```text
show interfaces trunk
show interfaces GigabitEthernet0/1 switchport
```

Perhatikan kolom *Native vlan* dan *Vlans allowed and active in management domain*. VLAN yang tidak muncul pada kolom terakhir tidak melewati trunk.

### 4. Menelusuri jalur dengan traceroute

```text
traceroute 192.168.30.10
```

Hop terakhir yang menjawab menunjukkan batas jalur yang sehat. Masalah berada pada hop berikutnya atau pada rute balik.

### 5. Memperbaiki satu baris ACL tanpa menghapus seluruhnya

```text
show access-lists SISWA-IN
configure terminal
ip access-list extended SISWA-IN
 no 60
 55 permit tcp 192.168.10.64 0.0.0.63 host 192.168.30.10 eq 80
 end
```

### 6. Menyimpan dan menguji ulang

```text
copy running-config startup-config
show startup-config | include hostname
```

Setelah semua gejala selesai, ulangi matriks uji dan lakukan `reload` bila waktu memungkinkan.

### 7. Catatan temuan

```text
[1] Gejala    : PC-SISWA tidak dapat mengakses srv1
    Penyebab  : aturan permit berada di bawah deny pada ACL SISWA-IN
    Perbaikan : sisipkan aturan permit di nomor urut lebih kecil
    Verifikasi: ping dan akses web ke srv1 berhasil, counter bertambah
```

## Output yang Diharapkan

Sebelum perbaikan:

```text
R1#show access-lists SISWA-IN
Extended IP access list SISWA-IN
    10 deny ip 192.168.10.64 0.0.0.63 192.168.30.0 0.0.0.255 (12 matches)
    20 permit tcp 192.168.10.64 0.0.0.63 host 192.168.30.10 eq www
    30 permit ip any any (40 matches)
```

Setelah perbaikan:

```text
R1#show access-lists SISWA-IN
Extended IP access list SISWA-IN
    5 permit tcp 192.168.10.64 0.0.0.63 host 192.168.30.10 eq www (6 matches)
    10 deny ip 192.168.10.64 0.0.0.63 192.168.30.0 0.0.0.255 (12 matches)
    30 permit ip any any (44 matches)
```

Ping dari `PC-SISWA` ke `srv1` berhasil dan counter aturan `permit` bertambah setiap pengujian.

## Kesalahan Umum

- **Mengubah banyak konfigurasi sekaligus:** Penyebab sebenarnya tidak diketahui.
- **Tidak menguji bertahap dari gateway:** Waktu habis di lapisan yang salah.
- **Hanya memeriksa satu arah:** Rute balik yang hilang terlewat.
- **Mengabaikan status interface:** Mencari kesalahan routing padahal interface mati.
- **Menghapus seluruh ACL numbered untuk memperbaiki satu baris:** Seluruh kebijakan hilang.
- **Tidak membandingkan dengan tabel rencana:** Kesalahan IP atau mask tidak terlihat.
- **Lupa menyimpan konfigurasi setelah perbaikan:** Hilang setelah `reload`.
- **Berlama-lama pada satu gejala:** Gejala lain tidak tersentuh.

## Troubleshooting

Jika penyebab belum ditemukan:

1. Ulangi dari lapisan paling bawah: status interface, VLAN, trunk, lalu IP.
2. Bandingkan dengan perangkat serupa yang berfungsi.
3. Periksa kedua arah jalur, termasuk tabel routing perangkat seberang.
4. Lihat bagian yang berubah dengan `show running-config | section <kata>`.
5. Aktifkan `debug` seperlunya dan matikan dengan `undebug all`.
6. Tandai gejala tersebut dan lanjutkan ke gejala lain, lalu kembali bila waktu tersisa.

## Latihan Praktik

1. Minta rekan menanam lima kesalahan pada topologi integrasi, lalu temukan dan perbaiki dengan alur diagnosis.
2. Kerjakan lima kesalahan tersebut dengan batas waktu 40 menit dan catat waktu per gejala.
3. Untuk setiap kesalahan, tulis catatan temuan: gejala, penyebab, perbaikan, verifikasi.
4. Buat kesalahan khusus pada trunk (VLAN tidak diizinkan) dan HSRP (versi berbeda), lalu temukan dengan perintah `show` yang tepat.
5. Bandingkan waktu pengerjaan sebelum dan sesudah memakai alur terstruktur.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan alur diagnosis lima langkah
- [ ] Saya dapat melokalisasi masalah dengan ping bertahap dan traceroute
- [ ] Saya dapat memilih perintah `show` yang tepat untuk setiap lapisan
- [ ] Saya dapat mengenali gejala dan penyebab umum pada jaringan Cisco
- [ ] Saya dapat membagi waktu dan mendokumentasikan temuan
