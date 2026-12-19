---
title: Manajemen Proses, systemd, dan Log dengan journalctl
month: 2027-01
order: 1
difficulty: Pemula - Menengah
duration: 45 menit
prerequisites: Perintah CLI dasar, user dan permission Linux
summary: Memantau dan mengendalikan proses, mengelola layanan dan unit systemd, membuat unit service sederhana, serta membaca log dengan journalctl.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Melihat, memantau, dan menghentikan proses dengan `ps`, `top`, `kill`, dan `systemctl`.
- Mengelola layanan: start, stop, restart, enable, disable, dan mask.
- Membuat unit service systemd sederhana.
- Membaca dan menyaring log dengan `journalctl` dan file di `/var/log`.

## Prasyarat

- Materi User, Group, dan Permission.
- Akses `root` atau `sudo` pada Debian Server.

## Penjelasan Konsep

**Proses** adalah program yang sedang berjalan, masing-masing punya **PID**. Proses pertama di sistem adalah `systemd` (PID 1), yang mengelola layanan (*service*) lewat **unit**.

| Jenis unit | Ekstensi | Fungsi |
|---|---|---|
| Service | `.service` | Layanan (ssh, nginx, bind9) |
| Timer | `.timer` | Penjadwalan alternatif cron |
| Mount | `.mount` | Titik mount filesystem |
| Target | `.target` | Kumpulan unit (setara runlevel) |

Dua status yang sering tertukar:

| Perintah | Arti |
|---|---|
| `start` / `stop` | Menjalankan / menghentikan **sekarang** |
| `enable` / `disable` | Aktif / tidak aktif otomatis saat **boot** |

Lokasi unit: bawaan paket di `/lib/systemd/system/`, buatan administrator di `/etc/systemd/system/`.

Log sistem dikumpulkan oleh **journald** dan dibaca dengan `journalctl`. Log juga bisa berupa file teks di `/var/log` (misalnya `auth.log`, `syslog`).

## Contoh Praktis

Server `srv1` menjalankan SSH dan Nginx. Setelah mengubah konfigurasi, layanan harus dimuat ulang tanpa memutus pengguna. Ada pula skrip `/usr/local/bin/cek-disk.sh` yang harus berjalan sebagai layanan dan otomatis hidup lagi saat boot.

## Perintah dan Konfigurasi

### 1. Melihat dan mengendalikan proses

```bash
ps aux
ps -ef | grep ssh
top
pgrep -a sshd
kill 1234
kill -9 1234
pkill -f contoh
uptime
free -h
```

| Perintah | Fungsi |
|---|---|
| `ps aux` | Semua proses beserta pemilik dan penggunaan sumber daya |
| `top` | Pantauan real-time (`q` keluar, `k` kill) |
| `kill PID` | Kirim sinyal `SIGTERM` (penghentian sopan) |
| `kill -9 PID` | `SIGKILL`, paksa hentikan (pilihan terakhir) |
| `free -h` | Pemakaian memori |

Proses latar belakang:

```bash
sleep 300 &
jobs
fg %1
```

### 2. Mengelola layanan dengan systemctl

```bash
systemctl status ssh --no-pager
systemctl start nginx
systemctl stop nginx
systemctl restart nginx
systemctl reload nginx
systemctl enable nginx
systemctl enable --now nginx
systemctl disable nginx
systemctl is-active nginx
systemctl is-enabled nginx
systemctl list-units --type=service --state=running
systemctl --failed
```

> [!TIP]
> Gunakan `reload` bila layanan mendukungnya agar koneksi aktif tidak terputus. Gunakan `restart` bila `reload` tidak cukup, misalnya setelah mengubah port.

### 3. Membuat unit service sendiri

Buat skrip:

```bash
nano /usr/local/bin/cek-disk.sh
chmod +x /usr/local/bin/cek-disk.sh
```

Isi skrip:

```text
#!/bin/bash
while true; do
  df -h / >> /var/log/cek-disk.log
  sleep 60
done
```

Buat unit di `/etc/systemd/system/cek-disk.service`:

```text
[Unit]
Description=Pencatat pemakaian disk
After=network.target

[Service]
Type=simple
ExecStart=/usr/local/bin/cek-disk.sh
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

Aktifkan:

```bash
systemctl daemon-reload
systemctl enable --now cek-disk.service
systemctl status cek-disk.service --no-pager
```

### 4. Membaca log dengan journalctl

```bash
journalctl -u ssh -n 30 --no-pager
journalctl -u ssh -f
journalctl -p err -b
journalctl --since "1 hour ago"
journalctl --since "2027-01-05 08:00" --until "2027-01-05 09:00"
journalctl -b -1
journalctl --disk-usage
```

| Opsi | Fungsi |
|---|---|
| `-u unit` | Log satu layanan |
| `-f` | Mengikuti log secara langsung |
| `-p err` | Hanya level error ke atas |
| `-b` | Log sejak boot saat ini (`-b -1` boot sebelumnya) |
| `--since` / `--until` | Rentang waktu |

Log file teks:

```bash
tail -f /var/log/auth.log
grep "Failed password" /var/log/auth.log
```

### 5. Target boot

```bash
systemctl get-default
systemctl list-dependencies multi-user.target
```

## Output yang Diharapkan

```text
$ systemctl status cek-disk.service --no-pager
* cek-disk.service - Pencatat pemakaian disk
     Loaded: loaded (/etc/systemd/system/cek-disk.service; enabled; preset: enabled)
     Active: active (running) since Sat 2027-01-02 09:12:41 WIB; 5s ago
   Main PID: 1421 (cek-disk.sh)
```

## Kesalahan Umum

- **Lupa `systemctl daemon-reload`:** Perubahan file unit tidak terbaca.
- **Skrip tidak executable:** Layanan gagal dengan `status=203/EXEC`.
- **Mengira `start` berarti aktif saat boot:** Perlu `enable`.
- **Terlalu cepat memakai `kill -9`:** Proses tidak sempat membersihkan resource.
- **Salah menyebut nama unit:** Cek dengan `systemctl list-units | grep nama`.

## Troubleshooting

Jika layanan gagal berjalan:

1. `systemctl status namalayanan --no-pager` dan baca baris `Active` serta log singkatnya.
2. `journalctl -xeu namalayanan` untuk detail error.
3. Uji sintaks konfigurasi bila tersedia (`nginx -t`, `named-checkconf`).
4. Cek port bentrok: `ss -tulpn | grep :80`.
5. Cek permission dan path pada `ExecStart`.

## Latihan Praktik

1. Hentikan dan nonaktifkan layanan `ssh`, buktikan statusnya, lalu aktifkan kembali (lakukan dari konsol VM, bukan dari sesi SSH).
2. Buat service `cek-disk` seperti contoh dan pastikan hidup otomatis setelah reboot.
3. Temukan 10 baris terakhir percobaan login gagal dari `journalctl` atau `auth.log`.
4. Jalankan `sleep 600 &`, cari PID-nya, lalu hentikan.

## Checklist Pengetahuan

- [ ] Saya dapat melihat dan menghentikan proses dengan benar
- [ ] Saya paham perbedaan `start`, `enable`, `reload`, dan `restart`
- [ ] Saya dapat membuat unit service sederhana
- [ ] Saya dapat menyaring log dengan `journalctl`
