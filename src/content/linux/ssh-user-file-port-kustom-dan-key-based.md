---
title: SSH untuk User File Server: Port Kustom, Tanpa Sudo, dan Login Berbasis Kunci
month: 2027-03
order: 8
difficulty: Menengah
duration: 45 menit
prerequisites: SSH hardening, user/group/permission, firewall nftables, dan web file server Nginx
summary: Membuat user khusus file server dengan home direktori /data/file/, memastikan user tidak dapat memakai sudo atau menjadi root, mengganti port SSH ke 2024, dan menyiapkan login tanpa password dengan kunci SSH dari client, termasuk alias nama host dan verifikasi.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Membuat user dengan home direktori kustom dan password yang ditentukan.
- Memastikan user tidak memiliki hak sudo dan tidak dapat menjadi root.
- Mengganti port SSH bawaan dan menyesuaikan firewall.
- Menyiapkan autentikasi kunci dari user pada client tanpa password.
- Memverifikasi login, pembatasan hak, dan port baru.

## Prasyarat

- Materi SSH Hardening, Strategi Backup, dan Prosedur Recovery.
- Materi Web Server Lanjutan (direktori `/data/file/`).
- Materi Firewall Host dengan nftables.

## Penjelasan Konsep

User layanan seperti `file` hanya perlu mengelola berkas pada satu direktori. Hak yang diberikan harus seminimal mungkin.

| Kebutuhan | Cara |
|---|---|
| Home direktori kustom | `useradd -d /data/file -m` atau `-d` tanpa `-m` bila direktori sudah ada |
| Tidak dapat sudo | Jangan masukkan ke grup `sudo` dan jangan buat entri di `/etc/sudoers` |
| Tidak dapat menjadi root | Tidak ada hak sudo dan password root tidak diketahui user; `su` memerlukan password root |
| Tanpa password saat login | Kunci publik di `~/.ssh/authorized_keys` |
| Port kustom | Direktif `Port` pada konfigurasi sshd |

Untuk menjamin user tidak dapat memakai `sudo`, periksa keanggotaan grup dan sudoers, bukan hanya mengandalkan tidak adanya perintah.

> [!WARNING]
> Setelah mengganti port, firewall harus mengizinkan port baru sebelum layanan dimuat ulang. Jika tidak, sesi SSH terputus. Pertahankan satu sesi lama sampai login baru berhasil.

## Contoh Praktis

`LINSRV2` menjadi file server dengan direktori `/data/file/`. User `file` memakai password `Skills39s`, home di `/data/file/`, dan dapat diakses dari user `user` pada `LINCLT` lewat `file@linsrv2.utara.site` tanpa password pada port `2024`.

```topology
title: SSH ke File Server dengan Kunci
subtitle: Port 2024, user file tanpa sudo, login tanpa password
node clt [pc] "LINCLT" ip: user@linclt @ 0,0
node srv2 [linux] "LINSRV2" ip: 192.168.10.12/24 @ 1,0
link clt -- srv2 "SSH :2024 Â· kunci publik"
note: Nama linsrv2.utara.site harus dapat diresolusi dari client.
```

| Elemen | Nilai |
|---|---|
| User | `file` |
| Password | `Skills39s` |
| Home | `/data/file/` |
| Port SSH | `2024` |
| Login client | `ssh -p 2024 file@linsrv2.utara.site` sebagai user `user` |

## Perintah dan Konfigurasi

### 1. Membuat user

```bash
mkdir -p /data/file
useradd -d /data/file -s /bin/bash file
echo 'file:Skills39s' | chpasswd
chown file:file /data/file
chmod 755 /data/file
id file
```

Bila direktori `/data/file/` dipakai juga oleh web server, pastikan proses web tetap dapat membacanya, misalnya dengan `chmod 755` seperti di atas.

### 2. Memastikan tanpa hak sudo

```bash
groups file
grep -rn 'file' /etc/sudoers /etc/sudoers.d/ || echo "tidak ada entri sudo"
sudo -l -U file
```

Jika `file` ternyata anggota grup `sudo`, keluarkan:

```bash
gpasswd -d file sudo
```

### 3. Mengganti port SSH

Buat `/etc/ssh/sshd_config.d/20-port.conf`:

```text
Port 2024
```

Buka port baru di firewall lebih dulu:

