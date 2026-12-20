---
title: Windows Server: IIS Multi-Situs, Basic Authentication, dan Windows Server Backup
month: 2027-06
order: 5
difficulty: Menengah
duration: 60 menit
prerequisites: Pendahuluan Windows Server, AD DS dan DNS, serta IIS, SMB, dan CA
summary: Menyajikan dua situs IIS berbasis host header (publik dan internal), mengaktifkan Basic Authentication untuk satu situs dengan user lokal, membuat reverse proxy target yang siap dipakai, serta menjadwalkan Windows Server Backup harian untuk folder situs, lengkap dengan DNS, firewall ping, dan verifikasi.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Membuat zona DNS Windows dengan record NS, A, dan forwarder ke DNS site lain.
- Membuat dua situs IIS dengan host header dan direktori fisik berbeda.
- Mengaktifkan Basic Authentication dan menonaktifkan Anonymous Authentication pada satu situs.
- Menjadwalkan Windows Server Backup harian untuk satu folder.
- Mengaktifkan balasan ping pada Windows Firewall dan memverifikasi seluruh layanan.

## Prasyarat

- Materi Windows Server AD DS dan DNS.
- Materi Windows Server IIS, SMB, dan CA.
- Akses `Administrator` pada Windows Server 2022.

## Penjelasan Konsep

**Host header** memungkinkan satu alamat IP dan port melayani banyak situs. IIS memilih situs berdasarkan nama pada header `Host`, sehingga nama tersebut harus diresolusi oleh DNS.

| Autentikasi IIS | Keterangan |
|---|---|
| Anonymous | Siapa pun dapat membuka situs (bawaan) |
| Basic | Meminta username dan password Windows, dikirim base64 |

Basic Authentication hanya efektif bila Anonymous dinonaktifkan pada situs yang sama.

> [!WARNING]
> Basic Authentication tidak terenkripsi. Pada situs sungguhan pasangkan dengan HTTPS. Untuk latihan internal, HTTP masih dapat diterima bila soal menetapkannya.

**Windows Server Backup** adalah fitur bawaan untuk mencadangkan folder atau volume. Fitur ini perlu dipasang terlebih dahulu dan job terjadwal dibuat lewat `wbadmin` atau PowerShell.

## Contoh Praktis

`WINSRV` (`172.16.20.11/24`) menjadi domain controller `selatan.site` sekaligus web server.

```topology
title: IIS Multi-Situs dan Backup pada WINSRV
subtitle: www.selatan.site publik, manager.selatan.site dengan Basic Authentication
zone "Selatan Site 172.16.20.0/24" 0,0 2,1
node win [winserver] "WINSRV" ip: 172.16.20.11/24 @ 1,0
node fw [firewall] "FW-SELATAN" ip: 172.16.20.1/24 @ 0,1
node clt [pc] "LINCLT" ip: Client @ 2,1
link win -- fw "Gateway"
link clt -. win "HTTP www Â· manager"
note: Backup harian memakai folder C:\backups sebagai tujuan.
```

| Elemen | Nilai |
|---|---|
| Domain | `selatan.site` |
| Situs publik | `www.selatan.site`, `C:\inetpub\wwwroot`, teks `Hello World from selatan site` |
| Situs internal | `manager.selatan.site`, `C:\inetpub\manager`, teks `Hello Managers !` |
| User autentikasi | `manager` dengan password `Skills39s` |
| Backup | `C:\inetpub\wwwroot` setiap hari pukul 16.00 ke `C:\backups` |

## Perintah dan Konfigurasi

Semua perintah dijalankan pada PowerShell sebagai Administrator.

### 1. DNS: record dan forwarder

```text
Add-DnsServerResourceRecordA -ZoneName selatan.site -Name ns -IPv4Address 172.16.20.11
Add-DnsServerResourceRecordA -ZoneName selatan.site -Name www -IPv4Address 103.10.70.120
Add-DnsServerResourceRecordA -ZoneName selatan.site -Name manager -IPv4Address 172.16.20.11
Add-DnsServerForwarder -IPAddress 103.10.70.110
Add-DnsServerPrimaryZone -NetworkId 172.16.20.0/24 -ReplicationScope Domain
```

Zona `selatan.site` dibuat otomatis saat server dipromosikan menjadi domain controller. Record NS `ns.selatan.site` sudah tersedia dari proses tersebut.

### 2. Pasang IIS dan buat situs

```text
Install-WindowsFeature Web-Server, Web-Basic-Auth -IncludeManagementTools
New-Item -ItemType Directory -Path C:\inetpub\manager -Force
Set-Content C:\inetpub\wwwroot\index.html 'Hello World from selatan site'
Set-Content C:\inetpub\manager\index.html 'Hello Managers !'

Import-Module WebAdministration
Remove-WebSite -Name 'Default Web Site'
New-WebSite -Name 'www' -HostHeader 'www.selatan.site' -PhysicalPath 'C:\inetpub\wwwroot' -Port 80
New-WebSite -Name 'manager' -HostHeader 'manager.selatan.site' -PhysicalPath 'C:\inetpub\manager' -Port 80
```

### 3. User lokal dan Basic Authentication

