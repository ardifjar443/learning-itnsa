---
title: Web Server Lanjutan: Header Kustom, Basic Authentication, dan File Server HTTPS
month: 2027-02
order: 6
difficulty: Menengah
duration: 60 menit
prerequisites: Web Server dan Virtual Host, HTTPS dengan CA internal OpenSSL, dan BIND9 DNS Server
summary: Menambahkan header HTTP kustom (X-Served-By) pada Apache dan Nginx, mengamankan direktori dengan basic authentication (htpasswd), membangun file server berbasis Nginx dengan autoindex, HTTPS, dan redirect HTTP ke HTTPS, serta mengatur timezone dan hostname server.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Mengatur timezone dan hostname server sesuai kebutuhan site.
- Menambahkan header HTTP kustom pada Apache dan Nginx dengan nilai hostname server.
- Membuat berkas kredensial dengan `htpasswd` dan mengaktifkan basic authentication.
- Membangun file server Nginx dengan direktori yang dapat ditelusuri (`autoindex`).
- Mengaktifkan HTTPS dengan sertifikat CA internal dan mengalihkan HTTP ke HTTPS.
- Memverifikasi seluruh konfigurasi dari sisi client tanpa peringatan sertifikat.

## Prasyarat

- Materi Web Server dan Virtual Host (Apache dan Nginx).
- Materi HTTPS dengan CA Internal OpenSSL.
- Materi BIND9 DNS Server agar nama situs dapat diresolusi.

## Penjelasan Konsep

### Timezone dan hostname

Soal lomba sering menempatkan site berbeda pada zona waktu berbeda. Zona waktu memengaruhi cap waktu log, jadwal cron, dan sertifikat.

| Kebutuhan | Perintah |
|---|---|
| Melihat zona waktu | `timedatectl` |
| Menetapkan zona waktu | `timedatectl set-timezone Asia/Makassar` |
| Menetapkan hostname | `hostnamectl set-hostname linsrv1` |

### Header HTTP kustom

Header kustom membantu mengetahui server mana yang menjawab, terutama di belakang load balancer. Nilainya biasanya hostname server.

| Server | Direktif | Modul atau catatan |
|---|---|---|
| Apache | `Header set X-Served-By "nilai"` | Modul `headers` harus aktif |
| Nginx | `add_header X-Served-By "nilai" always;` | Berlaku di blok `server` atau `location` |

### Basic authentication

Basic authentication meminta username dan password sebelum konten ditampilkan. Kredensial disimpan sebagai hash pada berkas yang dibuat oleh `htpasswd`.

> [!WARNING]
> Basic authentication mengirim kredensial dengan pengkodean base64, bukan enkripsi. Selalu pasang bersama HTTPS agar kredensial tidak terbaca di jaringan.

### Redirect HTTP ke HTTPS

Agar seluruh akses terenkripsi, blok `server` pada port 80 hanya berisi pengalihan permanen (`301`) ke alamat HTTPS.

## Contoh Praktis

`LINSRV1` (Apache) dan `LINSRV2` (Nginx) melayani `www.utara.site` dengan HTTP saja. `LINSRV2` juga menyajikan `file.utara.site` sebagai file server dari `/data/file/` dengan HTTPS, redirect, dan basic authentication.

```topology
title: Web Server dan File Server Utara Site
subtitle: Apache, Nginx, header X-Served-By, dan file server HTTPS
zone "Utara Site 192.168.10.0/24" 0,0 2,1
node srv1 [linux] "LINSRV1 Â· Apache" ip: 192.168.10.11/24 @ 0,0
node srv2 [linux] "LINSRV2 Â· Nginx" ip: 192.168.10.12/24 @ 2,0
node clt [pc] "LINCLT" ip: DHCP @ 1,1
link clt -- srv1 "HTTP www.utara.site"
link clt -- srv2 "HTTP www Â· HTTPS file"
note: Header X-Served-By berisi hostname server yang menjawab.
```

| Elemen | Nilai |
|---|---|
| Situs web | `www.utara.site` (HTTP saja) |
| Isi halaman | `Hello World from utara site` |
| File server | `file.utara.site`, direktori `/data/file/` |
| User basic auth | `rahasia` dengan password `Skills39s` |
| Sertifikat | Dari CA internal `Jabar 2024 CA` |

## Perintah dan Konfigurasi

### 1. Timezone dan hostname

```bash
timedatectl set-timezone Asia/Makassar
hostnamectl set-hostname linsrv1
timedatectl
hostnamectl
```

Gunakan `Asia/Jakarta` untuk site yang berada pada WIB.

### 2. Apache pada `LINSRV1`

```bash
apt install -y apache2 apache2-utils
a2enmod headers
mkdir -p /var/www/utara
echo "Hello World from utara site" > /var/www/utara/index.html
```

Buat `/etc/apache2/sites-available/utara.conf`:

```text
<VirtualHost *:80>
    ServerName www.utara.site
    DocumentRoot /var/www/utara
    Header set X-Served-By "linsrv1"
</VirtualHost>
```

Aktifkan:

```bash
a2ensite utara.conf
a2dissite 000-default.conf
apachectl configtest
systemctl reload apache2
```

Nilai header dapat diisi otomatis dari hostname lewat variabel lingkungan: tulis `Header set X-Served-By "%{HOSTNAME}e"` setelah menambahkan `PassEnv HOSTNAME`.

### 3. Nginx pada `LINSRV2` (situs HTTP)

```bash
apt install -y nginx apache2-utils
mkdir -p /var/www/utara
echo "Hello World from utara site" > /var/www/utara/index.html
```

Buat `/etc/nginx/sites-available/utara`:

```text
server {
    listen 80;
    server_name www.utara.site;
    root /var/www/utara;
    index index.html;
    add_header X-Served-By "linsrv2" always;
}
```

