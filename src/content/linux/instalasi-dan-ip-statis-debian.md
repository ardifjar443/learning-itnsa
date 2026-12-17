---
title: Debian Server: Perintah Dasar, IP Statis, dan SSH
month: 2026-12
order: 1
difficulty: Pemula
duration: 30 menit
prerequisites: Virtual machine Debian Server sudah terpasang dan dapat login melalui console
summary: Mengenal perintah dasar Linux, mengatur hostname, mengonfigurasi alamat IP statis, dan mengaktifkan remote access SSH.
---

## Tujuan Belajar

Setelah menyelesaikan sub bab ini, peserta mampu:

- Menggunakan perintah navigasi dan inspeksi jaringan dasar di terminal Debian.
- Mengatur hostname server secara permanen.
- Mengonfigurasi IP statis pada file `/etc/network/interfaces` agar tidak berubah saat restart.
- Menginstal dan memverifikasi layanan OpenSSH Server untuk administrasi jarak jauh.

## Prasyarat

- Debian Server (disarankan Debian 12) sudah terinstal di VirtualBox, VMware, atau Proxmox.
- Memiliki akses login sebagai `root` atau user dengan hak `sudo` di layar konsol VM.
- Mengetahui rencana alamat IP, subnet mask (prefix), dan default gateway dari topologi lab.

## Penjelasan Konsep

Dalam lomba ITNSA, hampir seluruh konfigurasi server dilakukan lewat tampilan teks (**CLI / Command Line Interface**) tanpa desktop grafis. Server harus memiliki **alamat IP statis** (tetap) karena server menyediakan layanan bagi client. Jika IP server berubah-ubah seperti client DHCP, maka client dan router tidak akan tahu ke mana harus mengakses layanan tersebut.

Selain itu, administrator jarang mengetik langsung di konsol virtual machine sepanjang lomba. Layanan **SSH (Secure Shell)** berjalan pada port TCP `22` dan memungkinkan kamu mengelola server Debian dari laptop/PC client dengan layar yang lebih nyaman, bisa copy-paste perintah, dan lebih cepat saat mengedit konfigurasi.

## Contoh Praktis

Pada skenario lab dasar Desember:
- Hostname server: `srv1`
- Interface jaringan VM: `ens33` (dapat berbeda tergantung hypervisor, misalnya `enp0s3` di VirtualBox)
- Alamat IP statis: `192.168.10.10/26` (subnet mask `255.255.255.192`)
- Default gateway (IP router `R1`): `192.168.10.1`
- User biasa untuk login SSH: `peserta`

## Perintah dan Konfigurasi

### 1. Perintah dasar navigasi & pengecekan

| Perintah | Fungsi | Contoh penggunaan |
|---|---|---|
| `pwd` | Menampilkan direktori aktif saat ini | `pwd` |
| `ls -la` | Menampilkan daftar file beserta hak akses dan file tersembunyi | `ls -la /etc/network` |
| `cd` | Berpindah direktori | `cd /etc` |
| `ip link` | Melihat daftar interface jaringan fisik/virtual | `ip link` |
| `ip address` | Melihat alamat IP yang sedang aktif | `ip address show` |
| `ip route` | Melihat tabel routing dan default gateway | `ip route` |

### 2. Mengatur hostname secara permanen

Jalankan sebagai `root` agar nama host tampil di prompt dan mudah dikenali saat membuka banyak terminal sekaligus:

```bash
hostnamectl set-hostname srv1
hostnamectl status
```

### 3. Mengatur IP statis pada Debian (`ifupdown`)

Cek nama interface terlebih dahulu dengan `ip link`. Pastikan bukan `lo` (loopback). Setelah itu buka `/etc/network/interfaces` menggunakan `nano /etc/network/interfaces`:

```text
source /etc/network/interfaces.d/*

# Interface loopback
auto lo
iface lo inet loopback

# Interface jaringan lab
auto ens33
iface ens33 inet static
    address 192.168.10.10/26
    gateway 192.168.10.1
```

> [!WARNING]
> Jangan menerapkan restart jaringan dari dalam sesi SSH ketika mengganti IP, karena koneksi SSH akan terputus sebelum selesai. Lakukan langkah ini dari konsol VM.

Terapkan konfigurasi jaringan baru:

```bash
systemctl restart networking
ip address show ens33
ip route
```

### 4. Instalasi dan aktivasi OpenSSH Server

Jika server terhubung ke repositori lokal atau internet, instal paket `openssh-server`:

```bash
apt update
apt install -y openssh-server
systemctl enable --now ssh
systemctl status ssh --no-pager
```

Untuk keamanan dasar, buat user biasa agar tidak perlu login langsung menggunakan `root` lewat SSH:

```bash
adduser peserta
```

Dari PC client atau router/host lain dalam satu jaringan, uji koneksi SSH:

```bash
ssh peserta@192.168.10.10
```

## Output yang Diharapkan

Setelah `ip address show ens33` dijalankan, pastikan baris `inet` menampilkan IP dan prefix yang benar serta status interface `UP`:

```text
2: ens33: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc fq_codel state UP group default qlen 1000
    link/ether 00:0c:29:4a:1b:2c brd ff:ff:ff:ff:ff:ff
    inet 192.168.10.10/26 brd 192.168.10.63 scope global ens33
       valid_lft forever preferred_lft forever
```

Dan keluaran `systemctl status ssh` harus menunjukkan `active (running)`.

## Kesalahan Umum

- **Salah nama interface:** Menulis `eth0` di `/etc/network/interfaces` padahal di Debian 12 namanya `ens33` atau `enp0s3`. Akibatnya `systemctl restart networking` gagal.
- **Lupa baris `auto ens33`:** Interface tidak otomatis aktif setelah server di-reboot.
- **Salah prefix atau broadcast:** Menulis `/24` padahal topologi memakai `/26`, menyebabkan komunikasi ke perangkat di luar rentang tertentu bermasalah.
- **Login SSH memakai `root` ditolak:** Secara default di Debian modern, `PermitRootLogin` bernilai `prohibit-password`, sehingga login password sebagai `root` ditolak. Gunakan user biasa lalu jalankan `su -` atau `sudo`.

## Troubleshooting

Jika IP belum muncul atau SSH gagal terhubung:

1. Jalankan `systemctl status networking --no-pager` dan `journalctl -xeu networking` untuk melihat baris mana yang salah ketik pada `/etc/network/interfaces`.
2. Cek apakah kabel/adapter VM terhubung ke segmen bridge atau host-only yang sama dengan client.
3. Jalankan `ss -tulpn | grep :22` untuk memastikan daemon SSH benar-benar mendengarkan port `22`.
4. Uji ping ke diri sendiri (`ping -c 3 192.168.10.10`), lalu ke gateway (`ping -c 3 192.168.10.1`).

## Latihan Praktik

1. Ubah hostname Debian menjadi `srv-lks01` dan pastikan prompt terminal berubah setelah login ulang.
2. Buat user baru bernama `adminlab` menggunakan `adduser adminlab`.
3. Login melalui SSH dari host/PC lain menggunakan `adminlab`, lalu cek riwayat login SSH dengan perintah `journalctl -u ssh -n 20`.

## Checklist Pengetahuan

- [ ] Saya mengetahui cara mengecek nama interface aktif dengan `ip link`
- [ ] Saya dapat mengonfigurasi `/etc/network/interfaces` untuk IP statis secara benar
- [ ] Saya memahami mengapa login SSH sebaiknya memakai user non-root
- [ ] Saya mampu mengecek status dan log error layanan `networking` dan `ssh`
