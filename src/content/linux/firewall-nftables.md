---
title: Firewall Host dengan nftables (Filtering, NAT, dan Port Forwarding)
month: 2027-03
order: 1
difficulty: Menengah
duration: 60 menit
prerequisites: Layanan SSH, DNS, dan Web sudah berjalan; pemahaman port dan protokol TCP/UDP
summary: Membuat aturan firewall dengan nftables (tabel, chain, rule), kebijakan default drop, mengizinkan layanan yang dibutuhkan, port forwarding dengan DNAT, masquerade, serta menyimpan aturan secara permanen.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan struktur nftables: table, chain, rule, dan hook.
- Membuat firewall dengan kebijakan default drop yang tetap mengizinkan SSH, DNS, web, dan koneksi established.
- Mengonfigurasi port forwarding (DNAT) dan masquerade (SNAT) pada server Debian.
- Menyimpan aturan agar aktif setelah reboot dan mengujinya.

## Prasyarat

- Server Debian `srv1` dengan layanan SSH, DNS, dan Web yang sudah berjalan.
- Akses konsol VM (bukan hanya SSH), karena kesalahan aturan dapat memutus sesi SSH.
- Snapshot VM sudah diambil.

## Penjelasan Konsep

**nftables** adalah pengganti `iptables` pada Debian modern. Struktur utamanya:

| Komponen | Fungsi |
|---|---|
| Table | Wadah chain, berdasarkan family (`inet` untuk IPv4 dan IPv6, `ip`, `ip6`) |
| Chain | Daftar rule; chain *base* terpasang pada hook |
| Rule | Kondisi dan aksi (`accept`, `drop`, `reject`, `dnat`, `masquerade`) |

Hook penting:

| Hook | Lalu lintas |
|---|---|
| `input` | Masuk ke server itu sendiri |
| `output` | Keluar dari server itu sendiri |
| `forward` | Diteruskan melewati server (routing) |
| `prerouting` | Sebelum keputusan routing (dipakai DNAT) |
| `postrouting` | Setelah routing (dipakai SNAT dan masquerade) |

Aturan dievaluasi berurutan dari atas. Paket yang cocok dengan rule `accept` atau `drop` langsung diputuskan; bila tidak ada yang cocok, berlaku **policy** chain.

Koneksi dilacak oleh **conntrack**: `ct state established,related accept` mengizinkan balasan dari koneksi yang sah, sehingga rule cukup dibuat untuk arah awal koneksi.

> [!WARNING]
> Kebijakan `policy drop` pada chain `input` tanpa rule SSH akan langsung memutus sesi SSH Anda. Selalu kerjakan dari konsol VM dan tambahkan rule SSH sebelum memuat aturan.

## Contoh Praktis

Server `srv1` (`192.168.10.10/26`) harus:

```topology
title: Perlindungan Host Server dengan nftables
subtitle: Filtering paket masuk hanya mengizinkan port layanan yang dibutuhkan
node cli [pc] "Client / Penguji" @ 0,0
node fw [firewall] "nftables (srv1)" ip: 192.168.10.10/26 @ 1,0
node svc [linux] "Layanan Lokal" ip: SSH / DNS / Web @ 2,0
link cli -- fw "Input Traffic"
link fw -- svc "Permit / Drop"
note: Pastikan aturan yang mengizinkan sesi SSH aktif dipasang lebih dulu agar tidak terkunci dari server.
```

- Menerima SSH (22) hanya dari subnet `192.168.10.0/24`.
- Menerima DNS (53 UDP dan TCP), HTTP (80), dan HTTPS (443) dari mana saja.
- Menerima ping.
- Menolak semua lalu lintas masuk lainnya.
- Meneruskan port `8080` ke web server internal `192.168.20.10:80` (skenario forwarding).

## Perintah dan Konfigurasi

### 1. Memasang dan mengaktifkan

```bash
apt update
apt install -y nftables
systemctl enable --now nftables
nft --version
nft list ruleset
```

### 2. Konfigurasi dasar

Edit `/etc/nftables.conf`:

```text
#!/usr/sbin/nft -f

flush ruleset

table inet filter {
    chain input {
        type filter hook input priority 0; policy drop;

        iif lo accept
        ct state established,related accept
        ct state invalid drop

        ip protocol icmp accept
        ip6 nexthdr icmpv6 accept

        ip saddr 192.168.10.0/24 tcp dport 22 accept
        tcp dport { 80, 443 } accept
        udp dport 53 accept
        tcp dport 53 accept
    }

    chain forward {
        type filter hook forward priority 0; policy drop;
        ct state established,related accept
    }

    chain output {
        type filter hook output priority 0; policy accept;
    }
}
```

Validasi sintaks sebelum diterapkan:

```bash
nft -c -f /etc/nftables.conf
systemctl restart nftables
nft list ruleset
```

> [!TIP]
> Opsi `-c` hanya memeriksa sintaks tanpa menerapkan aturan. Biasakan menjalankannya sebelum `restart`.

