---
title: VPN Server Remote Access dengan OpenVPN
month: 2027-03
order: 4
difficulty: Menengah
duration: 70 menit
prerequisites: HTTPS dengan CA internal OpenSSL, firewall nftables, IP forwarding, dan routing dasar
summary: Membangun VPN remote access dengan OpenVPN di Debian (Easy-RSA untuk CA dan sertifikat, konfigurasi server, push route, forwarding dan firewall), membuat profil client, serta verifikasi dan troubleshooting.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan fungsi VPN remote access dan cara kerja OpenVPN (tun, TLS, sertifikat).
- Membuat CA, sertifikat server, dan sertifikat client dengan Easy-RSA.
- Mengonfigurasi server OpenVPN dengan subnet tunnel dan push route ke jaringan internal.
- Mengaktifkan IP forwarding dan membuka firewall nftables untuk OpenVPN.
- Membuat profil client `.ovpn`, menguji koneksi, dan memperbaiki kesalahan umum.

## Prasyarat

- Materi HTTPS dengan CA Internal OpenSSL (konsep CA, sertifikat, dan kunci).
- Materi Firewall nftables, termasuk IP forwarding dan chain `forward`.
- Server Debian `srv1` dengan IP statis `192.168.30.10/24` dan gateway `192.168.30.1`.
- Satu client uji (Linux atau Windows) yang dapat menjangkau `srv1` lewat jaringan.

## Penjelasan Konsep

**VPN remote access** membuat pengguna di luar kantor tersambung ke jaringan internal seolah-olah berada di dalamnya, dengan lalu lintas yang dienkripsi. **OpenVPN** memakai TLS untuk autentikasi dan pertukaran kunci, lalu mengenkripsi data melalui interface virtual.

| Komponen | Fungsi |
|---|---|
| Interface `tun` | Interface virtual Layer 3 yang membawa paket IP (dipakai pada materi ini) |
| Interface `tap` | Interface virtual Layer 2 (jarang dibutuhkan) |
| CA | Menandatangani sertifikat server dan client |
| Sertifikat server | Membuktikan identitas server ke client |
| Sertifikat client | Membuktikan identitas pengguna ke server |
| `tls-crypt` | Kunci statis tambahan untuk menyamarkan dan melindungi kanal kontrol |
| `push route` | Rute yang dikirim server ke client saat terhubung |

Alur koneksi: client mengirim permintaan ke UDP 1194, kedua sisi saling memverifikasi sertifikat terhadap CA yang sama, lalu server memberi client IP dari subnet tunnel (misalnya `10.8.0.0/24`) dan rute menuju jaringan internal.

> [!WARNING]
> Kunci privat CA (`pki/private/ca.key`) adalah aset paling sensitif. Siapa pun yang memilikinya dapat menerbitkan sertifikat sah. Pada lingkungan nyata, simpan di mesin terpisah. Jangan pernah menyalinnya ke client.

## Contoh Praktis

Server `srv1` menjadi VPN gateway untuk jaringan internal `192.168.30.0/24`.

```topology
title: Remote Access VPN dengan OpenVPN
subtitle: Client jarak jauh terhubung aman ke LAN internal melalui tunnel terenkripsi tun0
node remote [laptop] "Client Remote" ip: OpenVPN Client @ 0,0
node isp [cloud] "Internet" @ 1,0
node srv [linux] "srv1 (OpenVPN)" ip: tun0 Gateway @ 2,0
node lan [server] "Jaringan Internal" ip: 192.168.30.0/24 @ 2,1
link remote -- isp "Koneksi Publik"
link isp -- srv "UDP :1194"
link remote -. srv "Tunnel tun0"
link srv -- lan "Forwarding + Route"
note: Aktifkan ip_forward pada srv1 dan push route 192.168.30.0/24 agar client dapat mengakses seluruh jaringan internal.
```

| Elemen | Nilai |
|---|---|
| IP server | `192.168.30.10/24` |
| Port dan protokol | UDP `1194` |
| Subnet tunnel | `10.8.0.0/24` |
| Jaringan internal yang dapat diakses client | `192.168.30.0/24` |
| Nama sertifikat server | `server` |
| Nama sertifikat client | `client1` |

Kebutuhan: `client1` yang berada di luar jaringan dapat terhubung ke VPN, memperoleh IP `10.8.0.x`, lalu mengakses `srv1` dan host lain di `192.168.30.0/24`.

## Perintah dan Konfigurasi

### 1. Memasang paket

```bash
apt update
apt install -y openvpn easy-rsa
openvpn --version | head -1
```

### 2. Membuat CA dan sertifikat dengan Easy-RSA

