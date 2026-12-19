---
title: Manajemen Storage, Partisi, Mount, dan fstab
month: 2027-01
order: 2
difficulty: Menengah
duration: 50 menit
prerequisites: Manajemen proses dan systemd, permission Linux, snapshot VM sudah dibuat
summary: Menambah disk baru di Debian, membuat partisi dengan fdisk, membuat filesystem ext4, mount manual dan otomatis lewat /etc/fstab dengan UUID, serta memeriksa pemakaian disk.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Mengenali perangkat blok (disk dan partisi) dengan `lsblk` dan `blkid`.
- Membuat partisi dengan `fdisk` dan filesystem dengan `mkfs.ext4`.
- Melakukan mount manual dan mount otomatis lewat `/etc/fstab` memakai UUID.
- Memantau pemakaian disk dan memperbaiki kesalahan fstab yang membuat boot gagal.

## Prasyarat

- Materi Manajemen Proses dan systemd.
- VM Debian dengan satu disk tambahan kosong (VMware: VM > Settings > Add > Hard Disk, 5 GB).
- Snapshot VM sudah diambil sebelum latihan.

## Penjelasan Konsep

Disk di Linux muncul sebagai file perangkat di `/dev`. Penamaan umum:

| Nama | Arti |
|---|---|
| `/dev/sda`, `/dev/sdb` | Disk SCSI/SATA pertama, kedua |
| `/dev/sda1` | Partisi pertama pada `sda` |
| `/dev/nvme0n1p1` | Partisi pertama pada disk NVMe |

Urutan menyiapkan disk baru: **partisi, filesystem, mount**.

| Tahap | Alat | Hasil |
|---|---|---|
| Partisi | `fdisk` / `parted` | Pembagian ruang disk |
| Filesystem | `mkfs.ext4` | Struktur penyimpanan file |
| Mount | `mount` / `fstab` | Penempatan ke pohon direktori |

File `/etc/fstab` berisi daftar filesystem yang di-mount saat boot. Setiap baris memiliki 6 kolom:

```text
<device>   <mount point>   <type>   <options>   <dump>   <pass>
```

Gunakan **UUID**, bukan `/dev/sdb1`, karena nama perangkat dapat berubah antar boot.

## Contoh Praktis

Server `srv1` mendapat disk kedua 5 GB. Disk dipakai untuk data web di `/data`. Partisi harus ter-mount otomatis setiap boot.

## Perintah dan Konfigurasi

### 1. Mengenali disk

```bash
lsblk
lsblk -f
blkid
fdisk -l /dev/sdb
df -hT
```

### 2. Membuat partisi dengan fdisk

```bash
fdisk /dev/sdb
```

Urutan tombol di dalam `fdisk`:

| Tombol | Fungsi |
|---|---|
| `g` | Membuat tabel partisi GPT baru |
| `n` | Partisi baru (Enter untuk nilai bawaan) |
| `p` | Menampilkan tabel partisi |
| `w` | Menulis perubahan dan keluar |
| `q` | Keluar tanpa menyimpan |

Perubahan baru ditulis ke disk setelah `w`. Muat ulang tabel bila perlu:

```bash
partprobe /dev/sdb
lsblk /dev/sdb
```

> [!WARNING]
> Pastikan nama disk benar (`lsblk`) sebelum menjalankan `fdisk` atau `mkfs`. Salah disk berarti data hilang.

### 3. Membuat filesystem

```bash
mkfs.ext4 -L DATA /dev/sdb1
blkid /dev/sdb1
```

### 4. Mount manual

```bash
mkdir -p /data
mount /dev/sdb1 /data
df -hT /data
umount /data
```

### 5. Mount otomatis lewat fstab

Ambil UUID:

```bash
blkid -s UUID -o value /dev/sdb1
```

Tambahkan baris di `/etc/fstab` (ganti UUID dengan hasil Anda):

```text
UUID=11111111-2222-3333-4444-555555555555  /data  ext4  defaults  0  2
```

Uji sebelum reboot:

```bash
umount /data
mount -a
df -hT /data
findmnt --verify
```

> [!IMPORTANT]
> Selalu jalankan `mount -a` setelah mengedit `fstab`. Baris yang salah dapat membuat server masuk emergency mode saat boot.

### 6. Opsi mount berguna

| Opsi | Fungsi |
|---|---|
| `defaults` | rw, suid, dev, exec, auto, nouser, async |
| `noexec` | Melarang eksekusi program dari partisi |
| `ro` | Hanya baca |
| `nofail` | Boot tidak gagal bila disk tidak ada |

### 7. Swap dan pemakaian disk

```bash
free -h
swapon --show
du -sh /var/log
du -h --max-depth=1 /var | sort -h
df -h
```

Membuat swap file:

```bash
fallocate -l 512M /swapfile
chmod 600 /swapfile
mkswap /swapfile
swapon /swapfile
```

Baris fstab untuk swap file:

```text
/swapfile  none  swap  sw  0  0
```

## Output yang Diharapkan

```text
$ lsblk
NAME   MAJ:MIN RM  SIZE RO TYPE MOUNTPOINTS
sda      8:0    0   20G  0 disk
|-sda1   8:1    0   19G  0 part /
sdb      8:16   0    5G  0 disk
`-sdb1   8:17   0    5G  0 part /data
```

```text
$ df -hT /data
Filesystem     Type  Size  Used Avail Use% Mounted on
/dev/sdb1      ext4  4.9G   24K  4.6G   1% /data
```

## Kesalahan Umum

- **Memakai `/dev/sdb1` di fstab:** Nama bisa berubah. Gunakan UUID.
- **Tidak menguji `mount -a`:** Baris salah baru ketahuan saat boot gagal.
- **Membuat filesystem pada disk yang salah:** Data lama terhapus.
- **Mount ke direktori yang belum ada:** Muncul `mount point does not exist`.
- **Lupa `chmod 600` pada swap file:** Muncul peringatan permission tidak aman.
- **Salah kolom `pass`:** Root bernilai `1`, partisi lain `2`, swap dan non-fsck `0`.

## Troubleshooting

Jika server masuk emergency mode setelah reboot:

1. Login root lewat konsol, jalankan `journalctl -xb` dan cari baris error mount.
2. Periksa `/etc/fstab`: UUID salah, titik mount tidak ada, atau tipe filesystem keliru.
3. Beri tanda `#` pada baris bermasalah, atau tambahkan `nofail`.
4. Jalankan `systemctl daemon-reload` lalu `mount -a`, kemudian `reboot`.

Jika `umount` menolak (`target is busy`): jalankan `lsof +f -- /data` atau `fuser -vm /data`, keluar dari direktori tersebut, lalu ulangi.

## Latihan Praktik

1. Tambahkan disk 5 GB, buat satu partisi GPT, format ext4 berlabel `DATA`.
2. Mount ke `/data` secara permanen memakai UUID dan buktikan setelah `reboot`.
3. Buat swap file 512 MB yang aktif otomatis saat boot.
4. Temukan tiga direktori terbesar di `/var` dengan `du`.

## Checklist Pengetahuan

- [ ] Saya dapat mengenali disk dan partisi dengan `lsblk` dan `blkid`
- [ ] Saya dapat membuat partisi, filesystem, dan mount manual
- [ ] Saya dapat mengatur fstab dengan UUID dan mengujinya dengan `mount -a`
- [ ] Saya dapat memulihkan server yang gagal boot karena fstab
