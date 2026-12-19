---
title: Penjadwalan Cron dan Dasar Bash Scripting
month: 2027-01
order: 4
difficulty: Menengah
duration: 55 menit
prerequisites: Perintah CLI dasar, permission Linux, manajemen storage dan mount
summary: Menulis skrip Bash (variabel, kondisi, perulangan, fungsi), membuat skrip backup sederhana, dan menjadwalkannya dengan cron serta timer systemd.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menulis skrip Bash dengan variabel, argumen, kondisi, perulangan, dan fungsi.
- Membuat skrip backup yang memberi nama file berdasarkan tanggal dan menghapus backup lama.
- Menjadwalkan skrip dengan `crontab` dan memahami format lima kolom waktu.
- Memverifikasi hasil eksekusi terjadwal lewat log.

## Prasyarat

- Materi User, Group, dan Permission serta Storage dan fstab.
- Direktori `/data` sudah ter-mount (dari materi sebelumnya) untuk contoh backup.

## Penjelasan Konsep

**Bash script** adalah file teks berisi perintah shell yang dijalankan berurutan. Baris pertama `#!/bin/bash` (*shebang*) menentukan interpreter, dan file harus executable (`chmod +x`).

**Cron** adalah penjadwal tugas berulang. Setiap baris crontab memiliki lima kolom waktu lalu perintah:

```text
menit  jam  tanggal  bulan  hari-minggu  perintah
0-59   0-23  1-31    1-12   0-7
```

| Ekspresi | Arti |
|---|---|
| `*/5 * * * *` | Setiap 5 menit |
| `0 2 * * *` | Setiap hari pukul 02:00 |
| `30 1 * * 0` | Setiap Minggu pukul 01:30 |
| `0 8 1 * *` | Tanggal 1 tiap bulan pukul 08:00 |
| `@reboot` | Sekali saat boot |

Lokasi konfigurasi cron:

| Lokasi | Keterangan |
|---|---|
| `crontab -e` | Crontab milik user aktif |
| `/etc/crontab` | Crontab sistem (ada kolom user) |
| `/etc/cron.d/` | File cron tambahan dari paket atau admin |
| `/etc/cron.daily/` dan sejenisnya | Skrip harian, mingguan, bulanan |

## Contoh Praktis

Server `srv1` harus membackup `/etc` dan `/var/www` ke `/data/backup` setiap hari pukul 02:00, dengan nama file memuat tanggal, dan menyimpan hanya 7 hari terakhir. Hasil dicatat di `/var/log/backup.log`.

## Perintah dan Konfigurasi

### 1. Dasar Bash

```bash
#!/bin/bash
NAMA="peserta"
echo "Halo $NAMA"
echo "Tanggal: $(date +%F)"
echo "Argumen pertama: $1, jumlah argumen: $#"
```

| Elemen | Contoh | Fungsi |
|---|---|---|
| Variabel | `X=5`, `echo "$X"` | Menyimpan nilai (tanpa spasi di sekitar `=`) |
| Substitusi perintah | `$(date +%F)` | Memakai keluaran perintah |
| Argumen | `$1`, `$2`, `$#`, `$@` | Parameter yang diberikan saat menjalankan |
| Kode keluar | `$?` | 0 berarti sukses |

### 2. Kondisi, perulangan, dan fungsi

```bash
#!/bin/bash
if [ -d /data ]; then
  echo "Direktori /data ada"
elif [ -f /data ]; then
  echo "/data adalah file"
else
  echo "Tidak ditemukan"
fi

for svc in ssh cron; do
  if systemctl is-active --quiet "$svc"; then
    echo "$svc aktif"
  else
    echo "$svc TIDAK aktif"
  fi
done

cek_disk() {
  df -h / | tail -n 1
}
cek_disk
```

| Uji | Arti |
|---|---|
| `-f file` | File biasa ada |
| `-d dir` | Direktori ada |
| `-z "$X"` | String kosong |
| `$A -eq $B` | Angka sama |
| `"$A" = "$B"` | String sama |

> [!TIP]
> Selalu beri tanda kutip pada variabel (`"$X"`) agar spasi atau nilai kosong tidak merusak perintah.

### 3. Skrip backup

Buat `/usr/local/bin/backup.sh`:

```bash
#!/bin/bash
set -u
TUJUAN="/data/backup"
TANGGAL="$(date +%F)"
BERKAS="$TUJUAN/backup-$TANGGAL.tar.gz"
LOG="/var/log/backup.log"

mkdir -p "$TUJUAN"

if tar -czf "$BERKAS" /etc /var/www 2>/dev/null; then
  echo "$(date '+%F %T') OK $BERKAS" >> "$LOG"
else
  echo "$(date '+%F %T') GAGAL membuat $BERKAS" >> "$LOG"
  exit 1
fi

find "$TUJUAN" -name 'backup-*.tar.gz' -mtime +7 -delete
```

