---
title: SSH Hardening, Strategi Backup, dan Prosedur Recovery
month: 2027-03
order: 2
difficulty: Menengah
duration: 70 menit
prerequisites: Layanan SSH, user/group/permission, cron, dan firewall nftables
summary: Mengamankan SSH (autentikasi kunci, pembatasan user, parameter sshd), membuat backup terjadwal dengan tar dan rsync, memverifikasi hasil restore, serta memulihkan server dari kesalahan konfigurasi dan lupa password root.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menerapkan hardening SSH: login berbasis kunci, menonaktifkan login root, dan membatasi user.
- Membuat backup penuh dan inkremental dengan `tar` dan `rsync`, lalu menjadwalkannya dengan cron.
- Memverifikasi backup dengan melakukan restore ke lokasi uji.
- Memulihkan server dari kesalahan `sshd_config`, kesalahan `/etc/fstab`, dan lupa password root.

## Prasyarat

- Materi Instalasi dan IP Statis Debian serta layanan SSH.
- Materi Cron dan Bash Scripting.
- Materi Firewall nftables.
- Akses konsol VM dan snapshot VM sudah diambil.

## Penjelasan Konsep

SSH adalah pintu masuk administrasi server sehingga menjadi target utama serangan tebak password. Hardening mengurangi permukaan serangan dengan tiga prinsip:

| Prinsip | Penerapan |
|---|---|
| Autentikasi kuat | Login memakai kunci publik, password dinonaktifkan |
| Hak akses minimal | Root tidak boleh login langsung, hanya user tertentu yang diizinkan |
| Pembatasan percobaan | Batas percobaan login dan waktu tunggu sesi |

**Backup** melindungi dari kerusakan disk, kesalahan konfigurasi, dan penghapusan tidak sengaja. Backup yang belum pernah diuji restore belum dapat dianggap valid.

| Jenis | Cara kerja | Kelebihan | Kekurangan |
|---|---|---|---|
| Penuh | Menyalin seluruh data terpilih | Restore sederhana | Besar dan lama |
| Inkremental | Menyalin hanya perubahan sejak backup terakhir | Cepat dan hemat ruang | Restore butuh rantai backup |
| Sinkronisasi (`rsync`) | Menyamakan folder tujuan dengan sumber | Efisien untuk salinan berkala | Tanpa riwayat versi bila tidak diatur |

Prinsip 3-2-1: tiga salinan data, dua media berbeda, satu salinan di lokasi lain.

> [!WARNING]
> Jangan menutup sesi SSH yang sedang aktif sebelum Anda berhasil login dari sesi SSH kedua memakai konfigurasi baru. Kesalahan pada `sshd_config` dapat mengunci Anda dari server.

## Contoh Praktis

Server `srv1` (`192.168.30.10`) harus memenuhi kebijakan:

```topology
title: SSH Hardening & Strategi Backup Server
subtitle: Administrasi jarak jauh berbasis SSH Key dan pengarsipan konfigurasi rutin
node admin [pc] "Admin PC" ip: SSH Key Auth @ 0,0
node srv [linux] "srv1" ip: 192.168.30.10 @ 1,0
node bk [server] "Arsip Backup" ip: /backup atau remote @ 2,0
link admin -. srv "SSH Hardened"
link srv -- bk "Backup Terjadwal"
note: Uji login menggunakan akun non-root dan SSH Key pada sesi terminal kedua sebelum menutup sesi pertama.
```

- User `peserta` login ke SSH memakai kunci, tanpa password.
- User `root` tidak boleh login lewat SSH.
- Hanya user `peserta` dan `admin` yang boleh login.
- Direktori `/etc`, `/var/www`, dan `/home` dibackup setiap hari pukul 01.00 ke `/backup`.
- Backup lama lebih dari 7 hari dihapus otomatis.

## Perintah dan Konfigurasi

### 1. Membuat dan memasang kunci SSH

Di client:

```bash
ssh-keygen -t ed25519 -C "peserta@client"
ssh-copy-id peserta@192.168.30.10
ssh peserta@192.168.30.10
```

Pastikan login dengan kunci berhasil sebelum menonaktifkan password.

### 2. Hardening sshd

Debian modern membaca file tambahan di `/etc/ssh/sshd_config.d/`. Buat `/etc/ssh/sshd_config.d/10-hardening.conf`:

