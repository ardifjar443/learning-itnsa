---
title: Troubleshooting Server Linux Secara Terstruktur dan Berbatas Waktu
month: 2027-04
order: 2
difficulty: Lanjutan
duration: 90 menit
prerequisites: Seluruh layanan Linux Desember sampai Maret, systemd dan journalctl, serta integrasi layanan
summary: Metode diagnosis berlapis untuk server Debian (jaringan, layanan, konfigurasi, izin, disk, boot), katalog gejala dan penyebab umum pada DNS, DHCP, web, Samba, SSH, firewall, dan storage, serta strategi membagi waktu saat soal troubleshooting berbatas waktu.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menerapkan alur diagnosis berlapis: gejala, lokalisasi, penyebab, perbaikan, verifikasi.
- Memilih alat diagnosis yang tepat untuk setiap lapisan masalah.
- Mengenali gejala dan penyebab umum pada layanan inti Linux.
- Membagi waktu pada soal troubleshooting yang berbatas waktu.
- Mendokumentasikan temuan dan perbaikan secara singkat.

## Prasyarat

- Materi Proses, systemd, dan journalctl.
- Seluruh materi layanan: DNS, DHCP, Web, HTTPS, nftables, Samba, SSH.
- Materi Integrasi Layanan Server dan Otomasi dengan Bash.

## Penjelasan Konsep

Pada soal troubleshooting, server diberi sejumlah kerusakan yang sengaja ditanam. Peserta harus menemukan dan memperbaikinya dalam waktu terbatas. Kunci keberhasilan adalah **metode**, bukan menebak.

### Alur diagnosis

| Langkah | Pertanyaan | Contoh tindakan |
|---|---|---|
| 1. Gejala | Apa yang tidak berfungsi, dari sudut pandang siapa? | Ulangi masalah dari client, catat pesan galat |
| 2. Lokalisasi | Di lapisan mana masalahnya? | Uji dari bawah ke atas: link, IP, rute, port, layanan, aplikasi |
| 3. Penyebab | Apa yang berubah atau salah? | Baca log, bandingkan dengan konfigurasi yang benar |
| 4. Perbaikan | Perubahan terkecil apa yang memperbaikinya? | Ubah satu hal, jangan banyak sekaligus |
| 5. Verifikasi | Apakah gejala hilang dan tidak ada efek samping? | Uji ulang dari client, lalu `reboot` bila perlu |

### Pemeriksaan berlapis dari bawah ke atas

| Lapisan | Pertanyaan | Alat |
|---|---|---|
| Fisik dan link | Interface aktif? | `ip -br link`, `ethtool` |
| Alamat dan rute | IP, gateway, dan DNS benar? | `ip -br addr`, `ip route`, `cat /etc/resolv.conf` |
| Konektivitas | Host dapat dijangkau? | `ping`, `traceroute` |
| Port dan firewall | Layanan mendengarkan? Port terbuka? | `ss -tulpn`, `nft list ruleset` |
| Layanan | Proses berjalan tanpa galat? | `systemctl status`, `journalctl -u` |
| Konfigurasi | Sintaks dan isi benar? | `named-checkconf`, `apachectl configtest`, `testparm`, `sshd -t` |
| Izin dan kepemilikan | User layanan boleh membaca? | `ls -l`, `namei -l`, `id` |
| Sumber daya | Disk, inode, atau memori habis? | `df -h`, `df -i`, `free -h` |

> [!TIP]
> Mulailah dengan pertanyaan murah: apakah layanan berjalan, apakah mendengarkan di port yang benar, dan apa kata log. Sebagian besar kerusakan terlihat dalam tiga pemeriksaan itu.

### Disiplin waktu

- Batasi waktu per kerusakan. Bila belum ada kemajuan, tandai lalu lanjut ke yang lain.
- Kerjakan temuan yang mudah lebih dulu untuk mengamankan poin.
- Sisakan waktu terakhir untuk reboot dan verifikasi akhir.
- Ubah **satu hal pada satu waktu** agar penyebab perbaikan jelas.
- Salin berkas sebelum mengubahnya (`cp berkas berkas.bak`).

