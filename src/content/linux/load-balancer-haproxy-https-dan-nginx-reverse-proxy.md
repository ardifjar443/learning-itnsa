---
title: Load Balancer HAProxy HTTPS dan Reverse Proxy Nginx
month: 2027-03
order: 6
difficulty: Menengah
duration: 60 menit
prerequisites: Web Server dan Virtual Host, HTTPS dengan CA internal OpenSSL, dan pengayaan HAProxy dasar
summary: Membangun load balancer HTTP/HTTPS dengan HAProxy (terminasi TLS, round-robin, redirect, health check) untuk dua web server, serta reverse proxy HTTPS dengan Nginx di depan web server backend (misalnya IIS pada Windows Server), lengkap dengan verifikasi tanpa peringatan sertifikat.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan perbedaan load balancer dan reverse proxy serta kegunaan terminasi TLS.
- Menyiapkan berkas sertifikat gabungan (`.pem`) untuk HAProxy.
- Mengonfigurasi frontend HTTP dan HTTPS, backend round-robin, dan health check pada HAProxy.
- Mengonfigurasi Nginx sebagai reverse proxy HTTPS menuju backend HTTP.
- Memverifikasi pembagian beban dan akses tanpa peringatan sertifikat.

## Prasyarat

- Materi Web Server dan Virtual Host, serta Web Server Lanjutan (header `X-Served-By`).
- Materi HTTPS dengan CA Internal OpenSSL.
- Materi Pengayaan Reverse Proxy HAProxy (konsep frontend dan backend).

## Penjelasan Konsep

| Komponen | Fungsi |
|---|---|
| Load balancer | Membagi permintaan ke beberapa server backend agar beban merata dan layanan tetap hidup saat satu server mati |
| Reverse proxy | Menerima permintaan atas nama backend, menambah HTTPS, dan menyembunyikan alamat backend |
| Terminasi TLS | Enkripsi diakhiri di proxy, lalu diteruskan ke backend lewat HTTP |

Algoritma `roundrobin` memberi giliran bergantian ke setiap backend. Header `X-Served-By` pada tiap backend memudahkan pembuktian bahwa giliran benar-benar bergantian.

HAProxy membaca sertifikat dan kunci dari **satu berkas** gabungan:

```text
cat server.crt server.key > server.pem
```

> [!WARNING]
> Berkas `.pem` gabungan memuat kunci privat. Batasi izinnya (`chmod 600`) dan jangan simpan di direktori yang dapat dibaca user lain.

## Contoh Praktis

`www.utara.site` dilayani `LINSRV1` (Apache) dan `LINSRV2` (Nginx). Load balancer HAProxy menerima HTTP dan HTTPS, lalu membagi ke keduanya. Di site selatan, Nginx pada `FW-SELATAN` menjadi reverse proxy HTTPS untuk `www.selatan.site` yang di-host `WINSRV`.

```topology
title: Load Balancer dan Reverse Proxy
subtitle: HAProxy membagi beban www.utara.site, Nginx meneruskan www.selatan.site
zone "Utara Site" 0,0 2,2
zone "Selatan Site" 4,0 5,2
node clt [pc] "LINCLT" ip: DHCP @ 0,1
node lb [linux] "HAProxy" ip: 192.168.10.1/24 @ 1,1
node srv1 [linux] "LINSRV1 Â· Apache" ip: 192.168.10.11/24 @ 2,0
node srv2 [linux] "LINSRV2 Â· Nginx" ip: 192.168.10.12/24 @ 2,2
node rp [linux] "Nginx Reverse Proxy" ip: 172.16.20.1/24 @ 4,1
node win [winserver] "WINSRV Â· IIS" ip: 172.16.20.11/24 @ 5,1
link clt -- lb "HTTP 80 Â· HTTPS 443"
link lb -- srv1 "roundrobin :80"
link lb -- srv2 "roundrobin :80"
link rp -- win "HTTP :80"
note: Pada soal, peran load balancer ditempatkan pada host yang ditentukan dokumen requirement.
```

| Elemen | Nilai |
|---|---|
| Nama situs | `www.utara.site` |
| Backend | `192.168.10.11:80` dan `192.168.10.12:80` |
| Algoritma | `roundrobin` |
| Sertifikat | Dari CA `Jabar 2024 CA`, `CN = www.utara.site` |
| Reverse proxy selatan | `www.selatan.site` menuju `172.16.20.11:80` |

## Perintah dan Konfigurasi

### 1. HAProxy

```bash
apt update
apt install -y haproxy
mkdir -p /etc/haproxy/certs
cat www.utara.site.crt www.utara.site.key > /etc/haproxy/certs/www.utara.site.pem
chmod 600 /etc/haproxy/certs/www.utara.site.pem
```

Tambahkan di akhir `/etc/haproxy/haproxy.cfg`:

```text
frontend web_http
    bind *:80
    mode http
    redirect scheme https code 301 if !{ ssl_fc }

frontend web_https
    bind *:443 ssl crt /etc/haproxy/certs/www.utara.site.pem
    mode http
    default_backend web_servers

backend web_servers
    mode http
    balance roundrobin
    option httpchk GET /
    server linsrv1 192.168.10.11:80 check
    server linsrv2 192.168.10.12:80 check
```

