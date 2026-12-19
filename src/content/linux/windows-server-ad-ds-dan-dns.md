---
title: Windows Server: Active Directory (AD DS), DNS, dan Domain Join
month: 2027-06
order: 1
difficulty: Menengah
duration: 45 menit
prerequisites: Pendahuluan Windows Server dan dasar DNS/IPv4
summary: Membangun Domain Controller Windows Server tingkat Provinsi menggunakan AD DS, DNS terintegrasi (forward & reverse zone), manajemen OU/User/Group, dan domain join client.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menginstal dan mempromosikan Windows Server menjadi Domain Controller (AD DS) untuk forest dan domain baru.
- Mengonfigurasi zona DNS forward dan reverse lookup yang terintegrasi dengan Active Directory.
- Membuat struktur Organizational Unit (OU), grup keamanan, dan akun pengguna sesuai skenario soal Provinsi.
- Menggabungkan komputer client Windows ke dalam domain dan memverifikasi autentikasi.

> [!NOTE]
> Sub bab ini merupakan bagian dari materi **Client Server Environment tingkat Provinsi**. Pastikan fondasi pengalamatan IP statis dan DNS pada materi pendahuluan Windows Server sudah dipahami sebelum memulai.

## Prasyarat

- VM Windows Server 2019/2022 (`WIN-DC01`) dengan RAM minimal 2 GB dan disk minimal 40 GB.
- 1 VM Windows 10/11 Client (`WIN-CLI01`) pada jaringan lokal (Host-Only/Internal) yang sama.
- Hostname, IP statis, gateway, dan DNS lokal sudah ditetapkan sebelum promosi AD DS.

## Penjelasan Konsep

**Active Directory Domain Services (AD DS)** adalah layanan direktori terpusat milik Microsoft yang menyimpan informasi user, grup, komputer, dan kebijakan keamanan dalam satu domain.

Komponen inti yang wajib dipahami pada lomba tingkat Provinsi:

- **Forest & Domain:** batas logis tertinggi (`forest`) yang berisi satu atau lebih domain (contoh: `provinsi.local`).
- **Domain Controller (DC):** server yang menjalankan AD DS, memproses autentikasi (Kerberos), dan biasanya sekaligus menjalankan **AD-integrated DNS**.
- **Organizational Unit (OU):** wadah untuk mengelompokkan user dan komputer (misalnya `Staff`, `IT`, `Client-PC`) agar kebijakan **Group Policy (GPO)** mudah diterapkan secara terarah.
- **Security Group:** digunakan untuk pemberian hak akses (folder share, akses aplikasi, delegasi) secara massal.

## Contoh Praktis

Sebuah kantor memiliki `WIN-DC01` sebagai pusat domain `provinsi.local` yang sekaligus menjadi server DNS internal untuk seluruh client.

```topology
title: Arsitektur AD DS & DNS Internal (Tingkat Provinsi)
subtitle: WIN-DC01 bertindak sebagai Domain Controller sekaligus DNS utama untuk client Windows
zone "Segmen Server" 0,1 0,1
zone "Segmen Client" 2,1 2,1
node r1 [router] "GW-LAN" ip: 10.10.10.1/24 @ 1,0
node dc [winserver] "WIN-DC01" ip: 10.10.10.10/24 @ 0,1
node cli [pc] "WIN-CLI01" ip: 10.10.10.50/24 @ 2,1
link r1 -- dc "Gateway"
link r1 -- cli "Gateway"
link cli -. dc "Kerberos + DNS :53"
note: Pastikan DNS client diarahkan ke 10.10.10.10 agar proses join domain provinsi.local berhasil.
```

## Perintah dan Konfigurasi

Seluruh langkah berikut dapat dijalankan melalui **PowerShell (Run as Administrator)** maupun *Server Manager*:

```powershell
# 1. Instal role AD DS dan DNS Server beserta management tools
Install-WindowsFeature -Name AD-Domain-Services, DNS -IncludeManagementTools

# 2. Promosikan server menjadi Domain Controller forest baru
$dsrm = ConvertTo-SecureString "P@ssw0rdDSRM!" -AsPlainText -Force
Install-ADDSForest `
  -DomainName "provinsi.local" `
  -DomainNetbiosName "PROVINSI" `
  -InstallDns:$true `
  -SafeModeAdministratorPassword $dsrm `
  -Force:$true
