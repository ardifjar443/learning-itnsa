---
title: Pendahuluan Windows Server (Bekal Client Server Environment)
month: 2026-12
order: 7
difficulty: Pemula
duration: 30 menit
prerequisites: Dasar jaringan IPv4 dan pemahaman peran server pada Linux
summary: Pengenalan dasar Windows Server, peran layanan inti (AD DS, DNS, DHCP), dan perbandingannya dengan Debian Linux sebagai bekal cadangan tingkat Kabupaten menuju Provinsi.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Memahami posisi Windows Server dalam modul **Client Server Environment**.
- Menjelaskan peran inti Windows Server (**AD DS**, **DNS**, **DHCP**, **File Server**, dan **IIS**) serta perbandingannya dengan padanan di Debian Linux.
- Membaca arsitektur dasar lingkungan client-server campuran (Windows Server + Linux + Client).
- Mengidentifikasi langkah persiapan awal ketika menemukan soal Windows Server di tingkat Kabupaten atau Provinsi.

> [!NOTE]
> Pada roadmap tingkat **Kabupaten**, fokus utama kita tetap **Debian Linux**. Sub bab ini disusun sebagai **pendahuluan dan bekal jaga-jaga** apabila soal Kabupaten menyertakan Windows Server, sekaligus menjadi jembatan sebelum mendalami Windows Server pada tingkat Provinsi.

## Prasyarat

- Memahami konsep IP statis, gateway, dan DNS pada sub bab sebelumnya.
- Mengenal peran layanan dasar server pada Linux (SSH, DNS, DHCP, Web, File Sharing).
- Opsional untuk praktik mandiri: VM Windows Server 2019/2022 Evaluation di VMware/VirtualBox.

## Penjelasan Konsep

Dalam kompetisi ITNSA, lingkungan **Client Server Environment** tidak selalu hanya berisi Linux. Di banyak kisi-kisi LKS (terutama tingkat Provinsi dan Nasional), peserta juga mengelola **Windows Server** sebagai pusat manajemen identitas dan layanan kantor.

**Peran Utama Windows Server:**

| Peran / Role | Fungsi Utama | Padanan di Debian Linux |
|---|---|---|
| **AD DS (Active Directory Domain Services)** | Mengelola user, grup, komputer, dan kebijakan terpusat (Group Policy / GPO) dalam satu domain | Samba AD DC / OpenLDAP |
| **DNS Server** | Resolusi nama domain internal (dan terintegrasi dengan AD DS) | BIND9 |
| **DHCP Server** | Membagikan alamat IP otomatis kepada client di jaringan | ISC DHCP / Kea |
| **IIS (Internet Information Services)** | Web server untuk aplikasi web berbasis Windows | Apache2 / Nginx |
| **File and Storage Services (SMB)** | Berbagi folder dan mengatur hak akses berbasis user/grup domain | Samba |
| **Remote Desktop (RDP)** | Akses administrasi jarak jauh berbasis GUI (port TCP `3389`) | SSH (port TCP `22`) |

**Perbedaan Cara Administrasi:**

- **Debian Linux:** Mayoritas berbasis **CLI** (SSH + file konfigurasi teks di `/etc/`). Ringan dan cepat diotomasi dengan Bash.
- **Windows Server:** Memiliki antarmuka **GUI** (*Server Manager*, MMC) dan juga **CLI modern** (*PowerShell*). Keduanya penting dikuasai agar konfigurasi tetap cepat dan rapi.

## Contoh Praktis

Sebuah sekolah/kantor memakai arsitektur campuran: router Cisco sebagai gateway, Windows Server sebagai **Domain Controller (AD DS + DNS + DHCP)** untuk PC Windows, dan Debian Server sebagai penyedia **Web HTTPS & Reverse Proxy**.

```topology
title: Arsitektur Dasar Client-Server Campuran (Linux + Windows Server)
subtitle: Contoh skenario kesiapan jaga-jaga Kabupaten & transisi ke Provinsi
zone "Segmen Server (VLAN 10)" 0,2 1,2
zone "Segmen Client (VLAN 20)" 2,2 2,2
node r1 [router] "R1-Gateway" ip: 192.168.10.1 / .20.1 @ 1,0
node sw1 [switch] "SW1-Core" @ 1,1
node linux [linux] "Debian-Web" ip: 192.168.10.10/24 @ 0,2
node ws [winserver] "WIN-DC01 (AD/DNS)" ip: 192.168.10.20/24 @ 1,2
node pc1 [pc] "PC-WinClient" ip: DHCP (VLAN 20) @ 2,2
link r1 == sw1 "G0/0 ↔ G0/1 (Trunk)"
link sw1 -- linux "Fa0/2 · VLAN 10"
link sw1 -- ws "Fa0/3 · VLAN 10"
link sw1 -- pc1 "Fa0/4 · VLAN 20"
note: WIN-DC01 menangani domain internal & DHCP client; Debian-Web menyediakan layanan web publik/internal.
```