```bash
make-cadir /root/pki-vpn
cd /root/pki-vpn
./easyrsa init-pki
./easyrsa build-ca nopass
./easyrsa gen-req server nopass
./easyrsa sign-req server server
./easyrsa gen-dh
openvpn --genkey secret ta.key
```

Saat `build-ca`, isi `Common Name` misalnya `LKS-CA`. Pada `sign-req`, ketik `yes` untuk konfirmasi.

Salin berkas yang dibutuhkan server:

```bash
cp pki/ca.crt pki/issued/server.crt pki/private/server.key pki/dh.pem ta.key /etc/openvpn/server/
chmod 600 /etc/openvpn/server/server.key /etc/openvpn/server/ta.key
```

### 3. Membuat sertifikat client

```bash
cd /root/pki-vpn
./easyrsa gen-req client1 nopass
./easyrsa sign-req client client1
```

Berkas yang dipakai client: `pki/ca.crt`, `pki/issued/client1.crt`, `pki/private/client1.key`, dan `ta.key`.

### 4. Konfigurasi server

Buat `/etc/openvpn/server/server.conf`:

```text
port 1194
proto udp
dev tun

ca ca.crt
cert server.crt
key server.key
dh dh.pem
tls-crypt ta.key

topology subnet
server 10.8.0.0 255.255.255.0
ifconfig-pool-persist /var/log/openvpn/ipp.txt

push "route 192.168.30.0 255.255.255.0"

cipher AES-256-GCM
auth SHA256
keepalive 10 120
user nobody
group nogroup
persist-key
persist-tun

status /var/log/openvpn/openvpn-status.log
log-append /var/log/openvpn/openvpn.log
verb 3
```

Buat direktori log lalu jalankan layanan:

```bash
mkdir -p /var/log/openvpn
systemctl enable --now openvpn-server@server
systemctl status openvpn-server@server --no-pager
ip -br addr show tun0
```

Nama unit `openvpn-server@server` mengikuti nama berkas `server.conf`.

> [!TIP]
> Jika layanan gagal, jalankan `journalctl -u openvpn-server@server --no-pager | tail -30`. Pesan kesalahan biasanya menyebut berkas sertifikat yang hilang atau salah nama.

### 5. IP forwarding

```bash
sysctl -w net.ipv4.ip_forward=1
echo "net.ipv4.ip_forward=1" > /etc/sysctl.d/99-forward.conf
sysctl --system
```

### 6. Firewall nftables

Tambahkan pada chain `input` di `/etc/nftables.conf`:

```text
        udp dport 1194 accept
        iifname "tun0" accept
```

Tambahkan pada chain `forward` agar client VPN dapat menjangkau jaringan internal dan menerima balasan:

```text
        iifname "tun0" oifname "ens33" accept
        iifname "ens33" oifname "tun0" ct state established,related accept
```

Ganti `ens33` dengan nama interface LAN sesuai `ip -br link`. Terapkan:

```bash
nft -c -f /etc/nftables.conf
systemctl restart nftables
```

Host internal perlu tahu cara membalas ke `10.8.0.0/24`. Ada dua pilihan:

- Tambahkan rute `10.8.0.0/24` via `192.168.30.10` pada router atau gateway jaringan internal.
- Atau gunakan masquerade pada `srv1` untuk lalu lintas dari `tun0` ke LAN, seperti pada materi firewall nftables.

### 7. Membuat profil client

Buat berkas `client1.ovpn` di mesin client:

```text
client
dev tun
proto udp
remote 192.168.30.10 1194
resolv-retry infinite
nobind
persist-key
persist-tun
remote-cert-tls server
cipher AES-256-GCM
auth SHA256
verb 3

<ca>
(isi ca.crt)
</ca>
<cert>
(isi client1.crt)
</cert>
<key>
(isi client1.key)
</key>
<tls-crypt>
(isi ta.key)
</tls-crypt>
```

Ganti `(isi ...)` dengan isi berkas yang bersangkutan. Pada simulasi, alamat `remote` diganti dengan IP server yang dapat dijangkau client.

Transfer berkas ke client lewat saluran aman:

```bash
scp /root/pki-vpn/pki/issued/client1.crt peserta@192.168.30.20:/home/peserta/
```

### 8. Menyambung dari client

Client Linux:

```bash
apt install -y openvpn
openvpn --config client1.ovpn
```

Client Windows: impor `client1.ovpn` pada OpenVPN GUI, lalu pilih **Connect**.

### 9. Verifikasi

Di client (terminal lain):

```bash
ip -br addr show tun0
ip route | grep 192.168.30
ping -c 3 10.8.0.1
ping -c 3 192.168.30.10
```

