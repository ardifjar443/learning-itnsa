---
title: Perintah CLI, Filesystem, dan Manajemen Paket APT
month: 2026-12
order: 5
difficulty: Pemula
duration: 45 menit
prerequisites: Debian Server sudah terpasang dan dapat login melalui console atau SSH
summary: Menguasai navigasi filesystem Linux, operasi file dan direktori, pencarian, redirection, pipe, editor nano, serta instalasi dan pembaruan paket dengan APT.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan fungsi direktori penting pada hierarki filesystem Linux (FHS).
- Membuat, menyalin, memindahkan, dan menghapus file serta direktori melalui CLI.
- Mencari file dan teks, serta menggabungkan perintah dengan pipe dan redirection.
- Mengelola paket dengan `apt` dan mengatur sumber repositori.

## Prasyarat

- Debian Server sudah terpasang (materi Instalasi Debian).
- Dapat login sebagai user biasa dan berpindah ke `root` dengan `su -` atau `sudo`.

## Penjelasan Konsep

Linux memakai satu pohon direktori yang berawal dari `/` (root). Tidak ada drive `C:` atau `D:`; semua perangkat dan partisi di-*mount* ke dalam pohon ini.

| Direktori | Isi |
|---|---|
| `/etc` | File konfigurasi sistem dan layanan |
| `/home` | Direktori pribadi user |
| `/root` | Direktori pribadi user `root` |
| `/var` | Data yang berubah: log (`/var/log`), web (`/var/www`), cache |
| `/usr` | Program dan pustaka |
| `/bin`, `/sbin` | Perintah dasar sistem |
| `/tmp` | File sementara |
| `/mnt`, `/media` | Titik mount disk tambahan |
| `/dev` | File perangkat (disk, terminal) |
| `/proc` | Informasi proses dan kernel |

Path **absolut** diawali `/` (contoh `/etc/network/interfaces`), sedangkan path **relatif** dihitung dari direktori aktif (contoh `../log`).

**APT** (*Advanced Package Tool*) adalah pengelola paket Debian. Paket diambil dari repositori yang didaftarkan pada `/etc/apt/sources.list` dan `/etc/apt/sources.list.d/`.

## Contoh Praktis

Pada soal lomba, Anda sering diminta menyiapkan struktur direktori kerja, mengedit file konfigurasi, mencari baris tertentu pada log, dan memasang paket layanan. Contoh: membuat folder `/opt/lks/backup`, menyalin `/etc/hosts` ke dalamnya, lalu memasang `curl` dan `tree`.

## Perintah dan Konfigurasi

### 1. Navigasi dan operasi file

| Perintah | Fungsi | Contoh |
|---|---|---|
| `pwd` | Direktori aktif | `pwd` |
| `ls -lah` | Daftar file lengkap | `ls -lah /etc` |
| `cd` | Pindah direktori | `cd /var/log`, `cd ~`, `cd -` |
| `mkdir -p` | Buat direktori bertingkat | `mkdir -p /opt/lks/backup` |
| `touch` | Buat file kosong | `touch catatan.txt` |
| `cp -a` | Salin (mempertahankan atribut) | `cp -a /etc/hosts /opt/lks/backup/` |
| `mv` | Pindah atau ganti nama | `mv catatan.txt catatan-lama.txt` |
| `rm -r` | Hapus (hati-hati) | `rm -r /opt/lks/tmp` |
| `cat`, `less` | Tampilkan isi file | `less /var/log/syslog` |
| `head`, `tail -n` | Awal dan akhir file | `tail -n 20 /var/log/auth.log` |

> [!WARNING]
> `rm -rf` tidak meminta konfirmasi dan tidak ada tempat sampah. Periksa path dengan `ls` sebelum menghapus, terutama saat bekerja sebagai `root`.

### 2. Mencari file dan teks

```bash
find /etc -name "*.conf" -type f
find /var/log -mtime -1
grep -rn "PermitRootLogin" /etc/ssh/
grep -v '^#' /etc/ssh/sshd_config | grep -v '^$'
```

Perintah terakhir menampilkan konfigurasi aktif tanpa komentar dan baris kosong, berguna untuk membaca file konfigurasi dengan cepat.

### 3. Pipe dan redirection

