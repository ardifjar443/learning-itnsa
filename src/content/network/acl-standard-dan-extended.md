---
title: Access Control List (ACL) Standard dan Extended
month: 2027-03
order: 1
difficulty: Menengah
duration: 60 menit
prerequisites: Inter-VLAN routing, static/OSPF routing, dan dasar Cisco IOS CLI
summary: Memfilter lalu lintas pada router Cisco dengan ACL standard dan extended (numbered dan named), wildcard mask, penempatan inbound/outbound, pembatasan akses VTY, serta verifikasi dan troubleshooting ACL.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan fungsi ACL, cara router mengevaluasi aturan, dan peran implicit deny.
- Menghitung wildcard mask untuk host dan subnet.
- Membuat ACL standard dan extended (numbered maupun named) sesuai kebijakan akses.
- Menerapkan ACL pada interface (in/out) dan pada line VTY.
- Memverifikasi ACL menggunakan hit counter dan memperbaiki kesalahan umum.

## Prasyarat

- Materi Inter-VLAN Routing dan Static/Default Route.
- Materi Dasar Cisco IOS dan akses SSH.

## Penjelasan Konsep

**Access Control List (ACL)** adalah daftar aturan `permit` atau `deny` yang dievaluasi router terhadap setiap paket. Pada soal LKS, ACL dipakai untuk menerapkan kebijakan akses, misalnya "siswa tidak boleh mengakses router, hanya boleh membuka web server".

Cara kerja ACL:

1. Aturan dibaca **berurutan dari atas ke bawah**.
2. Begitu ada aturan yang cocok, aksinya dijalankan dan pemeriksaan berhenti.
3. Jika tidak ada yang cocok, paket dibuang oleh **implicit deny** di akhir ACL (tidak terlihat di konfigurasi).

| Jenis | Nomor | Kriteria yang diperiksa | Penempatan ideal |
|---|---|---|---|
| Standard | 1-99, 1300-1999 | Hanya IP sumber | Dekat **tujuan** |
| Extended | 100-199, 2000-2699 | Protokol, IP sumber, IP tujuan, port | Dekat **sumber** |
| Named | Nama bebas | Standard atau extended | Mengikuti jenisnya |

**Wildcard mask** adalah kebalikan subnet mask: bit `0` berarti harus sama, bit `1` berarti diabaikan.

| Subnet mask | Wildcard mask | Contoh |
|---|---|---|
| `255.255.255.255` | `0.0.0.0` | `host 192.168.10.10` |
| `255.255.255.192` | `0.0.0.63` | `192.168.10.64 0.0.0.63` |
| `255.255.255.0` | `0.0.0.255` | `192.168.30.0 0.0.0.255` |
| `0.0.0.0` | `255.255.255.255` | `any` |

Arah penerapan:

- **in**: dievaluasi saat paket masuk ke interface, sebelum routing.
- **out**: dievaluasi saat paket keluar dari interface, setelah routing.
- ACL pada interface hanya memfilter lalu lintas yang **melewati** router, bukan lalu lintas yang dibuat router sendiri.

> [!WARNING]
> Satu interface hanya boleh memiliki satu ACL per arah per protokol. Menerapkan ACL baru pada arah yang sama akan menggantikan yang lama.

## Contoh Praktis

Router `R1` menjadi gateway tiga segmen:

```topology
title: Penerapan ACL Standard & Extended di Router R1
subtitle: Filtering lalu lintas antar segmen VLAN menuju server dan jaringan luar
node r1 [router] "R1 (ACL Policy)" ip: 3 Subinterface @ 1,0
node guru [pc] "Segmen GURU" ip: VLAN 10 @ 0,1
node siswa [pc] "Segmen SISWA" ip: VLAN 20 @ 1,1
node srv [linux] "Segmen Server" ip: VLAN 30 @ 2,1
link r1 -- guru "Gi0/0.10"
link r1 -- siswa "Gi0/0.20 (ACL in)"
link r1 -- srv "Gi0/0.30"
note: Pasang Extended ACL sedekat mungkin dengan sumber trafik agar paket terlarang langsung dibuang di interface masuk.
```

