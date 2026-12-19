---
title: DHCP Server di Debian (ISC DHCP dan Pengenalan Kea)
month: 2027-02
order: 2
difficulty: Menengah
duration: 50 menit
prerequisites: IP statis Debian, DNS BIND9, dan pengalamatan IPv4 serta subnetting
summary: Memasang ISC DHCP Server, membuat scope per subnet, reservasi IP berdasarkan MAC, opsi gateway dan DNS, serta menguji lease dari client dan memahami DHCP relay.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan proses DHCP (DORA) dan opsi yang dibagikan ke client.
- Memasang dan mengonfigurasi `isc-dhcp-server` untuk satu atau beberapa subnet.
- Membuat reservasi IP (host statis) berdasarkan MAC address.
- Memverifikasi lease di server dan client, serta memahami kebutuhan DHCP relay.

## Prasyarat

- Server Debian `srv1` dengan IP statis `192.168.10.10/26`.
- Materi DNS BIND9 (domain `lks.local` sudah berjalan).
- Client (Debian atau Windows) pada segmen jaringan yang sama.

## Penjelasan Konsep

**DHCP** (*Dynamic Host Configuration Protocol*) membagikan IP, mask, gateway, dan DNS secara otomatis. Server memakai **UDP 67**, client memakai **UDP 68**.

Proses **DORA**:

| Tahap | Pesan | Arah | Keterangan |
|---|---|---|---|
| D | Discover | Client ke broadcast | Mencari server DHCP |
| O | Offer | Server ke client | Menawarkan IP |
| R | Request | Client ke server | Meminta IP yang ditawarkan |
| A | Acknowledge | Server ke client | Konfirmasi dan lama sewa (lease) |

Karena Discover berupa broadcast, DHCP server hanya melayani subnet tempat interface-nya berada, kecuali ada **DHCP relay** pada router (`ip helper-address`) yang meneruskan permintaan ke server di subnet lain.

Perangkat lunak yang dikenal:

| Paket | Keterangan |
|---|---|
| `isc-dhcp-server` | Klasik, konfigurasi sederhana di `dhcpd.conf` |
| `kea-dhcp4-server` | Penerus ISC DHCP, konfigurasi JSON |

Isi modul ini memakai `isc-dhcp-server` agar ringkas. Pada Kea, konsep yang sama (subnet, pool, opsi, reservasi) ditulis dalam JSON di `/etc/kea/kea-dhcp4.conf`.

## Contoh Praktis

Server `srv1` melayani subnet `192.168.10.0/26` pada interface `ens33`:

```topology
title: Distribusi IP Otomatis dengan DHCP Server
subtitle: srv1 membagikan IP, subnet mask, gateway, dan DNS kepada client di subnet /26
node r1 [router] "Gateway" ip: 192.168.10.1/26 @ 1,0
node srv [linux] "srv1 (DHCP)" ip: ens33 · /26 @ 0,1
node c1 [pc] "Client-1" ip: Lease Otomatis @ 1,1
node c2 [laptop] "Client-2" ip: Lease Otomatis @ 2,1
link r1 -- srv "LAN /26"
link r1 -- c1 "LAN /26"
link r1 -- c2 "LAN /26"
note: IP server dan gateway wajib dikecualikan dari rentang pool DHCP agar tidak terjadi konflik alamat IP.
```

| Parameter | Nilai |
|---|---|
| Subnet | 192.168.10.0/26 |
| Pool | 192.168.10.30 sampai 192.168.10.60 |
| Gateway | 192.168.10.1 |
| DNS | 192.168.10.10 |
| Domain | lks.local |
| Lease | 1 jam (3600 detik) |
| Reservasi | `pc-guru` dengan MAC `00:0c:29:aa:bb:cc` mendapat 192.168.10.20 |

## Perintah dan Konfigurasi

### 1. Instalasi

```bash
apt update
apt install -y isc-dhcp-server
```

Pada instalasi pertama, layanan dapat gagal start karena belum dikonfigurasi. Hal ini normal.

### 2. Menentukan interface

Edit `/etc/default/isc-dhcp-server`:

```text
INTERFACESv4="ens33"
INTERFACESv6=""
```

### 3. Konfigurasi scope

Edit `/etc/dhcp/dhcpd.conf`:

```text
default-lease-time 3600;
max-lease-time 7200;
authoritative;

option domain-name "lks.local";
option domain-name-servers 192.168.10.10;

subnet 192.168.10.0 netmask 255.255.255.192 {
    range 192.168.10.30 192.168.10.60;
    option routers 192.168.10.1;
    option subnet-mask 255.255.255.192;
    option broadcast-address 192.168.10.63;
}

host pc-guru {
    hardware ethernet 00:0c:29:aa:bb:cc;
    fixed-address 192.168.10.20;
}
```

