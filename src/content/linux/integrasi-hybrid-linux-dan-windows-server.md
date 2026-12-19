---
title: Integrasi Hybrid Linux dan Windows Server (Client Server Provinsi)
month: 2027-07
order: 2
difficulty: Lanjutan
duration: 45 menit
prerequisites: Windows Server AD DS/DNS/DHCP/GPO dan layanan inti Debian Linux
summary: Menyatukan lingkungan Windows Server dan Debian Linux dalam satu topologi Provinsi melalui DNS Conditional Forwarder, reverse proxy, dan audit konektivitas lintas OS.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Merancang pembagian peran yang rapi antara **Windows Server** dan **Debian Linux** dalam satu skenario Provinsi.
- Mengonfigurasi **DNS Conditional Forwarder** agar client di domain Windows dapat me-resolve zona BIND9 Linux (dan sebaliknya).
- Mengintegrasikan layanan web/reverse proxy Linux dengan identitas dan layanan internal Windows Server.
- Melakukan audit end-to-end lintas sistem operasi secara terstruktur.

## Prasyarat

- `WIN-DC01` (`10.10.10.10/24`) mengelola domain `provinsi.local`.
- `SRV-LINUX` (`10.10.10.20/24`) mengelola layanan web/mail/DNS zona `app.local` melalui BIND9.

## Penjelasan Konsep

Pada lomba LKS ITNSA tingkat Provinsi, kedua sistem operasi hampir selalu berjalan **berdampingan** dalam satu jaringan:

- **Windows Server** kuat di manajemen identitas terpusat (**AD DS, GPO, Kerberos, SMB berbasis grup domain**).
- **Debian Linux** kuat di layanan jaringan terbuka & efisiensi (**BIND9, Nginx/HAProxy reverse proxy, OpenSSL, Mail Server, OpenVPN, firewall nftables**).

Kunci agar keduanya bekerja mulus tanpa bentrok adalah **DNS Conditional Forwarder**:
- Windows DNS menangani `*.provinsi.local`, dan meneruskan kueri `*.app.local` ke BIND9 Linux (`10.10.10.20`).
- BIND9 Linux menangani `*.app.local`, dan meneruskan kueri `*.provinsi.local` ke Windows DNS (`10.10.10.10`).

## Contoh Praktis

Client domain Windows (`WIN-CLI01`) tetap menggunakan `WIN-DC01` sebagai DNS utama, namun dapat langsung membuka `https://portal.app.local` yang disajikan oleh server Debian Linux.

```topology
title: Integrasi Hybrid Windows Server + Debian Linux
subtitle: DNS Conditional Forwarder menyatukan zona provinsi.local dan app.local
zone "Windows Domain (provinsi.local)" 0,1 0,1
zone "Linux Services (app.local)" 2,1 2,1
node r1 [router] "GW-Core" ip: 10.10.10.1/24 @ 1,0
node ws [winserver] "WIN-DC01" ip: 10.10.10.10 (AD/DNS) @ 0,1
node lin [linux] "SRV-LINUX" ip: 10.10.10.20 (BIND/Web) @ 2,1
node cli [pc] "WIN-CLI01" ip: DNS → 10.10.10.10 @ 1,2
link r1 -- ws "VLAN Server"
link r1 -- lin "VLAN Server"
link ws -. lin "DNS Forwarder :53"
link cli -- ws "AD / DNS"
link cli -- lin "HTTPS :443"
note: Jangan arahkan DNS client Windows langsung ke server Linux agar autentikasi Active Directory tetap berjalan normal.
```

## Perintah dan Konfigurasi

1. **Di Windows Server (`WIN-DC01`):** tambahkan *Conditional Forwarder* untuk `app.local` menuju server Linux `10.10.10.20`:

```powershell
Add-DnsServerConditionalForwarderZone -Name "app.local" -MasterServers 10.10.10.20 -ReplicationScope "Forest"
```

2. **Di Debian Linux (`SRV-LINUX`):** tambahkan zona `type forward` untuk `provinsi.local` di `/etc/bind/named.conf.local`:

```text
zone "provinsi.local" {
    type forward;
    forward only;
    forwarders { 10.10.10.10; };
};
```

Validasi dan reload BIND9:

```bash
sudo named-checkconf
sudo systemctl reload bind9
```

3. **Pengujian silang DNS dari kedua sisi:**

```powershell
# Dari Windows Server atau WIN-CLI01
Resolve-DnsName portal.app.local
```

```bash
# Dari Debian Linux (SRV-LINUX)
dig WIN-DC01.provinsi.local @127.0.0.1 +short
```

## Output yang Diharapkan

```text
# Dari WIN-CLI01
Resolve-DnsName portal.app.local
Name                        Type   TTL   Section    IPAddress
----                        ----   ---   -------    ---------
portal.app.local            A      3600  Answer     10.10.10.20

# Dari SRV-LINUX
10.10.10.10
```

> [!IMPORTANT]
> Pastikan **firewall host di kedua server** (`Windows Defender Firewall` dan `nftables`) mengizinkan kueri DNS **UDP & TCP port `53`** di antara `10.10.10.10` dan `10.10.10.20`.

## Kesalahan Umum

- **Memasukkan DNS Linux ke daftar DNS utama client Windows:** Menyebabkan kegagalan *domain login* atau *GPO refresh* jika BIND9 belum meneruskan record SRV AD DS.
- **Lupa mematikan `dnssec-validation` saat forwarding zona internal:** BIND9 bisa menolak jawaban zona lokal Windows (`SERVFAIL`). Untuk lab internal tertutup, gunakan `dnssec-validation no;` bila diperlukan.
- **Waktu sistem (clock skew) tidak sinkron:** Selalu samakan zona waktu dan NTP antara router, Windows Server, dan Debian Linux.

## Troubleshooting

1. Uji apakah port `53` terbuka dari Windows ke Linux: `Test-NetConnection 10.10.10.20 -Port 53`.
2. Cek log BIND9 saat kueri `provinsi.local` gagal: `sudo journalctl -u bind9 -n 30 --no-pager`.
3. Periksa daftar conditional forwarder di Windows: `Get-DnsServerZone | Where-Object ZoneType -eq "Forwarder"`.

## Latihan Praktik

1. Gabungkan hasil materi Windows Server (`WIN-DC01`) dengan server Linux (`SRV-LINUX`) menggunakan Conditional Forwarder dua arah.
2. Dari `WIN-CLI01`, uji resolusi nama domain `WIN-DC01.provinsi.local` sekaligus `portal.app.local`.
3. Pastikan akses `https://portal.app.local` dan `\\WIN-DC01\DokumenStaff` keduanya bekerja lancar dari satu sesi user domain.

## Checklist Pengetahuan

- [ ] Saya memahami pembagian peran ideal antara Windows Server dan Debian Linux
- [ ] Saya dapat mengonfigurasi Conditional Forwarder dua arah antara Windows DNS dan BIND9
- [ ] Saya memahami alasan DNS utama client domain harus tetap mengarah ke Domain Controller
- [ ] Saya sudah menguji resolusi nama dan akses layanan lintas OS
