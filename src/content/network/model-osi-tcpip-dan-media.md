---
title: Model OSI, TCP/IP, dan Media Jaringan
month: 2026-12
order: 1
difficulty: Pemula
duration: 40 menit
prerequisites: Tidak ada, ini materi pembuka jalur Network
summary: Memahami 7 lapisan OSI, 4 lapisan TCP/IP, proses enkapsulasi, protokol dan port penting, jenis kabel UTP, serta alat bantu diagnosis dasar.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menyebutkan 7 lapisan OSI beserta fungsi, PDU, dan perangkat yang bekerja di tiap lapisan.
- Memetakan model OSI ke model TCP/IP dan menjelaskan proses enkapsulasi.
- Mengenali protokol dan nomor port yang sering muncul pada soal ITNSA.
- Memilih jenis kabel dan media yang tepat, serta menggunakan perintah diagnosis dasar.

## Prasyarat

- Tidak ada prasyarat khusus.
- Disarankan sudah menyiapkan lab (Packet Tracer/GNS3/EVE-NG) agar bisa mencoba perintah.

## Penjelasan Konsep

**Model OSI** membagi proses komunikasi data menjadi 7 lapisan agar masalah mudah dilokalisasi. Saat troubleshooting, Anda bergerak dari lapisan bawah ke atas: kabel dan link dulu, baru IP, lalu layanan.

| No | Lapisan | PDU | Fungsi singkat | Contoh |
|---|---|---|---|---|
| 7 | Application | Data | Antarmuka layanan ke pengguna | HTTP, DNS, SSH, DHCP |
| 6 | Presentation | Data | Format, enkripsi, kompresi | TLS, JPEG |
| 5 | Session | Data | Membuka dan menutup sesi | NetBIOS, RPC |
| 4 | Transport | Segment / Datagram | Pengiriman andal atau cepat antar proses | TCP, UDP |
| 3 | Network | Packet | Pengalamatan logis dan routing | IP, ICMP, router |
| 2 | Data Link | Frame | Pengalamatan fisik (MAC), switching | Ethernet, switch |
| 1 | Physical | Bit | Sinyal dan media | Kabel, konektor, hub |

**Model TCP/IP** lebih ringkas dan dipakai di praktik:

| TCP/IP | Setara OSI |
|---|---|
| Application | 5-7 |
| Transport | 4 |
| Internet | 3 |
| Network Access | 1-2 |

**Enkapsulasi**: data dari aplikasi dibungkus header demi header saat turun ke bawah (Data â†’ Segment â†’ Packet â†’ Frame â†’ Bit). Penerima melakukan **dekapsulasi** dari bawah ke atas.

**TCP vs UDP**

| Aspek | TCP | UDP |
|---|---|---|
| Koneksi | Connection-oriented (three-way handshake) | Connectionless |
| Keandalan | Ada ACK dan retransmisi | Tanpa jaminan |
| Kecepatan | Lebih lambat | Lebih cepat |
| Contoh | HTTP, HTTPS, SSH | DNS (query), DHCP, TFTP |

### Port dan protokol penting

| Layanan | Protokol | Port |
|---|---|---|
| SSH | TCP | 22 |
| Telnet | TCP | 23 |
| SMTP | TCP | 25 |
| DNS | UDP/TCP | 53 |
| DHCP | UDP | 67 (server), 68 (client) |
| TFTP | UDP | 69 |
| HTTP | TCP | 80 |
| NTP | UDP | 123 |
| SNMP | UDP | 161 |
| HTTPS | TCP | 443 |
| Syslog | UDP | 514 |

### Media jaringan

| Media | Kecepatan umum | Jarak maksimum | Catatan |
|---|---|---|---|
| UTP Cat5e | 1 Gbps | 100 m | Paling umum di lab |
| UTP Cat6 | 1-10 Gbps | 100 m (1G), 55 m (10G) | Lebih tahan crosstalk |
| Fiber multimode | 1-10 Gbps | hingga ratusan meter | Antar gedung dekat |
| Fiber singlemode | 10 Gbps atau lebih | puluhan km | Jarak jauh |

**Susunan kabel UTP (T568B)**: putih-oranye, oranye, putih-hijau, biru, putih-biru, hijau, putih-coklat, coklat.