## Perintah dan Konfigurasi

Saat baru menyalakan VM Windows Server, ada empat langkah awal yang selalu dikerjakan: **ubah nama komputer**, **pasang IP statis & DNS**, **pasang role lewat Server Manager / PowerShell**, dan **verifikasi konektivitas**.

Contoh pemeriksaan dan pengaturan awal melalui **PowerShell (Run as Administrator)**:

```powershell
# 1. Lihat nama adapter jaringan dan IP aktif
Get-NetIPAddress -AddressFamily IPv4

# 2. Pasang IP statis (sesuaikan InterfaceAlias dengan VM Anda)
New-NetIPAddress -InterfaceAlias "Ethernet0" `
  -IPAddress 192.168.10.20 -PrefixLength 24 -DefaultGateway 192.168.10.1

# 3. Arahkan DNS ke server sendiri (bila akan menjadi Domain Controller)
Set-DnsClientServerAddress -InterfaceAlias "Ethernet0" `
  -ServerAddresses 192.168.10.20

# 4. Ubah hostname komputer (memerlukan restart)
Rename-Computer -NewName "WIN-DC01" -Restart
```

Memeriksa role/fitur Windows Server yang sudah terpasang:

```powershell
# Melihat daftar role yang terinstal
Get-WindowsFeature | Where-Object Installed -eq $true

# Menguji resolusi DNS dan konektivitas ke gateway
Test-Connection 192.168.10.1 -Count 2
Resolve-DnsName example.internal -ErrorAction SilentlyContinue
```

## Output yang Diharapkan

```text
# Contoh keluaran Get-WindowsFeature setelah instalasi role dasar
Display Name                                            Name
------------                                            ----
[X] Active Directory Domain Services                    AD-Domain-Services
[X] DNS Server                                          DNS
[X] File and Storage Services                           FileAndStorage-Services
```

> [!TIP]
> Saat ujian praktik, biasakan mencatat **nama domain AD**, **IP Domain Controller**, dan **password DSRM (Directory Services Restore Mode)** karena ketiganya hampir pasti dibutuhkan kembali untuk join domain atau pemulihan.

## Kesalahan Umum

- **Membiarkan IP DHCP pada Domain Controller:** Server yang menjalankan AD DS/DNS wajib memakai IP statis agar client tidak kehilangan alamat server setelah restart.
- **Lupa mengarahkan DNS client ke Domain Controller:** PC Windows tidak akan bisa melakukan *join domain* jika DNS-nya masih mengarah ke ISP/Google (`8.8.8.8`) alih-alih IP AD DS/DNS internal.
- **Mengubah nama komputer setelah mempromosikan AD DS:** Ganti hostname (`WIN-DC01`) **sebelum** menginstal dan mempromosikan Active Directory.
- **Firewall Windows memblokir ping (ICMP):** Secara bawaan Windows Defender Firewall memblokir ICMP echo request sehingga uji `ping` terlihat gagal padahal jaringan sudah terhubung.

## Troubleshooting

Jika konfigurasi awal Windows Server bermasalah:

1. Periksa status interface dan alamat IP dengan `Get-NetIPAddress -AddressFamily IPv4`.
2. Periksa DNS server yang aktif dengan `Get-DnsClientServerAddress`.
3. Periksa konektivitas TCP ke layanan penting (misalnya port DNS `53` atau RDP `3389`) menggunakan `Test-NetConnection <IP> -Port <port>`.
4. Jika client gagal join domain, periksa kesesuaian waktu (NTP/jam sistem) antara client dan server — perbedaan lebih dari 5 menit dapat menggagalkan autentikasi Kerberos.

## Latihan Praktik

1. Buat sebuah VM Windows Server (opsional bila RAM mencukupi) atau buat tabel pemetaan padanan layanan antara Debian Linux dan Windows Server di catatan belajarmu.
2. Tentukan skema IP statis, hostname, dan alamat DNS untuk sebuah Domain Controller (`WIN-DC01`) yang terhubung ke router `192.168.10.1/24`.
3. Tuliskan urutan perintah PowerShell untuk memeriksa adapter, menetapkan IP statis, dan mengubah hostname tanpa melihat contoh di atas.

## Checklist Pengetahuan

- [ ] Saya memahami peran Windows Server dalam modul Client Server Environment
- [ ] Saya dapat menyebutkan padanan AD DS, DNS, DHCP, IIS, SMB, dan RDP pada Debian Linux
- [ ] Saya memahami mengapa fokus Kabupaten tetap Linux dan kapan Windows Server mulai dipakai
- [ ] Saya mengetahui empat konfigurasi awal wajib pada Windows Server baru (hostname, IP statis, DNS, verifikasi)
