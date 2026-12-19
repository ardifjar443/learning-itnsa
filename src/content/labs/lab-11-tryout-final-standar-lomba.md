---
title: Lab 11: Tryout Final Berstandar Waktu Lomba dan Audit Hasil
track: network
month: 2027-05
order: 11
difficulty: Lanjutan
duration: 240 menit
tools: Cisco Packet Tracer / GNS3 / EVE-NG, Router dan Switch Cisco IOS, 2 VM Debian 12 Server, PC Client, Stopwatch
summary: Tryout final berstandar waktu lomba yang menggabungkan modul Network Infrastructure dan Linux Environment, ditutup dengan audit hasil konfigurasi memakai checklist penilaian dan evaluasi kesalahan.
---

## Tujuan Lab

- Peserta mampu menyelesaikan soal gabungan Network dan Linux dalam batas waktu lomba tanpa membuka tutorial eksternal.
- Peserta mampu mengaudit hasil kerjanya sendiri memakai checklist penilaian sebelum waktu habis.
- Peserta mampu mengevaluasi kesalahan dan menentukan topik remedial berdasarkan hasil tryout.

## Alat yang Dibutuhkan

- Simulator jaringan **Cisco Packet Tracer** atau **GNS3 / EVE-NG**
- 2 Router tepi (`R1`, `R2`), 1 Router ISP (`ISP`), 2 Switch Layer 2 (`SW1`, `SW2`)
- 2 VM Debian 12 Server (`srv1`, `srv2`), 1 Host Internet (`NET-HOST`), PC Client
- Stopwatch dan lembar catatan waktu
- Pengawas atau rekan yang memeriksa kepatuhan aturan pelaksanaan

## Aturan Pelaksanaan

| Aturan | Ketentuan |
|---|---|
| Durasi total | 4 jam, terdiri dari 3 jam 30 menit pengerjaan dan 30 menit audit akhir |
| Bahan rujukan | Hanya dokumen soal; tidak boleh membuka materi, catatan, atau tutorial eksternal |
| Pembagian modul | Peserta bebas membagi waktu antara modul Network dan modul Linux |
| Urutan | Bebas, tetapi dicatat pada lembar waktu |
| Penyimpanan | Konfigurasi perangkat jaringan wajib disimpan sebelum audit |
| Reboot | Seluruh server dan perangkat jaringan di-reboot sekali pada awal audit |

## Topologi dan Lingkungan

Perusahaan fiktif **CV Samudra Teknologi** membangun jaringan kantor pusat dengan dua router tepi, dua switch, dua server, dan koneksi ke ISP. `srv1` berperan sebagai server infrastruktur utama dan `srv2` sebagai server aplikasi dan penyimpanan.

```topology
title: Lab 11 — Tryout Final Standar Lomba (CV Samudra Teknologi)
subtitle: Topologi penuh dua router, dua switch, dan dua server untuk simulasi akhir Kabupaten
node isp [cloud] "ISP" @ 1,0
node r1 [router] "R1" ip: Edge 1 @ 0,1
node r2 [router] "R2" ip: Edge 2 @ 2,1
node sw1 [switch] "SW1" ip: Core/LAN @ 0,2
node sw2 [switch] "SW2" ip: Server Farm @ 2,2
node srv1 [linux] "srv1" ip: Infrastruktur Utama @ 1,3
node srv2 [linux] "srv2" ip: Aplikasi & Storage @ 2,3
link isp -- r1 "Uplink 1"
link isp -- r2 "Uplink 2"
link r1 == sw1 "Trunk"
link r2 == sw2 "Trunk"
link sw1 == sw2 "EtherChannel"
link sw2 -- srv1 "VLAN Server"
link sw2 -- srv2 "VLAN Server"
note: Alokasikan waktu untuk audit dan verifikasi seluruh kriteria penilaian sebelum waktu ujian habis.
```

Blok jaringan internal: `10.20.0.0/23`. Peserta menentukan sendiri pembagian VLSM sesuai kebutuhan.

| Segmen | VLAN | Kebutuhan host | Catatan |
|---|---|---|---|
| OPERASIONAL | 10 | 120 | Gateway cadangan wajib |
| KEUANGAN | 20 | 40 | Gateway cadangan wajib |
| TAMU | 30 | 60 | Hanya akses internet |
| MANAJEMEN | 40 | 14 | Satu-satunya segmen pengelola perangkat |
| SERVER | 50 | 10 | Lokasi `srv1` dan `srv2` |
| Native VLAN | 99 | - | Tidak dirutekan |

Pengalamatan lain:

| Elemen | Nilai |
|---|---|
| Link `R1` ke `ISP` | `203.0.113.0/29` (`R1` `.2`, `ISP` `.1`) |
| Link `R2` ke `ISP` | `198.51.100.0/29` (`R2` `.2`, `ISP` `.1`) |
| Link `R1` ke `R2` | `/30` dari blok internal |
| `NET-HOST` | `8.8.4.4/24` |
| Domain internal | `samudra.local` |

Kebijakan akses:

| Asal | Tujuan | Kebijakan |
|---|---|---|
| MANAJEMEN | Semua perangkat | SSH versi 2 diizinkan |
| Selain MANAJEMEN | Router dan switch | Ditolak |
| OPERASIONAL | Server | DNS, HTTPS, dan share `operasional` |
| KEUANGAN | Server | DNS, HTTPS, dan share `keuangan` |
| KEUANGAN | OPERASIONAL | Ditolak |
| TAMU | Seluruh jaringan internal | Ditolak |
| TAMU | Internet | Diizinkan |
| Internet | Server | Hanya HTTPS pada `srv1` |

