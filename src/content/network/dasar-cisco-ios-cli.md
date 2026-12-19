---
title: Dasar Cisco IOS: Mode CLI, Password, Banner, dan Simpan Konfigurasi
month: 2026-12
order: 3
difficulty: Pemula
duration: 40 menit
prerequisites: Memahami model OSI/TCP-IP dan memiliki simulator (Packet Tracer, GNS3, atau EVE-NG)
summary: Mengenal mode CLI Cisco IOS, fitur bantuan, pengamanan akses (enable secret, console, VTY), banner, enkripsi password, serta menyimpan dan memulihkan konfigurasi.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Berpindah antar mode CLI Cisco IOS dan memahami fungsi tiap mode.
- Memakai fitur bantuan CLI (`?`, tab, singkatan perintah).
- Mengatur hostname, password, banner, dan enkripsi password.
- Menyimpan, memverifikasi, dan menghapus konfigurasi dengan benar.

## Prasyarat

- Memahami model OSI dan perintah diagnosis dasar (materi Model OSI, TCP/IP, dan Media Jaringan).
- Router atau switch Cisco di simulator sudah bisa diakses lewat console.

## Penjelasan Konsep

Cisco IOS memiliki beberapa mode. Perintah yang tersedia bergantung pada mode aktif.

| Mode | Prompt | Cara masuk | Fungsi |
|---|---|---|---|
| User EXEC | `Router>` | Default saat login | Pemeriksaan terbatas |
| Privileged EXEC | `Router#` | `enable` | Semua perintah `show`, `copy`, `reload` |
| Global Configuration | `Router(config)#` | `configure terminal` | Konfigurasi perangkat |
| Interface Configuration | `Router(config-if)#` | `interface <nama>` | Konfigurasi interface |
| Line Configuration | `Router(config-line)#` | `line console 0` / `line vty 0 4` | Konfigurasi akses console dan remote |

Perangkat menyimpan dua konfigurasi:

| Konfigurasi | Lokasi | Sifat |
|---|---|---|
| `running-config` | RAM | Aktif sekarang, hilang saat reload |
| `startup-config` | NVRAM | Dimuat saat perangkat menyala |

Perubahan baru permanen setelah `running-config` disalin ke `startup-config`.

## Contoh Praktis

Router `R1` baru dinyalakan tanpa konfigurasi. Anda diminta memberi nama `R1`, mengamankan akses privileged dengan password terenkripsi, mengamankan console, memasang banner peringatan, lalu menyimpan konfigurasi.

## Perintah dan Konfigurasi

### 1. Navigasi mode dan bantuan CLI

```text
Router>enable
Router#configure terminal
Router(config)#interface GigabitEthernet0/0
Router(config-if)#exit
Router(config)#end
Router#disable
```

| Pintasan | Fungsi |
|---|---|
| `?` | Menampilkan perintah yang tersedia |
| `Tab` | Melengkapi perintah |
| `conf t` | Singkatan `configure terminal` |
| `Ctrl+Z` | Kembali ke Privileged EXEC |
| `Ctrl+C` | Membatalkan input |
| Panah atas | Mengulang perintah sebelumnya |
| `show ?` | Daftar opsi `show` |

### 2. Konfigurasi dasar dan pengamanan

```text
enable
configure terminal
hostname R1
no ip domain-lookup
enable secret GantiPasswordEnable
service password-encryption

line console 0
 password GantiPasswordConsole
 login
 logging synchronous
 exec-timeout 10 0
 exit

banner motd #
Akses hanya untuk administrator berwenang.
#
end
```

| Perintah | Fungsi |
|---|---|
| `hostname` | Mengganti nama perangkat |
| `no ip domain-lookup` | Mencegah router menunggu DNS saat salah ketik perintah |
| `enable secret` | Password privileged EXEC (di-hash, lebih aman dari `enable password`) |
| `service password-encryption` | Mengenkripsi password teks biasa pada konfigurasi (enkripsi lemah, tipe 7) |
| `login` | Mewajibkan password pada line |
| `logging synchronous` | Mencegah pesan log memotong ketikan |
| `exec-timeout` | Memutus sesi idle (menit detik) |

