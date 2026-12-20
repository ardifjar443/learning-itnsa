---
title: BIND9 Master-Slave, Transfer Zona, dan Forward Zone Lintas Domain
month: 2027-02
order: 5
difficulty: Menengah
duration: 60 menit
prerequisites: BIND9 DNS Server (forward dan reverse zone), IP statis, dan dasar firewall
summary: Membangun dua DNS server (master dan slave) untuk satu domain dengan transfer zona, record NS ganda, A, dan MX, menambahkan forward zone agar domain milik site lain dapat diresolusi, serta memverifikasi sinkronisasi zona.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan peran DNS master (primary) dan slave (secondary) serta alur transfer zona.
- Mengonfigurasi zona master dengan `allow-transfer` dan `also-notify`.
- Mengonfigurasi zona slave yang menyalin data dari master.
- Membuat record NS ganda, A, dan MX pada zona.
- Menambahkan forward zone ke DNS server site lain agar domain tersebut dapat diresolusi.
- Memverifikasi sinkronisasi zona dan memperbaiki kesalahan umum.

## Prasyarat

- Materi BIND9 DNS Server (forward zone, reverse zone, dan forwarder).
- Materi DHCP Server dan IP statis Debian.
- Dua server Debian pada satu jaringan.

## Penjelasan Konsep

Satu domain sebaiknya dilayani minimal dua name server agar tetap dapat diresolusi saat salah satu mati. Data zona hanya diedit di **master**, lalu **slave** menyalinnya otomatis lewat **transfer zona** (AXFR/IXFR).

| Peran | Fungsi | Berkas zona |
|---|---|---|
| Master (primary) | Sumber data, tempat zona diedit | `/etc/bind/db.<domain>` |
| Slave (secondary) | Salinan read-only dari master | `/var/cache/bind/db.<domain>` |

Alur sinkronisasi:

1. Master menaikkan **serial** pada SOA setelah zona diubah.
2. Master mengirim pesan `NOTIFY` ke slave (`also-notify`).
3. Slave membandingkan serial, lalu meminta transfer bila serial master lebih besar.
4. Master hanya melayani transfer ke alamat yang tercantum pada `allow-transfer`.

> [!WARNING]
> Jika serial tidak dinaikkan setelah mengedit zona, slave tidak menyalin perubahan dan kedua server memberi jawaban berbeda.

Jenis record yang dipakai pada materi ini:

| Tipe | Contoh | Keterangan |
|---|---|---|
| NS | `@ IN NS ns1.utara.site.` | Daftar name server resmi domain |
| A | `ns1 IN A 192.168.10.11` | Nama ke alamat IPv4 |
| MX | `@ IN MX 10 mail.utara.site.` | Server email, angka kecil berarti prioritas lebih tinggi |

**Forward zone** (`type forward`) mengarahkan query untuk domain tertentu ke DNS server lain. Ini berbeda dari `forwarders` global yang berlaku untuk semua domain.

> [!NOTE]
> Pada BIND 9.18 (Debian 12), istilah `primary` dan `secondary` menggantikan `master` dan `slave`. Kedua istilah lama tetap diterima.

## Contoh Praktis

Site utara memiliki `LINSRV1` (master) dan `LINSRV2` (slave) untuk domain `utara.site`. Domain `selatan.site` dilayani DNS server lain di `103.10.70.120`.

```topology
title: DNS Master-Slave dan Forward Zone
subtitle: LINSRV1 master, LINSRV2 slave, dan forward ke DNS site selatan
zone "Utara Site 192.168.10.0/24" 0,0 2,1
node srv1 [linux] "LINSRV1 (Master)" ip: 192.168.10.11/24 @ 0,0
node srv2 [linux] "LINSRV2 (Slave)" ip: 192.168.10.12/24 @ 2,0
node clt [pc] "LINCLT" ip: DHCP @ 1,1
node fw [firewall] "FW-UTARA" ip: 192.168.10.1/24 @ 1,2
node sel [server] "DNS Selatan" ip: 103.10.70.120/23 @ 1,3
link srv1 -- srv2 "Transfer zona (TCP 53)"
link clt -- srv1 "Query DNS"
link srv1 -- fw "Gateway"
link fw -. sel "Forward selatan.site"
note: Zona hanya diedit di master. Slave menyalin lewat transfer zona.
```

| Record | Nama | Nilai |
|---|---|---|
| NS | `utara.site` | `ns1.utara.site`, `ns2.utara.site` |
| A | `ns1` | `192.168.10.11` |
| A | `ns2` | `192.168.10.12` |
| A | `linsrv1` | `192.168.10.11` |
| A | `linsrv2` | `192.168.10.12` |
| A | `www` | `103.10.70.110` |
| A | `file` | `192.168.10.12` |
| MX | `utara.site` | `10 mail.utara.site` |

## Perintah dan Konfigurasi

### 1. Memasang BIND9 pada kedua server

```bash
apt update
apt install -y bind9 bind9-utils dnsutils
systemctl enable --now named
```

### 2. Opsi global pada `LINSRV1`

Edit `/etc/bind/named.conf.options`:

```text
options {
    directory "/var/cache/bind";
    recursion yes;
    allow-query { any; };
    dnssec-validation no;
    listen-on { any; };
};
```

### 3. Zona master pada `LINSRV1`

Edit `/etc/bind/named.conf.local`:

```text
zone "utara.site" {
    type master;
    file "/etc/bind/db.utara.site";
    notify yes;
    allow-transfer { 192.168.10.12; };
    also-notify { 192.168.10.12; };
};

zone "selatan.site" {
    type forward;
    forward only;
    forwarders { 103.10.70.120; };
};
```