Kebutuhan layanan:

| Server | Layanan | Kebutuhan |
|---|---|---|
| `srv1` | DNS | Zona `samudra.local` dengan forward dan reverse; nama `www`, `app`, `ns1`; alias `portal` ke `www`; hanya melayani jaringan internal |
| `srv1` | DHCP | Rentang untuk VLAN 10, 20, dan 30 dengan gateway dan DNS yang benar; alamat tetap tidak ikut dibagikan |
| `srv1` | Web | Situs `www.samudra.local` dan `app.samudra.local` dengan HTTPS dari CA internal `SAMUDRA-CA`; HTTP dialihkan ke HTTPS |
| `srv2` | Samba | Share `operasional` (grup `operasional`), `keuangan` (grup `keuangan`), dan `umum` (baca saja tanpa login) |
| `srv2` | Storage | Volume logis berukuran 4 GB untuk data share, terpasang permanen pada `/data` |
| `srv2` | OpenVPN | Akses jarak jauh bagi satu akun, dapat menjangkau segmen SERVER |
| `srv1` dan `srv2` | Firewall | Policy tolak; hanya layanan yang dibutuhkan kebijakan yang terbuka |
| `srv1` dan `srv2` | SSH | Kunci saja, `root` ditolak, hanya user pengelola dari MANAJEMEN |
| `srv2` | Backup | Arsip harian `/etc` dan `/data` pukul 01.30 dengan retensi 7 hari, dicatat pada log sistem |

## Soal Praktik

Kerjakan seluruh konfigurasi secara mandiri dalam batas waktu. Peserta menentukan sendiri rencana, urutan, dan pembagian waktu.

- Susun rencana pengalamatan VLSM dari blok `10.20.0.0/23` yang efisien dan tidak tumpang tindih.
- Konfigurasikan dasar perangkat dan SSH versi 2 pada seluruh router dan switch sesuai kebijakan manajemen.
- Bangun VLAN, trunk, bundel antar switch, dan STP yang dapat diprediksi, serta amankan port pengguna dan port tidak terpakai.
- Sediakan gateway cadangan untuk VLAN 10 dan VLAN 20 dengan pembagian peran dan penurunan prioritas saat jalur ISP terputus.
- Hubungkan seluruh jaringan dengan routing yang tetap berjalan saat satu router tepi mati.
- Sediakan akses internet, publikasi HTTPS pada `srv1`, dan pastikan lalu lintas internal tidak diterjemahkan.
- Terapkan seluruh kebijakan akses secara efisien.
- Pasang seluruh layanan pada `srv1` dan `srv2` sesuai tabel kebutuhan, termasuk DHCP lintas segmen.
- Terapkan firewall, hardening SSH, dan backup terjadwal pada kedua server.
- Simpan seluruh konfigurasi dan pastikan semuanya bertahan setelah reboot.
- Lakukan audit akhir memakai kriteria penilaian di bawah, perbaiki temuan, dan catat butir yang belum terpenuhi.

## Hasil yang Diharapkan

- Rencana VLSM memenuhi seluruh kebutuhan host tanpa rentang yang tumpang tindih.
- Seluruh perangkat hanya dapat dikelola lewat SSH versi 2 dari segmen MANAJEMEN.
- Setiap segmen memiliki gateway aktif, dan peran berpindah saat router utamanya dimatikan.
- Client memperoleh alamat, gateway, dan DNS yang benar secara otomatis.
- Seluruh nama terselesaikan dengan benar, termasuk alias dan query balik.
- Kedua situs dapat dibuka lewat HTTPS tanpa peringatan sertifikat pada client yang mempercayai CA.
- Setiap baris pada tabel kebijakan terbukti dari sisi asal dan tujuan.
- Share Samba bekerja sesuai hak akses grup, dan data tersimpan pada volume yang terpasang permanen.
- Akun VPN dapat menyambung dan menjangkau segmen SERVER.
- Arsip backup bertanggal terbentuk dengan retensi 7 hari.
- Seluruh konfigurasi dan layanan bertahan setelah reboot.
- Lembar evaluasi berisi waktu per bagian, daftar butir gagal, dan tiga topik remedial.

## Kriteria Penilaian

- [ ] Rencana VLSM benar dan efisien
- [ ] Dasar perangkat dan SSH versi 2 sesuai kebijakan manajemen
- [ ] VLAN, trunk, bundel antar switch, STP, dan keamanan port berfungsi
- [ ] Gateway cadangan berjalan dengan pembagian peran dan penurunan prioritas
- [ ] Routing menyeluruh dan tahan terhadap matinya satu router tepi
- [ ] Akses internet dan publikasi HTTPS berfungsi tanpa menerjemahkan lalu lintas internal
- [ ] Seluruh kebijakan akses terbukti pada kedua arah
- [ ] DHCP lintas segmen benar
- [ ] DNS forward dan reverse benar dan hanya melayani jaringan internal
- [ ] Dua situs HTTPS dari CA internal berfungsi dan HTTP dialihkan
- [ ] Samba, volume logis, dan mount permanen sesuai kebutuhan
- [ ] OpenVPN berfungsi untuk satu akun menuju segmen SERVER
- [ ] Firewall dan hardening SSH sesuai kebijakan pada kedua server
- [ ] Backup terjadwal dengan retensi 7 hari dan pencatatan log
- [ ] Seluruh konfigurasi tersimpan dan bertahan setelah reboot
- [ ] Lembar evaluasi lengkap: waktu per bagian, butir gagal, dan tiga topik remedial
