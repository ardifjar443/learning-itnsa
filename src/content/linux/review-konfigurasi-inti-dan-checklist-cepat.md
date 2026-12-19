---
title: Review Konfigurasi Inti Linux dan Checklist Verifikasi Cepat
month: 2027-05
order: 1
difficulty: Lanjutan
duration: 60 menit
prerequisites: Seluruh materi Linux Desember sampai April
summary: Peta cepat lokasi berkas konfigurasi inti Debian (jaringan, DNS, DHCP, web, Samba, SSH, nftables, cron, fstab), perintah validasi dan verifikasi per layanan, daftar kesalahan paling sering saat lomba, dan checklist akhir sebelum waktu habis.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menyebutkan lokasi berkas konfigurasi inti setiap layanan tanpa mencari.
- Memvalidasi konfigurasi sebelum memuat ulang layanan.
- Menjalankan verifikasi cepat untuk membuktikan setiap layanan berfungsi.
- Mengenali kesalahan yang paling sering menghilangkan poin dan menghindarinya.

## Prasyarat

- Seluruh materi Linux Desember sampai April, termasuk Integrasi Layanan dan Troubleshooting Server.

## Penjelasan Konsep

Pada tahap akhir, kecepatan ditentukan oleh seberapa hafal peserta terhadap lokasi berkas dan perintah validasi. Waktu yang terbuang untuk mencari berkas sering lebih besar daripada waktu mengonfigurasi.

Prinsip kerja cepat:

- Hafalkan peta berkas, bukan isi berkas. Isi dapat dilihat dari contoh bawaan.
- **Validasi sebelum restart**, lalu **verifikasi sesudah restart**.
- Setiap layanan selesai harus langsung dibuktikan dari sisi client.
- Layanan harus `enable`, bukan hanya `start`, agar bertahan setelah reboot.

## Contoh Praktis

Soal meminta DNS, web HTTPS, Samba, firewall, dan backup pada satu server dalam satu sesi. Peserta yang hafal peta berkas langsung membuka berkas yang tepat, memvalidasi, memuat ulang, lalu memverifikasi dari client sebelum berpindah ke layanan berikutnya.

## Perintah dan Konfigurasi

### 1. Peta berkas konfigurasi inti

| Area | Berkas atau direktori | Validasi | Layanan |
|---|---|---|---|
| Hostname | `/etc/hostname`, `/etc/hosts` | `hostnamectl` | - |
| IP statis | `/etc/network/interfaces` | `ip -br addr` | `networking` |
| DNS client | `/etc/resolv.conf` | `dig`, `getent hosts` | - |
| DNS server | `/etc/bind/named.conf.options`, `named.conf.local`, berkas zona | `named-checkconf`, `named-checkzone` | `named` |
| DHCP server | `/etc/dhcp/dhcpd.conf`, `/etc/default/isc-dhcp-server` | `dhcpd -t -cf /etc/dhcp/dhcpd.conf` | `isc-dhcp-server` |
| Apache | `/etc/apache2/sites-available/`, `sites-enabled/` | `apachectl configtest` | `apache2` |
| Nginx | `/etc/nginx/sites-available/` | `nginx -t` | `nginx` |
| Sertifikat | `/etc/ssl/` (lokasi yang dipilih sendiri) | `openssl x509 -noout -subject -dates` | - |
| Samba | `/etc/samba/smb.conf` | `testparm` | `smbd` |
| SSH | `/etc/ssh/sshd_config`, `sshd_config.d/` | `sshd -t`, `sshd -T` | `ssh` |
| Firewall | `/etc/nftables.conf` | `nft -c -f /etc/nftables.conf` | `nftables` |
| OpenVPN | `/etc/openvpn/server/` | `journalctl -u openvpn-server@server` | `openvpn-server@server` |
| Disk dan mount | `/etc/fstab` | `mount -a`, `findmnt --verify` | - |
| Penjadwalan | `crontab -e`, `/etc/cron.d/` | `crontab -l` | `cron` |
| User dan grup | `/etc/passwd`, `/etc/group` | `id <user>` | - |

> [!TIP]
> Nama unit layanan dapat berbeda antar paket. Jika ragu, jalankan `systemctl list-unit-files | grep -i <kata>`.

### 2. Pola validasi, muat ulang, verifikasi

```bash
named-checkconf && named-checkzone lks.local /etc/bind/db.lks.local
systemctl restart named
systemctl is-active named
dig @127.0.0.1 www.lks.local +short
```