## Contoh Praktis

Server `srv1` dilaporkan bermasalah: situs `www.lks.local` tidak dapat dibuka dari client. Pemeriksaan berlapis:

1. Dari client: `ping 192.168.30.10` berhasil, `dig @192.168.30.10 www.lks.local` kosong.
2. Masalah ada pada **DNS**, bukan jaringan.
3. Di server: `systemctl status named` menunjukkan `failed`.
4. `journalctl -u named | tail` menyebut kesalahan sintaks pada berkas zona.
5. `named-checkzone lks.local /etc/bind/db.lks.local` menunjuk baris yang salah.
6. Perbaiki baris tersebut, naikkan serial, `systemctl restart named`.
7. Verifikasi dari client: `dig` mengembalikan alamat dan situs terbuka.

## Perintah dan Konfigurasi

### 1. Alat diagnosis umum

```bash
ip -br addr
ip route
cat /etc/resolv.conf
ss -tulpn
systemctl --failed
systemctl status <layanan> --no-pager
journalctl -u <layanan> --no-pager | tail -30
journalctl -p err -b --no-pager | tail -30
df -h
df -i
free -h
last -n 10
```

### 2. Validasi konfigurasi per layanan

```bash
named-checkconf
named-checkzone lks.local /etc/bind/db.lks.local
apachectl configtest
testparm
sshd -t
nft -c -f /etc/nftables.conf
dhcpd -t -cf /etc/dhcp/dhcpd.conf
```

### 3. Katalog gejala dan penyebab umum

| Gejala | Penyebab yang sering ditanam | Pemeriksaan |
|---|---|---|
| Tidak ada akses jaringan | IP, mask, atau gateway salah; interface `down` | `ip -br addr`, `ip route`, `/etc/network/interfaces` |
| Nama tidak terselesaikan | `resolv.conf` salah; `named` mati; zona salah atau serial tidak naik | `dig`, `named-checkzone`, `systemctl status named` |
| DNS hanya gagal dari client lain | `allow-query` terlalu ketat; firewall memblokir port 53 | `named.conf.options`, `nft list ruleset` |
| Client tidak mendapat IP | Layanan DHCP mati; interface salah; rentang atau subnet tidak cocok | `dhcpd -t`, `journalctl -u isc-dhcp-server`, `ss -ulpn` |
| Situs tidak terbuka | Apache mati; `a2ensite` belum dijalankan; port salah; DocumentRoot salah | `apachectl configtest`, `apache2ctl -S`, `ss -tlnp` |
| Halaman `403 Forbidden` | Izin direktori atau kepemilikan salah | `namei -l /var/www/situs/index.html` |
| Halaman `404` atau halaman default | `ServerName` atau virtual host salah | `apache2ctl -S`, header `Host` |
| Peringatan sertifikat | Nama tidak cocok; kedaluwarsa; CA tidak dipercaya | `openssl x509 -in cert.pem -noout -subject -dates` |
| Share Samba ditolak | Akun Samba belum dibuat; `valid users` salah; izin direktori salah | `pdbedit -L`, `testparm`, `ls -ld` |
| SSH ditolak | `AllowUsers`; izin `~/.ssh`; password dimatikan sebelum kunci terpasang | `sshd -T`, `journalctl -u ssh` |
| Semua koneksi masuk gagal | Policy drop tanpa aturan layanan; urutan aturan salah | `nft list ruleset` |
| Boot berhenti di emergency mode | Entri `fstab` salah | `journalctl -xb`, `mount -a` |
| Disk penuh walau data sedikit | Inode habis; berkas log membesar | `df -i`, `du -xh / --max-depth=2 \| sort -h` |
| Tugas terjadwal tidak berjalan | Jalur tidak absolut; skrip tidak dapat dieksekusi; cron mati | `crontab -l`, `journalctl -u cron`, `ls -l` skrip |
| Layanan gagal setelah reboot | Layanan tidak di-`enable`; ketergantungan belum siap | `systemctl is-enabled`, `systemctl status` |