> [!WARNING]
> Ganti seluruh password contoh dengan milik Anda sendiri. Jangan memakai password contoh pada perangkat yang terhubung ke jaringan nyata.

### 3. Memberi deskripsi dan mengaktifkan interface

```text
configure terminal
interface GigabitEthernet0/0
 description LAN-KE-SW1
 ip address 192.168.10.1 255.255.255.192
 no shutdown
 end
```

### 4. Menyimpan dan mengelola konfigurasi

```text
copy running-config startup-config
write memory
show running-config
show startup-config
erase startup-config
reload
```

| Perintah | Fungsi |
|---|---|
| `copy running-config startup-config` | Menyimpan konfigurasi (sama dengan `write memory`) |
| `erase startup-config` | Menghapus konfigurasi tersimpan |
| `reload` | Memulai ulang perangkat |

Mencadangkan konfigurasi ke server TFTP:

```text
copy running-config tftp:
```

### 5. Perintah verifikasi penting

```text
show version
show running-config
show ip interface brief
show interfaces GigabitEthernet0/0
show ip route
show users
show clock
```

Filter keluaran yang panjang:

```text
show running-config | section line
show running-config | include hostname
show ip interface brief | exclude unassigned
```

## Output yang Diharapkan

```text
R1#show ip interface brief
Interface              IP-Address      OK? Method Status                Protocol
GigabitEthernet0/0     192.168.10.1    YES manual up                    up
GigabitEthernet0/1     unassigned      YES unset  administratively down down
```

```text
R1#show running-config | include hostname|enable
hostname R1
enable secret 5 $1$xxxx$xxxxxxxxxxxxxxxxxxxxxx
```

Password `enable secret` tampil sebagai hash, bukan teks asli.

## Kesalahan Umum

- **Lupa `copy running-config startup-config`:** Semua konfigurasi hilang setelah `reload`.
- **Lupa `no shutdown`:** Interface tetap `administratively down`.
- **Lupa `login` pada line:** Password pada line tidak pernah diminta.
- **Memakai `enable password`:** Password tersimpan sebagai teks biasa. Gunakan `enable secret`.
- **Salah mode:** Perintah konfigurasi interface dijalankan di Global Configuration sehingga muncul `Invalid input`.
- **Banner tanpa delimiter yang sama:** Karakter pembuka dan penutup banner harus identik.

## Troubleshooting

Jika perintah ditolak atau konfigurasi tidak berlaku:

1. Periksa prompt untuk memastikan mode yang benar.
2. Gunakan `?` setelah sebagian perintah untuk melihat sintaks yang valid.
3. Pesan `% Incomplete command` berarti argumen kurang, `% Invalid input detected` berarti salah ketik atau salah mode.
4. Bandingkan `show running-config` dengan `show startup-config` untuk melihat perubahan yang belum disimpan.
5. Jika lupa password enable pada perangkat fisik, gunakan prosedur password recovery melalui ROMMON (sesuai model perangkat).

## Latihan Praktik

1. Ubah hostname router menjadi `R-LKS01`, pasang `enable secret`, dan buktikan password tidak tampil sebagai teks biasa.
2. Amankan console dengan password dan `exec-timeout` 5 menit, lalu uji dengan logout dan login ulang.
3. Pasang banner MOTD, lalu simpan konfigurasi dan lakukan `reload`. Buktikan semua pengaturan tetap ada.
4. Gunakan filter `| section` dan `| include` untuk menampilkan hanya konfigurasi line dan interface aktif.

## Checklist Pengetahuan

- [ ] Saya hafal mode CLI Cisco IOS beserta prompt dan cara masuknya
- [ ] Saya dapat mengatur hostname, enable secret, console, dan banner
- [ ] Saya paham perbedaan `running-config` dan `startup-config`
- [ ] Saya dapat memakai filter `show` untuk verifikasi cepat