```text
New-LocalUser -Name manager -Password (ConvertTo-SecureString 'Skills39s' -AsPlainText -Force) -PasswordNeverExpires
icacls C:\inetpub\manager /grant 'manager:(OI)(CI)RX'

Set-WebConfigurationProperty -Filter /system.webServer/security/authentication/anonymousAuthentication -Name enabled -Value false -PSPath IIS:\ -Location manager
Set-WebConfigurationProperty -Filter /system.webServer/security/authentication/basicAuthentication -Name enabled -Value true -PSPath IIS:\ -Location manager
```

Pada domain controller, akun lokal tidak tersedia. Bila `New-LocalUser` ditolak, buat user domain dengan `New-ADUser` dan gunakan nama tersebut pada izin dan autentikasi.

### 4. Windows Server Backup

```text
Install-WindowsFeature Windows-Server-Backup
New-Item -ItemType Directory -Path C:\backups -Force

$policy = New-WBPolicy
$source = New-WBFileSpec -FileSpec 'C:\inetpub\wwwroot'
Add-WBFileSpec -Policy $policy -FileSpec $source
$target = New-WBBackupTarget -NetworkPath '\\localhost\backups'
Add-WBBackupTarget -Policy $policy -Target $target
Set-WBSchedule -Policy $policy -Schedule ([datetime]'16:00')
Set-WBPolicy -Policy $policy
Get-WBPolicy
```

Folder `C:\backups` perlu dibagikan sebagai SMB agar dapat dipakai sebagai target jaringan:

```text
New-SmbShare -Name backups -Path C:\backups -FullAccess Administrators
```

Backup pada volume yang sama dengan data tidak melindungi dari kerusakan disk. Untuk latihan, pakai disk atau lokasi terpisah bila tersedia.

### 5. Firewall: aktifkan ping

```text
Enable-NetFirewallRule -Name FPS-ICMP4-ERQ-In
Get-NetFirewallRule -Name FPS-ICMP4-ERQ-In | Select-Object Name, Enabled
```

### 6. Verifikasi

Di server:

```text
Get-Website
Get-WBSchedule -Policy (Get-WBPolicy)
Resolve-DnsName www.selatan.site
Resolve-DnsName manager.selatan.site
```

Dari client:

```bash
curl -H 'Host: www.selatan.site' http://172.16.20.11
curl -i -H 'Host: manager.selatan.site' http://172.16.20.11
curl -u manager:Skills39s -H 'Host: manager.selatan.site' http://172.16.20.11
ping -c 3 172.16.20.11
```

## Output yang Diharapkan

```text
$ curl -H 'Host: www.selatan.site' http://172.16.20.11
Hello World from selatan site
```

```text
$ curl -i -H 'Host: manager.selatan.site' http://172.16.20.11
HTTP/1.1 401 Unauthorized
WWW-Authenticate: Basic realm="manager.selatan.site"
```

```text
$ curl -u manager:Skills39s -H 'Host: manager.selatan.site' http://172.16.20.11
Hello Managers !
```

Jadwal backup menampilkan satu kali sehari pukul 16.00.

## Kesalahan Umum

- **Anonymous masih aktif:** Situs terbuka tanpa login walau Basic aktif.
- **Fitur `Web-Basic-Auth` belum dipasang:** Pengaturan autentikasi Basic tidak tersedia.
- **Situs `Default Web Site` masih ada pada port 80:** Bentrok dengan situs baru.
- **Host header tidak cocok dengan DNS:** Situs yang tampil salah atau tidak ada.
- **User tidak punya izin NTFS pada folder situs:** Respons `401` atau `403` walau password benar.
- **Backup ditaruh pada folder tanpa berbagi SMB:** Target jaringan tidak dapat dipakai.
- **Aturan firewall ICMP belum aktif:** Ping ke server gagal.
- **Mengira Basic Authentication aman di HTTP:** Kredensial dapat disadap.

## Troubleshooting

Jika situs atau backup tidak berjalan:

1. `Get-Website` untuk memastikan status `Started` dan binding benar.
2. `Get-WebBinding` untuk membaca host header.
3. Cek Event Viewer pada log `Microsoft-Windows-Backup` untuk kegagalan backup.
4. `icacls C:\inetpub\manager` untuk memeriksa izin.
5. `Resolve-DnsName` dari client memastikan DNS benar.
6. `Get-WBPolicy` untuk memastikan jadwal terpasang.

## Latihan Praktik

1. Buat dua situs IIS dengan host header berbeda dan buktikan masing-masing menampilkan teks yang benar.
2. Aktifkan Basic Authentication pada situs internal dan buktikan akses tanpa login ditolak.
3. Jadwalkan backup folder situs pukul 16.00 dan buktikan dengan `Get-WBPolicy`.
4. Aktifkan balasan ping dan buktikan dari client.
5. Tambahkan forwarder DNS ke site lain dan buktikan domain tersebut dapat diresolusi.

## Checklist Pengetahuan

- [ ] Saya dapat membuat situs IIS dengan host header
- [ ] Saya dapat mengaktifkan Basic Authentication dan menonaktifkan Anonymous
- [ ] Saya dapat menjadwalkan Windows Server Backup
- [ ] Saya dapat mengaktifkan ping pada Windows Firewall
- [ ] Saya dapat memverifikasi seluruh layanan dari client