| Segmen | Interface | Jaringan | Gateway |
|---|---|---|---|
| GURU (VLAN 10) | `Gi0/0.10` | `192.168.10.0/26` | `192.168.10.1` |
| SISWA (VLAN 20) | `Gi0/0.20` | `192.168.10.64/26` | `192.168.10.65` |
| SERVER | `Gi0/1` | `192.168.30.0/24` | `192.168.30.1` |

Server `srv1` memakai `192.168.30.10`. Kebijakan akses:

- Hanya jaringan GURU yang boleh mengelola `R1` lewat SSH.
- SISWA hanya boleh ke `srv1` untuk DNS (53), HTTP (80), HTTPS (443), dan ping.
- SISWA tidak boleh mengakses sisa jaringan SERVER, tetapi boleh ke segmen lain dan internet.
- GURU bebas mengakses semua segmen.

## Perintah dan Konfigurasi

### 1. ACL standard untuk membatasi VTY

```text
configure terminal
access-list 10 permit 192.168.10.0 0.0.0.63
access-list 10 deny any log
line vty 0 4
 access-class 10 in
 transport input ssh
 end
copy running-config startup-config
```

`access-class` dipakai untuk line VTY, sedangkan `ip access-group` dipakai untuk interface.

### 2. ACL extended bernama untuk segmen SISWA

```text
configure terminal
ip access-list extended SISWA-IN
 remark Izinkan layanan ke srv1
 permit udp 192.168.10.64 0.0.0.63 host 192.168.30.10 eq 53
 permit tcp 192.168.10.64 0.0.0.63 host 192.168.30.10 eq 53
 permit tcp 192.168.10.64 0.0.0.63 host 192.168.30.10 eq 80
 permit tcp 192.168.10.64 0.0.0.63 host 192.168.30.10 eq 443
 permit icmp 192.168.10.64 0.0.0.63 host 192.168.30.10 echo
 remark Blok sisa jaringan SERVER
 deny ip 192.168.10.64 0.0.0.63 192.168.30.0 0.0.0.255 log
 remark Selain itu diizinkan
 permit ip any any
 exit
interface GigabitEthernet0/0.20
 ip access-group SISWA-IN in
 end
```

ACL ditempatkan **inbound pada interface sumber** (`Gi0/0.20`) agar paket yang dilarang dibuang sedini mungkin.

> [!TIP]
> Aturan yang lebih spesifik harus berada di atas aturan yang lebih umum. Aturan `permit` layanan ke `srv1` harus ditulis sebelum `deny` ke seluruh segmen SERVER.

### 3. ACL numbered extended (bentuk lain)

```text
configure terminal
access-list 120 permit tcp 192.168.10.64 0.0.0.63 host 192.168.30.10 eq 80
access-list 120 deny ip 192.168.10.64 0.0.0.63 192.168.30.0 0.0.0.255
access-list 120 permit ip any any
interface GigabitEthernet0/0.20
 ip access-group 120 in
 end
```

### 4. Mengedit ACL dengan nomor urut

```text
show access-lists SISWA-IN
configure terminal
ip access-list extended SISWA-IN
 no 60
 55 permit tcp 192.168.10.64 0.0.0.63 host 192.168.30.10 eq 8080
 end
```

Aturan baru menyisip sesuai nomor urutnya. Tanpa nomor urut, aturan baru selalu masuk di baris paling bawah.

### 5. Menerapkan ACL outbound (contoh)

```text
configure terminal
ip access-list standard KE-SERVER
 permit 192.168.10.0 0.0.0.63
 permit host 192.168.10.66
 exit
interface GigabitEthernet0/1
 ip access-group KE-SERVER out
 end
```

### 6. Verifikasi

```text
show access-lists
show ip access-lists SISWA-IN
show ip interface GigabitEthernet0/0.20 | include access list
show running-config | section access
clear access-list counters
```

