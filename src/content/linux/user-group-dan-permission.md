---
title: Manajemen User, Group, dan Permission File
month: 2026-12
order: 6
difficulty: Pemula
duration: 45 menit
prerequisites: Perintah CLI dasar dan filesystem Linux (materi CLI, Filesystem, dan APT)
summary: Mengelola user dan group, memahami permission rwx, ownership, SUID/SGID/sticky bit, serta mengatur sudo untuk administrasi server.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Membuat, mengubah, mengunci, dan menghapus user serta group.
- Membaca dan mengatur permission file dengan notasi simbolik dan oktal.
- Mengubah ownership file dan direktori dengan `chown` dan `chgrp`.
- Memberi hak administrasi terbatas melalui `sudo`.

## Prasyarat

- Dapat login sebagai `root` atau user dengan hak `sudo`.
- Memahami struktur direktori Linux dan perintah dasar CLI.

## Penjelasan Konsep

Setiap file di Linux memiliki **pemilik (user)**, **kelompok (group)**, dan **permission** untuk tiga kategori: pemilik (`u`), grup (`g`), dan lainnya (`o`).

| Permission | Simbol | Nilai oktal | Pada file | Pada direktori |
|---|---|---|---|---|
| Read | `r` | 4 | Membaca isi | Melihat daftar isi |
| Write | `w` | 2 | Mengubah isi | Membuat/menghapus file di dalamnya |
| Execute | `x` | 1 | Menjalankan file | Masuk ke direktori (`cd`) |

Contoh `-rwxr-x---` berarti: pemilik `rwx` (7), grup `r-x` (5), lainnya `---` (0), jadi oktal `750`.

Informasi akun disimpan pada:

| File | Isi |
|---|---|
| `/etc/passwd` | Daftar user, UID, GID, home, shell |
| `/etc/shadow` | Hash password (hanya terbaca `root`) |
| `/etc/group` | Daftar group dan anggotanya |
| `/etc/sudoers` | Aturan hak `sudo` |

## Contoh Praktis

Skenario server kantor: dibuat group `webdev` dan `guru`. User `budi` dan `sari` masuk `webdev`. Direktori `/srv/proyek` hanya boleh diakses anggota `webdev` (baca, tulis, masuk), sedangkan user lain tidak boleh melihat isinya. User `peserta` diberi hak `sudo`.

## Perintah dan Konfigurasi

### 1. Mengelola user

```bash
adduser budi
useradd -m -s /bin/bash sari
passwd sari
usermod -aG sudo peserta
usermod -L budi
usermod -U budi
userdel -r budi
id peserta
last -n 5
```

| Perintah | Fungsi |
|---|---|
| `adduser` | Membuat user secara interaktif (disarankan di Debian) |
| `useradd -m -s` | Membuat user non-interaktif dengan home dan shell |
| `usermod -aG` | Menambah user ke group tambahan (`-a` wajib agar tidak menimpa) |
| `usermod -L` / `-U` | Mengunci / membuka akun |
| `userdel -r` | Menghapus user beserta home |

> [!WARNING]
> `usermod -G grup` tanpa `-a` **menggantikan** seluruh group tambahan user. Selalu gunakan `-aG` saat menambah group.

### 2. Mengelola group

```bash
groupadd webdev
groupadd guru
usermod -aG webdev budi
usermod -aG webdev sari
gpasswd -d budi webdev
getent group webdev
groupdel guru
```

### 3. Membaca dan mengubah permission

```bash
ls -l /srv/proyek
chmod 750 /srv/proyek
chmod u+x,g-w,o-rwx skrip.sh
chmod -R 770 /srv/proyek
```

Notasi simbolik: `u` (user), `g` (group), `o` (others), `a` (semua); operator `+`, `-`, `=`.

### 4. Mengubah ownership

```bash
mkdir -p /srv/proyek
chown root:webdev /srv/proyek
chown -R budi:webdev /srv/proyek/isi
chgrp webdev /srv/proyek
```

### 5. Permission khusus