Buat `/etc/bind/db.utara.site`:

```text
$TTL 604800
@   IN  SOA ns1.utara.site. admin.utara.site. (
            2024050101 ; serial
            604800     ; refresh
            86400      ; retry
            2419200    ; expire
            604800 )   ; negative cache

@       IN  NS  ns1.utara.site.
@       IN  NS  ns2.utara.site.
@       IN  MX  10 mail.utara.site.

ns1     IN  A   192.168.10.11
ns2     IN  A   192.168.10.12
linsrv1 IN  A   192.168.10.11
linsrv2 IN  A   192.168.10.12
www     IN  A   103.10.70.110
file    IN  A   192.168.10.12
mail    IN  A   192.168.10.11
```

Record `mail` ditambahkan agar nama pada MX dapat diresolusi.

Validasi dan muat ulang:

```bash
named-checkconf
named-checkzone utara.site /etc/bind/db.utara.site
systemctl restart named
```

### 4. Zona slave pada `LINSRV2`

Edit `/etc/bind/named.conf.local`:

```text
zone "utara.site" {
    type slave;
    file "/var/cache/bind/db.utara.site";
    masters { 192.168.10.11; };
};
```

Pada `named.conf.options` di `LINSRV2`, aktifkan `recursion yes;` dan `allow-query { any; };`. Lalu:

```bash
named-checkconf
systemctl restart named
ls -l /var/cache/bind/
```

Berkas `db.utara.site` muncul di `/var/cache/bind/` setelah transfer berhasil.

### 5. Firewall

Bila nftables aktif, izinkan DNS UDP dan TCP 53. Transfer zona memakai **TCP**:

```text
        udp dport 53 accept
        tcp dport 53 accept
```

### 6. Mengubah zona dan menguji sinkronisasi

Pada master, tambahkan record, naikkan serial, lalu muat ulang zona:

```bash
rndc reload utara.site
```

Pada slave, periksa serial:

```bash
dig @192.168.10.12 utara.site SOA +short
```

### 7. Verifikasi

```bash
dig @192.168.10.11 utara.site NS +short
dig @192.168.10.12 utara.site NS +short
dig @192.168.10.12 www.utara.site +short
dig @192.168.10.11 utara.site MX +short
dig @192.168.10.11 www.selatan.site +short
dig @192.168.10.11 utara.site AXFR
journalctl -u named --no-pager | tail -20
```

Perintah `AXFR` dari host yang tidak tercantum pada `allow-transfer` harus ditolak.

## Output yang Diharapkan

```text
$ dig @192.168.10.12 utara.site NS +short
ns1.utara.site.
ns2.utara.site.
```

```text
$ dig @192.168.10.12 utara.site MX +short
10 mail.utara.site.
```

```text
$ dig @192.168.10.11 utara.site SOA +short
ns1.utara.site. admin.utara.site. 2024050101 604800 86400 2419200 604800
```

Serial pada master dan slave sama. Query ke `www.selatan.site` dijawab lewat forward zone.

## Kesalahan Umum

- **Serial tidak dinaikkan:** Slave tidak menyalin perubahan.
- **`allow-transfer` salah alamat:** Transfer ditolak dan zona slave kosong.
- **TCP 53 diblokir firewall:** Transfer gagal walau query UDP berhasil.
- **Titik di akhir nama lengkap terlupa:** Nama dibaca sebagai `ns1.utara.site.utara.site`.
- **Record NS menunjuk nama tanpa record A:** Name server tidak dapat diresolusi.
- **Nama pada MX tidak punya record A:** Email tidak dapat dikirim.
- **Zona slave memakai nama berkas di `/etc/bind` tanpa izin tulis:** Gunakan `/var/cache/bind`.
- **Forward zone tanpa jalur ke DNS tujuan:** Query domain lain time out.

## Troubleshooting

Jika slave tidak memiliki data zona:

1. `journalctl -u named --no-pager | tail -30` pada slave untuk melihat pesan transfer.
2. `dig @192.168.10.11 utara.site AXFR` dari slave untuk menguji izin transfer.
3. Pastikan TCP 53 terbuka dan master dapat dijangkau dengan `ping`.
4. Bandingkan serial master dan slave dengan `dig SOA`.
5. `named-checkconf` dan `named-checkzone` pada master.
6. Paksa transfer dari slave dengan `rndc retransfer utara.site`.

Jika domain site lain tidak terselesaikan:

1. `dig @192.168.10.11 www.selatan.site` dan perhatikan status jawaban.
2. Pastikan alamat forwarder benar dan dapat dijangkau.
3. Pastikan firewall di antara kedua site mengizinkan DNS.

## Latihan Praktik

1. Konfigurasikan `LINSRV1` sebagai master dan `LINSRV2` sebagai slave untuk `utara.site`, lalu buktikan berkas zona muncul di slave.
2. Tambahkan satu record A di master, naikkan serial, dan buktikan record tersebut dijawab slave.
3. Hentikan `named` pada master dan buktikan slave tetap menjawab.
4. Buat forward zone untuk `selatan.site` dan buktikan resolusinya.
5. Uji `AXFR` dari host yang tidak diizinkan dan buktikan ditolak.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan alur transfer zona master ke slave
- [ ] Saya dapat mengonfigurasi `allow-transfer`, `also-notify`, dan zona slave
- [ ] Saya dapat membuat record NS ganda, A, dan MX
- [ ] Saya dapat membuat forward zone ke DNS site lain
- [ ] Saya dapat memverifikasi sinkronisasi dengan membandingkan serial
