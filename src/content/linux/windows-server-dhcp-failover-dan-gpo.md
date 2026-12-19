---
title: Windows Server: DHCP Server dan Group Policy (GPO)
month: 2027-06
order: 2
difficulty: Menengah
duration: 40 menit
prerequisites: Windows Server AD DS dan DNS sudah berjalan
summary: Distribusi IP otomatis terotorisasi AD DS dengan DHCP Server serta penerapan kebijakan terpusat pada user dan komputer menggunakan Group Policy Object (GPO).
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menginstal, mengotorisasi, dan mengonfigurasi DHCP Server (scope, exclusion, option, dan reservation) di Windows Server.
- Menjelaskan urutan penerapan GPO (*LSDOU*: Local, Site, Domain, OU).
- Membuat dan menautkan GPO dasar pada OU target (kebijakan password, mapped drive, dan pembatasan akses).
- Memverifikasi penerapan kebijakan di sisi client menggunakan `gpupdate` dan `gpresult`.

## Prasyarat

- Domain Controller (`WIN-DC01`, `10.10.10.10/24`) dengan domain `provinsi.local` aktif.
- Minimal satu OU (`Staff`) dan satu PC client (`WIN-CLI01`) yang sudah bergabung ke domain.

## Penjelasan Konsep

Pada jaringan Windows domain:

- **DHCP Server** wajib **diotorisasi (authorized)** di Active Directory agar server DHCP liar (*rogue DHCP*) tidak dapat membagikan IP secara bebas.
- **Group Policy Object (GPO)** adalah alat utama administrator Windows Server untuk mengendalikan konfigurasi ratusan user dan komputer dari satu tempat.
  - Urutan penerapan: **Local → Site → Domain → OU** (kebijakan paling spesifik di OU menang kecuali di-override dengan *Enforced*).
  - **Computer Configuration** berlaku saat komputer menyala (*startup*), sedangkan **User Configuration** berlaku saat user login.

## Contoh Praktis

`WIN-DC01` membagikan alamat IP `10.10.10.100–10.10.10.200/24` untuk client domain, memberikan reservasi tetap bagi printer/workstation tertentu, dan menerapkan GPO khusus pada OU `Staff`.

```topology
title: DHCP Terotorisasi & Penerapan GPO pada Domain
subtitle: WIN-DC01 membagikan konfigurasi jaringan dan mendorong kebijakan ke OU Staff
node dc [winserver] "WIN-DC01" ip: DHCP + GPO @ 1,0
node pc1 [pc] "WIN-CLI01" ip: OU=Staff (DHCP) @ 0,1
node pc2 [laptop] "WIN-STAFF02" ip: OU=Staff (Reservation) @ 2,1
link dc -. pc1 "DHCP Lease + GPO"
link dc -. pc2 "Reserved IP + GPO"
note: Pastikan DHCP pool tidak beririsan dengan IP statis router maupun server.
```

## Perintah dan Konfigurasi

Instalasi, otorisasi, dan konfigurasi scope DHCP melalui PowerShell:

```powershell
# 1. Instal role DHCP Server
Install-WindowsFeature -Name DHCP -IncludeManagementTools

# 2. Otorisasi server DHCP di Active Directory
Add-DhcpServerInDC -DnsName "WIN-DC01.provinsi.local" -IPAddress 10.10.10.10

# 3. Buat scope IPv4 untuk LAN 10.10.10.0/24
Add-DhcpServerv4Scope -Name "LAN-Provinsi" `
  -StartRange 10.10.10.100 -EndRange 10.10.10.200 `
  -SubnetMask 255.255.255.0 -State Active

# 4. Atur option Router (003), DNS Server (006), dan Domain Name (015)
Set-DhcpServerv4OptionValue -ScopeId 10.10.10.0 `
  -Router 10.10.10.1 `
  -DnsServer 10.10.10.10 `
  -DnsDomain "provinsi.local"

# 5. Contoh reservasi IP berdasarkan MAC Address
Add-DhcpServerv4Reservation -ScopeId 10.10.10.0 `
  -IPAddress 10.10.10.150 -ClientId "00-0C-29-AA-BB-CC" `
  -Description "PC Staff Reservasi"
```

Membuat dan menautkan GPO kosong melalui PowerShell (pengaturan detail dilanjutkan lewat **Group Policy Management Console / `gpmc.msc`**):

```powershell
# 6. Buat GPO dan tautkan ke OU Staff
New-GPO -Name "GPO-Staff-Restriction"
New-GPLink -Name "GPO-Staff-Restriction" -Target "OU=Staff,DC=provinsi,DC=local"

# 7. Atur kebijakan password domain default (contoh: panjang minimal 10 karakter)
Set-ADDefaultDomainPasswordPolicy -Identity "provinsi.local" -MinPasswordLength 10 -ComplexityEnabled $true
```

Penerapan dan verifikasi di client (`WIN-CLI01`):

```cmd
ipconfig /release && ipconfig /renew
gpupdate /force
gpresult /r
```

## Output yang Diharapkan

```text
# Ringkasan keluaran gpresult /r pada PC client
Applied Group Policy Objects
-----------------------------
    GPO-Staff-Restriction
    Default Domain Policy
```

> [!TIP]
> Gunakan **Group Policy Modeling** atau `gpresult /h C:\gpo-report.html` di client untuk melihat dengan cepat apakah GPO tertentu sudah diterapkan atau terhalang filter keamanan.

## Kesalahan Umum

- **DHCP Server belum diotorisasi di AD DS:** Layanan tampil terpasang namun tidak mau melayani permintaan IP client.
- **Menaruh User GPO pada OU yang hanya berisi objek Computer:** Kebijakan user hanya diterapkan pada OU tempat akun user berada (kecuali mengaktifkan *loopback processing*).
- **Lupa mematikan DHCP bawaan VMware/VirtualBox:** Client menerima IP dari hypervisor alih-alih `WIN-DC01`, sehingga gagal terhubung ke DNS domain.

## Troubleshooting

1. Cek status otorisasi DHCP: `Get-DhcpServerInDC`.
2. Lihat daftar lease aktif: `Get-DhcpServerv4Lease -ScopeId 10.10.10.0`.
3. Jika GPO tidak berlaku di client, pastikan komputer berada di jaringan domain dan jalankan `gpupdate /force`, lalu cek kembali `gpresult /r`.
4. Periksa event log DHCP atau Group Policy pada *Event Viewer*.

## Latihan Praktik

1. Buat scope DHCP kedua untuk subnet simulasi `10.10.20.0/24` (tanpa mengaktifkannya jika belum ada DHCP relay).
2. Di `gpmc.msc`, edit `GPO-Staff-Restriction` untuk menonaktifkan akses **Control Panel** bagi user di OU `Staff`, lalu uji dengan login user `budi`.
3. Simpan laporan `gpresult /h` di client sebagai bukti bahwa GPO berhasil aktif.

## Checklist Pengetahuan

- [ ] Saya memahami alasan DHCP Server harus diotorisasi di Active Directory
- [ ] Saya dapat membuat scope, option, dan reservation DHCP melalui GUI atau PowerShell
- [ ] Saya memahami urutan penerapan GPO (LSDOU) dan perbedaan User vs Computer Configuration
- [ ] Saya dapat memverifikasi GPO di client menggunakan `gpupdate /force` dan `gpresult /r`