Buat executable dan uji manual:

```bash
chmod +x /usr/local/bin/backup.sh
/usr/local/bin/backup.sh
echo $?
ls -lh /data/backup
tail -n 3 /var/log/backup.log
```

### 4. Menjadwalkan dengan cron

```bash
crontab -e
crontab -l
```

Isi crontab root:

```text
0 2 * * * /usr/local/bin/backup.sh
*/10 * * * * /usr/bin/date >> /tmp/uji-cron.log
```

Pakai **path absolut** untuk perintah, karena cron memiliki `PATH` yang terbatas.

Untuk menjalankan skrip tiap jam tanpa mengedit crontab, salin ke `/etc/cron.hourly/` (tanpa ekstensi `.sh`, executable).

Pantau eksekusi cron:

```bash
systemctl status cron --no-pager
journalctl -u cron -n 20 --no-pager
grep CRON /var/log/syslog | tail
```

### 5. Alternatif: timer systemd

File `/etc/systemd/system/backup.service`:

```text
[Unit]
Description=Backup harian

[Service]
Type=oneshot
ExecStart=/usr/local/bin/backup.sh
```

File `/etc/systemd/system/backup.timer`:

```text
[Unit]
Description=Jadwal backup harian

[Timer]
OnCalendar=*-*-* 02:00:00
Persistent=true

[Install]
WantedBy=timers.target
```

Aktifkan:

```bash
systemctl daemon-reload
systemctl enable --now backup.timer
systemctl list-timers --no-pager
```

### 6. Menjalankan tugas sekali (at)

```bash
apt install -y at
echo "/usr/local/bin/backup.sh" | at now + 5 minutes
atq
```

## Output yang Diharapkan

```text
$ ls -lh /data/backup
-rw-r--r-- 1 root root 2.1M Jan  5 02:00 backup-2027-01-05.tar.gz

$ tail -n 2 /var/log/backup.log
2027-01-05 02:00:03 OK /data/backup/backup-2027-01-05.tar.gz
```

```text
$ crontab -l
0 2 * * * /usr/local/bin/backup.sh
```

## Kesalahan Umum

- **Skrip tidak executable atau tanpa shebang:** Cron gagal dengan `Permission denied` atau salah interpreter.
- **Memakai perintah tanpa path absolut di cron:** Perintah tidak ditemukan karena `PATH` cron minim.
- **Spasi di sekitar `=` pada variabel:** `X = 5` dianggap perintah `X`.
- **Karakter `%` di crontab tanpa escape:** `%` berarti baris baru, tulis `\%`.
- **Lupa baris baru di akhir crontab:** Baris terakhir tidak dijalankan.
- **Tidak menguji skrip manual lebih dulu:** Kesalahan baru terlihat besok pagi.
- **Waktu server salah:** Cek `timedatectl`.

## Troubleshooting

Jika tugas cron tidak berjalan:

1. `systemctl status cron` harus `active (running)`.
2. `crontab -l` untuk memastikan entri tersimpan pada user yang benar.
3. Jalankan skrip manual dengan `bash -x /usr/local/bin/backup.sh` untuk melihat langkahnya.
4. Cek `journalctl -u cron` atau `/var/log/syslog` untuk jejak eksekusi.
5. Arahkan keluaran ke file log: `... >> /var/log/tugas.log 2>&1`.
6. Periksa `timedatectl` agar zona waktu sesuai (misalnya `Asia/Jakarta`).

## Latihan Praktik

1. Buat skrip yang menampilkan status layanan `ssh`, `cron`, dan `nginx` (aktif atau tidak) memakai perulangan `for`.
2. Buat skrip backup `/etc` ke `/data/backup` dengan nama berisi tanggal, lalu hapus file yang lebih tua dari 7 hari.
3. Jadwalkan skrip tersebut pukul 02:00 setiap hari dan buktikan dengan log. Untuk pengujian, ubah sementara jadwal menjadi tiap 2 menit.
4. Ubah penjadwalan nomor 3 menjadi timer systemd dan tampilkan dengan `systemctl list-timers`.

## Checklist Pengetahuan

- [ ] Saya dapat menulis skrip Bash dengan kondisi, perulangan, dan fungsi
- [ ] Saya dapat membaca dan menulis ekspresi waktu cron lima kolom
- [ ] Saya dapat membuat skrip backup dengan rotasi sederhana
- [ ] Saya dapat memverifikasi eksekusi terjadwal lewat log