> [!IMPORTANT]
> Alamat reservasi (`192.168.10.20`) sebaiknya berada **di luar** pool dinamis agar tidak bentrok. Setiap pernyataan di `dhcpd.conf` harus diakhiri titik koma.

### 4. Subnet tambahan untuk relay (opsional)

Untuk melayani subnet lain lewat DHCP relay, deklarasikan subnet tersebut meskipun server tidak memiliki interface di sana:

```text
subnet 192.168.10.64 netmask 255.255.255.192 {
    range 192.168.10.90 192.168.10.120;
    option routers 192.168.10.65;
    option domain-name-servers 192.168.10.10;
}
```

Router pada subnet tersebut perlu `ip helper-address 192.168.10.10` (dibahas pada materi Network Februari).

### 5. Validasi dan jalankan

```bash
dhcpd -t -cf /etc/dhcp/dhcpd.conf
systemctl restart isc-dhcp-server
systemctl enable isc-dhcp-server
systemctl status isc-dhcp-server --no-pager
ss -ulpn | grep :67
```

### 6. Pengujian di client

Client Debian (interface memakai DHCP):

```bash
dhclient -v ens33
ip -br address
ip route
cat /etc/resolv.conf
```

Client Windows:

```text
ipconfig /release
ipconfig /renew
ipconfig /all
```

### 7. Memantau lease di server

```bash
cat /var/lib/dhcp/dhcpd.leases
journalctl -u isc-dhcp-server -n 30 --no-pager
dhcp-lease-list
```

Bila `dhcp-lease-list` belum tersedia, baca langsung file `dhcpd.leases`.

## Output yang Diharapkan

```text
$ dhclient -v ens33
DHCPDISCOVER on ens33 to 255.255.255.255 port 67
DHCPOFFER of 192.168.10.30 from 192.168.10.10
DHCPREQUEST for 192.168.10.30 on ens33 to 255.255.255.255 port 67
DHCPACK of 192.168.10.30 from 192.168.10.10
bound to 192.168.10.30 -- renewal in 1700 seconds.
```

```text
$ ip -br address
ens33            UP             192.168.10.30/26
```

Log server menampilkan urutan `DHCPDISCOVER`, `DHCPOFFER`, `DHCPREQUEST`, dan `DHCPACK` untuk MAC client.

## Kesalahan Umum

- **Interface salah di `/etc/default/isc-dhcp-server`:** Server tidak mendengarkan di jaringan lab.
- **Subnet pada `dhcpd.conf` tidak cocok dengan IP interface server:** Muncul `No subnet declaration for ens33`.
- **Lupa titik koma:** Layanan gagal start.
- **Pool bentrok dengan IP statis atau reservasi:** Konflik alamat.
- **DHCP bawaan lain masih aktif (misalnya VMware VMnet):** Client menerima IP dari server yang salah.
- **Salah broadcast atau mask untuk subnet /26:** Client tidak dapat berkomunikasi dengan benar.
- **Relay tidak dikonfigurasi:** Client di subnet lain tidak pernah mendapat IP.

## Troubleshooting

Jika client tidak mendapat IP:

1. `systemctl status isc-dhcp-server` dan `journalctl -u isc-dhcp-server` untuk pesan kesalahan.
2. `dhcpd -t -cf /etc/dhcp/dhcpd.conf` untuk memeriksa sintaks.
3. Pastikan server dan client berada pada segmen atau VLAN yang sama, atau relay aktif.
4. `ss -ulpn | grep :67` untuk memastikan server mendengarkan.
5. Pantau permintaan masuk dengan `tcpdump -ni ens33 port 67 or port 68` (pasang `tcpdump` bila perlu).
6. Cek firewall server yang mungkin memblokir UDP 67.
7. Pastikan tidak ada DHCP server lain pada segmen yang sama.

## Latihan Praktik

1. Pasang DHCP server untuk subnet `192.168.10.0/26` dengan pool `.30` sampai `.60`, gateway, dan DNS.
2. Buat reservasi berdasarkan MAC untuk satu client dan buktikan client tersebut selalu menerima IP yang sama.
3. Ubah lease time menjadi 10 menit, lalu amati perpanjangan lease di log.
4. Tambahkan deklarasi subnet kedua untuk simulasi relay dan jelaskan apa yang harus dikonfigurasi di router.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan proses DORA dan port yang dipakai
- [ ] Saya dapat membuat scope DHCP dengan gateway dan DNS
- [ ] Saya dapat membuat reservasi IP berdasarkan MAC
- [ ] Saya dapat memverifikasi lease di server dan client
