---
title: Lab 09: Simulasi Integrasi Penuh Network dan Server
track: network
month: 2027-04
order: 9
difficulty: Lanjutan
duration: 240 menit
tools: Cisco Packet Tracer / GNS3 / EVE-NG, 2 Router tepi, 1 Router ISP, 2 Switch Layer 2, VM Debian 12 Server, PC Client
summary: Simulasi soal integrasi penuh berdurasi 3-4 jam. Peserta membangun jaringan kantor lengkap dari dokumen requirement, mulai dari VLAN, gateway cadangan, routing, NAT, dan ACL sampai layanan DNS, DHCP, web HTTPS, Samba, firewall, dan backup pada server Debian.
---

## Tujuan Lab

- Peserta mampu mengerjakan proyek integrasi end-to-end dari dokumen requirement tanpa panduan langkah demi langkah.
- Peserta mampu mengatur urutan kerja, membagi waktu, dan memverifikasi setiap lapisan secara mandiri.
- Peserta mampu membuktikan seluruh hasil kerja dengan checklist penilaian mandiri.

## Alat yang Dibutuhkan

- Simulator jaringan **Cisco Packet Tracer** atau **GNS3 / EVE-NG**
- 2 Router tepi (`R1`, `R2`), 1 Router ISP (`ISP`), 2 Switch Layer 2 (`SW1`, `SW2`)
- 1 VM Debian 12 Server (`srv1`), 1 Host Internet (`NET-HOST`)
- PC Client untuk segmen GURU, SISWA, dan ADMIN
- Stopwatch untuk mencatat waktu pengerjaan

## Topologi dan Lingkungan

```topology
title: Lab 09 — Simulasi Integrasi Penuh (PT Cahaya Nusantara)
subtitle: Dual router edge, EtherChannel antar switch, server pusat, dan koneksi ISP
node ext [pc] "NET-HOST" ip: Penguji Luar @ 1,0
node isp [cloud] "ISP" @ 1,1
node r1 [router] "R1" ip: Edge 1 @ 0,2
node r2 [router] "R2" ip: Edge 2 @ 2,2
node sw1 [switch] "SW1" ip: Distribusi @ 1,3
node sw2 [switch] "SW2" ip: Akses / Server @ 2,3
node srv [linux] "srv1" ip: Layanan Pusat @ 2,4
link ext -- isp "WAN"
link isp -- r1 "Uplink 1"
link isp -- r2 "Uplink 2"
link r1 == sw1 "Trunk"
link r2 == sw1 "Trunk"
link sw1 == sw2 "Bundle 2 Kabel"
link sw2 -- srv "LAN Server"
note: Kerjakan end-to-end sesuai requirement soal tanpa panduan langkah konfigurasi.
```

Perusahaan fiktif **PT Cahaya Nusantara** membutuhkan jaringan kantor dengan dua router tepi, dua switch, satu server, dan satu koneksi ke ISP. `SW1` dan `SW2` terhubung dengan dua kabel paralel. `R1` dan `R2` terhubung ke `SW1`, serta masing-masing ke `ISP`. `srv1` terhubung ke `SW2`. `NET-HOST` berada di belakang `ISP`.

Blok jaringan internal: `172.16.0.0/22`. Peserta wajib membaginya dengan VLSM sesuai kebutuhan host.

| Segmen | VLAN | Kebutuhan host | Catatan |
|---|---|---|---|
| GURU | 10 | 100 | Gateway cadangan wajib |
| SISWA | 20 | 200 | Gateway cadangan wajib |
| ADMIN | 30 | 30 | Gateway cadangan wajib |
| SERVER | 40 | 10 | Menjadi lokasi `srv1` |
| Link antar router | - | 2 per link | `/30` |
| Native VLAN | 99 | - | Tidak dirutekan |

Pengalamatan lain:

| Elemen | Nilai |
|---|---|
| Link `R1` ke `ISP` | `203.0.113.0/29` (`R1` `.2`, `ISP` `.1`) |
| Link `R2` ke `ISP` | `198.51.100.0/29` (`R2` `.2`, `ISP` `.1`) |
| `NET-HOST` | `8.8.8.8/24` |
| Domain internal | `cahaya.local` |
| Server | `srv1`, alamat sesuai hasil VLSM pada VLAN 40 |

Kebijakan akses:

| Asal | Tujuan | Kebijakan |
|---|---|---|
| ADMIN | Semua | Diizinkan |
| GURU | Server | Hanya DNS, HTTPS, dan Samba share `guru` |
| SISWA | Server | Hanya DNS dan HTTPS |
| SISWA | Jaringan GURU dan ADMIN | Ditolak |
| Semua segmen | Internet | Diizinkan |
| Internet | Server | Hanya HTTPS |
| Manajemen router dan switch | Semua | Hanya dari ADMIN lewat SSH versi 2 |

Kebutuhan layanan pada `srv1`:

