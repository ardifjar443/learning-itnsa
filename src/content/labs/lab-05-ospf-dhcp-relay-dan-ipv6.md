---
title: Lab 05: OSPF Multi-Router, DHCP Relay, dan IPv6 Static Route
track: network
month: 2027-02
order: 5
difficulty: Menengah
duration: 90 menit
tools: Cisco Packet Tracer / GNS3 / EVE-NG, 3 Router Cisco IOS, 2 Switch Layer 2, Server Debian
summary: Menghubungkan tiga router dengan OSPF single-area, mendistribusikan alamat IP client lintas segmen lewat DHCP relay ke server pusat, serta menambahkan konektivitas IPv6 dengan static route.
---

## Tujuan Lab

- Peserta mampu membangun routing dinamis OSPF single-area pada beberapa router dan memastikan seluruh jaringan saling terjangkau.
- Peserta mampu menyediakan layanan alamat otomatis untuk segmen yang tidak berada satu jaringan dengan server DHCP.
- Peserta mampu mengonfigurasi pengalamatan dan routing IPv6 sederhana serta memverifikasinya.

## Alat yang Dibutuhkan

- Simulator jaringan **Cisco Packet Tracer** atau **GNS3 / EVE-NG**
- 3 Router Cisco (`R1`, `R2`, `R3`), 2 Switch Layer 2 (`SW1`, `SW2`)
- 1 Server Debian (`srv1`) sebagai server DHCP, 2 PC Client (`PC-A`, `PC-B`)

## Topologi dan Lingkungan

`R1` terhubung ke `R2` dan `R2` terhubung ke `R3` melalui link point-to-point. `srv1` berada pada LAN `R1` melalui `SW1`. `PC-A` berada pada LAN `R2` dan `PC-B` berada pada LAN `R3`, masing-masing melalui `SW2` dan switch segmennya.

```topology
title: Lab 05 — OSPF Multi-Router, DHCP Relay & IPv6
subtitle: Tiga router menjalankan OSPF dengan server DHCP terpusat di segmen R1
zone "OSPF Area 0" 0,0 2,0
node r1 [router] "R1" ip: Area 0 @ 0,0
node r2 [router] "R2" ip: Relay Helper @ 1,0
node r3 [router] "R3" ip: Relay Helper @ 2,0
node srv [linux] "srv1 (DHCP)" ip: LAN R1 @ 0,1
node pca [pc] "PC-A" ip: LAN R2 @ 1,1
node pcb [pc] "PC-B" ip: LAN R3 @ 2,1
link r1 -- r2 "P2P"
link r2 -- r3 "P2P"
link r1 -- srv "SW1"
link r2 -- pca "SW2"
link r3 -- pcb "SW3"
note: R2 dan R3 meneruskan broadcast permintaan DHCP dari client ke srv1 melalui DHCP relay.
```

Pengalamatan IPv4:

| Segmen | Jaringan | Alamat perangkat |
|---|---|---|
| LAN `R1` (server) | `192.168.30.0/24` | `R1` `.1`, `srv1` `.10` |
| Link `R1`-`R2` | `10.0.12.0/30` | `R1` `.1`, `R2` `.2` |
| Link `R2`-`R3` | `10.0.23.0/30` | `R2` `.1`, `R3` `.2` |
| LAN `R2` (client A) | `192.168.40.0/24` | `R2` `.1` |
| LAN `R3` (client B) | `192.168.50.0/24` | `R3` `.1` |

Pengalamatan IPv6:

| Segmen | Prefix | Alamat perangkat |
|---|---|---|
| LAN `R1` | `2001:db8:30::/64` | `R1` `::1`, `srv1` `::10` |
| Link `R1`-`R2` | `2001:db8:12::/64` | `R1` `::1`, `R2` `::2` |
| Link `R2`-`R3` | `2001:db8:23::/64` | `R2` `::1`, `R3` `::2` |
| LAN `R3` (client B) | `2001:db8:50::/64` | `R3` `::1`, `PC-B` `::10` |

Server `srv1` harus melayani pembagian alamat untuk LAN `R2` dan LAN `R3`:

| Jaringan | Rentang alamat dibagikan | Gateway | DNS |
|---|---|---|---|
| `192.168.40.0/24` | `.100` - `.150` | `192.168.40.1` | `192.168.30.10` |
| `192.168.50.0/24` | `.100` - `.150` | `192.168.50.1` | `192.168.30.10` |

## Soal Praktik

Kerjakan seluruh konfigurasi secara mandiri. Peserta bebas menentukan cara dan urutan kerja.

- Konfigurasikan seluruh alamat IPv4 sesuai tabel pada router dan `srv1`.
- Aktifkan routing dinamis OSPF single-area pada ketiga router. Setiap router harus memiliki router ID yang tetap dan mengumumkan jaringan yang terhubung langsung.
- Pastikan interface yang menghadap LAN client tidak mengirim pesan routing ke segmennya.
- Pasang dan konfigurasikan layanan DHCP pada `srv1` untuk kedua jaringan client sesuai tabel.
- Buat agar permintaan DHCP dari LAN `R2` dan LAN `R3` dapat sampai ke `srv1` dan dijawab dengan rentang yang benar.
- Atur `PC-A` dan `PC-B` agar memperoleh alamat secara otomatis.
- Konfigurasikan alamat IPv6 sesuai tabel pada interface router dan pada `srv1` serta `PC-B`.
- Sediakan routing IPv6 statis sehingga `srv1` dan `PC-B` dapat saling terhubung melalui ketiga router.
- Simpan seluruh konfigurasi pada semua router dan pastikan layanan DHCP aktif otomatis saat server boot.
- Verifikasi konektivitas IPv4 dan IPv6 antar seluruh LAN, serta pastikan routing tetap menemukan jalur setelah satu link diputus dan dipulihkan.

## Hasil yang Diharapkan

- Setiap router menampilkan hubungan neighbor OSPF dengan status penuh, dan tabel routing memuat semua jaringan IPv4 lewat OSPF.
- `PC-A` dan `PC-B` memperoleh alamat dalam rentang `.100` - `.150`, lengkap dengan gateway dan DNS yang benar.
- Server DHCP mencatat lease untuk kedua client pada log atau berkas lease.
- `PC-A` dapat melakukan ping ke `srv1`, ke `PC-B`, dan ke seluruh gateway.
- Ping IPv6 dari `srv1` ke `PC-B` berhasil, dan sebaliknya.
- Tidak ada pesan routing OSPF yang keluar ke segmen LAN client.
- Setelah link `R1`-`R2` diputus, tabel routing menampilkan perubahan dan setelah dipulihkan jaringan kembali terjangkau.
- Konfigurasi router tetap ada setelah `reload`, dan layanan DHCP aktif otomatis saat server dihidupkan ulang.

## Kriteria Penilaian

- [ ] Seluruh alamat IPv4 dan IPv6 sesuai tabel pada router, server, dan client
- [ ] Ketiga router membentuk hubungan OSPF penuh dengan router ID tetap, dan interface LAN client bersifat pasif
- [ ] DHCP server membagikan rentang, gateway, dan DNS yang benar untuk kedua jaringan client
- [ ] Permintaan DHCP lintas segmen berhasil sampai ke server pusat
- [ ] Konektivitas IPv4 menyeluruh antar semua LAN
- [ ] Konektivitas IPv6 dua arah antara `srv1` dan `PC-B` melalui routing statis
- [ ] Tabel routing beradaptasi saat link diputus dan dipulihkan
- [ ] Konfigurasi tersimpan dan layanan DHCP otomatis aktif setelah boot
