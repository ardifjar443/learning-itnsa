---
title: File Sharing dengan Samba
month: 2027-03
order: 3
difficulty: Menengah
duration: 60 menit
prerequisites: User/group/permission, firewall nftables, dan IP statis Debian
summary: Membangun file server Samba di Debian dengan share publik dan share terbatas per grup, akun Samba, pengaturan permission, pengaksesan dari client Linux dan Windows, serta verifikasi dan troubleshooting.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan fungsi Samba dan protokol SMB/CIFS.
- Memasang Samba dan membuat share publik maupun share terbatas per grup.
- Membuat akun Samba dan mengatur permission direktori dengan benar.
- Mengakses share dari client Linux dan Windows.
- Memverifikasi konfigurasi dan memperbaiki kesalahan umum.

## Prasyarat

- Materi User, Group, dan Permission.
- Materi Firewall nftables (port Samba perlu dibuka).
- Server Debian `srv1` dengan IP statis `192.168.30.10/24`.

## Penjelasan Konsep

**Samba** mengimplementasikan protokol **SMB/CIFS** sehingga server Linux dapat berbagi folder dengan client Windows maupun Linux. Pada soal LKS, Samba biasanya dipakai untuk menyediakan folder bersama per departemen dengan hak akses berbeda.

Komponen utama:

| Komponen | Fungsi |
|---|---|
| `smbd` | Layanan file sharing (port TCP 445) |
| `nmbd` | Layanan NetBIOS name (UDP 137/138, TCP 139), opsional |
| `/etc/samba/smb.conf` | Berkas konfigurasi utama |
| `smbpasswd` | Mengelola password akun Samba |

Permission pada Samba berlapis. Akses berhasil hanya jika **kedua** lapisan mengizinkan:

1. **Permission Samba** pada `smb.conf` (`valid users`, `read only`, `writable`).
2. **Permission filesystem Linux** pada direktori (`chmod`, `chown`, `chgrp`).

User Samba harus sudah ada sebagai user Linux, tetapi password Samba disimpan terpisah dari password Linux.

> [!WARNING]
> Dengan `create mask` dan `directory mask` yang tidak sesuai, file baru dapat dibuat dengan permission yang membuat anggota grup lain tidak bisa mengubahnya. Selalu uji dengan dua user berbeda.

## Contoh Praktis

Server `srv1` (`192.168.30.10`) menyediakan tiga share:

```topology
title: Arsitektur File Sharing dengan Samba (SMB)
subtitle: Berbagi folder lintas sistem operasi antara server Debian dan client Windows/Linux
node srv [linux] "srv1 (Samba)" ip: 192.168.30.10 @ 1,0
node win [pc] "Client Windows" ip: \\192.168.30.10 @ 0,1
node lin [laptop] "Client Linux" ip: smb:// / mount @ 2,1
link win -- srv "SMB TCP :445"
link lin -- srv "SMB TCP :445"
note: Sesuaikan permission Linux (chmod/chown) sekaligus aturan valid users pada smb.conf agar hak akses konsisten.
```

| Share | Direktori | Akses |
|---|---|---|
| `publik` | `/srv/samba/publik` | Semua orang membaca tanpa login (guest, hanya baca) |
| `guru` | `/srv/samba/guru` | Grup `guru` membaca dan menulis |
| `siswa` | `/srv/samba/siswa` | Grup `siswa` membaca dan menulis; grup `guru` hanya membaca |

Akun: `guru1` (grup `guru`) dan `siswa1` (grup `siswa`).

## Perintah dan Konfigurasi

### 1. Memasang Samba

```bash
apt update
apt install -y samba smbclient cifs-utils
systemctl enable --now smbd nmbd
smbd --version
```

### 2. Membuat grup, user, dan direktori

```bash
groupadd guru
groupadd siswa
useradd -m -s /usr/sbin/nologin -G guru guru1
useradd -m -s /usr/sbin/nologin -G siswa siswa1

mkdir -p /srv/samba/publik /srv/samba/guru /srv/samba/siswa
chown -R root:guru /srv/samba/guru
chown -R root:siswa /srv/samba/siswa
chmod 2770 /srv/samba/guru /srv/samba/siswa
chmod 755 /srv/samba/publik
```

Permission `2770` memakai bit **setgid** sehingga file baru mewarisi grup direktori. Shell `nologin` dipilih karena user ini hanya dipakai untuk Samba.

### 3. Membuat akun Samba

```bash
smbpasswd -a guru1
smbpasswd -a siswa1
pdbedit -L
```

Perintah `smbpasswd -a` meminta password yang akan dipakai client saat login Samba.

### 4. Konfigurasi `smb.conf`

Cadangkan berkas aslinya lalu edit:

```bash
cp /etc/samba/smb.conf /etc/samba/smb.conf.bak
nano /etc/samba/smb.conf
```

Pastikan bagian `[global]` berisi:

```text
[global]
   workgroup = WORKGROUP
   server string = File Server LKS
   server role = standalone server
   map to guest = Bad User
   log file = /var/log/samba/log.%m
   max log size = 1000
```

Tambahkan share di akhir berkas:

```text
[publik]
   path = /srv/samba/publik
   browseable = yes
   read only = yes
   guest ok = yes

[guru]
   path = /srv/samba/guru
   browseable = yes
   read only = no
   guest ok = no
   valid users = @guru
   force group = guru
   create mask = 0660
   directory mask = 2770

[siswa]
   path = /srv/samba/siswa
   browseable = yes
   read only = no
   guest ok = no
   valid users = @siswa, @guru
   write list = @siswa
   force group = siswa
   create mask = 0660
   directory mask = 2770
```

Pada share `siswa`, anggota `guru` bisa masuk (`valid users`) tetapi hanya anggota `siswa` yang bisa menulis (`write list`).