Di server:

```bash
systemctl is-active openvpn-server@server
cat /var/log/openvpn/openvpn-status.log
ss -ulnp | grep 1194
journalctl -u openvpn-server@server --no-pager | tail
```

### 10. Mencabut sertifikat client (opsional)

```bash
cd /root/pki-vpn
./easyrsa revoke client1
./easyrsa gen-crl
cp pki/crl.pem /etc/openvpn/server/
```

Tambahkan `crl-verify crl.pem` pada `server.conf`, lalu `systemctl restart openvpn-server@server`.

## Output yang Diharapkan

```text
$ ip -br addr show tun0
tun0             UNKNOWN        10.8.0.1/24
```

```text
$ ip -br addr show tun0   (di client)
tun0             UNKNOWN        10.8.0.2/24
```

```text
$ ping -c 3 192.168.30.10   (dari client)
64 bytes from 192.168.30.10: icmp_seq=1 ttl=64 time=1.8 ms
3 packets transmitted, 3 received, 0% packet loss
```

```text
$ cat /var/log/openvpn/openvpn-status.log
OpenVPN CLIENT LIST
Common Name,Real Address,Bytes Received,Bytes Sent,Connected Since
client1,203.0.113.50:51234,4096,5120,2027-03-12 10:21:07
```

Client memperoleh IP `10.8.0.x`, memiliki rute ke `192.168.30.0/24`, dan dapat mengakses host internal.

## Kesalahan Umum

- **Salah nama berkas pada `server.conf`:** Layanan gagal start dengan pesan berkas tidak ditemukan.
- **Client dan server memakai CA berbeda:** Handshake TLS gagal.
- **`tls-crypt` tidak ada di salah satu sisi:** Koneksi tidak pernah terbentuk dan hanya muncul time out.
- **Lupa membuka UDP 1194 di firewall:** Client terus mencoba menyambung tanpa hasil.
- **IP forwarding belum aktif:** Client terhubung ke `10.8.0.1`, tetapi tidak dapat menjangkau jaringan internal.
- **Chain `forward` masih drop:** Lalu lintas dari `tun0` dibuang.
- **Host internal tidak punya rute balik ke `10.8.0.0/24`:** Ping dari client terkirim, tetapi tidak ada balasan.
- **Parameter `cipher` atau `auth` berbeda antara client dan server:** Terjadi kegagalan negosiasi.
- **Kunci privat ikut tersebar:** Kunci CA atau kunci client berada di tempat yang dapat dibaca orang lain.
- **Waktu server dan client berselisih jauh:** Sertifikat dianggap belum berlaku atau kedaluwarsa.

## Troubleshooting

Jika client tidak dapat terhubung atau tidak dapat mengakses jaringan internal:

1. `systemctl status openvpn-server@server` dan `journalctl -u openvpn-server@server`.
2. `ss -ulnp | grep 1194` untuk memastikan server mendengarkan di port yang benar.
3. `nft list ruleset` untuk memastikan UDP 1194 diizinkan dan chain `forward` mencakup `tun0`.
4. Di client, jalankan `openvpn --config client1.ovpn --verb 4` dan baca tahap yang gagal.
5. `ip route` pada client untuk memastikan rute `192.168.30.0/24` ada lewat `tun0`.
6. `sysctl net.ipv4.ip_forward` untuk memastikan nilainya `1`.
7. `tcpdump -ni tun0` pada server sambil melakukan ping dari client untuk melihat arah paket.
8. `date` pada kedua sisi untuk memastikan jam sinkron.

## Latihan Praktik

1. Bangun CA internal dengan Easy-RSA, lalu terbitkan sertifikat untuk server dan `client1`.
2. Konfigurasikan server OpenVPN dengan subnet tunnel `10.8.0.0/24` dan buktikan `tun0` aktif.
3. Buat profil `client1.ovpn`, sambungkan, dan buktikan client memperoleh IP VPN.
4. Aktifkan forwarding dan atur firewall, lalu buktikan client dapat mengakses `srv1` dan host internal lain.
5. Cabut sertifikat `client1`, lalu buktikan client tidak dapat tersambung lagi.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan peran CA, sertifikat server, dan sertifikat client pada OpenVPN
- [ ] Saya dapat membuat CA dan sertifikat dengan Easy-RSA
- [ ] Saya dapat mengonfigurasi server OpenVPN dengan push route
- [ ] Saya dapat mengatur IP forwarding dan firewall untuk lalu lintas VPN
- [ ] Saya dapat membuat profil client, menguji koneksi, dan memperbaiki kegagalannya
