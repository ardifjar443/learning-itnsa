---
title: DNS Server dengan BIND9 (Forward dan Reverse Zone)
month: 2027-02
order: 1
difficulty: Menengah
duration: 60 menit
prerequisites: IP statis Debian, manajemen layanan systemd, dan pengalamatan IPv4
summary: Memasang BIND9 sebagai DNS server otoritatif dan caching, membuat forward zone dan reverse zone, record A, CNAME, MX, NS, PTR, serta menguji dengan dig dan nslookup.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan cara kerja DNS dan fungsi tiap jenis record.
- Memasang dan mengonfigurasi BIND9 pada Debian.
- Membuat forward zone dan reverse zone untuk domain lab.
- Menguji resolusi nama dan alamat dengan `dig`, `nslookup`, dan `host`.

## Prasyarat

- Debian Server dengan IP statis `192.168.10.10/26` (hostname `srv1`).
- Memahami `systemctl` dan `journalctl`.

## Penjelasan Konsep

**DNS** (*Domain Name System*) menerjemahkan nama domain menjadi alamat IP (forward lookup) dan sebaliknya (reverse lookup). DNS memakai port **UDP/TCP 53**.

| Record | Fungsi | Contoh |
|---|---|---|
| `SOA` | Informasi otoritas zone | Serial, refresh, retry |
| `NS` | Name server zone | `ns1.lks.local.` |
| `A` | Nama ke IPv4 | `www IN A 192.168.10.10` |
| `AAAA` | Nama ke IPv6 | `www IN AAAA 2001:db8::10` |
| `CNAME` | Alias nama | `web IN CNAME www` |
| `MX` | Mail exchanger | `IN MX 10 mail.lks.local.` |
| `PTR` | IP ke nama (reverse) | `10 IN PTR www.lks.local.` |

Peran server BIND9:

| Peran | Keterangan |
|---|---|
| Authoritative | Menjawab untuk zone yang dikelolanya (`lks.local`) |
| Recursive/caching | Menjawab untuk domain lain lewat forwarder |

Lokasi file di Debian:

| File | Isi |
|---|---|
| `/etc/bind/named.conf.options` | Opsi global (forwarder, listen, allow-query) |
| `/etc/bind/named.conf.local` | Deklarasi zone buatan administrator |
| `/etc/bind/db.*` | File zone |

> [!NOTE]
> Reverse zone untuk jaringan `192.168.10.0/26` memakai nama `10.168.192.in-addr.arpa` (oktet dibalik, tanpa oktet host). Untuk subnet bukan /24, cukup bagi PTR per host di zone yang sama.

## Contoh Praktis

Domain lab `lks.local` dengan data berikut:

```topology
title: Alur Resolusi DNS Internal (BIND9)
subtitle: Client mengirim kueri forward dan reverse lookup ke server DNS internal lks.local
node cli [pc] "PC-Client" ip: DNS = srv1 @ 0,0
node dns [linux] "srv1 (BIND9)" ip: Zone lks.local @ 1,0
node web [server] "Web Server" ip: www.lks.local @ 2,0
link cli -. dns "UDP/TCP :53"
link dns -. web "A / PTR Record"
note: Pastikan DNS client mengarah ke IP srv1 agar domain internal lks.local dapat diterjemahkan.
```

| Nama | Tipe | Nilai |
|---|---|---|
| `ns1.lks.local` | A | 192.168.10.10 |
| `www.lks.local` | A | 192.168.10.10 |
| `web.lks.local` | CNAME | www.lks.local |
| `mail.lks.local` | A | 192.168.10.11 |
| `lks.local` | MX 10 | mail.lks.local |
| `r1.lks.local` | A | 192.168.10.1 |

## Perintah dan Konfigurasi

### 1. Instalasi

```bash
apt update
apt install -y bind9 bind9-utils dnsutils
systemctl enable --now bind9
systemctl status bind9 --no-pager
```

### 2. Opsi global

Edit `/etc/bind/named.conf.options`:

```text
options {
    directory "/var/cache/bind";
    listen-on { 127.0.0.1; 192.168.10.10; };
    allow-query { 192.168.10.0/24; localhost; };
    recursion yes;
    allow-recursion { 192.168.10.0/24; localhost; };
    forwarders { 8.8.8.8; };
    dnssec-validation no;
};
```

### 3. Mendeklarasikan zone

Tambahkan di `/etc/bind/named.conf.local`:

```text
zone "lks.local" {
    type master;
    file "/etc/bind/db.lks.local";
};

zone "10.168.192.in-addr.arpa" {
    type master;
    file "/etc/bind/db.192.168.10";
};
```

### 4. File forward zone

```bash
cp /etc/bind/db.local /etc/bind/db.lks.local
nano /etc/bind/db.lks.local
```

Isi `/etc/bind/db.lks.local`:

```text
$TTL    604800
@       IN      SOA     ns1.lks.local. admin.lks.local. (
                        2027020101      ; Serial
                        604800          ; Refresh
                        86400           ; Retry
                        2419200         ; Expire
                        604800 )        ; Negative Cache TTL
;
@       IN      NS      ns1.lks.local.
@       IN      MX  10  mail.lks.local.
ns1     IN      A       192.168.10.10
www     IN      A       192.168.10.10
mail    IN      A       192.168.10.11
r1      IN      A       192.168.10.1
web     IN      CNAME   www
```

### 5. File reverse zone

```bash
cp /etc/bind/db.127 /etc/bind/db.192.168.10
nano /etc/bind/db.192.168.10
```

Isi `/etc/bind/db.192.168.10`:

```text
$TTL    604800
@       IN      SOA     ns1.lks.local. admin.lks.local. (
                        2027020101      ; Serial
                        604800
                        86400
                        2419200
                        604800 )
;
@       IN      NS      ns1.lks.local.
10      IN      PTR     ns1.lks.local.
10      IN      PTR     www.lks.local.
11      IN      PTR     mail.lks.local.
1       IN      PTR     r1.lks.local.
```

> [!IMPORTANT]
> Nama dalam file zone yang berupa FQDN harus diakhiri titik (`ns1.lks.local.`). Tanpa titik, BIND menambahkan nama zone sehingga hasilnya salah.

### 6. Validasi dan terapkan

```bash
named-checkconf
named-checkzone lks.local /etc/bind/db.lks.local
named-checkzone 10.168.192.in-addr.arpa /etc/bind/db.192.168.10
systemctl restart bind9
rndc reload
```

Naikkan nilai **Serial** setiap kali file zone diubah.

### 7. Mengarahkan resolver server dan client

Di server Debian, edit `/etc/resolv.conf`:

```text
nameserver 192.168.10.10
search lks.local
```

### 8. Pengujian

```bash
dig @192.168.10.10 www.lks.local
dig @192.168.10.10 lks.local MX +short
dig @192.168.10.10 -x 192.168.10.10 +short
nslookup web.lks.local 192.168.10.10
host mail.lks.local 192.168.10.10
```

Di Windows:

```text
nslookup www.lks.local 192.168.10.10
```

## Output yang Diharapkan

```text
$ dig @192.168.10.10 www.lks.local +short
192.168.10.10

$ dig @192.168.10.10 -x 192.168.10.10 +short
ns1.lks.local.
www.lks.local.

$ dig @192.168.10.10 web.lks.local +short
www.lks.local.
192.168.10.10
```

Pada `dig` penuh, flag `aa` (*authoritative answer*) muncul untuk zone yang dikelola server sendiri.

## Kesalahan Umum

- **Lupa titik di akhir FQDN:** Nama menjadi `ns1.lks.local.lks.local.`.
- **Serial tidak dinaikkan:** Perubahan tidak dikenali oleh secondary server.
- **Reverse zone salah urutan oktet:** Zone tidak cocok sehingga PTR tidak ditemukan.
- **`allow-query` terlalu sempit:** Client ditolak (`REFUSED`).
- **Record `A` untuk NS tidak ada:** Zone tidak valid.
- **Port 53 diblokir firewall:** Client time-out.
- **Mengedit file tanpa `named-checkzone`:** Layanan gagal start karena kesalahan sintaks.

## Troubleshooting

Jika BIND9 gagal start atau tidak menjawab:

1. `systemctl status bind9 --no-pager` dan `journalctl -xeu bind9`.
2. `named-checkconf` dan `named-checkzone` untuk kesalahan sintaks.
3. `ss -tulpn | grep :53` untuk memastikan BIND mendengarkan di IP yang benar.
4. Cek permission file zone agar bisa dibaca user `bind`.
5. Uji dari server sendiri: `dig @127.0.0.1 lks.local SOA`.
6. Jika status `SERVFAIL`, baca log; jika `NXDOMAIN`, periksa nama dan titik; jika `REFUSED`, periksa `allow-query`.

## Latihan Praktik

1. Pasang BIND9 dan buat forward zone `lks.local` dengan record A, CNAME, dan MX.
2. Buat reverse zone untuk `192.168.10.0` dan buktikan PTR dengan `dig -x`.
3. Tambahkan host `ftp.lks.local` (192.168.10.12) dan alias `files` yang mengarah ke `ftp`. Naikkan serial dan uji.
4. Konfigurasikan forwarder dan buktikan server dapat me-resolve domain internet (bila ada akses).

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan fungsi record A, CNAME, MX, NS, dan PTR
- [ ] Saya dapat membuat forward dan reverse zone di BIND9
- [ ] Saya dapat memvalidasi file zone dengan named-checkzone
- [ ] Saya dapat menguji DNS dengan dig dan nslookup