Pola yang sama berlaku untuk layanan lain: validasi dengan perintah bawaannya, restart atau reload, cek status, lalu uji dari sisi pengguna.

### 3. Verifikasi cepat per layanan

```bash
ip -br addr && ip route
ss -tulpn
systemctl --failed
systemctl is-enabled named apache2 smbd nftables ssh cron
dig @192.168.30.10 www.lks.local +short
dig @192.168.30.10 -x 192.168.30.10 +short
curl -I https://www.lks.local
smbclient -L //192.168.30.10 -N
nft list ruleset | head -40
sshd -T | grep -Ei 'permitrootlogin|passwordauthentication|allowusers'
ls -lh /backup
crontab -l
df -h && findmnt /data
```

### 4. Daftar kesalahan yang paling sering menghilangkan poin

| Kesalahan | Cara menghindari |
|---|---|
| Layanan hanya `start`, tidak `enable` | `systemctl enable --now` sejak awal |
| Serial zona DNS tidak dinaikkan | Naikkan serial setiap mengubah zona |
| Typo titik koma atau titik di akhir nama zona | Selalu jalankan `named-checkzone` |
| Izin direktori web atau share salah | `namei -l` pada jalur berkas |
| Firewall dikerjakan di awal | Kerjakan di akhir, setelah snapshot |
| SSH dimatikan password sebelum kunci terbukti | Uji login kunci di sesi kedua |
| Entri `fstab` tidak diuji | `mount -a` sebelum reboot |
| Tidak reboot untuk uji akhir | Sisakan 10 menit terakhir untuk reboot dan verifikasi |
| Tidak membaca soal sampai selesai | Tandai kata *harus*, *hanya*, *tidak boleh* |
| Nama, port, atau path berbeda dari soal | Salin nama persis seperti pada dokumen |

### 5. Checklist akhir sebelum waktu habis

```text
[ ] Semua layanan: active dan enabled
[ ] IP, hostname, dan DNS sesuai dokumen
[ ] Forward dan reverse DNS lulus uji
[ ] Situs dan sertifikat dapat diakses dari client
[ ] Samba: setiap share diuji dengan user yang benar dan yang salah
[ ] Firewall: hanya port yang diminta terbuka
[ ] SSH: kunci berhasil, root dan password sesuai kebijakan
[ ] Backup dan jadwal terpasang
[ ] Reboot dilakukan dan seluruh uji diulang
```

## Output yang Diharapkan

```text
$ systemctl is-enabled named apache2 smbd nftables ssh cron
enabled
enabled
enabled
enabled
enabled
enabled
```

```text
$ systemctl --failed
0 loaded units listed.
```

## Kesalahan Umum

- **Mengubah berkas tanpa validasi:** Layanan gagal start dan waktu habis untuk mencari penyebab.
- **Menghafal isi berkas, bukan lokasi:** Salah mengetik parameter dan lambat mencari berkas.
- **Hanya menguji dari server:** Masalah firewall dan izin dari sisi client tidak terlihat.
- **Melewatkan uji setelah reboot:** Konfigurasi sementara tidak terdeteksi.

## Troubleshooting

Jika layanan tidak berjalan setelah dimuat ulang:

1. `systemctl status <layanan> --no-pager` dan `journalctl -u <layanan> --no-pager | tail -30`.
2. Jalankan perintah validasi untuk layanan tersebut.
3. Bandingkan dengan cadangan `.bak` bila ada.
4. Periksa port dengan `ss -tulpn` dan firewall dengan `nft list ruleset`.

## Latihan Praktik

1. Tuliskan dari ingatan peta berkas konfigurasi untuk DNS, DHCP, web, Samba, SSH, dan nftables, lalu cocokkan dengan tabel.
2. Ukur waktu yang dibutuhkan untuk memvalidasi dan memverifikasi seluruh layanan memakai daftar perintah cepat.
3. Siapkan skrip `cek-layanan.sh` pribadi dari materi integrasi dan sesuaikan dengan layanan yang sering keluar.
4. Lakukan satu putaran penuh dengan reboot di akhir dan catat butir yang gagal.

## Checklist Pengetahuan

- [ ] Saya hafal lokasi berkas konfigurasi inti setiap layanan
- [ ] Saya selalu memvalidasi sebelum restart dan memverifikasi sesudahnya
- [ ] Saya dapat memverifikasi seluruh layanan kurang dari 10 menit
- [ ] Saya mengenali kesalahan yang paling sering terjadi dan cara menghindarinya