```bash
nft add rule inet filter input tcp dport 2024 accept
nft list ruleset > /etc/nftables.conf
sshd -t
systemctl restart ssh
ss -tlnp | grep sshd
```

Sebelum menyimpan hasil `nft list ruleset` ke berkas konfigurasi, pastikan baris awal `#!/usr/sbin/nft -f` dan `flush ruleset` tetap ada. Alternatifnya, tambahkan aturan langsung ke `/etc/nftables.conf` dengan editor.

### 4. Kunci SSH dari client

Di `LINCLT`, sebagai user `user`:

```bash
ssh-keygen -t ed25519 -N '' -f ~/.ssh/id_ed25519
ssh-copy-id -p 2024 file@linsrv2.utara.site
```

Perintah `ssh-copy-id` memerlukan password `Skills39s` satu kali. Setelah itu login tidak lagi meminta password.

Bila ingin tidak mengetik port setiap kali, tambahkan `~/.ssh/config`:

```text
Host linsrv2.utara.site
    Port 2024
    User file
```

```bash
chmod 600 ~/.ssh/config
```

### 5. Verifikasi

```bash
ssh -p 2024 file@linsrv2.utara.site
ssh -p 2024 -o PasswordAuthentication=no file@linsrv2.utara.site 'id; pwd'
ssh -p 2024 file@linsrv2.utara.site 'sudo -n true'
ssh -p 2024 file@linsrv2.utara.site 'su - root'
```

Perintah ketiga harus gagal dengan pesan password diperlukan. Perintah keempat meminta password root, yang tidak diketahui user.

## Output yang Diharapkan

```text
$ ssh -p 2024 -o PasswordAuthentication=no file@linsrv2.utara.site 'id; pwd'
uid=1001(file) gid=1001(file) groups=1001(file)
/data/file
```

```text
$ ssh -p 2024 file@linsrv2.utara.site 'sudo -n true'
sudo: a password is required
```

```text
$ ss -tlnp | grep sshd
LISTEN 0 128 0.0.0.0:2024 0.0.0.0:* users:(("sshd",pid=812,fd=3))
```

## Kesalahan Umum

- **Port baru belum dibuka di firewall:** Koneksi time out setelah restart sshd.
- **Menutup sesi lama sebelum menguji port baru:** Terkunci dari server.
- **User ikut grup `sudo`:** Melanggar syarat tanpa hak root.
- **Permission `~/.ssh` salah:** Kunci diabaikan. Gunakan `700` untuk direktori dan `600` untuk `authorized_keys`.
- **Home `/data/file/` dimiliki root:** `ssh-copy-id` gagal membuat `.ssh`.
- **Lupa opsi `-p`:** Klien mencoba port 22 yang sudah tidak aktif.
- **Nama host tidak dapat diresolusi:** Pastikan record DNS `linsrv2` ada.
- **Salah user pembuat kunci:** Kunci harus dibuat oleh user `user` di client, bukan root.

## Troubleshooting

Jika login kunci masih meminta password:

1. `ssh -v -p 2024 file@linsrv2.utara.site` dan baca tahap autentikasi.
2. `ls -ld /data/file /data/file/.ssh` dan `ls -l /data/file/.ssh/authorized_keys`.
3. Pastikan kepemilikan home dan `.ssh` adalah user `file`.
4. `journalctl -u ssh --no-pager | tail -20` pada server.
5. `sshd -T | grep -Ei 'port|pubkeyauthentication|allowusers'`.
6. Jika `AllowUsers` aktif, pastikan `file` tercantum.

## Latihan Praktik

1. Buat user `file` dengan home `/data/file/` dan buktikan dengan `getent passwd file`.
2. Buktikan user tidak dapat memakai sudo maupun menjadi root.
3. Ganti port SSH ke 2024 dan buktikan port lama tidak lagi aktif.
4. Siapkan login berbasis kunci dari user `user` di client dan buktikan tanpa password.
5. Reboot server dan buktikan seluruh pengaturan tetap berlaku.

## Checklist Pengetahuan

- [ ] Saya dapat membuat user dengan home direktori kustom
- [ ] Saya dapat membuktikan user tidak memiliki hak sudo
- [ ] Saya dapat mengganti port SSH tanpa terkunci
- [ ] Saya dapat menyiapkan login berbasis kunci dari client
- [ ] Saya dapat memverifikasi seluruh pembatasan hak
