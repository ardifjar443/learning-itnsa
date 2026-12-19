---
title: Web Server Nginx dan Apache dengan Virtual Host
month: 2027-02
order: 3
difficulty: Menengah
duration: 55 menit
prerequisites: DNS BIND9, manajemen layanan systemd, permission Linux
summary: Memasang Nginx dan Apache, membuat beberapa situs dengan name-based virtual host, mengatur document root dan permission, serta menguji dengan curl dan DNS internal.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan cara kerja HTTP dan konsep virtual host berbasis nama.
- Memasang dan mengonfigurasi Nginx serta Apache.
- Membuat dua situs atau lebih pada satu server dengan document root terpisah.
- Memvalidasi konfigurasi dan menguji dengan `curl` dan browser.

## Prasyarat

- Materi DNS BIND9 (record `www.lks.local` dan `web.lks.local` sudah ada).
- Server Debian `srv1` dengan IP statis `192.168.10.10/26`.

## Penjelasan Konsep

**Web server** melayani permintaan HTTP pada port **TCP 80** (HTTPS pada **443**). **Virtual host** memungkinkan satu server dan satu IP melayani banyak situs. Server memilih situs berdasarkan header `Host` pada permintaan.

| Aspek | Nginx | Apache (apache2) |
|---|---|---|
| Paket | `nginx` | `apache2` |
| Konfigurasi situs | `/etc/nginx/sites-available/` | `/etc/apache2/sites-available/` |
| Aktivasi situs | symlink ke `sites-enabled/` | `a2ensite` |
| Uji sintaks | `nginx -t` | `apache2ctl configtest` |
| Muat ulang | `systemctl reload nginx` | `systemctl reload apache2` |
| Log | `/var/log/nginx/` | `/var/log/apache2/` |
| Document root bawaan | `/var/www/html` | `/var/www/html` |

> [!IMPORTANT]
> Nginx dan Apache sama-sama memakai port 80. Jalankan **salah satu** pada IP dan port yang sama, atau ubah port salah satunya. Bagian Nginx dan Apache di bawah dipakai sebagai alternatif, bukan untuk dijalankan bersamaan.

## Contoh Praktis

Server `srv1` melayani dua situs:

```topology
title: Web Server dengan Multiple Virtual Host
subtitle: Satu IP server melayani beberapa nama domain berdasarkan header HTTP Host
node cli [pc] "Browser Client" ip: Request Host Header @ 0,0
node srv [linux] "srv1 (Nginx/Apache)" ip: Satu IP · Port 80 @ 1,0
node site1 [server] "Virtual Host 1" ip: Situs Pertama @ 2,0
node site2 [server] "Virtual Host 2" ip: Situs Kedua @ 2,1
link cli -- srv "HTTP :80"
link srv -. site1 "Host: domain-1"
link srv -. site2 "Host: domain-2"
note: DNS internal harus mengarahkan kedua domain ke IP srv1 agar pemilihan Virtual Host bekerja benar.
```

| Situs | Nama | Document root |
|---|---|---|
| Sekolah | `www.lks.local` | `/var/www/sekolah` |
| Perpustakaan | `web.lks.local` | `/var/www/perpus` |

Kedua nama sudah mengarah ke `192.168.10.10` lewat DNS.

## Perintah dan Konfigurasi

### 1. Menyiapkan document root

```bash
mkdir -p /var/www/sekolah /var/www/perpus
echo "<h1>Situs Sekolah</h1>" > /var/www/sekolah/index.html
echo "<h1>Situs Perpustakaan</h1>" > /var/www/perpus/index.html
chown -R www-data:www-data /var/www/sekolah /var/www/perpus
chmod -R 755 /var/www/sekolah /var/www/perpus
```

### 2. Opsi A: Nginx

```bash
apt update
apt install -y nginx
systemctl enable --now nginx
```

Buat `/etc/nginx/sites-available/sekolah`:

```text
server {
    listen 80;
    server_name www.lks.local;
    root /var/www/sekolah;
    index index.html;
    access_log /var/log/nginx/sekolah.access.log;
    error_log  /var/log/nginx/sekolah.error.log;
    location / {
        try_files $uri $uri/ =404;
    }
}
```

Buat `/etc/nginx/sites-available/perpus`:

```text
server {
    listen 80;
    server_name web.lks.local;
    root /var/www/perpus;
    index index.html;
    access_log /var/log/nginx/perpus.access.log;
    error_log  /var/log/nginx/perpus.error.log;
}
```

