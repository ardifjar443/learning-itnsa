---
title: PAT dengan ACL Bernama dan SSH Versi 2 pada Router ISP
month: 2027-03
order: 5
difficulty: Menengah
duration: 50 menit
prerequisites: NAT statis/dinamis/PAT, ACL standard dan extended, link WAN serial, dan dasar Cisco IOS
summary: Mengonfigurasi PAT overload pada beberapa router tepi dengan ACL bernama (INTERNET-ACCESS) pada interface serial maupun Ethernet, serta mengaktifkan SSH versi 2 dengan akun lokal privilege 15 yang langsung masuk ke mode privileged EXEC.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Membuat ACL standard bernama untuk memilih jaringan yang akan di-PAT.
- Mengonfigurasi PAT overload pada interface outside bertipe serial atau Ethernet.
- Menerapkan PAT yang konsisten pada beberapa router tepi (R1, R2, R3).
- Mengaktifkan SSH versi 2 dengan akun lokal yang langsung masuk ke mode privileged EXEC.
- Memverifikasi translasi NAT dan sesi SSH.

## Prasyarat

- Materi NAT Statis, Dinamis, dan PAT serta ACL Standard dan Extended.
- Materi Link WAN Serial Point-to-Point dan Loopback.
- Materi Dasar Cisco IOS dan SSH.

## Penjelasan Konsep

Pada materi NAT sebelumnya, ACL yang memilih jaringan memakai nomor (`access-list 1`). ACL **bernama** lebih mudah dibaca dan dapat diedit per baris, sehingga soal sering menetapkan nama tertentu, misalnya `INTERNET-ACCESS`. Perintah PAT merujuk ACL itu dengan kata kunci `list`:

```text
ip nat inside source list INTERNET-ACCESS interface <outside> overload
```

Interface outside boleh bertipe apa pun, termasuk `Serial0/0/0`. Aturan perannya sama: interface yang menghadap jaringan internal diberi `ip nat inside`, dan yang menghadap ISP diberi `ip nat outside`. Pada router dengan dua link ke ISP (misalnya R3 dan R2), **kedua** interface outside diberi `ip nat outside`.

> [!WARNING]
> Satu perintah `ip nat inside source list ... interface ... overload` hanya terikat pada satu interface outside. Jika router memiliki dua jalur keluar, buat satu perintah PAT per interface outside. Penambahan `route-map` diperlukan bila ingin pemilihan jalur otomatis, tetapi itu di luar cakupan materi ini.

**SSH versi 2** membutuhkan: hostname selain `Router`, `ip domain-name`, kunci RSA minimal 768 bit (disarankan 2048), akun lokal, dan konfigurasi `line vty`. Agar pengguna `admin` langsung masuk ke mode privileged EXEC (prompt `#`) setelah login, akun diberi `privilege 15`.

| Kebutuhan soal | Konfigurasi |
|---|---|
| Memakai akun lokal | `login local` pada `line vty` |
| Hanya SSH | `transport input ssh` |
| Langsung mode exec berhak penuh | `username admin privilege 15 secret ...` |
| Versi 2 saja | `ip ssh version 2` |

## Contoh Praktis

Tiga router tepi terhubung ke `ISP`. R3 dan R2 masing-masing punya dua link serial ke `ISP` dan satu sama lain. R1 terhubung ke `ISP` lewat Ethernet. Seluruh LAN internal harus keluar internet memakai PAT.

