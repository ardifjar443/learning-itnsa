---
title: Lab 17: Simulasi Modul C Provinsi 2024 (Client Server Environment)
track: linux
month: 2027-07
order: 17
difficulty: Lanjutan
duration: 240 menit
tools: VMware Workstation / ESXi, 5 VM Debian 12 (LINCLT GUI, LINSRV1, LINSRV2, FW-UTARA, FW-SELATAN), 1 VM Windows Server 2022 (WINSRV)
summary: Simulasi soal Modul C LKS Provinsi 2024 yang mencakup dua site, yaitu Utara (DHCP, DNS master-slave, CA, web, mail, SSH, HAProxy, firewall) dan Selatan (Active Directory, DNS, IIS, Windows Backup, reverse proxy Nginx, firewall).
---

## Tujuan Lab

- Peserta mampu membangun lingkungan client server hybrid Linux dan Windows Server dari dokumen requirement tanpa panduan langkah.
- Peserta mampu menghubungkan dua site lewat firewall dan membuktikan layanan lintas site.
- Peserta mampu memverifikasi seluruh layanan dari client tanpa peringatan sertifikat.

## Alat yang Dibutuhkan

- Hypervisor (VMware Workstation atau ESXi) dengan jaringan virtual terpisah untuk site Utara, site Selatan, dan jaringan penghubung.
- VM Debian 12: `LINCLT` (GUI), `LINSRV1`, `LINSRV2`, `FW-UTARA`, `FW-SELATAN` (CLI).
- VM Windows Server 2022 Desktop: `WINSRV`.
- Kredensial awal Linux `root`/`user` dan Windows `Administrator`, password `P@ssw0rd`.

## Topologi dan Lingkungan

```topology
title: Topologi Lab 17 (Modul C Provinsi 2024)
subtitle: Site Utara dan Site Selatan dihubungkan lewat jaringan 103.10.70.0/23
zone "Utara Site 192.168.10.0/24 Â· Asia/Makassar" 0,0 2,2
zone "Selatan Site 172.16.20.0/24 Â· Asia/Jakarta" 4,0 5,2
node srv1 [linux] "LINSRV1" ip: 192.168.10.11/24 @ 0,0
node srv2 [linux] "LINSRV2" ip: 192.168.10.12/24 (DHCP static) @ 1,0
node clt [pc] "LINCLT" ip: DHCP @ 2,0
node fwu [firewall] "FW-UTARA" ip: 192.168.10.1/24 Â· 103.10.70.110/23 @ 1,2
node fws [firewall] "FW-SELATAN" ip: 172.16.20.1/24 Â· 103.10.70.120/23 @ 4,2
node win [winserver] "WINSRV" ip: 172.16.20.11/24 @ 5,1
link srv1 -- fwu "LAN Utara"
link srv2 -- fwu "LAN Utara"
link clt -- fwu "LAN Utara"
link fwu == fws "103.10.70.0/23"
link fws -- win "LAN Selatan"
note: Alamat dan zona waktu mengikuti tabel sistem pada dokumen soal.
```

| Perangkat | Alamat | Sistem operasi |
|---|---|---|
| `LINCLT` | DHCP | Debian 12 GUI |
| `LINSRV1` | `192.168.10.11/24` | Debian 12 CLI |
| `LINSRV2` | `192.168.10.12/24` (reservasi DHCP) | Debian 12 CLI |
| `FW-UTARA` | `192.168.10.1/24`, `103.10.70.110/23` | Debian 12 CLI |
| `FW-SELATAN` | `172.16.20.1/24`, `103.10.70.120/23` | Debian 12 CLI |
| `WINSRV` | `172.16.20.11/24` | Windows Server 2022 |

Zona waktu: site `utara.site` memakai `Asia/Makassar`, site `selatan.site` memakai `Asia/Jakarta`.

## Soal Praktik

Kerjakan seluruh konfigurasi secara mandiri. Peserta menentukan urutan dan pembagian waktu.

**Bagian 1: Site Utara**

- Atur zona waktu, hostname, dan alamat IP seluruh perangkat Linux sesuai tabel.
- Layani DHCP pada `FW-UTARA` untuk jaringan `/24` dengan rentang `192.168.10.100` sampai `192.168.10.200`, DNS `192.168.10.11`, domain `utara.site`, dan gateway `192.168.10.1`. Pastikan `LINSRV2` selalu memperoleh `192.168.10.12`.
- Jadikan `LINSRV1` DNS master untuk `utara.site` dengan record NS (`ns1`, `ns2`), A (`ns1`, `ns2`, `LINSRV1`, `LINSRV2`, `www` ke `103.10.70.110`, `file` ke `192.168.10.12`), dan MX (`mail.utara.site` prioritas 10). Teruskan query `selatan.site` ke `103.10.70.120`.
- Jadikan `LINSRV2` DNS slave dari `LINSRV1` untuk `utara.site`.
- Bangun root CA pada `LINSRV2` di direktori `/root/ca` dengan Country `ID`, Organization `LKS Jawa Barat`, dan Common Name `Jabar 2024 CA`. Terbitkan sertifikat untuk `mail.utara.site`, `www.utara.site`, `file.utara.site`, dan `www.selatan.site`.
- Layani `www.utara.site` lewat HTTP pada `LINSRV1` (Apache) dan `LINSRV2` (Nginx) dengan teks `Hello World from utara site` dan header `X-Served-By` berisi hostname server.
- Sajikan `file.utara.site` pada `LINSRV2` sebagai file server direktori `/data/file/` dengan HTTPS dari CA, pengalihan semua HTTP ke HTTPS, dan basic authentication user `rahasia` password `Skills39s`.
- Bangun mail server pada `LINSRV1` untuk domain `utara.site` dengan SMTP dan IMAP ber-TLS negotiable memakai sertifikat CA, webmail Roundcube di `mail.utara.site` dengan HTTPS, akun `admin@utara.site` dan `user@utara.site` (password `Skills39s`), serta alias `contact@utara.site` menuju `admin@utara.site`. Buktikan dengan surat uji.
- Siapkan user `file` pada `LINSRV2` dengan password `Skills39s`, home `/data/file/`, tanpa hak sudo atau akses root, dan atur port SSH menjadi `2024`. User `user` pada `LINCLT` harus dapat masuk sebagai `file` ke `linsrv2.utara.site` tanpa password memakai kunci.
- Bangun load balancer HTTP/HTTPS untuk `www.utara.site` ke `LINSRV1` dan `LINSRV2` dengan algoritma round-robin dan sertifikat dari CA.
- Pastikan firewall berjalan stateful, siapkan DNAT untuk DNS lewat IP eksternal, dan izinkan ping dari `utara.site` ke `103.10.70.120`.