Dari client SISWA:

```bash
ping 192.168.30.10
curl -I http://192.168.30.10
ping 192.168.30.1
ssh admin@192.168.10.65
```

## Output yang Diharapkan

```text
R1#show access-lists SISWA-IN
Extended IP access list SISWA-IN
    10 permit udp 192.168.10.64 0.0.0.63 host 192.168.30.10 eq domain (24 matches)
    20 permit tcp 192.168.10.64 0.0.0.63 host 192.168.30.10 eq domain
    30 permit tcp 192.168.10.64 0.0.0.63 host 192.168.30.10 eq www (12 matches)
    40 permit tcp 192.168.10.64 0.0.0.63 host 192.168.30.10 eq 443
    50 permit icmp 192.168.10.64 0.0.0.63 host 192.168.30.10 echo (4 matches)
    60 deny ip 192.168.10.64 0.0.0.63 192.168.30.0 0.0.0.255 log (8 matches)
    70 permit ip any any (31 matches)
```

Ping dari SISWA ke `srv1` berhasil, ping ke `192.168.30.1` gagal (`Destination host unreachable` atau time out), dan SSH ke router dari SISWA gagal sedangkan dari GURU berhasil. Angka `matches` bertambah setiap kali aturan terpakai.

## Kesalahan Umum

- **Lupa `permit ip any any`:** Implicit deny membuang semua lalu lintas lain, termasuk DHCP dan routing antar segmen.
- **Urutan aturan terbalik:** `deny` umum di atas `permit` khusus membuat aturan `permit` tidak pernah tercapai.
- **Salah arah (in/out):** ACL terpasang tetapi tidak pernah cocok.
- **Salah wildcard mask:** Memakai subnet mask (`255.255.255.192`) alih-alih wildcard (`0.0.0.63`).
- **Standard ACL dipasang dekat sumber:** Lalu lintas sah ke tujuan lain ikut terblokir karena standard hanya memeriksa IP sumber.
- **Memakai `ip access-group` pada VTY:** Gunakan `access-class`.
- **Menghapus satu baris ACL numbered dengan `no access-list`:** Seluruh ACL ikut terhapus. Gunakan ACL named atau hapus lewat nomor urut.
- **Lupa balasan:** ACL extended pada arah lain dapat memblokir lalu lintas balasan karena ACL ini tidak stateful.

## Troubleshooting

Jika lalu lintas tidak sesuai kebijakan:

1. `show ip interface <interface>` untuk memastikan ACL terpasang dan pada arah yang benar.
2. `show access-lists` dan perhatikan counter `matches` untuk mengetahui aturan yang terkena.
3. Jika counter tidak bertambah, cek arah, interface, dan alamat sumber/tujuan.
4. Tambahkan `log` sementara pada aturan yang dicurigai lalu baca dengan `show logging`.
5. Uji dengan `ping` atau `telnet <ip> <port>` dari sumber yang tepat.
6. Jika terkunci dari SSH akibat access-class, masuk lewat konsol dan perbaiki ACL.

## Latihan Praktik

1. Batasi akses SSH ke router hanya dari jaringan GURU dan buktikan dari SISWA ditolak.
2. Buat ACL extended agar SISWA hanya dapat mengakses DNS, HTTP, dan HTTPS di `srv1`, lalu buktikan layanan lain ditolak.
3. Sisipkan satu aturan baru di tengah ACL menggunakan nomor urut dan buktikan lewat `show access-lists`.
4. Aktifkan `log` pada aturan `deny` dan baca pesan log saat ada pelanggaran.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan implicit deny dan urutan evaluasi ACL
- [ ] Saya dapat menghitung wildcard mask untuk host dan subnet
- [ ] Saya dapat membuat dan menerapkan ACL standard dan extended pada interface
- [ ] Saya dapat membatasi akses VTY dengan access-class
- [ ] Saya dapat memverifikasi ACL lewat hit counter dan memperbaiki kesalahannya