Aktifkan dan terapkan:

```bash
ln -s /etc/nginx/sites-available/sekolah /etc/nginx/sites-enabled/
ln -s /etc/nginx/sites-available/perpus /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl reload nginx
```

### 3. Opsi B: Apache

```bash
apt update
apt install -y apache2
systemctl enable --now apache2
```

Buat `/etc/apache2/sites-available/sekolah.conf`:

```text
<VirtualHost *:80>
    ServerName www.lks.local
    DocumentRoot /var/www/sekolah
    ErrorLog ${APACHE_LOG_DIR}/sekolah.error.log
    CustomLog ${APACHE_LOG_DIR}/sekolah.access.log combined
    <Directory /var/www/sekolah>
        Require all granted
    </Directory>
</VirtualHost>
```

Buat `/etc/apache2/sites-available/perpus.conf`:

```text
<VirtualHost *:80>
    ServerName web.lks.local
    DocumentRoot /var/www/perpus
    ErrorLog ${APACHE_LOG_DIR}/perpus.error.log
    CustomLog ${APACHE_LOG_DIR}/perpus.access.log combined
    <Directory /var/www/perpus>
        Require all granted
    </Directory>
</VirtualHost>
```

Aktifkan dan terapkan:

```bash
a2ensite sekolah.conf perpus.conf
a2dissite 000-default.conf
apache2ctl configtest
systemctl reload apache2
```

### 4. Pengujian

Dari server atau client yang memakai DNS lab:

```bash
curl -s http://www.lks.local
curl -s http://web.lks.local
curl -I http://www.lks.local
curl -s -H "Host: web.lks.local" http://192.168.10.10
ss -tlnp | grep :80
```

Jika DNS belum siap, uji dengan header `Host` seperti perintah ketiga, atau tambahkan entri sementara di `/etc/hosts`.

### 5. Log

```bash
tail -f /var/log/nginx/sekolah.access.log
tail -f /var/log/apache2/sekolah.access.log
```

## Output yang Diharapkan

```text
$ curl -s http://www.lks.local
<h1>Situs Sekolah</h1>

$ curl -s http://web.lks.local
<h1>Situs Perpustakaan</h1>
```

```text
$ curl -I http://www.lks.local
HTTP/1.1 200 OK
Server: nginx
Content-Type: text/html
```

Dua nama berbeda pada IP yang sama menampilkan isi berbeda, tanda virtual host berfungsi.

## Kesalahan Umum

- **Menjalankan Nginx dan Apache pada port 80 bersamaan:** Salah satu gagal start karena port bentrok.
- **Lupa membuat symlink atau `a2ensite`:** Situs tidak aktif.
- **Situs `default` tidak dinonaktifkan:** Permintaan jatuh ke halaman bawaan.
- **Permission document root salah:** Muncul `403 Forbidden`.
- **`server_name` atau `ServerName` tidak cocok dengan nama yang diakses:** Server menampilkan situs lain.
- **Tidak menjalankan uji sintaks sebelum reload:** Layanan gagal setelah restart.
- **Akses lewat IP langsung:** Menampilkan situs default, bukan virtual host.

## Troubleshooting

Jika situs tidak tampil benar:

1. `systemctl status nginx` atau `apache2` serta `nginx -t` atau `apache2ctl configtest`.
2. `ss -tlnp | grep :80` untuk melihat proses yang memakai port 80.
3. Baca log error di `/var/log/nginx/` atau `/var/log/apache2/`.
4. Cek `ls -l /var/www/` untuk pemilik dan permission.
5. Uji dengan `curl -v -H "Host: nama" http://IP` untuk memisahkan masalah DNS dan web server.
6. Pastikan firewall tidak memblokir TCP 80.

## Latihan Praktik

1. Pasang Nginx dan buat dua virtual host dengan document root berbeda.
2. Ulangi dengan Apache setelah menghentikan dan menonaktifkan Nginx.
3. Tambahkan situs ketiga `blog.lks.local` beserta record DNS-nya, lalu buktikan dengan `curl`.
4. Sengaja buat `chmod 000` pada document root, amati `403`, lalu perbaiki.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan virtual host berbasis nama
- [ ] Saya dapat membuat dua situs pada satu server dengan Nginx atau Apache
- [ ] Saya dapat memvalidasi konfigurasi sebelum reload
- [ ] Saya dapat memisahkan masalah DNS dan web server dengan curl