- **Straight-through**: T568B di kedua ujung. Dipakai untuk perangkat berbeda jenis (PC-switch, router-switch).
- **Crossover**: T568B di satu ujung, T568A di ujung lain. Dipakai untuk perangkat sejenis (switch-switch, PC-PC, router-router). Perangkat modern umumnya mendukung **Auto-MDIX** sehingga kabel straight biasanya cukup.
- **Rollover (console)**: untuk koneksi konsol ke router/switch Cisco.

## Contoh Praktis

Ketika PC mengakses `http://192.168.10.10`, prosesnya: aplikasi membuat permintaan HTTP (L7) â†’ TCP menambah port tujuan 80 (L4) â†’ IP menambah alamat sumber/tujuan (L3) â†’ Ethernet menambah MAC sumber/tujuan (L2) â†’ dikirim sebagai bit (L1). Jika tujuan berada di subnet lain, MAC tujuan adalah MAC **gateway**, bukan MAC server.

## Perintah dan Konfigurasi

### Diagnosis di Linux

```bash
ip -br address
ip route
ping -c 4 192.168.10.1
traceroute 192.168.20.10
ss -tulpn
ip neigh
```

### Diagnosis di Windows

```text
ipconfig /all
ping 192.168.10.1
tracert 192.168.20.10
arp -a
netstat -an
```

### Diagnosis di Cisco IOS

```text
show ip interface brief
show interfaces GigabitEthernet0/0
show arp
show mac address-table
ping 192.168.10.10
traceroute 192.168.20.10
```

| Gejala | Lapisan yang dicurigai | Pemeriksaan |
|---|---|---|
| Interface `down/down` | 1 | Kabel, port, `no shutdown` |
| `up/up` tetapi tidak ping | 2-3 | IP, mask, VLAN, gateway |
| Ping IP berhasil, nama gagal | 7 | DNS |
| Ping berhasil, layanan gagal | 4-7 | Port, firewall, service aktif |

## Output yang Diharapkan

```text
$ ping -c 4 192.168.10.1
PING 192.168.10.1 (192.168.10.1) 56(84) bytes of data.
64 bytes from 192.168.10.1: icmp_seq=1 ttl=255 time=1.12 ms
...
4 packets transmitted, 4 received, 0% packet loss
```

```text
R1#show ip interface brief
Interface              IP-Address      OK? Method Status                Protocol
GigabitEthernet0/0     192.168.10.1    YES manual up                    up
```

> [!TIP]
> Hafalkan urutan troubleshooting: **fisik â†’ link â†’ IP â†’ routing â†’ layanan**. Urutan ini mencegah Anda membuang waktu memeriksa konfigurasi layanan saat kabelnya belum terhubung.

## Kesalahan Umum

- **Mengira switch bekerja di Layer 3:** Switch biasa memakai MAC (L2); routing butuh router atau switch Layer 3.
- **Salah memilih kabel:** Memakai kabel yang tidak sesuai tanpa Auto-MDIX membuat link tidak naik.
- **Menganggap ping berhasil berarti layanan berjalan:** Ping hanya menguji ICMP.
- **Tertukar port TCP/UDP:** DNS memakai UDP dan TCP 53; SSH hanya TCP 22.
- **Mengabaikan status `up/down`:** Biasanya masalah di sisi lawan (shutdown, encapsulation, atau kabel).

## Troubleshooting

Jika dua perangkat tidak dapat berkomunikasi:

1. Cek status link dan lampu port (`show ip interface brief` atau `ip link`).
2. Cek IP, mask, dan gateway pada kedua sisi.
3. Ping gateway, lalu ping tujuan, lalu uji nama domain.
4. Cek tabel ARP/MAC untuk memastikan perangkat saling terlihat.
5. Uji port layanan dengan `ss -tulpn` pada server.

## Latihan Praktik

1. Tuliskan tabel enkapsulasi lengkap untuk permintaan SSH dari PC ke server (PDU dan header di tiap lapisan).
2. Tentukan jenis kabel (straight/crossover) untuk: PC-switch, switch-switch, router-PC, router-router.
3. Di Packet Tracer, hubungkan PC, switch, dan router, lalu buktikan setiap lapisan dengan perintah yang sesuai.
4. Sebutkan 3 gejala masalah di L1, L2, dan L3 beserta perintah pemeriksaannya.

## Checklist Pengetahuan

- [ ] Saya hafal 7 lapisan OSI beserta PDU-nya
- [ ] Saya dapat menjelaskan enkapsulasi dan dekapsulasi
- [ ] Saya hafal port layanan penting (22, 53, 67/68, 80, 443)
- [ ] Saya dapat memilih kabel yang tepat dan melakukan troubleshooting berlapis