```text
PermitRootLogin no
PasswordAuthentication no
PubkeyAuthentication yes
PermitEmptyPasswords no
AllowUsers peserta admin
MaxAuthTries 3
LoginGraceTime 30
ClientAliveInterval 300
ClientAliveCountMax 2
X11Forwarding no
```

Periksa sintaks sebelum diterapkan:

```bash
sshd -t
systemctl reload ssh
sshd -T | grep -Ei 'permitrootlogin|passwordauthentication|allowusers'
```

> [!TIP]
> Perintah `sshd -T` menampilkan konfigurasi yang benar-benar aktif. Gunakan untuk membuktikan bahwa nilai Anda diterapkan, karena file bawaan dapat menimpa nilai lain.

Uji dari sesi baru:

```bash
ssh root@192.168.30.10
ssh -o PubkeyAuthentication=no peserta@192.168.30.10
ssh peserta@192.168.30.10
```

Dua percobaan pertama harus ditolak, yang ketiga berhasil.

### 3. Mengganti port SSH (opsional)

Jika soal meminta, tambahkan `Port 2222` pada file hardening, izinkan port itu di nftables, lalu reload:

```bash
nft add rule inet filter input tcp dport 2222 accept
systemctl reload ssh
ss -tlnp | grep sshd
```

Ingat menyimpan aturan nftables ke `/etc/nftables.conf` agar permanen.

### 4. Backup penuh dengan tar

```bash
mkdir -p /backup
tar -czpf /backup/srv1-$(date +%F).tar.gz /etc /var/www /home
ls -lh /backup
tar -tzf /backup/srv1-$(date +%F).tar.gz | head
```

Opsi `-p` menjaga permission dan kepemilikan file.

### 5. Backup sinkronisasi dengan rsync

```bash
apt install -y rsync
rsync -aH --delete /var/www/ /backup/www/
rsync -aH -e ssh /etc/ peserta@192.168.30.20:/backup/srv1-etc/
```

Tanda `/` di akhir sumber berarti isi folder disalin, bukan folder itu sendiri. Opsi `--delete` ikut menghapus file di tujuan yang sudah tidak ada di sumber, jadi gunakan dengan hati-hati.

### 6. Skrip backup dan penjadwalan

Buat `/usr/local/bin/backup-harian.sh`:

```bash
#!/bin/bash
set -euo pipefail

TUJUAN="/backup"
TANGGAL="$(date +%F)"
BERKAS="${TUJUAN}/srv1-${TANGGAL}.tar.gz"

mkdir -p "${TUJUAN}"
tar -czpf "${BERKAS}" /etc /var/www /home
find "${TUJUAN}" -name 'srv1-*.tar.gz' -mtime +7 -delete
logger -t backup-harian "Backup selesai: ${BERKAS}"
```

Aktifkan dan jadwalkan:

```bash
chmod 750 /usr/local/bin/backup-harian.sh
crontab -e
```

Tambahkan baris:

```text
0 1 * * * /usr/local/bin/backup-harian.sh
```

Uji skrip secara manual, lalu baca log:

```bash
/usr/local/bin/backup-harian.sh
journalctl -t backup-harian --no-pager | tail
```

### 7. Menguji restore

```bash
mkdir -p /tmp/uji-restore
tar -xzpf /backup/srv1-$(date +%F).tar.gz -C /tmp/uji-restore
diff -r /etc /tmp/uji-restore/etc | head
```

Untuk memulihkan satu berkas saja:

```bash
tar -xzpf /backup/srv1-$(date +%F).tar.gz -C / etc/hosts
```

### 8. Recovery: kesalahan sshd_config

Jika SSH tidak dapat dipakai setelah mengubah konfigurasi:

1. Masuk lewat konsol VM.
2. Jalankan `sshd -t` untuk melihat baris yang salah.
3. Perbaiki atau pindahkan file bermasalah: `mv /etc/ssh/sshd_config.d/10-hardening.conf /root/`.
4. `systemctl restart ssh`, lalu uji dari sesi SSH baru.

### 9. Recovery: kesalahan /etc/fstab

Jika server berhenti di *emergency mode* karena entri `fstab` salah:

```bash
mount -o remount,rw /
nano /etc/fstab
mount -a
systemctl daemon-reload
reboot
```

