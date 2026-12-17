---
title: Lab 02: Subnetting /26 dan Konfigurasi SSH Router Cisco
track: network
month: 2026-12
order: 2
difficulty: Pemula
duration: 45 menit
tools: Cisco Packet Tracer / GNS3 / EVE-NG, Router Cisco IOS, Switch Layer 2
summary: Praktik merancang alokasi subnet /26 dari blok 192.168.10.0/24, mengonfigurasi interface router Cisco, dan mengamankan akses remote lewat SSHv2.
---

## Tujuan Lab

Peserta mampu menerjemahkan tabel rencana subnetting menjadi konfigurasi nyata pada router Cisco IOS, menguji konektivitas antar host dalam segmen, dan mengelola router melalui SSH versi 2.

## Alat yang Dibutuhkan

- Simulator jaringan **Cisco Packet Tracer** atau **GNS3 / EVE-NG**
- 1 unit Router Cisco (`R1`), 1 unit Switch (`SW1`), 1 server/PC (`srv1`), 1 PC Client (`PC-Client`)
- Kabel straight-through UTP (virtual)

## Topologi dan Lingkungan

![Topologi lab dasar](images/topologi-dasar.svg)

Blok jaringan awal `192.168.10.0/24` dipecah menjadi 4 subnet `/26`. Lab ini menggunakan **Subnet 1 (`192.168.10.0/26`)**:

| Perangkat | Port | IP Address | Subnet Mask | Default Gateway |
|---|---|---|---|---|
| `R1` | `Gi0/0` | `192.168.10.1` | `255.255.255.192` | — |
| `SW1` | Port akses default | (Layer 2 pass-through) | — | — |
| `srv1` | `NIC` | `192.168.10.10` | `255.255.255.192` | `192.168.10.1` |
| `PC-Client` | `NIC` | `192.168.10.20` | `255.255.255.192` | `192.168.10.1` |

## Soal Praktik

Kerjakan seluruh konfigurasi pada topologi secara mandiri. Peserta bebas menentukan cara dan urutan kerja yang digunakan.

- Terapkan pembagian subnet `/26` secara konsisten pada router, server, dan PC client sesuai tabel topologi.
- Konfigurasikan identitas dan interface gateway router `R1` sebagai `192.168.10.1/26`.
- Aktifkan akses administrasi remote router melalui SSH versi 2.
- Buat proteksi akses privileged EXEC dan akun lokal administrator.
- Konfigurasikan alamat IP statis pada `srv1` dan `PC-Client`.
- Pastikan konfigurasi tetap tersimpan dan aktif setelah router di-`reload`.
- Verifikasi konektivitas antar seluruh perangkat dan akses SSH ke router.

## Hasil yang Diharapkan

- Interface `GigabitEthernet0/0` pada `R1` berstatus `up/up` dengan IP `192.168.10.1/26`.
- Router melaporkan bahwa remote login hanya tersedia melalui SSH versi 2.
- `PC-Client` dapat melakukan ping ke `srv1` (`192.168.10.10`) dan ke gateway `R1` (`192.168.10.1`).
- Login jarak jauh menggunakan akun lokal `admin` berhasil dan masuk ke mode administrasi sesuai password yang ditetapkan peserta.
- Konfigurasi tersimpan di NVRAM (`startup-config`) sehingga tetap ada saat `reload`.

## Kriteria Penilaian

- [ ] Pembagian subnet `/26` diterapkan konsisten pada `R1`, `srv1`, dan `PC-Client`
- [ ] Interface `R1` aktif (`up/up`) dan ping antar seluruh perangkat berhasil 100%
- [ ] Router hanya menerima remote login lewat SSHv2 (bukan Telnet) menggunakan user `admin`
- [ ] Konfigurasi tersimpan di `startup-config` dan tetap aktif setelah `reload`