| Bit | Oktal | Efek | Contoh |
|---|---|---|---|
| SUID | 4000 | Program berjalan dengan hak pemilik file | `/usr/bin/passwd` |
| SGID | 2000 | Pada direktori, file baru mewarisi group direktori | Folder bersama tim |
| Sticky | 1000 | Hanya pemilik file yang boleh menghapus isi direktori | `/tmp` |

Folder bersama tim agar file baru otomatis memakai group `webdev`:

```bash
chmod 2770 /srv/proyek
ls -ld /srv/proyek
```

### 6. umask

`umask` menentukan permission bawaan file baru. Nilai `022` menghasilkan file `644` dan direktori `755`. Nilai `027` menghasilkan file `640` dan direktori `750`.

```bash
umask
umask 027
```

### 7. sudo

Edit aturan dengan aman:

```bash
visudo
```

Contoh baris pada `/etc/sudoers.d/peserta` (buat dengan `visudo -f /etc/sudoers.d/peserta`):

```text
peserta ALL=(ALL:ALL) ALL
```

Untuk membatasi hanya perintah tertentu:

```text
sari ALL=(root) /usr/bin/systemctl restart nginx
```

> [!TIP]
> Selalu gunakan `visudo`. Salah ketik pada `/etc/sudoers` bisa mengunci semua akses `sudo` dan baru dapat dipulihkan dari mode root atau recovery.

### 8. Kebijakan password dan masa berlaku akun

```bash
chage -l sari
chage -M 90 -W 7 sari
chage -E 2027-06-30 sari
```

## Output yang Diharapkan

```text
$ ls -ld /srv/proyek
drwxrws--- 2 root webdev 4096 Dec 19 12:30 /srv/proyek
```

```text
$ id sari
uid=1002(sari) gid=1002(sari) groups=1002(sari),1003(webdev)
```

Huruf `s` pada posisi eksekusi grup menandakan SGID aktif. User di luar group `webdev` yang menjalankan `ls /srv/proyek` mendapat `Permission denied`.

## Kesalahan Umum

- **Memakai `chmod 777`:** Semua orang dapat mengubah file. Berikan hak seminimal yang diperlukan.
- **Lupa `-a` pada `usermod -G`:** User kehilangan group lain, termasuk `sudo`.
- **Permission direktori tanpa `x`:** User tidak bisa `cd` walaupun punya `r`.
- **User sudah ditambahkan ke group tetapi belum login ulang:** Keanggotaan group baru berlaku setelah sesi baru.
- **Mengedit `/etc/sudoers` langsung dengan editor biasa:** Risiko sintaks salah dan `sudo` rusak.
- **`chown -R` pada path yang salah:** Dapat merusak kepemilikan sistem. Periksa path sebelum menjalankan.

## Troubleshooting

Jika user tidak bisa mengakses direktori atau file:

1. Jalankan `id namauser` dan pastikan group yang dibutuhkan ada.
2. Cek `ls -ld` pada direktori tujuan **dan semua direktori induknya** (setiap tingkat butuh `x`).
3. Cek `namei -l /srv/proyek/isi/file.txt` untuk melihat permission di setiap tingkat path.
4. Jika user baru ditambahkan ke group, minta login ulang atau jalankan `newgrp webdev`.
5. Jika `sudo` menolak, cek `sudo -l -U namauser` dan isi `/etc/sudoers.d/`.

## Latihan Praktik

1. Buat group `webdev` dan user `budi` serta `sari` sebagai anggotanya.
2. Buat `/srv/proyek` dengan pemilik `root`, group `webdev`, permission `2770`. Buktikan `budi` dapat menulis file di dalamnya dan user lain ditolak.
3. Beri user `peserta` hak `sudo` penuh, dan beri `sari` hak `sudo` hanya untuk `systemctl restart ssh`.
4. Atur akun `sari` agar password kedaluwarsa tiap 60 hari dan akun berakhir pada 30 Juni 2027.

## Checklist Pengetahuan

- [ ] Saya dapat membaca permission `rwx` dan mengonversinya ke oktal
- [ ] Saya dapat membuat user dan group serta menambah user ke group dengan benar
- [ ] Saya dapat mengatur ownership dan SGID pada direktori bersama
- [ ] Saya dapat mengatur `sudo` dengan aman menggunakan `visudo`
