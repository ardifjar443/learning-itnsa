---
title: HTTPS dengan Certificate Authority Internal (OpenSSL)
month: 2027-02
order: 4
difficulty: Menengah
duration: 60 menit
prerequisites: Web server Nginx atau Apache dengan virtual host, DNS BIND9
summary: Membuat Certificate Authority internal, menerbitkan sertifikat server dengan SAN, mengaktifkan HTTPS di Nginx dan Apache, redirect HTTP ke HTTPS, serta memasang sertifikat CA di client agar tidak muncul error sertifikat.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan fungsi TLS, sertifikat, private key, dan Certificate Authority.
- Membuat CA internal dan menerbitkan sertifikat server dengan OpenSSL.
- Mengaktifkan HTTPS pada Nginx atau Apache dan memaksa redirect dari HTTP.
- Memasang sertifikat CA di client dan memverifikasi rantai sertifikat.

## Prasyarat

- Virtual host `www.lks.local` dan `web.lks.local` sudah berjalan di port 80.
- DNS internal sudah me-resolve kedua nama tersebut.

## Penjelasan Konsep

**HTTPS** adalah HTTP di atas **TLS** pada port **TCP 443**. TLS memberi enkripsi dan autentikasi server lewat **sertifikat digital**.

| Istilah | Fungsi |
|---|---|
| Private key | Kunci rahasia server, tidak boleh dibagikan |
| CSR | *Certificate Signing Request*, permintaan penerbitan sertifikat |
| Sertifikat | Kunci publik server yang ditandatangani CA |
| CA | Pihak tepercaya yang menandatangani sertifikat |
| SAN | *Subject Alternative Name*, daftar nama yang sah untuk sertifikat |

Browser menerima sertifikat jika (1) ditandatangani CA yang dipercaya, (2) nama yang diakses ada di **SAN**, dan (3) masa berlaku belum habis. Pada lab, CA buatan sendiri tidak dikenal browser, sehingga **sertifikat CA** harus dipasang sebagai tepercaya di client.

Alur kerja:

```text
Buat CA (key + sertifikat CA)
   --> Buat key server + CSR
   --> CA menandatangani CSR --> sertifikat server
   --> Pasang di web server
   --> Pasang sertifikat CA di client
```

> [!NOTE]
> Browser modern mengabaikan `Common Name` dan hanya memeriksa **SAN**. Selalu cantumkan SAN pada sertifikat server.

## Contoh Praktis

CA internal bernama `LKS Root CA` menerbitkan satu sertifikat untuk `www.lks.local` dan `web.lks.local`. Seluruh file ditempatkan di `/etc/ssl/lks/`. Akses HTTP harus otomatis dialihkan ke HTTPS.

```topology
title: Skema HTTPS dengan CA Internal (OpenSSL)
subtitle: Root CA menandatangani sertifikat server dan diimpor sebagai tepercaya di client
node ca [server] "LKS Root CA" ip: /etc/ssl/lks/ @ 0,0
node srv [linux] "srv1 (HTTPS :443)" ip: www/web.lks.local @ 1,0
node cli [pc] "Client Browser" ip: Trust Root CA @ 2,0
link ca -. srv "Tanda Tangan Cert"
link cli -. ca "Impor Root CA"
link cli -- srv "HTTPS :443 (TLS)"
note: Koneksi HTTP pada port 80 dialihkan otomatis (redirect 301) menuju HTTPS port 443.
```

## Perintah dan Konfigurasi

### 1. Menyiapkan direktori

```bash
mkdir -p /etc/ssl/lks
cd /etc/ssl/lks
chmod 700 /etc/ssl/lks
```

### 2. Membuat CA internal

```bash
openssl genrsa -out ca.key 4096
openssl req -x509 -new -nodes -key ca.key -sha256 -days 1825 \
  -subj "/C=ID/O=LKS/CN=LKS Root CA" -out ca.crt
```

### 3. Membuat key dan CSR server

```bash
openssl genrsa -out server.key 2048
openssl req -new -key server.key \
  -subj "/C=ID/O=LKS/CN=www.lks.local" -out server.csr
```

### 4. Menandatangani dengan SAN

Buat file `san.ext`:

```text
authorityKeyIdentifier=keyid,issuer
basicConstraints=CA:FALSE
keyUsage=digitalSignature,keyEncipherment
extendedKeyUsage=serverAuth
subjectAltName=DNS:www.lks.local,DNS:web.lks.local,IP:192.168.10.10
```

Tandatangani:

```bash
openssl x509 -req -in server.csr -CA ca.crt -CAkey ca.key -CAcreateserial \
  -out server.crt -days 365 -sha256 -extfile san.ext
chmod 600 server.key ca.key
openssl x509 -in server.crt -noout -text | grep -A1 "Alternative"
openssl verify -CAfile ca.crt server.crt
```

> [!WARNING]
> Jaga `ca.key` dan `server.key`. Siapa pun yang memiliki `ca.key` dapat menerbitkan sertifikat palsu yang dipercaya semua client dengan CA Anda.

### 5. Opsi A: HTTPS di Nginx