```topology
title: Topologi PAT Multi-Router dan SSH pada ISP
subtitle: R1, R2, dan R3 menerjemahkan alamat privat sebelum keluar ke ISP
zone "Jaringan Internal" 0,0 2,0
node br [pc] "BR-CLI" ip: DHCP @ 0,0
node hq [pc] "HQ-CLI" ip: DHCP @ 2,0
node r1 [router] "R1" ip: 172.16.10.254/24 @ 0,1
node r3 [router] "R3" ip: 192.168.20.253/24 @ 2,1
node r2 [router] "R2" ip: 192.168.20.252/24 @ 3,1
node isp [router] "ISP" ip: lo0 8.8.8.8/32 @ 1,2
link br -- r1 "Gi0/1"
link hq -- r3 "Gi0/1"
link r1 -- isp "Gi0/0 â†” Gi0/0 Â· 210.103.5.12/30"
link r3 -- isp "Se0/0/0 â†” Se0/0/0 Â· 210.103.5.0/30"
link r2 -- isp "Se0/0/1 â†” Se0/0/1 Â· 210.103.5.4/30"
link r3 -. r2 "Se0/0/1 â†” Se0/0/0 Â· 210.103.6.0/30"
note: Interface yang menghadap ISP diberi ip nat outside; interface LAN diberi ip nat inside.
```

| Router | Interface inside | Interface outside | Jaringan yang di-PAT |
|---|---|---|---|
| `R1` | `Gi0/1` | `Gi0/0` | `172.16.10.0/24` |
| `R3` | `Gi0/1.10`, `Gi0/1.20` | `Se0/0/0` | `192.168.10.0/24`, `192.168.20.0/24` |
| `R2` | `Gi0/1.10`, `Gi0/1.20` | `Se0/0/1` | `192.168.10.0/24`, `192.168.20.0/24` |

## Perintah dan Konfigurasi

### 1. ACL bernama dan PAT pada `R1`

```text
configure terminal
ip access-list standard INTERNET-ACCESS
 permit 172.16.10.0 0.0.0.255
 exit
interface GigabitEthernet0/1
 ip nat inside
 exit
interface GigabitEthernet0/0
 ip nat outside
 exit
ip nat inside source list INTERNET-ACCESS interface GigabitEthernet0/0 overload
end
```

### 2. ACL bernama dan PAT pada `R3`

```text
configure terminal
ip access-list standard INTERNET-ACCESS
 permit 192.168.10.0 0.0.0.255
 permit 192.168.20.0 0.0.0.255
 exit
interface range GigabitEthernet0/1.10, GigabitEthernet0/1.20
 ip nat inside
 exit
interface Serial0/0/0
 ip nat outside
 exit
ip nat inside source list INTERNET-ACCESS interface Serial0/0/0 overload
end
```

### 3. ACL bernama dan PAT pada `R2`

```text
configure terminal
ip access-list standard INTERNET-ACCESS
 permit 192.168.10.0 0.0.0.255
 permit 192.168.20.0 0.0.0.255
 exit
interface range GigabitEthernet0/1.10, GigabitEthernet0/1.20
 ip nat inside
 exit
interface Serial0/0/1
 ip nat outside
 exit
ip nat inside source list INTERNET-ACCESS interface Serial0/0/1 overload
end
```

### 4. Default route menuju ISP

Tanpa default route, paket tidak pernah sampai ke proses NAT:

```text
configure terminal
ip route 0.0.0.0 0.0.0.0 210.103.5.2
end
```

Sesuaikan *next-hop* dengan alamat ISP pada masing-masing link, atau sebarkan default route lewat OSPF seperti pada materi OSPF.

### 5. SSH versi 2 pada `ISP`

```text
configure terminal
hostname ISP
ip domain-name lksn2022.id
crypto key generate rsa modulus 2048
ip ssh version 2
username admin privilege 15 secret Skills39
line vty 0 4
 login local
 transport input ssh
 end
copy running-config startup-config
```

Perintah `crypto key generate rsa` meminta jumlah bit bila `modulus` tidak ditulis. Atribut `privilege 15` membuat pengguna `admin` langsung berada pada mode privileged EXEC tanpa mengetik `enable`.

### 6. Verifikasi NAT dan SSH

```text
show ip nat translations
show ip nat statistics
show access-lists INTERNET-ACCESS
show ip ssh
show ssh
show running-config | section line vty
```

