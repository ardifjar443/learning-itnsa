---
title: Lab 14: Integrasi Windows Server (AD DS, DNS, DHCP, GPO, IIS & SMB)
track: linux
month: 2027-06
order: 14
difficulty: Menengah
duration: 120 menit
tools: VMware/VirtualBox, ISO Windows Server 2019/2022, 1 Client Windows 10/11
summary: Soal praktik tingkat Provinsi untuk membangun lingkungan Client Server berbasis Windows Server secara menyeluruh dan teruji dari sisi client domain.
---

## Tujuan Lab

- Peserta mampu membangun Domain Controller Windows Server beserta layanan infrastruktur inti (DNS, DHCP, GPO, IIS, SMB) sesuai skenario lomba Provinsi.
- Peserta mampu memverifikasi autentikasi domain, pembagian IP otomatis, kebijakan GPO, dan pembatasan hak akses dari sisi client.

## Alat yang Dibutuhkan

- 1 VM Windows Server (`WIN-DC01`).
- 1 VM Client Windows 10/11 (`WIN-CLI01`) pada jaringan lokal terisolasi yang sama.

## Topologi dan Lingkungan

```topology
title: Lab 14 — Windows Server Domain Environment (Provinsi)
subtitle: WIN-DC01 melayani AD DS, DNS, DHCP, GPO, IIS, dan SMB bagi client domain
zone "Segmen Server" 0,1 0,1
zone "Segmen Client" 2,1 2,1
node gw [router] "GW-LAN" ip: 10.10.10.1/24 @ 1,0
node dc [winserver] "WIN-DC01" ip: 10.10.10.10/24 @ 0,1
node cli [pc] "WIN-CLI01" ip: DHCP Pool @ 2,1
link gw -- dc "Gateway"
link gw -- cli "Gateway"
link dc -. cli "AD/DNS/DHCP/GPO/SMB"
note: Nonaktifkan DHCP bawaan hypervisor agar WIN-CLI01 memperoleh alamat IP dari WIN-DC01.
```

| Perangkat | Alamat IP | Peran |
|---|---|---|
| `GW-LAN` | `10.10.10.1/24` | Gateway jaringan lokal |
| `WIN-DC01` | `10.10.10.10/24` | AD DS, DNS, DHCP, GPO, IIS, SMB |
| `WIN-CLI01` | Otomatis (DHCP) | Client domain uji |

## Soal Praktik

Selesaikan seluruh kebutuhan berikut secara mandiri pada `WIN-DC01` dan verifikasi dari `WIN-CLI01`:

- Tetapkan hostname `WIN-DC01`, IP statis, gateway, dan DNS lokal sesuai tabel lingkungan.
- Bangun forest dan domain Active Directory baru bernama `provinsi.local` lengkap dengan zona DNS forward dan reverse lookup untuk subnet `10.10.10.0/24`.
- Buat dua Organizational Unit (`Staff` dan `IT`), masing-masing memiliki satu grup keamanan (`GG-Staff` dan `GG-IT`) serta minimal dua akun pengguna aktif di tiap OU.
- Konfigurasikan layanan DHCP terotorisasi untuk membagikan alamat IP pada rentang `10.10.10.100–10.10.10.150/24` beserta option gateway, DNS internal, dan nama domain.
- Terapkan satu Group Policy Object pada OU `Staff` yang membatasi akses Control Panel bagi user di dalamnya, serta atur kebijakan password domain minimal 10 karakter.
- Sediakan satu situs web internal di IIS yang dapat diakses melalui nama `intranet.provinsi.local`.
- Buat satu folder berbagi SMB bernama `DokumenStaff` yang hanya mengizinkan baca/tulis bagi anggota `GG-Staff` dan menolak akses bagi user di luar grup tersebut.
- Hubungkan `WIN-CLI01` ke jaringan, pastikan memperoleh IP dari DHCP `WIN-DC01`, lalu gabungkan ke dalam domain `provinsi.local`.

## Hasil yang Diharapkan

- `WIN-CLI01` mendapatkan IP, gateway, dan DNS otomatis dari `WIN-DC01`.
- Resolusi DNS forward dan reverse untuk `WIN-DC01.provinsi.local` dan `intranet.provinsi.local` berhasil dari client.
- Login akun anggota `GG-Staff` di `WIN-CLI01` berhasil, kebijakan pembatasan Control Panel aktif, situs `http://intranet.provinsi.local` terbuka, dan folder `\\WIN-DC01\DokumenStaff` dapat dibaca/ditulis.
- Login akun anggota `GG-IT` (di luar `GG-Staff`) tidak dapat membuka atau menulis pada folder `DokumenStaff`.

## Kriteria Penilaian

- [ ] Hostname, IP statis, AD DS, serta DNS forward/reverse `provinsi.local` aktif
- [ ] Struktur OU (`Staff`, `IT`), grup keamanan, dan akun pengguna uji lengkap
- [ ] DHCP Server terotorisasi dan berhasil memberikan lease ke `WIN-CLI01`
- [ ] GPO pembatasan Control Panel aktif pada user di OU `Staff`
- [ ] Situs IIS `intranet.provinsi.local` dapat diakses dari client melalui nama domain
- [ ] Hak akses SMB + NTFS pada `DokumenStaff` sesuai aturan grup
- [ ] `WIN-CLI01` berhasil bergabung ke domain dan terverifikasi dengan akun non-Administrator