```

*(Server akan restart otomatis setelah promosi selesai.)*

Setelah login kembali sebagai `PROVINSI\Administrator`, buat **Reverse Lookup Zone**, **OU**, **Group**, dan **User**:

```powershell
# 3. Buat Reverse Lookup Zone untuk subnet 10.10.10.0/24
Add-DnsServerPrimaryZone -NetworkId "10.10.10.0/24" -ReplicationScope "Forest"

# 4. Buat record PTR untuk WIN-DC01 dan tambahkan record A contoh
Add-DnsServerResourceRecordA -ZoneName "provinsi.local" -Name "portal" -IPv4Address "10.10.10.20" -CreatePtr

# 5. Buat OU, Security Group, dan akun pengguna uji
New-ADOrganizationalUnit -Name "Staff" -Path "DC=provinsi,DC=local"
New-ADGroup -Name "GG-Staff" -GroupScope Global -Path "OU=Staff,DC=provinsi,DC=local"
$pwd = ConvertTo-SecureString "LksUser#2027" -AsPlainText -Force
New-ADUser -Name "Budi Santoso" -SamAccountName "budi" `
  -UserPrincipalName "budi@provinsi.local" `
  -Path "OU=Staff,DC=provinsi,DC=local" `
  -AccountPassword $pwd -Enabled $true
Add-ADGroupMember -Identity "GG-Staff" -Members "budi"
```

Di sisi client (`WIN-CLI01`), arahkan DNS ke `10.10.10.10` lalu lakukan join domain:

```powershell
Set-DnsClientServerAddress -InterfaceAlias "Ethernet0" -ServerAddresses 10.10.10.10
Add-Computer -DomainName "provinsi.local" -Restart
```

## Output yang Diharapkan

```text
# Verifikasi DNS forward & reverse dari client atau server
Resolve-DnsName WIN-DC01.provinsi.local
Name                        Type   TTL   Section    IPAddress
----                        ----   ---   -------    ---------
WIN-DC01.provinsi.local     A      3600  Answer     10.10.10.10

Resolve-DnsName 10.10.10.10
Name                        Type   TTL   Section    NameHost
----                        ----   ---   -------    --------
10.10.10.10.in-addr.arpa    PTR    3600  Answer     WIN-DC01.provinsi.local
```

> [!TIP]
> Selalu periksa DNS client sebelum `Add-Computer`. Pada lomba Provinsi, hampir semua kegagalan join domain disebabkan oleh DNS client yang salah atau jam sistem yang berbeda jauh.

## Kesalahan Umum

- **Password DSRM lemah:** Promosi forest gagal jika password tidak memenuhi kebijakan kompleksitas Windows.
- **Lupa membuat Reverse Lookup Zone:** Record PTR gagal dibuat dan verifikasi reverse lookup (`nslookup 10.10.10.10`) tidak menampilkan nama host.
- **Salah path OU (`DistinguishedName`):** Pastikan `DC=provinsi,DC=local` sesuai nama domain yang dipilih.
- **Adapter NAT aktif tanpa isolasi:** DNS publik dari adapter NAT terkadang mengintervensi resolusi nama domain internal.

## Troubleshooting

1. Periksa layanan inti AD DS & DNS: `Get-Service NTDS, DNS, Netlogon`.
2. Jalankan diagnosa Domain Controller: `dcdiag /test:dns` atau `dcdiag /q`.
3. Periksa keanggotaan domain di client: `Get-CimInstance Win32_ComputerSystem | Select-Object Name, Domain`.
4. Cek sinkronisasi waktu antara client dan DC: `w32tm /query /status`.

## Latihan Praktik

1. Promosikan VM Windows Server baru menjadi Domain Controller untuk domain latihan `lksprov.local`.
2. Buat dua OU (`IT` dan `Marketing`), masing-masing berisi satu grup keamanan dan dua user aktif.
3. Gabungkan satu PC client ke domain, lalu login menggunakan salah satu user di OU `Marketing`.

## Checklist Pengetahuan

- [ ] Saya memahami hubungan forest, domain, OU, dan Domain Controller
- [ ] Saya dapat menginstal dan mempromosikan AD DS serta DNS melalui Server Manager atau PowerShell
- [ ] Saya dapat membuat Reverse Lookup Zone dan record A/PTR
- [ ] Saya sudah menguji proses domain join dan login akun domain di client