Uji SSH dari klien:

```text
ssh -l admin 210.103.5.254
```

## Output yang Diharapkan

```text
R3#show ip nat translations
Pro Inside global         Inside local          Outside local         Outside global
icmp 210.103.5.1:1        192.168.20.10:1       8.8.8.8:1             8.8.8.8:1
```

```text
R3#show access-lists INTERNET-ACCESS
Standard IP access list INTERNET-ACCESS
    10 permit 192.168.10.0 0.0.0.255 (4 matches)
    20 permit 192.168.20.0 0.0.0.255 (8 matches)
```

```text
ISP#show ip ssh
SSH Enabled - version 2.0
Authentication timeout: 120 secs; Authentication retries: 3
```

Setelah login SSH sebagai `admin`, prompt langsung berakhiran `#` (privileged EXEC), bukan `>`.

## Kesalahan Umum

- **Nama ACL berbeda antara definisi dan perintah PAT:** Tabel translasi kosong. Nama ACL peka huruf besar-kecil.
- **ACL tidak mencakup seluruh subnet inside:** Sebagian host tidak dapat keluar. Periksa counter `matches`.
- **Lupa `ip nat outside` pada salah satu link ke ISP:** Translasi gagal pada jalur tersebut.
- **Peran inside dan outside tertukar:** Paket dilewatkan tanpa diterjemahkan.
- **Tidak ada default route:** Paket dibuang sebelum diterjemahkan.
- **Tidak ada `ip domain-name` saat membuat kunci RSA:** Perintah ditolak.
- **Hostname masih `Router`:** Pembuatan kunci RSA gagal atau menghasilkan nama kunci yang salah.
- **Lupa `login local`:** Login SSH meminta password VTY yang tidak ada.
- **Akun tanpa `privilege 15`:** Pengguna masuk pada mode user EXEC (`>`), bukan privileged EXEC.
- **Memakai `transport input all`:** Telnet ikut terbuka padahal soal meminta SSH.

## Troubleshooting

Jika host internal tidak dapat keluar atau SSH gagal:

1. `show ip interface brief` untuk memastikan interface inside dan outside `up/up`.
2. `show running-config | include ip nat` untuk memastikan peran inside dan outside serta perintah PAT.
3. `show ip route` untuk memastikan default route atau rute menuju internet ada.
4. `show access-lists INTERNET-ACCESS` dan perhatikan counter setelah ping.
5. `show ip nat translations` setelah mengirim ping, dan `debug ip nat` sebentar bila perlu.
6. Untuk SSH, `show ip ssh` memastikan versi 2 aktif, dan `show running-config | section line vty` memastikan `login local` serta `transport input ssh`.
7. Pastikan klien dapat melakukan ping ke alamat ISP sebelum menguji SSH.

## Latihan Praktik

1. Buat ACL bernama `INTERNET-ACCESS` pada R1, R2, dan R3, lalu konfigurasikan PAT overload pada interface outside masing-masing.
2. Buktikan klien dapat melakukan ping ke `8.8.8.8` dan lihat tabel translasi pada router yang dilewati.
3. Tambahkan satu baris ke ACL tanpa menghapusnya, lalu buktikan lewat `show access-lists`.
4. Aktifkan SSH versi 2 pada `ISP` dengan akun lokal `admin` dan buktikan prompt setelah login berakhiran `#`.
5. Hapus `ip nat outside` pada satu link, amati dampaknya, lalu pulihkan.

## Checklist Pengetahuan

- [ ] Saya dapat membuat ACL standard bernama untuk PAT
- [ ] Saya dapat mengonfigurasi PAT overload pada interface serial dan Ethernet
- [ ] Saya dapat menerapkan PAT pada beberapa router tepi
- [ ] Saya dapat mengaktifkan SSH versi 2 dengan akun lokal privilege 15
- [ ] Saya dapat memverifikasi translasi NAT dan sesi SSH
