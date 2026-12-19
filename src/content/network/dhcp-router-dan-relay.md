---
title: DHCP Server di Router Cisco dan DHCP Relay
month: 2027-02
order: 3
difficulty: Menengah
duration: 45 menit
prerequisites: OSPF atau static routing, Inter-VLAN routing, konsep DHCP (DORA)
summary: Mengonfigurasi DHCP pool di router Cisco, excluded-address, opsi default-router dan DNS, serta DHCP relay dengan ip helper-address agar client di subnet lain dilayani server DHCP Debian.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Mengonfigurasi router Cisco sebagai DHCP server dengan pool, exclusion, gateway, dan DNS.
- Menjelaskan mengapa broadcast DHCP tidak melewati router dan fungsi DHCP relay.
- Mengonfigurasi `ip helper-address` agar client dilayani server DHCP di subnet lain.
- Memverifikasi binding DHCP dan memecahkan masalah client yang tidak mendapat IP.

## Prasyarat

- Materi DHCP Server di Debian (proses DORA).
- Routing antar subnet sudah berfungsi (static atau OSPF).

## Penjelasan Konsep

Pesan DHCP Discover berupa **broadcast**, dan router tidak meneruskan broadcast. Ada dua solusi:

| Solusi | Cara kerja | Kapan dipakai |
|---|---|---|
| Router sebagai DHCP server | Pool dibuat langsung di router | Jaringan kecil, tanpa server DHCP |
| DHCP relay | Router mengubah broadcast menjadi unicast ke server DHCP | Server DHCP terpusat di subnet lain |

DHCP relay dikonfigurasi pada **interface yang menghadap client** dengan `ip helper-address <IP-server>`. Relay mengisi field `giaddr` dengan IP interface tersebut, sehingga server DHCP memilih pool subnet yang sesuai.

## Contoh Praktis

Topologi:

```topology
title: DHCP Relay Antar Segmen (ip helper-address)
subtitle: Router meneruskan broadcast DHCP dari LAN client menuju server DHCP terpusat
node r1 [router] "R1" ip: Helper ke Server @ 1,0
node srv [linux] "DHCP Server" ip: Segmen Server @ 0,1
node client [pc] "PC-Client" ip: Broadcast Discover @ 2,1
link r1 -- srv "Unicast Relay"
link r1 -- client "Broadcast → Unicast"
note: Perintah ip helper-address dipasang pada interface gateway tempat client berada.
```

| Perangkat | Peran | Alamat |
|---|---|---|
| `srv1` (Debian) | DHCP dan DNS server | 192.168.10.10/26 (VLAN SERVER) |
| `R1` | Gateway semua VLAN | Gi0/0.10 `192.168.10.1`, Gi0/0.20 `192.168.10.65` |
| Client VLAN SISWA | Perlu IP otomatis | Subnet 192.168.10.64/26 |

Skenario A: `R1` melayani pool VLAN GURU sendiri. Skenario B: client VLAN SISWA dilayani `srv1` lewat relay.

## Perintah dan Konfigurasi

### 1. DHCP server di router

```text
configure terminal
ip dhcp excluded-address 192.168.10.1 192.168.10.10
ip dhcp pool GURU
 network 192.168.10.0 255.255.255.192
 default-router 192.168.10.1
 dns-server 192.168.10.10
 domain-name lks.local
 lease 0 2
 end
```

| Perintah | Fungsi |
|---|---|
| `ip dhcp excluded-address` | Alamat yang tidak boleh dibagikan (gateway dan server) |
| `network` | Subnet pool |
| `default-router` | Gateway untuk client |
| `dns-server` | DNS untuk client |
| `lease 0 2` | Lama sewa: 0 hari 2 jam |

> [!IMPORTANT]
> Konfigurasikan `excluded-address` **sebelum** pool aktif digunakan. Jika tidak, router dapat membagikan IP gateway atau server ke client dan menyebabkan konflik alamat.

### 2. DHCP relay

Pada interface router yang menghadap client VLAN SISWA:

```text
configure terminal
interface GigabitEthernet0/0.20
 ip helper-address 192.168.10.10
 end
```

Server Debian harus memiliki deklarasi subnet `192.168.10.64/26` pada `dhcpd.conf` (lihat materi DHCP Debian) dan rute kembali menuju subnet client.

> [!NOTE]
> `ip helper-address` juga meneruskan beberapa layanan UDP lain secara bawaan (misalnya TFTP, DNS, NetBIOS). Batasi dengan `no ip forward-protocol udp <port>` bila perlu.

### 3. Client

Client Cisco (PC virtual) atau Debian dengan interface DHCP:

```bash
dhclient -v ens33
ip -br address
```

### 4. Menyimpan dan verifikasi

```text
copy running-config startup-config
show ip dhcp binding
show ip dhcp pool
show ip dhcp conflict
show ip dhcp server statistics
show running-config interface GigabitEthernet0/0.20
```

Menghapus binding atau konflik saat latihan:

```text
clear ip dhcp binding *
clear ip dhcp conflict *
```

## Output yang Diharapkan

```text
R1#show ip dhcp binding
IP address       Client-ID/Hardware address   Lease expiration        Type
192.168.10.11    0100.0c29.aabb.cc            Dec 19 2026 02:00 PM    Automatic
```

```text
R1#show ip dhcp pool
Pool GURU :
 Current index        IP address range                    Leased addresses
 192.168.10.11        192.168.10.1 - 192.168.10.62        1
```

Pada skenario relay, log `srv1` (`journalctl -u isc-dhcp-server`) memperlihatkan permintaan `via 192.168.10.65` yang menandakan relay bekerja.

## Kesalahan Umum

- **Lupa `excluded-address`:** Gateway atau server dibagikan ke client sehingga terjadi konflik IP.
- **`ip helper-address` dipasang di interface yang salah:** Harus di sisi client, bukan di sisi server.
- **Subnet client tidak dideklarasikan di server DHCP:** Server mengabaikan permintaan relay.
- **Server DHCP tidak punya rute kembali ke subnet client:** Offer tidak sampai.
- **Dua DHCP server aktif pada segmen yang sama:** Client menerima IP dari server yang salah.
- **Pool tidak cocok dengan IP interface router:** Router tidak melayani pool tersebut.
- **Lupa menyimpan konfigurasi:** Pool hilang setelah reload.

## Troubleshooting

Jika client tidak mendapat IP:

1. Pastikan client berada di VLAN dan subnet yang benar (`show vlan brief`).
2. Pastikan relay ada pada interface yang menghadap client: `show running-config interface <if>`.
3. Pastikan router dapat ping server DHCP: `ping 192.168.10.10`.
4. Pantau di server: `tcpdump -ni ens33 port 67 or port 68`.
5. Cek `show ip dhcp conflict` dan `show ip dhcp pool` untuk pool yang habis.
6. Pada server Debian, baca `journalctl -u isc-dhcp-server` untuk pesan `no free leases` atau `unknown subnet`.
7. Gunakan `debug ip dhcp server events` sebentar saja, lalu matikan dengan `undebug all`.

## Latihan Praktik

1. Buat DHCP pool di router untuk VLAN GURU dengan excluded-address untuk gateway dan server.
2. Konfigurasikan relay agar client VLAN SISWA dilayani `srv1`, dan buktikan dari log server.
3. Sengaja hapus deklarasi subnet di server Debian, amati kegagalan, lalu perbaiki.
4. Jelaskan perbedaan alur paket DHCP pada skenario router-sebagai-server dan relay.

## Checklist Pengetahuan

- [ ] Saya dapat membuat DHCP pool di router Cisco dengan exclusion dan opsi
- [ ] Saya dapat menjelaskan mengapa relay diperlukan dan di mana dipasang
- [ ] Saya dapat mengonfigurasi ip helper-address dan memverifikasinya
- [ ] Saya dapat memecahkan masalah client yang tidak mendapat IP
