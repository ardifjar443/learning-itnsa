---
title: Lab 03: Multi-VLAN, Trunk, dan Inter-VLAN Routing
track: network
month: 2027-01
order: 3
difficulty: Menengah
duration: 90 menit
tools: Cisco Packet Tracer / GNS3 / EVE-NG, Router Cisco IOS, 2 Switch Layer 2 Cisco
summary: Membangun jaringan tiga VLAN dengan trunk antar switch, routing antar VLAN melalui router-on-a-stick, STP/RSTP yang terkendali, EtherChannel, dan pengamanan port switch.
---

## Tujuan Lab

- Peserta mampu mensegmentasi jaringan menjadi beberapa VLAN dan menghubungkannya dengan trunk 802.1Q.
- Peserta mampu menyediakan routing antar VLAN dan memastikan topologi Layer 2 bebas loop.
- Peserta mampu mengamankan port switch dan membuktikan seluruh konfigurasi lewat verifikasi.

## Alat yang Dibutuhkan

- Simulator jaringan **Cisco Packet Tracer** atau **GNS3 / EVE-NG**
- 1 Router Cisco (`R1`), 2 Switch Layer 2 (`SW1`, `SW2`)
- 6 PC (`PC-GURU1`, `PC-GURU2`, `PC-SISWA1`, `PC-SISWA2`, `PC-ADMIN1`, `PC-ADMIN2`)
- Kabel straight-through dan crossover (virtual)

## Topologi dan Lingkungan

`R1` terhubung ke `SW1` melalui `Gi0/0`. `SW1` dan `SW2` terhubung oleh dua kabel paralel (`Fa0/23` dan `Fa0/24` pada kedua switch). `SW1` melayani `PC-GURU1`, `PC-SISWA1`, dan `PC-ADMIN1` pada `Fa0/1`-`Fa0/3`. `SW2` melayani `PC-GURU2`, `PC-SISWA2`, dan `PC-ADMIN2` pada `Fa0/1`-`Fa0/3`.

```topology
title: Lab 03 — Multi-VLAN, EtherChannel & Inter-VLAN
subtitle: Dua switch terhubung lewat bundle trunk LACP dan dirutekan oleh R1
node r1 [router] "R1 (ROAS)" ip: Gi0/0 Subint @ 1,0
node sw1 [switch] "SW1" ip: Fa0/23-24 @ 0,1
node sw2 [switch] "SW2" ip: Fa0/23-24 @ 2,1
node c1 [pc] "PC SW1" ip: VLAN 10/20/30 @ 0,2
node c2 [pc] "PC SW2" ip: VLAN 10/20/30 @ 2,2
link r1 == sw1 "Gi0/0 Trunk"
link sw1 == sw2 "LACP (Fa0/23-24)"
link sw1 -- c1 "Fa0/1-3"
link sw2 -- c2 "Fa0/1-3"
note: Bundle dua kabel fisik Fa0/23-24 dengan LACP agar bebas loop dan memiliki redundansi link.
```

Rencana VLAN dan pengalamatan:

| VLAN | Nama | Jaringan | Gateway (`R1`) | Rentang host |
|---|---|---|---|---|
| 10 | GURU | `192.168.10.0/26` | `192.168.10.1` | `.2` - `.62` |
| 20 | SISWA | `192.168.10.64/26` | `192.168.10.65` | `.66` - `.126` |
| 30 | ADMIN | `192.168.10.128/27` | `192.168.10.129` | `.130` - `.158` |
| 99 | NATIVE | tidak dirutekan | â€” | â€” |

PC memakai alamat statis: host pertama pada rentang untuk PC di `SW1` dan host kedua untuk PC di `SW2`. Port yang tidak terpakai harus dikarantina pada VLAN 99.

## Soal Praktik

Kerjakan seluruh konfigurasi secara mandiri. Peserta bebas menentukan cara dan urutan kerja.

- Buat VLAN 10, 20, 30, dan 99 dengan nama sesuai tabel pada kedua switch.
- Tempatkan setiap PC pada VLAN yang sesuai dan konfigurasikan alamat IP statisnya.
- Hubungkan `SW1` dan `SW2` dengan dua kabel yang digabung sebagai satu jalur logis memakai LACP. Jalur ini harus berupa trunk yang hanya meneruskan VLAN 10, 20, 30, dan 99 dengan VLAN 99 sebagai native.
- Hubungkan `SW1` ke `R1` dengan trunk, lalu sediakan gateway ketiga VLAN sesuai tabel.
- Pastikan `SW1` menjadi root bridge untuk seluruh VLAN dan gunakan mode spanning tree yang konvergen cepat. Port PC harus langsung aktif dan terlindungi dari BPDU yang tidak sah.
- Batasi setiap port PC agar hanya menerima satu perangkat, dan MAC pertama yang terdeteksi harus tersimpan otomatis. Pelanggaran harus mematikan port.
- Nonaktifkan port yang tidak terpakai dan pindahkan ke VLAN 99.
- Aktifkan akses SSH versi 2 pada `SW1` dari jaringan VLAN 30 saja.
- Simpan seluruh konfigurasi pada semua perangkat.
- Verifikasi konektivitas lintas VLAN dan lintas switch, serta ketahanan terhadap putusnya salah satu kabel antar switch.

## Hasil yang Diharapkan

- Semua PC dengan VLAN yang sama dapat saling ping walaupun berada di switch berbeda.
- Semua PC dapat melakukan ping ke gateway masing-masing dan ke PC pada VLAN lain.
- Kedua kabel antar switch tampil sebagai satu bundel yang aktif, dan bundel tersebut berstatus trunk dengan VLAN native 99.
- `SW1` terlihat sebagai root bridge untuk VLAN 10, 20, 30, dan 99.
- Saat salah satu kabel antar switch diputus, konektivitas tetap berjalan tanpa putus yang berkepanjangan.
- Menyambungkan perangkat lain pada port PC membuat port berstatus `err-disabled`.
- SSH ke `SW1` berhasil dari VLAN 30 dan gagal dari VLAN 10 atau VLAN 20.
- Konfigurasi tetap ada setelah perangkat di-`reload`.

## Kriteria Penilaian

- [ ] VLAN 10, 20, 30, dan 99 ada dengan nama benar pada kedua switch dan port PC berada pada VLAN yang tepat
- [ ] Bundel LACP antar switch aktif, berstatus trunk, hanya meneruskan VLAN yang diminta, dan native VLAN 99
- [ ] Routing antar VLAN berhasil untuk seluruh pasangan PC lintas VLAN dan lintas switch
- [ ] `SW1` menjadi root bridge untuk semua VLAN dan port PC terlindungi dari loop serta BPDU liar
- [ ] Port security satu MAC dengan pembelajaran otomatis aktif pada seluruh port PC dengan tindakan shutdown
- [ ] Port tidak terpakai nonaktif dan berada pada VLAN 99
- [ ] SSH versi 2 ke `SW1` hanya dapat dilakukan dari VLAN 30
- [ ] Konfigurasi tersimpan dan tetap aktif setelah `reload`