Jika soal meminta HTTP tetap dilayani tanpa redirect, hapus baris `redirect` dan arahkan `frontend web_http` ke `default_backend web_servers`.

```bash
haproxy -c -f /etc/haproxy/haproxy.cfg
systemctl restart haproxy
systemctl enable haproxy
ss -tlnp | grep haproxy
```

### 2. Nginx sebagai reverse proxy

```bash
apt install -y nginx
mkdir -p /etc/nginx/ssl
cp www.selatan.site.crt www.selatan.site.key /etc/nginx/ssl/
chmod 600 /etc/nginx/ssl/www.selatan.site.key
```

Buat `/etc/nginx/sites-available/selatan`:

```text
server {
    listen 80;
    server_name www.selatan.site;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl;
    server_name www.selatan.site;

    ssl_certificate     /etc/nginx/ssl/www.selatan.site.crt;
    ssl_certificate_key /etc/nginx/ssl/www.selatan.site.key;

    location / {
        proxy_pass http://172.16.20.11:80;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

```bash
ln -s /etc/nginx/sites-available/selatan /etc/nginx/sites-enabled/selatan
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl reload nginx
```

Direktif `proxy_set_header Host $host` penting agar IIS memilih situs berdasarkan nama host yang benar.

### 3. Client mempercayai CA

```bash
cp cacert.pem /usr/local/share/ca-certificates/jabar2024.crt
update-ca-certificates
```

### 4. Verifikasi

```bash
for i in 1 2 3 4; do curl -s -I https://www.utara.site | grep -i x-served-by; done
curl -I http://www.utara.site
curl -I https://www.selatan.site
openssl s_client -connect www.utara.site:443 -servername www.utara.site </dev/null | grep -E 'subject|issuer|Verify'
```

Uji failover: hentikan `apache2` pada `LINSRV1`, ulangi `curl`, dan pastikan semua jawaban datang dari `LINSRV2`.

## Output yang Diharapkan

```text
X-Served-By: linsrv1
X-Served-By: linsrv2
X-Served-By: linsrv1
X-Served-By: linsrv2
```

```text
$ curl -I https://www.selatan.site
HTTP/1.1 200 OK
Server: nginx
Content-Type: text/html
```

Halaman menampilkan teks sesuai backend dan klien tidak menampilkan peringatan sertifikat.

## Kesalahan Umum

- **Sertifikat dan kunci tidak digabung pada satu berkas HAProxy:** Layanan gagal dimuat.
- **Port 80 dan 443 dipakai layanan lain:** HAProxy atau Nginx gagal start. Periksa `ss -tlnp`.
- **Lupa `check` pada baris server:** Backend mati tetap menerima giliran.
- **Header `Host` tidak diteruskan:** Backend memilih situs yang salah.
- **Nama pada sertifikat tidak sama dengan nama yang diakses:** Peringatan sertifikat muncul.
- **CA tidak dipercaya klien:** Peringatan muncul walau konfigurasi benar.
- **Backend tidak dapat dijangkau dari proxy:** Respons `502 Bad Gateway`.
- **Redirect membuat perulangan:** Backend ikut mengalihkan ke HTTPS padahal proxy memakai HTTP.
- **Firewall memblokir 80 atau 443:** Klien time out.

## Troubleshooting

Jika layanan tidak berjalan atau beban tidak terbagi:

1. `haproxy -c -f /etc/haproxy/haproxy.cfg` atau `nginx -t` untuk memeriksa sintaks.
2. `systemctl status haproxy nginx --no-pager` dan `journalctl -u haproxy --no-pager | tail -20`.
3. `ss -tlnp | grep -E ':(80|443)\b'` untuk memastikan port mendengarkan.
4. `curl -I http://192.168.10.11` dan `http://192.168.10.12` langsung ke backend.
5. `502` atau `503`: periksa backend, firewall, dan alamat pada konfigurasi.
6. Peringatan sertifikat: bandingkan `CN` dengan nama yang diakses dan periksa rantai CA.

## Latihan Praktik

1. Konfigurasikan HAProxy HTTP dan HTTPS dengan round-robin untuk dua web server dan buktikan giliran lewat header `X-Served-By`.
2. Matikan satu backend dan buktikan layanan tetap berjalan.
3. Konfigurasikan Nginx reverse proxy HTTPS untuk web server backend pada host lain.
4. Buktikan klien mengakses kedua alamat tanpa peringatan sertifikat.
5. Hapus header `Host` dari konfigurasi proxy, amati dampaknya, lalu pulihkan.

## Checklist Pengetahuan

- [ ] Saya dapat membedakan load balancer dan reverse proxy
- [ ] Saya dapat membuat berkas `.pem` gabungan untuk HAProxy
- [ ] Saya dapat mengonfigurasi frontend HTTPS dan backend round-robin
- [ ] Saya dapat mengonfigurasi Nginx reverse proxy HTTPS
- [ ] Saya dapat memverifikasi pembagian beban dan failover