Ubah `/etc/nginx/sites-available/sekolah`:

```text
server {
    listen 80;
    server_name www.lks.local;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl;
    server_name www.lks.local;
    root /var/www/sekolah;
    index index.html;
    ssl_certificate     /etc/ssl/lks/server.crt;
    ssl_certificate_key /etc/ssl/lks/server.key;
    ssl_protocols TLSv1.2 TLSv1.3;
}
```

Lakukan hal serupa untuk situs `perpus` dengan `server_name web.lks.local`. Terapkan:

```bash
nginx -t
systemctl reload nginx
```

### 6. Opsi B: HTTPS di Apache

```bash
a2enmod ssl rewrite
```

Buat `/etc/apache2/sites-available/sekolah-ssl.conf`:

```text
<VirtualHost *:443>
    ServerName www.lks.local
    DocumentRoot /var/www/sekolah
    SSLEngine on
    SSLCertificateFile    /etc/ssl/lks/server.crt
    SSLCertificateKeyFile /etc/ssl/lks/server.key
    <Directory /var/www/sekolah>
        Require all granted
    </Directory>
</VirtualHost>
```

Tambahkan redirect pada `sekolah.conf` (port 80):

```text
Redirect permanent / https://www.lks.local/
```

Aktifkan:

```bash
a2ensite sekolah-ssl.conf
apache2ctl configtest
systemctl reload apache2
```

### 7. Memasang sertifikat CA di client

Client Debian atau Ubuntu:

```bash
cp ca.crt /usr/local/share/ca-certificates/lks-root-ca.crt
update-ca-certificates
```

Client Windows: buka `ca.crt`, pilih **Install Certificate > Local Machine > Place all certificates in the following store > Trusted Root Certification Authorities**.

Salin `ca.crt` ke client dengan `scp` (hanya `ca.crt`, bukan key):

```bash
scp /etc/ssl/lks/ca.crt peserta@192.168.10.20:/tmp/
```

### 8. Pengujian

```bash
curl -I http://www.lks.local
curl -sI https://www.lks.local
openssl s_client -connect www.lks.local:443 -servername www.lks.local </dev/null 2>/dev/null | openssl x509 -noout -subject -issuer -dates
ss -tlnp | grep :443
```

## Output yang Diharapkan

```text
$ curl -I http://www.lks.local
HTTP/1.1 301 Moved Permanently
Location: https://www.lks.local/

$ curl -sI https://www.lks.local
HTTP/1.1 200 OK
```

```text
$ openssl verify -CAfile ca.crt server.crt
server.crt: OK
```

Tidak ada peringatan sertifikat pada `curl` setelah CA terpasang di client. Sebelum CA dipasang, `curl` melaporkan `unable to get local issuer certificate`.

## Kesalahan Umum

- **SAN tidak dicantumkan:** Browser menolak sertifikat walaupun CN benar.
- **Nama yang diakses tidak ada di SAN:** Muncul peringatan `NET::ERR_CERT_COMMON_NAME_INVALID`.
- **CA tidak dipasang di client:** Muncul peringatan sertifikat tidak tepercaya.
- **Salah path atau permission key:** Web server gagal start.
- **Lupa membuka port 443 di firewall:** Koneksi time-out.
- **Redirect loop:** Rule redirect juga aktif di blok port 443.
- **Sertifikat kedaluwarsa atau jam server salah:** Cek `date` dan `-dates` sertifikat.
- **Membagikan `ca.key` ke client:** Mengancam seluruh kepercayaan CA.

## Troubleshooting

Jika HTTPS gagal:

1. `nginx -t` atau `apache2ctl configtest` untuk kesalahan konfigurasi.
2. `ss -tlnp | grep :443` untuk memastikan layanan mendengarkan.
3. `openssl verify -CAfile ca.crt server.crt` untuk memeriksa rantai.
4. `openssl x509 -in server.crt -noout -ext subjectAltName` untuk memeriksa SAN.
5. `curl -v https://www.lks.local` untuk membaca detail kesalahan TLS.
6. Pastikan key cocok dengan sertifikat: bandingkan `openssl x509 -noout -modulus -in server.crt | md5sum` dengan `openssl rsa -noout -modulus -in server.key | md5sum`.

## Latihan Praktik

1. Buat CA internal dan terbitkan sertifikat dengan SAN `www.lks.local` dan `web.lks.local`.
2. Aktifkan HTTPS pada kedua virtual host dan paksa redirect dari HTTP.
3. Pasang CA di client dan buktikan `curl https://www.lks.local` berhasil tanpa opsi `-k`.
4. Terbitkan sertifikat baru dengan masa berlaku 30 hari untuk `blog.lks.local`, lalu pasang pada situs ketiga.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan peran CA, CSR, sertifikat, dan SAN
- [ ] Saya dapat membuat CA dan menandatangani sertifikat server dengan OpenSSL
- [ ] Saya dapat mengaktifkan HTTPS dan redirect di Nginx atau Apache
- [ ] Saya dapat memasang CA di client dan memverifikasi rantai sertifikat