Periksa sintaks sebelum menerapkan:

```bash
testparm
systemctl restart smbd nmbd
```

> [!TIP]
> `testparm` menampilkan konfigurasi akhir yang dibaca Samba dan melaporkan kesalahan sintaks. Biasakan menjalankannya setiap selesai mengedit `smb.conf`.

### 5. Membuka firewall

Tambahkan pada chain `input` di `/etc/nftables.conf` bila firewall aktif:

```text
        ip saddr 192.168.0.0/16 tcp dport { 139, 445 } accept
        ip saddr 192.168.0.0/16 udp dport { 137, 138 } accept
```

Terapkan dengan memeriksa sintaks lebih dulu:

```bash
nft -c -f /etc/nftables.conf
systemctl restart nftables
```

### 6. Mengakses dari client Linux

```bash
smbclient -L //192.168.30.10 -N
smbclient //192.168.30.10/guru -U guru1

mkdir -p /mnt/guru
mount -t cifs //192.168.30.10/guru /mnt/guru -o username=guru1,vers=3.0
df -h /mnt/guru
```

Mount permanen melalui `/etc/fstab` memakai berkas kredensial yang aman:

```bash
nano /root/.smbcred
chmod 600 /root/.smbcred
```

Isi `/root/.smbcred`:

```text
username=guru1
password=PasswordGuru1
```

Baris `/etc/fstab`:

```text
//192.168.30.10/guru  /mnt/guru  cifs  credentials=/root/.smbcred,vers=3.0,_netdev,nofail  0  0
```

### 7. Mengakses dari client Windows

Buka File Explorer, ketik pada address bar:

```text
\\192.168.30.10\guru
```

Masukkan `guru1` dan password Samba. Untuk menyambungkan sebagai drive jaringan:

```text
net use Z: \\192.168.30.10\guru /user:guru1
```

### 8. Verifikasi di server

```bash
testparm -s
smbstatus
ss -tlnp | grep -E '139|445'
ls -ld /srv/samba/*
tail -n 20 /var/log/samba/log.smbd
```

## Output yang Diharapkan

```text
$ smbclient -L //192.168.30.10 -N
        Sharename       Type      Comment
        ---------       ----      -------
        publik          Disk
        guru            Disk
        siswa           Disk
        IPC$            IPC       IPC Service (File Server LKS)
```

```text
$ ls -ld /srv/samba/*
drwxr-xr-x 2 root root  4096 Mar  6 09:10 /srv/samba/publik
drwxrws--- 2 root guru  4096 Mar  6 09:10 /srv/samba/guru
drwxrws--- 2 root siswa 4096 Mar  6 09:10 /srv/samba/siswa
```

Pengujian yang harus sesuai:

- Guest dapat membaca `publik` tetapi gagal menulis.
- `guru1` dapat membuat file di `guru`; `siswa1` ditolak (`NT_STATUS_ACCESS_DENIED`).
- `siswa1` dapat menulis di `siswa`; `guru1` dapat melihat isi tetapi gagal membuat file.

## Kesalahan Umum

- **User belum dibuat dengan `smbpasswd -a`:** Login Samba gagal walaupun user Linux ada.
- **Permission direktori tidak cocok dengan `smb.conf`:** Akses ditolak karena lapisan filesystem menolak.
- **Lupa `systemctl restart smbd` setelah edit:** Perubahan tidak aktif.
- **Salah sintaks `smb.conf`:** Layanan gagal dimuat. Jalankan `testparm`.
- **Port 445 diblokir firewall:** Koneksi time out.
- **`valid users` tidak mencantumkan grup yang tepat:** Akses ditolak.
- **Tanda `@` terlupa untuk grup:** Samba mengira itu nama user.
- **Opsi `guest ok` dan `map to guest` tidak konsisten:** Guest tetap diminta login.
- **File kredensial `.smbcred` dapat dibaca user lain:** Password bocor. Gunakan `chmod 600`.
- **Entri `fstab` tanpa `_netdev,nofail`:** Boot tertahan bila server Samba belum aktif.

## Troubleshooting

Jika client tidak dapat mengakses share:

1. `systemctl status smbd` dan `ss -tlnp | grep 445` di server.
2. `testparm` untuk memeriksa sintaks.
3. `pdbedit -L` untuk memastikan akun Samba ada.
4. `ls -ld /srv/samba/<share>` dan pastikan grup serta permission benar.
5. `smbclient -L //192.168.30.10 -U guru1` dari client untuk memisahkan masalah jaringan dan autentikasi.
6. `nft list ruleset` untuk memastikan port 139 dan 445 diizinkan.
7. Baca `/var/log/samba/log.smbd` dan `journalctl -u smbd` untuk pesan kesalahan.

## Latihan Praktik

1. Buat share `publik` yang dapat dibaca tanpa login tetapi tidak dapat ditulis, lalu buktikan dari client.
2. Buat share `guru` untuk grup `guru`, buktikan `siswa1` ditolak.
3. Buat share `siswa` yang dapat dibaca grup `guru` tetapi hanya ditulis grup `siswa`.
4. Mount share `guru` otomatis lewat `fstab` memakai berkas kredensial yang aman, lalu reboot dan buktikan mount aktif.
5. Buat file dari dua user berbeda pada share yang sama dan buktikan kepemilikan grupnya benar.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan dua lapisan permission pada Samba
- [ ] Saya dapat membuat akun Samba dan share terbatas per grup
- [ ] Saya dapat memeriksa konfigurasi dengan `testparm`
- [ ] Saya dapat mengakses share dari client Linux dan Windows
- [ ] Saya dapat memperbaiki masalah akses dan permission pada Samba
