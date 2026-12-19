---
title: Windows Server: IIS Web Server, File Sharing (SMB), dan NTFS
month: 2027-06
order: 3
difficulty: Menengah
duration: 40 menit
prerequisites: Windows Server AD DS, DNS, dan GPO
summary: Menyediakan layanan web internal dengan IIS (multi-site host header) dan berbagi folder aman melalui kombinasi Share Permission + NTFS Permission berbasis grup domain.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menginstal IIS Web Server dan mengonfigurasi beberapa situs web menggunakan **Host Header Binding**.
- Membuat folder bersama (SMB Share) pada Windows Server yang terintegrasi dengan grup keamanan AD DS.
- Menerapkan kombinasi **Share Permission** dan **NTFS Permission** dengan prinsip hak akses minimum (*least privilege*).
- Memverifikasi akses web dan file share dari komputer client domain.

## Prasyarat

- Domain Controller `WIN-DC01` (`10.10.10.10/24`) dengan DNS `provinsi.local` dan grup `GG-Staff` aktif.
- Client `WIN-CLI01` sudah bergabung ke domain.

## Penjelasan Konsep

Pada soal LKS ITNSA Provinsi, Windows Server sering diminta menjadi pusat kolaborasi file dan web internal:

- **IIS (Internet Information Services):** web server bawaan Windows Server (padanan Apache/Nginx). Satu alamat IP bisa melayani banyak domain dengan mengatur **Host Name Binding** (mirip Virtual Host).
- **SMB Share vs NTFS Permission:**
  - **Share Permission** hanya berlaku saat folder diakses melalui jaringan (`\\WIN-DC01\Share`).
  - **NTFS Permission** berlaku baik lokal maupun melalui jaringan (mengatur akses baca, ubah, tulis per subfolder/file).
  - **Aturan Emas:** Ketika keduanya diterapkan bersamaan, izin efektif yang berlaku adalah **yang paling ketat (most restrictive)**.

## Contoh Praktis

`WIN-DC01` menyajikan situs internal `intranet.provinsi.local` via IIS serta berbagi folder `\\WIN-DC01\DokumenStaff` yang hanya dapat ditulis oleh anggota `GG-Staff`.

```topology
title: Layanan IIS & SMB File Server pada Windows Server
subtitle: Satu server Windows melayani situs web berbasis hostname dan folder berbagi terautentikasi
node dc [winserver] "WIN-DC01 (IIS+SMB)" ip: 10.10.10.10 @ 1,0
node staff [pc] "WIN-CLI01 (GG-Staff)" ip: Read/Write Share @ 0,1
node guest [pc] "User Luar Grup" ip: Akses Ditolak @ 2,1
link staff -- dc "HTTP :80 / SMB :445"
link guest -. dc "Access Denied"
note: Berikan izin Modify pada NTFS hanya untuk grup yang berhak dan hapus grup Users jika folder bersifat rahasia.
```

## Perintah dan Konfigurasi

Instalasi **IIS** dan pembuatan situs web dengan Host Header Binding:

```powershell
# 1. Instal role IIS Web Server beserta console manajemen
Install-WindowsFeature -Name Web-Server -IncludeManagementTools

# 2. Siapkan folder dan halaman HTML situs internal
New-Item -Path "C:\inetpub\intranet" -ItemType Directory -Force
"<h1>Portal Intranet Provinsi</h1>" | Set-Content "C:\inetpub\intranet\index.html"

# 3. Buat situs IIS dengan host header intranet.provinsi.local
Import-Module WebAdministration
New-Website -Name "Intranet" -Port 80 -HostHeader "intranet.provinsi.local" `
  -PhysicalPath "C:\inetpub\intranet"

# 4. Pastikan DNS record A tersedia
Add-DnsServerResourceRecordA -ZoneName "provinsi.local" -Name "intranet" -IPv4Address "10.10.10.10"
```

Pembuatan **SMB Share** dan pengaturan **NTFS Permission**:

```powershell
# 5. Buat folder fisik dan bagikan melalui SMB
New-Item -Path "C:\Data\DokumenStaff" -ItemType Directory -Force
New-SmbShare -Name "DokumenStaff" -Path "C:\Data\DokumenStaff" -FullAccess "PROVINSI\GG-Staff"

# 6. Sesuaikan NTFS Permission (nonaktifkan inheritance & beri izin Modify ke GG-Staff)
icacls "C:\Data\DokumenStaff" /inheritance:r
icacls "C:\Data\DokumenStaff" /grant "SYSTEM:(OI)(CI)F" "PROVINSI\Administrators:(OI)(CI)F" "PROVINSI\GG-Staff:(OI)(CI)M"
```

## Output yang Diharapkan

```text
# Akses web dari client (WIN-CLI01)
Invoke-WebRequest -Uri "http://intranet.provinsi.local" -UseBasicParsing | Select-Object StatusCode, Content
StatusCode Content
---------- -------
       200 <h1>Portal Intranet Provinsi</h1>

# Uji SMB Share dari client yang login sebagai anggota GG-Staff
Get-ChildItem "\\WIN-DC01\DokumenStaff"
```

> [!TIP]
> Praktik terbaik pada Windows Server: setel Share Permission ke `Change/Full` untuk grup `Authenticated Users` atau grup terkait, lalu kendalikan izin detail secara rapi di tab **Security (NTFS)** agar tidak membingungkan saat audit.

## Kesalahan Umum

- **Lupa mematikan inheritance pada NTFS:** Akun biasa di grup `Users` masih bisa membaca folder rahasia karena mewarisi izin dari `C:\`.
- **Host Header tidak cocok dengan DNS:** Mengakses via IP (`http://10.10.10.10`) justru membuka *Default Web Site*, bukan situs `intranet.provinsi.local`.
- **Menguji share dengan akun Administrator:** Selalu uji akses menggunakan akun biasa (misalnya `budi`) dan satu akun yang *tidak* berada di grup `GG-Staff` untuk membuktikan pembatasan benar-benar bekerja.

## Troubleshooting

1. Periksa status situs IIS: `Get-Website`.
2. Periksa daftar SMB share dan izinnya: `Get-SmbShare` dan `Get-SmbShareAccess -Name "DokumenStaff"`.
3. Periksa ACL NTFS saat ini: `icacls "C:\Data\DokumenStaff"`.
4. Cek port `80` dan `445` dari client: `Test-NetConnection 10.10.10.10 -Port 445`.

## Latihan Praktik

1. Tambahkan situs kedua di IIS bernama `Info` dengan Host Header `info.provinsi.local` dan DNS record A yang sesuai.
2. Buat folder share baru bernama `PublicRead` yang dapat dibaca semua user domain namun hanya bisa ditulis oleh anggota grup `GG-IT`.
3. Uji kedua share dari client menggunakan dua akun berbeda.

## Checklist Pengetahuan

- [ ] Saya dapat membuat beberapa situs web IIS pada satu IP dengan Host Header
- [ ] Saya memahami perbedaan Share Permission dan NTFS Permission beserta aturan *most restrictive*
- [ ] Saya dapat menggunakan `New-SmbShare` dan `icacls` untuk mengatur akses folder berbasis grup AD
- [ ] Saya selalu menguji izin dengan akun biasa dan akun tanpa akses