### 3. Port forwarding (DNAT)

Aktifkan IP forwarding terlebih dahulu:

```bash
sysctl -w net.ipv4.ip_forward=1
echo "net.ipv4.ip_forward=1" > /etc/sysctl.d/99-forward.conf
sysctl --system
```

Tambahkan table NAT ke `/etc/nftables.conf` (setelah table `filter`):

```text
table ip nat {
    chain prerouting {
        type nat hook prerouting priority -100;
        tcp dport 8080 dnat to 192.168.20.10:80
    }
    chain postrouting {
        type nat hook postrouting priority 100;
        oifname "ens36" masquerade
    }
}
```

Izinkan hasil DNAT melewati chain `forward` dengan menambah rule pada chain `forward` table `filter`:

```text
        ip daddr 192.168.20.10 tcp dport 80 ct status dnat accept
```

Ganti `ens36` dengan nama interface keluar sesuai `ip -br link`.

### 4. Perintah manajemen aturan

```bash
nft list ruleset
nft list table inet filter
nft -a list chain inet filter input
nft add rule inet filter input tcp dport 8443 accept
nft delete rule inet filter input handle 12
nft flush chain inet filter input
```

Perubahan lewat `nft add` bersifat sementara. Agar permanen, tulis ke `/etc/nftables.conf` atau simpan dengan:

```bash
nft list ruleset > /etc/nftables.conf
```

Tambahkan baris `#!/usr/sbin/nft -f` dan `flush ruleset` di awal file bila hilang.

### 5. Pengujian

Dari client:

```bash
ping -c 2 192.168.10.10
ssh peserta@192.168.10.10
curl -I http://192.168.10.10
nc -zv 192.168.10.10 3306
dig @192.168.10.10 www.lks.local +short
```

Dari server:

```bash
ss -tulpn
nft list ruleset | grep -n counter
journalctl -k | grep -i nft
```

Untuk melihat paket yang ditolak, tambahkan rule log sebelum drop:

```text
        limit rate 5/minute log prefix "NFT-DROP: "
```

## Output yang Diharapkan

```text
$ nft list ruleset
table inet filter {
    chain input {
        type filter hook input priority filter; policy drop;
        iif "lo" accept
        ct state established,related accept
        ct state invalid drop
        ...
    }
}
```

```text
$ nc -zv 192.168.10.10 3306
nc: connect to 192.168.10.10 port 3306 (tcp) timed out: Operation now in progress
```

Port 22, 53, 80, dan 443 terhubung; port lain (misalnya 3306) ditolak atau time-out. `curl http://IP-gateway:8080` mencapai web server `192.168.20.10` setelah DNAT berjalan.

## Kesalahan Umum

- **Policy drop tanpa rule SSH:** Sesi SSH langsung terputus.
- **Lupa `ct state established,related accept`:** Balasan koneksi ikut diblokir.
- **Lupa `iif lo accept`:** Layanan lokal yang saling terhubung lewat loopback gagal.
- **Mengaktifkan DNAT tanpa `ip_forward`:** Paket tidak diteruskan.
- **Chain `forward` tetap drop tanpa rule untuk hasil DNAT:** Port forwarding tidak bekerja.
- **Aturan tidak disimpan ke `/etc/nftables.conf`:** Hilang setelah reboot.
- **Nama interface masquerade salah:** NAT tidak berjalan.
- **Menggunakan `iptables` dan `nft` bersamaan:** Aturan bercampur dan sulit dilacak.

## Troubleshooting

Jika layanan tidak dapat diakses setelah firewall aktif:

1. Dari konsol VM, `nft list ruleset` dan periksa urutan rule serta policy.
2. Tambahkan counter dan rule log sementara untuk melihat paket yang ditolak.
3. `ss -tulpn` untuk memastikan layanan mendengarkan pada port yang benar.
4. Jika terkunci, dari konsol: `nft flush ruleset` untuk membuka sementara, perbaiki file, lalu `systemctl restart nftables`.
5. Untuk forwarding, cek `sysctl net.ipv4.ip_forward`, rute kembali, dan chain `forward`.
6. Pantau lalu lintas dengan `tcpdump -ni ens33 port 8080`.

## Latihan Praktik

1. Buat firewall dengan policy drop yang mengizinkan SSH dari subnet admin, DNS, HTTP, HTTPS, dan ICMP. Buktikan port lain tertutup.
2. Batasi SSH hanya dari satu IP client dan buktikan client lain ditolak.
3. Konfigurasikan DNAT agar port `8080` meneruskan ke server web internal dan masquerade untuk akses keluar.
4. Buat aturan permanen, reboot, dan buktikan aturan tetap aktif.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan table, chain, rule, dan hook pada nftables
- [ ] Saya dapat membuat firewall policy drop yang tetap mengizinkan layanan penting
- [ ] Saya dapat mengonfigurasi DNAT dan masquerade
- [ ] Saya dapat menyimpan aturan secara permanen dan menguji hasilnya