### 4. Menelusuri izin sepanjang jalur

```bash
namei -l /var/www/lks/www/index.html
sudo -u www-data cat /var/www/lks/www/index.html
```

Perintah `namei -l` menampilkan izin setiap komponen jalur. Satu direktori induk yang tidak dapat dilewati sudah cukup untuk membuat akses gagal.

### 5. Menemukan perubahan terbaru

```bash
find /etc -type f -mmin -60
find /etc -type f -newer /etc/hostname
ls -lt /etc/bind /etc/apache2/sites-available | head
diff berkas.bak berkas
```

Berkas yang baru berubah sering kali adalah lokasi kerusakan yang ditanam.

### 6. Catatan temuan

Buat catatan singkat per kerusakan:

```text
[1] Gejala   : www.lks.local tidak terselesaikan dari client
    Penyebab : titik koma hilang pada zona lks.local (baris 12)
    Perbaikan: perbaiki baris, naikkan serial, restart named
    Verifikasi: dig www.lks.local mengembalikan 192.168.30.10
```

## Output yang Diharapkan

```text
$ named-checkzone lks.local /etc/bind/db.lks.local
db.lks.local:12: unexpected end of input
zone lks.local/IN: loading from master file /etc/bind/db.lks.local failed: unexpected end of input
```

Setelah diperbaiki:

```text
$ named-checkzone lks.local /etc/bind/db.lks.local
zone lks.local/IN: loaded serial 2027040101
OK
```

```text
$ systemctl --failed
0 loaded units listed.
```

## Kesalahan Umum

- **Menebak lalu mengubah banyak hal sekaligus:** Penyebab sebenarnya tidak diketahui dan muncul masalah baru.
- **Tidak mengulang gejala dari sudut pandang client:** Perbaikan dilakukan pada layanan yang sebenarnya sehat.
- **Tidak membaca log:** Pesan galat sudah menunjuk penyebabnya.
- **Lupa menaikkan serial zona:** Perubahan DNS tidak tersebar.
- **Lupa `systemctl restart` atau `reload`:** Perbaikan tidak aktif.
- **Berlama-lama pada satu kerusakan:** Waktu untuk kerusakan lain habis.
- **Tidak melakukan reboot dan verifikasi akhir:** Perbaikan sementara hilang setelah restart.
- **Memperbaiki gejala, bukan penyebab:** Masalah kembali muncul.

## Troubleshooting

Jika tidak menemukan penyebab setelah beberapa pemeriksaan:

1. Kembali ke lapisan paling bawah dan ulangi pemeriksaan satu per satu.
2. Bandingkan dengan host atau layanan serupa yang berfungsi.
3. Cari berkas yang berubah belakangan dengan `find -mmin` atau `ls -lt`.
4. Baca log dari waktu gejala pertama muncul dengan `journalctl --since`.
5. Pulihkan dari cadangan `.bak` atau snapshot bila perubahan tidak jelas.
6. Tandai kerusakan tersebut dan lanjutkan ke kerusakan lain.

## Latihan Praktik

1. Minta rekan merusak satu layanan secara sengaja (tanpa memberi tahu), lalu temukan dan perbaiki dengan alur diagnosis.
2. Buat lima kerusakan berbeda pada satu server dan kerjakan dengan batas waktu 40 menit.
3. Untuk setiap kerusakan, tulis catatan temuan dengan gejala, penyebab, perbaikan, dan verifikasi.
4. Pulihkan server yang berhenti pada emergency mode akibat `fstab` yang salah.
5. Bandingkan waktu pengerjaan Anda sebelum dan sesudah memakai alur terstruktur.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan alur diagnosis lima langkah
- [ ] Saya dapat memeriksa masalah dari lapisan bawah ke atas dengan alat yang tepat
- [ ] Saya dapat memvalidasi konfigurasi setiap layanan inti sebelum memuat ulang
- [ ] Saya dapat mengenali gejala dan penyebab umum pada layanan Linux
- [ ] Saya dapat membagi waktu dan mendokumentasikan temuan pada soal berbatas waktu