```bash
ip -br address > /root/ip-awal.txt
echo "catatan tambahan" >> /root/ip-awal.txt
ss -tulpn | grep LISTEN
dpkg -l | wc -l
```

- `>` menimpa file, `>>` menambah di akhir.
- `|` meneruskan keluaran satu perintah menjadi masukan perintah berikutnya.
- `2>/dev/null` membuang pesan error.

### 4. Mengedit file dengan nano

```bash
nano /etc/hosts
```

Pintasan: `Ctrl+O` simpan, `Enter` konfirmasi, `Ctrl+X` keluar, `Ctrl+W` cari.

### 5. Manajemen paket dengan APT

```bash
apt update
apt upgrade -y
apt install -y curl tree vim
apt search nginx
apt show nginx
apt remove nginx
apt purge nginx
apt autoremove
dpkg -l | grep openssh
dpkg -L openssh-server
```

| Perintah | Fungsi |
|---|---|
| `apt update` | Menyegarkan daftar paket dari repositori |
| `apt upgrade` | Memperbarui paket terpasang |
| `apt remove` | Menghapus paket, konfigurasi dipertahankan |
| `apt purge` | Menghapus paket beserta konfigurasi |

### 6. Repositori APT

Periksa isi sumber paket:

```bash
cat /etc/apt/sources.list
```

Contoh isi untuk Debian 12 (bookworm):

```text
deb http://deb.debian.org/debian bookworm main contrib non-free-firmware
deb http://deb.debian.org/debian bookworm-updates main contrib non-free-firmware
deb http://security.debian.org/debian-security bookworm-security main contrib non-free-firmware
```

Jika instalasi memakai ISO DVD, baris `deb cdrom:` dapat menghalangi `apt update` ketika media tidak terpasang. Beri tanda `#` di depan baris tersebut bila server memakai repositori jaringan.

> [!TIP]
> Pada soal lomba tanpa internet, repositori lokal atau ISO DVD biasanya disediakan. Baca keterangan soal sebelum mengubah `sources.list`.

## Output yang Diharapkan

```text
$ tree -L 2 /opt/lks
/opt/lks
â””â”€â”€ backup
    â””â”€â”€ hosts

2 directories, 1 file
```

```text
$ dpkg -l | grep -E 'curl|tree'
ii  curl   7.88.1-10+deb12u5  amd64  command line tool for transferring data with URL syntax
ii  tree   2.1.0-1            amd64  displays directory tree, in color
```

## Kesalahan Umum

- **Lupa `apt update` sebelum `apt install`:** Paket tidak ditemukan atau versi lama.
- **Menjalankan `apt` tanpa hak root:** Muncul `Permission denied`. Gunakan `sudo` atau login sebagai `root`.
- **Salah memakai `>` dan `>>`:** File konfigurasi tertimpa tanpa disadari.
- **Spasi pada path:** `cd /opt/lks backup` dibaca sebagai dua argumen. Gunakan tanda kutip.
- **Entri `deb cdrom:` masih aktif:** `apt update` gagal karena media tidak ditemukan.

## Troubleshooting

Jika `apt install` gagal:

1. Cek konektivitas dan DNS: `ping -c 2 deb.debian.org`.
2. Cek `/etc/apt/sources.list` untuk salah ketik atau baris `cdrom`.
3. Jalankan `apt update` dan baca pesan error pertama.
4. Jika terkunci (`Could not get lock`), tunggu proses `apt` lain selesai: `ps aux | grep apt`.

## Latihan Praktik

1. Buat struktur `/opt/lks/{backup,log,script}` dengan satu perintah.
2. Salin `/etc/ssh/sshd_config` ke `/opt/lks/backup/`, lalu tampilkan hanya baris konfigurasi aktif (tanpa komentar).
3. Pasang paket `tree` dan `curl`, buktikan lewat `dpkg -l`, lalu hapus `tree` dengan `purge`.
4. Simpan daftar port yang listen ke `/opt/lks/log/port.txt`.

## Checklist Pengetahuan

- [ ] Saya hafal fungsi direktori penting (`/etc`, `/var`, `/home`, `/dev`)
- [ ] Saya dapat membuat, menyalin, memindahkan, dan menghapus file dengan aman
- [ ] Saya dapat mencari teks dengan `grep` dan menggabungkan perintah dengan pipe
- [ ] Saya dapat memasang, memperbarui, dan menghapus paket dengan `apt`
