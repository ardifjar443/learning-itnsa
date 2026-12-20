---
title: Firewall Antar Site: Stateful, DNAT untuk DNS, dan Aturan ICMP
month: 2027-03
order: 7
difficulty: Menengah
duration: 60 menit
prerequisites: Firewall host dengan nftables, routing dasar Linux, BIND9 DNS Server, dan IP forwarding
summary: Mengonfigurasi Debian sebagai firewall/gateway antar dua site dengan nftables stateful, DNAT untuk layanan DNS (UDP dan TCP 53) lewat IP eksternal ke DNS server internal, masquerade, serta aturan ICMP agar site tertentu dapat melakukan ping ke site lain.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Memastikan firewall berjalan stateful dengan connection tracking.
- Mengonfigurasi IP forwarding dan routing pada Debian yang berperan sebagai gateway antar site.
- Membuat DNAT untuk DNS (UDP dan TCP 53) dari alamat eksternal ke DNS server internal.
- Mengizinkan ping dari satu site ke site lain secara terkontrol.
- Memverifikasi aturan dengan `nft list ruleset`, `conntrack`, dan pengujian dari client.

## Prasyarat

- Materi Firewall Host dengan nftables (table, chain, hook, conntrack, DNAT dasar).
- Materi BIND9 Master-Slave dan Forward Zone.
- Dua firewall Debian dengan dua interface (internal dan eksternal).

## Penjelasan Konsep

Firewall **stateful** melacak status koneksi, sehingga balasan dari koneksi yang sah otomatis diizinkan tanpa aturan terpisah. Pada nftables, sifat ini diwujudkan lewat aturan `ct state`.

| Status conntrack | Arti |
|---|---|
| `new` | Paket pertama koneksi baru |
| `established` | Bagian dari koneksi yang sudah berjalan |
| `related` | Koneksi turunan, misalnya pesan galat ICMP |
| `invalid` | Paket tidak cocok dengan koneksi mana pun |

**DNAT** mengubah alamat tujuan paket pada hook `prerouting`. Pada soal, DNS server berada di jaringan internal, tetapi pihak luar hanya mengenal **IP eksternal** firewall. Paket DNS ke IP eksternal diteruskan ke DNS server internal.

| Arah | Hook | Fungsi |
|---|---|---|
| Paket masuk dari luar | `prerouting` | DNAT ke server internal |
| Paket lewat firewall | `forward` | Diizinkan sesuai kebijakan |
| Paket keluar ke luar | `postrouting` | Masquerade bila perlu |

DNS memakai **UDP** untuk query biasa dan **TCP** untuk transfer zona dan jawaban besar, sehingga DNAT dibuat untuk kedua protokol.

> [!WARNING]
> Kebijakan `forward` bernilai drop akan membuang hasil DNAT jika tidak ada aturan yang mengizinkannya. Selalu tambahkan aturan `ct status dnat accept` pada chain `forward`.

## Contoh Praktis

Site utara dan site selatan terhubung lewat jaringan `103.10.70.0/23`. Setiap site memiliki firewall Debian.

```topology
title: Firewall Antar Site
subtitle: DNAT DNS lewat IP eksternal dan ICMP antar site
zone "Utara Site 192.168.10.0/24" 0,0 1,2
zone "Selatan Site 172.16.20.0/24" 4,0 5,2
node dns1 [linux] "LINSRV1 (DNS)" ip: 192.168.10.11/24 @ 0,0
node clt [pc] "LINCLT" ip: DHCP @ 0,2
node fwu [firewall] "FW-UTARA" ip: 103.10.70.110/23 @ 2,1
node fws [firewall] "FW-SELATAN" ip: 103.10.70.120/23 @ 3,1
node win [winserver] "WINSRV (DNS)" ip: 172.16.20.11/24 @ 5,1
link dns1 -- fwu "192.168.10.1"
link clt -- fwu "192.168.10.1"
link fwu == fws "103.10.70.0/23"
link fws -- win "172.16.20.1"
note: Antar site, DNS dijangkau lewat IP eksternal firewall lalu di-DNAT ke server internal.
```

| Kebutuhan | FW-UTARA | FW-SELATAN |
|---|---|---|
| Interface internal | `192.168.10.1/24` | `172.16.20.1/24` |
| Interface eksternal | `103.10.70.110/23` | `103.10.70.120/23` |
| DNAT DNS ke | `192.168.10.11` | `172.16.20.11` |
| Ping ke site lain | Boleh ke `103.10.70.120` | Boleh ke `103.10.70.110` |

## Perintah dan Konfigurasi

### 1. Forwarding

```bash
sysctl -w net.ipv4.ip_forward=1
echo "net.ipv4.ip_forward=1" > /etc/sysctl.d/99-forward.conf
sysctl --system
```

### 2. Ruleset `FW-UTARA`