**Bagian 2: Site Selatan**

- Atur zona waktu, hostname, dan alamat IP sesuai tabel, serta pastikan `WINSRV` dapat diping.
- Jadikan `WINSRV` domain controller pertama (forest baru) untuk `selatan.site`.
- Konfigurasikan DNS `selatan.site` dengan reverse zone `172.16.20.0/24`, record NS `ns.selatan.site`, A (`ns`, `www` ke `103.10.70.120`, `manager`), dan forwarder untuk `utara.site` ke `103.10.70.110`.
- Pasang IIS dengan situs `www.selatan.site` (path `C:\inetpub\wwwroot`, teks `Hello World from selatan site`) dan situs internal `manager.selatan.site` (path `C:\inetpub\manager`, teks `Hello Managers !`) dengan basic authentication untuk user `manager` password `Skills39s`.
- Buat folder `C:\backups` dan pekerjaan backup harian pukul 16.00 untuk `C:\inetpub\wwwroot`.
- Konfigurasikan reverse proxy HTTP/HTTPS untuk `www.selatan.site` menuju `WINSRV` dengan sertifikat dari CA.
- Pastikan firewall berjalan stateful, siapkan DNAT untuk DNS lewat IP eksternal, dan izinkan ping dari `selatan.site` ke `103.10.70.110`.

## Hasil yang Diharapkan

- Seluruh perangkat memiliki zona waktu, hostname, dan alamat yang benar, dan `LINCLT` memperoleh alamat dari DHCP sesuai rentang.
- `LINSRV2` selalu memperoleh `192.168.10.12`.
- Semua record `utara.site` terjawab oleh `LINSRV1` maupun `LINSRV2`, dan perubahan zona pada master tersalin ke slave.
- `www.selatan.site` dapat diresolusi dari site Utara dan `www.utara.site` dari site Selatan.
- Kedua situs `www.utara.site` menampilkan teks yang benar dengan header `X-Served-By` berbeda pada tiap server.
- `file.utara.site` mengalihkan HTTP ke HTTPS, meminta login, dan dapat dibuka dari `LINCLT` tanpa peringatan sertifikat.
- Surat dari `user@utara.site` ke `admin@utara.site` dan ke alias `contact@utara.site` tiba di kotak masuk `admin`, dan webmail dapat dibuka dari `LINCLT` tanpa peringatan sertifikat.
- Login SSH `LINCLT` ke `LINSRV2` pada port `2024` sebagai `file` berhasil tanpa password, sedangkan user `file` tidak dapat memakai sudo maupun menjadi root.
- Akses berulang ke `www.utara.site` lewat load balancer bergantian antara kedua server.
- Query DNS ke IP eksternal masing-masing firewall dijawab server DNS internal, dan ping antar site berhasil.
- `selatan.site` berfungsi sebagai domain Active Directory, kedua situs IIS tampil benar, situs `manager` meminta login, dan jadwal backup harian pukul 16.00 terpasang.
- `www.selatan.site` dapat diakses lewat HTTPS dari `LINCLT` tanpa peringatan sertifikat.
- Seluruh layanan dan konfigurasi bertahan setelah reboot.

## Kriteria Penilaian

- [ ] Zona waktu, hostname, dan alamat seluruh perangkat sesuai tabel
- [ ] DHCP dengan rentang, opsi, dan reservasi `LINSRV2` yang benar
- [ ] DNS master-slave `utara.site` dengan seluruh record dan forwarder ke `selatan.site`
- [ ] Root CA `Jabar 2024 CA` dengan atribut yang benar dan keempat sertifikat diterbitkan
- [ ] Dua web server `www.utara.site` dengan teks dan header `X-Served-By` yang benar
- [ ] File server HTTPS dengan pengalihan HTTP dan basic authentication
- [ ] Mail server SMTP dan IMAP ber-TLS negotiable, Roundcube HTTPS, akun, dan alias berfungsi
- [ ] User `file` tanpa sudo, port SSH `2024`, dan login berbasis kunci dari `LINCLT`
- [ ] Load balancer HTTP/HTTPS round-robin tanpa peringatan sertifikat
- [ ] Firewall stateful, DNAT DNS, dan aturan ping pada kedua site
- [ ] Domain controller `selatan.site` dengan DNS, reverse zone, record, dan forwarder yang benar
- [ ] IIS dua situs, basic authentication situs `manager`, dan backup harian pukul 16.00
- [ ] Reverse proxy Nginx HTTP/HTTPS untuk `www.selatan.site` tanpa peringatan sertifikat
- [ ] Seluruh layanan aktif setelah reboot