Berikan `#` di depan baris yang salah, atau tambahkan opsi `nofail` pada disk non-kritis.

### 10. Recovery: lupa password root

Pada layar GRUB, tekan `e` pada entri Debian, cari baris yang diawali `linux`, tambahkan di akhir baris:

```text
init=/bin/bash
```

Tekan `Ctrl+X` untuk boot, lalu:

```bash
mount -o remount,rw /
passwd root
sync
exec /sbin/init
```

Catatan: perubahan di GRUB bersifat sementara untuk satu kali boot. Jika sistem memakai SELinux atau AppArmor yang ketat, ikuti prosedur tambahan sesuai kebijakan.

> [!NOTE]
> Prosedur ini hanya untuk server milik sendiri atau lingkungan latihan. Pada server produksi, akses konsol dan GRUB sebaiknya dilindungi password.

## Output yang Diharapkan

```text
$ sshd -T | grep -Ei 'permitrootlogin|passwordauthentication|allowusers'
permitrootlogin no
passwordauthentication no
allowusers peserta admin
```

```text
$ ssh root@192.168.30.10
root@192.168.30.10: Permission denied (publickey).
```

```text
$ ls -lh /backup
-rw-r--r-- 1 root root 38M Mar  5 01:00 srv1-2027-03-05.tar.gz
```

```text
$ diff -r /etc /tmp/uji-restore/etc
(tidak ada keluaran selain berkas yang memang berubah setelah backup)
```

## Kesalahan Umum

- **Menonaktifkan password sebelum kunci berfungsi:** Server tidak dapat dimasuki lewat SSH.
- **Menutup sesi lama sebelum menguji sesi baru:** Terkunci ketika konfigurasi salah.
- **Lupa membuka port baru di firewall setelah mengganti port SSH:** Koneksi ditolak.
- **Permission `~/.ssh` salah:** `~/.ssh` harus `700` dan `authorized_keys` harus `600`, atau kunci diabaikan.
- **`AllowUsers` tidak mencantumkan user yang dipakai:** Login ditolak walaupun kunci benar.
- **Backup tidak pernah diuji restore:** Gagal saat dibutuhkan.
- **Backup disimpan di disk yang sama dengan data:** Hilang bersama data saat disk rusak.
- **`--delete` pada rsync dengan sumber atau tujuan salah:** Data penting ikut terhapus.
- **Path di cron tidak absolut:** Skrip gagal karena `PATH` cron terbatas.

## Troubleshooting

Jika SSH tidak dapat login setelah hardening:

1. Dari konsol, `systemctl status ssh` dan `sshd -t`.
2. `journalctl -u ssh --no-pager | tail -30` untuk melihat alasan penolakan.
3. `ls -ld ~/.ssh` dan `ls -l ~/.ssh/authorized_keys` untuk memeriksa permission.
4. Di client, `ssh -v peserta@192.168.30.10` untuk melihat tahap autentikasi yang gagal.
5. Periksa `AllowUsers` dan firewall dengan `nft list ruleset`.

Jika backup tidak berjalan:

1. `crontab -l` dan pastikan jadwalnya benar.
2. `journalctl -t backup-harian` dan `journalctl -u cron`.
3. Jalankan skrip manual untuk melihat pesan kesalahan.
4. Pastikan `/backup` punya ruang kosong dengan `df -h`.

## Latihan Praktik

1. Buat kunci SSH, pasang di server, lalu nonaktifkan login password dan login root. Buktikan keduanya ditolak.
2. Batasi login hanya untuk `peserta` dan `admin`, lalu buktikan user lain ditolak.
3. Buat skrip backup harian dengan retensi 7 hari dan jadwalkan lewat cron.
4. Hapus satu berkas konfigurasi, lalu pulihkan dari backup dan buktikan isinya sama.
5. Simulasikan kesalahan pada `sshd_config`, lalu pulihkan lewat konsol.

## Checklist Pengetahuan

- [ ] Saya dapat mengamankan SSH dengan kunci, pembatasan user, dan parameter sshd
- [ ] Saya dapat membuktikan konfigurasi aktif dengan `sshd -T`
- [ ] Saya dapat membuat backup dengan tar dan rsync serta menjadwalkannya
- [ ] Saya dapat menguji restore dan memverifikasi isinya
- [ ] Saya dapat memulihkan server dari kesalahan sshd, fstab, dan lupa password root