Sesuaikan nama interface dengan `ip -br link` (misalnya `ens33` internal dan `ens36` eksternal). Edit `/etc/nftables.conf`:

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
        tcp dport 22 accept
    }

    chain forward {
        type filter hook forward priority 0; policy drop;
        ct state established,related accept
        ct state invalid drop
        ct status dnat accept
        iifname "ens33" accept
        ip protocol icmp accept
    }

    chain output {
        type filter hook output priority 0; policy accept;
    }
}

table ip nat {
    chain prerouting {
        type nat hook prerouting priority -100;
        iifname "ens36" ip daddr 103.10.70.110 udp dport 53 dnat to 192.168.10.11
        iifname "ens36" ip daddr 103.10.70.110 tcp dport 53 dnat to 192.168.10.11
    }
    chain postrouting {
        type nat hook postrouting priority 100;
        oifname "ens36" masquerade
    }
}
```

Pada `FW-SELATAN`, ganti alamat eksternal dengan `103.10.70.120` dan tujuan DNAT dengan `172.16.20.11`.

> [!NOTE]
> Aturan `ip protocol icmp accept` pada chain `input` membuat firewall menjawab ping, sedangkan pada chain `forward` mengizinkan ping yang melewatinya. Persempit dengan `ip saddr` bila soal meminta site tertentu saja.

Batasi ping hanya dari site lawan pada chain `input` bila diminta:

```text
        ip saddr 192.168.10.0/24 icmp type echo-request accept
```

### 3. Menerapkan dan memeriksa sintaks

```bash
nft -c -f /etc/nftables.conf
systemctl enable --now nftables
systemctl restart nftables
nft list ruleset
```

### 4. Rute antar site

Pastikan masing-masing site mengetahui jaringan lawan lewat firewall. Pada server internal, default gateway diarahkan ke firewall. Bila soal memakai `masquerade`, rute balik tidak diperlukan pada server.

### 5. Verifikasi

Dari firewall dan client:

```bash
ping -c 3 103.10.70.120
dig @103.10.70.110 www.utara.site +short
dig @103.10.70.110 www.utara.site +tcp +short
conntrack -L | head
nft list chain ip nat prerouting
tcpdump -ni ens36 port 53
```

Paket pada `tcpdump` menunjukkan query tiba di IP eksternal, sedangkan `tcpdump` di sisi internal menunjukkan paket sudah menuju `192.168.10.11`.

## Output yang Diharapkan

```text
$ ping -c 3 103.10.70.120
64 bytes from 103.10.70.120: icmp_seq=1 ttl=64 time=0.6 ms
3 packets transmitted, 3 received, 0% packet loss
```

```text
$ dig @103.10.70.110 www.utara.site +short
103.10.70.110
```

```text
$ conntrack -L | head -3
udp 17 25 src=103.10.70.120 dst=103.10.70.110 sport=41200 dport=53 ... [UNREPLIED]
```

Query DNS ke IP eksternal dijawab oleh DNS server internal, dan ping antar site berhasil.

## Kesalahan Umum

- **Tidak ada `ct state established,related accept`:** Firewall tidak stateful dan balasan terblokir.
- **DNAT hanya untuk UDP:** Jawaban besar dan transfer zona gagal.
- **Chain `forward` drop tanpa `ct status dnat accept`:** DNAT tidak bekerja.
- **IP forwarding belum aktif:** Paket tidak diteruskan.
- **Nama interface salah pada aturan DNAT atau masquerade:** Aturan tidak pernah cocok.
- **ICMP tidak diizinkan pada chain `input`:** Firewall tidak menjawab ping.
- **Aturan tidak disimpan ke `/etc/nftables.conf`:** Hilang setelah reboot.
- **Policy drop pada `input` tanpa aturan SSH:** Sesi terputus.

## Troubleshooting

Jika DNS lewat IP eksternal tidak dijawab:

1. `nft list ruleset` dan periksa urutan aturan serta kebijakan.
2. `sysctl net.ipv4.ip_forward` harus bernilai `1`.
3. `tcpdump -ni <eksternal> port 53` untuk memastikan paket tiba.
4. `tcpdump -ni <internal> port 53` untuk memastikan paket diteruskan.
5. Pastikan DNS server internal mendengarkan (`ss -ulnp | grep 53`) dan mengizinkan query dari alamat firewall.
6. `conntrack -L` untuk melihat apakah koneksi tercatat.

## Latihan Praktik

1. Konfigurasikan firewall stateful dan buktikan balasan koneksi yang sah diterima tanpa aturan terpisah.
2. Buat DNAT UDP dan TCP 53 dari IP eksternal ke DNS internal, lalu buktikan dengan `dig` dari site lain.
3. Izinkan ping dari site lawan dan buktikan berhasil, lalu batasi hanya ke satu alamat.
4. Hapus `ct status dnat accept`, amati dampaknya, lalu pulihkan.
5. Reboot firewall dan buktikan seluruh aturan tetap aktif.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan firewall stateful dan status conntrack
- [ ] Saya dapat membuat DNAT UDP dan TCP untuk layanan DNS
- [ ] Saya dapat mengizinkan ICMP antar site secara terkontrol
- [ ] Saya dapat memeriksa aturan dengan `nft`, `conntrack`, dan `tcpdump`