Variabel bawaan `$hostname` pada Nginx dapat dipakai langsung: `add_header X-Served-By $hostname always;`.

```bash
ln -s /etc/nginx/sites-available/utara /etc/nginx/sites-enabled/utara
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl reload nginx
```

### 4. Berkas kredensial dan direktori file server

```bash
mkdir -p /data/file
echo "isi contoh" > /data/file/contoh.txt
htpasswd -cb /etc/nginx/.htpasswd rahasia 'Skills39s'
chmod 640 /etc/nginx/.htpasswd
chown root:www-data /etc/nginx/.htpasswd
```

Opsi `-c` membuat berkas baru, jadi jangan dipakai lagi saat menambah user kedua.

### 5. File server HTTPS dengan redirect

Terbitkan sertifikat `file.utara.site` dari CA internal sesuai materi HTTPS, lalu salin ke `/etc/nginx/ssl/`. Buat `/etc/nginx/sites-available/file`:

```text
server {
    listen 80;
    server_name file.utara.site;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl;
    server_name file.utara.site;

    ssl_certificate     /etc/nginx/ssl/file.utara.site.crt;
    ssl_certificate_key /etc/nginx/ssl/file.utara.site.key;

    root /data/file;
    autoindex on;

    auth_basic "Area Terbatas";
    auth_basic_user_file /etc/nginx/.htpasswd;
}
```

```bash
ln -s /etc/nginx/sites-available/file /etc/nginx/sites-enabled/file
nginx -t
systemctl reload nginx
```

Sertifikat harus memuat rantai lengkap bila CA memiliki perantara. Pada CA root tunggal, sertifikat server saja sudah cukup.

### 6. Client mempercayai CA

Pada `LINCLT`:

```bash
cp cacert.pem /usr/local/share/ca-certificates/jabar2024.crt
update-ca-certificates
```

Browser berbasis Firefox memakai penyimpanan sendiri, jadi impor CA lewat pengaturan sertifikat browser.

### 7. Verifikasi

```bash
curl -I http://www.utara.site
curl -I http://file.utara.site
curl -I https://file.utara.site
curl -u rahasia:Skills39s https://file.utara.site/
nginx -t
apachectl configtest
```

## Output yang Diharapkan

```text
$ curl -I http://www.utara.site
HTTP/1.1 200 OK
Server: Apache/2.4.57 (Debian)
X-Served-By: linsrv1
```

```text
$ curl -I http://file.utara.site
HTTP/1.1 301 Moved Permanently
Location: https://file.utara.site/
```

```text
$ curl -I https://file.utara.site
HTTP/1.1 401 Unauthorized
WWW-Authenticate: Basic realm="Area Terbatas"
```

```text
$ curl -u rahasia:Skills39s https://file.utara.site/
<h1>Index of /</h1>
<a href="contoh.txt">contoh.txt</a>
```

Klien yang sudah mempercayai CA mengakses HTTPS tanpa peringatan sertifikat.

## Kesalahan Umum

- **Modul `headers` Apache belum aktif:** Direktif `Header` menyebabkan konfigurasi gagal dimuat.
- **`add_header` tanpa `always`:** Header tidak muncul pada respons galat seperti 401 atau 404.
- **Berkas `.htpasswd` tidak dapat dibaca proses web:** Semua login ditolak atau galat 500.
- **Memakai `-c` pada `htpasswd` untuk user kedua:** Berkas lama tertimpa.
- **Basic auth tanpa HTTPS:** Kredensial dapat disadap.
- **Situs default tidak dinonaktifkan:** Nama yang tidak cocok jatuh ke situs default.
- **Nama pada sertifikat tidak sama dengan nama yang diakses:** Browser menampilkan peringatan.
- **CA tidak dipercaya oleh client:** Peringatan sertifikat muncul walau konfigurasi server benar.
- **Izin direktori file server salah:** Respons `403 Forbidden`.
- **Timezone tidak diatur sebelum membuat sertifikat atau cron:** Waktu tidak sesuai kebutuhan site.

## Troubleshooting

Jika situs atau file server tidak berfungsi:

1. `nginx -t` atau `apachectl configtest` untuk memeriksa sintaks.
2. `ss -tlnp | grep -E ':(80|443)\b'` untuk memastikan port mendengarkan.
3. `tail -n 20 /var/log/nginx/error.log` atau `/var/log/apache2/error.log`.
4. `namei -l /data/file/contoh.txt` untuk memeriksa izin sepanjang jalur.
5. `curl -v https://file.utara.site` untuk membaca rantai sertifikat.
6. Pastikan DNS menyelesaikan nama dengan `dig file.utara.site`.

## Latihan Praktik

1. Atur timezone `Asia/Makassar` dan hostname pada server, lalu buktikan dengan `timedatectl` dan `hostnamectl`.
2. Buat situs HTTP di Apache dan Nginx dengan header `X-Served-By` berisi hostname, lalu buktikan dengan `curl -I`.
3. Buat file server `/data/file/` dengan `autoindex` dan basic authentication untuk user `rahasia`.
4. Aktifkan HTTPS dengan sertifikat CA internal dan buktikan HTTP dialihkan ke HTTPS.
5. Buktikan client mengakses file server tanpa peringatan sertifikat.

## Checklist Pengetahuan

- [ ] Saya dapat mengatur timezone dan hostname
- [ ] Saya dapat menambah header kustom pada Apache dan Nginx
- [ ] Saya dapat membuat basic authentication dengan `htpasswd`
- [ ] Saya dapat membuat file server Nginx dengan HTTPS dan redirect
- [ ] Saya dapat membuktikan client tidak menampilkan peringatan sertifikat