| Layanan | Kebutuhan |
|---|---|
| DNS | Zona `cahaya.local` dengan forward dan reverse; nama `www`, `portal`, dan `ns1`; alias `web` ke `www`; hanya melayani jaringan internal |
| DHCP | Membagikan alamat untuk VLAN 10, 20, dan 30 dengan gateway dan DNS yang benar; rentang tidak mencakup alamat tetap |
| Web | Dua situs `www.cahaya.local` dan `portal.cahaya.local` dengan HTTPS dari CA internal `CN-CA`; HTTP dialihkan ke HTTPS |
| Samba | Share `umum` (baca saja tanpa login), `guru` (grup `guru`), dan `arsip` (grup `admin`) |
| Backup | Arsip `/etc` dan direktori web dan share harian pukul 02.00 dengan retensi 7 hari |
| Firewall | Policy tolak, hanya layanan yang disebut kebijakan yang terbuka |
| SSH | Autentikasi kunci, login `root` ditolak, hanya user `admin1` dan `admin2` |

## Soal Praktik

Kerjakan seluruh konfigurasi secara mandiri dalam waktu 3-4 jam. Jangan membuka tutorial eksternal. Peserta menentukan sendiri urutan pengerjaan dan rencana pengalamatan.

- Buat rencana pengalamatan VLSM dari blok `172.16.0.0/22` yang memenuhi kebutuhan host tanpa tumpang tindih.
- Konfigurasikan identitas perangkat, proteksi akses, dan SSH versi 2 pada seluruh router dan switch sesuai kebijakan manajemen.
- Bangun segmentasi VLAN, trunk, dan bundel LACP antar switch dengan STP yang dapat diprediksi. Amankan port pengguna dan port tidak terpakai.
- Sediakan gateway cadangan untuk VLAN 10, 20, dan 30 dengan pembagian peran antar router dan penurunan prioritas saat jalur ISP terputus.
- Hubungkan semua jaringan internal dan ISP dengan routing yang tetap berjalan saat salah satu router tepi mati.
- Sediakan akses internet untuk seluruh segmen dan publikasi layanan HTTPS pada `srv1`. Lalu lintas internal tidak boleh ikut diterjemahkan.
- Terapkan seluruh kebijakan akses pada tabel secara efisien.
- Pasang dan konfigurasikan seluruh layanan pada `srv1` sesuai tabel layanan, termasuk penyediaan DHCP lintas segmen.
- Terapkan firewall, hardening SSH, dan backup terjadwal pada `srv1`.
- Pastikan seluruh layanan dan konfigurasi tetap aktif setelah perangkat di-`reload` atau di-reboot.
- Buat dokumentasi ringkas berupa tabel pengalamatan, tabel VLAN, dan ringkasan kebijakan akses.
- Verifikasi seluruh hasil dan catat waktu penyelesaian tiap bagian.

## Hasil yang Diharapkan

- Rencana VLSM memenuhi seluruh kebutuhan host dan tidak ada rentang yang tumpang tindih.
- Setiap perangkat dapat dikelola lewat SSH versi 2 hanya dari ADMIN.
- VLAN yang sama saling terhubung lintas switch, dan bundel antar switch tetap berjalan saat satu kabel diputus.
- Setiap segmen memiliki gateway aktif, dan peran berpindah ke router lain saat router utamanya dimatikan.
- Client pada VLAN 10, 20, dan 30 memperoleh alamat, gateway, dan DNS yang benar secara otomatis.
- Nama `www`, `portal`, `ns1`, dan alias `web` terselesaikan dengan benar, serta query balik mengembalikan nama server.
- Kedua situs terbuka lewat HTTPS tanpa peringatan sertifikat pada client yang mempercayai CA, dan HTTP dialihkan ke HTTPS.
- Seluruh baris kebijakan akses terbukti dari masing-masing sisi.
- Seluruh segmen dapat mengakses `NET-HOST`, dan `NET-HOST` hanya dapat mengakses HTTPS pada server.
- Lalu lintas antar jaringan internal tidak diterjemahkan.
- Share Samba bekerja sesuai hak akses grup.
- Arsip backup bertanggal muncul dengan retensi 7 hari dan jadwal harian terpasang.
- Firewall hanya membuka layanan yang diperlukan.
- Seluruh konfigurasi dan layanan bertahan setelah reload dan reboot.
- Dokumentasi tersedia dan sesuai dengan kondisi sebenarnya.

## Kriteria Penilaian

- [ ] Rencana VLSM benar, efisien, dan tidak tumpang tindih
- [ ] Dasar perangkat dan SSH versi 2 sesuai kebijakan manajemen
- [ ] VLAN, trunk, LACP, STP, dan keamanan port berfungsi
- [ ] Gateway cadangan berjalan dengan pembagian peran dan penurunan prioritas
- [ ] Routing menyeluruh dan tetap berjalan saat satu router tepi mati
- [ ] Akses internet dan publikasi HTTPS berfungsi tanpa menerjemahkan lalu lintas internal
- [ ] Seluruh kebijakan akses sesuai tabel pada kedua arah
- [ ] DHCP lintas segmen membagikan parameter yang benar
- [ ] DNS forward dan reverse benar serta hanya melayani jaringan internal
- [ ] Dua situs HTTPS dari CA internal berfungsi dan HTTP dialihkan
- [ ] Samba sesuai hak akses grup
- [ ] Backup terjadwal dengan retensi 7 hari
- [ ] Firewall dan hardening SSH sesuai kebijakan
- [ ] Semua tetap aktif setelah reload dan reboot
- [ ] Dokumentasi lengkap dan akurat
