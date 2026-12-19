---
title: Pengayaan Reverse Proxy dan Load Balancing dengan HAProxy
month: 2027-03
order: 5
difficulty: Menengah
duration: 30 menit
prerequisites: Web Server (Apache/Nginx) dengan Virtual Host dan dasar firewall nftables
summary: Materi pengayaan Maret untuk memahami cara menempatkan HAProxy di depan beberapa web server sebagai reverse proxy dan load balancer sederhana.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan fungsi reverse proxy dan load balancing pada arsitektur server lomba ITNSA.
- Mengonfigurasi frontend dan backend HAProxy di Debian Server.
- Memverifikasi distribusi trafik ke beberapa backend server serta status health check.

## Prasyarat

- Memahami konfigurasi web server (Apache/Nginx) pada sub bab Februari.
- Tersedia minimal 1 VM Debian untuk HAProxy dan 2 backend web (bisa dua port berbeda pada 1 VM untuk uji coba cepat).

## Penjelasan Konsep

Pada soal pengayaan tingkat Kabupaten maupun Provinsi, sering kali ada kebutuhan agar **satu alamat IP publik/utama** melayani beberapa web server di belakangnya (**reverse proxy**) atau membagi beban trafik secara merata (**load balancing**).

HAProxy bekerja pada:
- **Frontend:** titik masuk koneksi dari client (misalnya port `80` HTTP).
- **Backend:** kumpulan server tujuan (misalnya `web1` dan `web2`) beserta algoritma pembagian beban seperti `roundrobin`.
- **Health Check:** mekanisme pemeriksaan otomatis (`check`) agar trafik tidak dikirim ke server yang sedang mati.

## Contoh Praktis

Client mengakses `http://192.168.10.10`. HAProxy meneruskan permintaan secara bergantian ke `web1` (`192.168.10.11:80`) dan `web2` (`192.168.10.12:80`).

```topology
title: Arsitektur Reverse Proxy & Load Balancing dengan HAProxy
subtitle: Satu titik masuk untuk beberapa web server backend
zone "Backend Pool" 2,0 2,2
node client [pc] "Client Browser" ip: 192.168.20.50 @ 0,1
node hap [linux] "HAProxy Server" ip: 192.168.10.10:80 @ 1,1
node web1 [server] "Web-Backend-1" ip: 192.168.10.11:80 @ 2,0
node web2 [server] "Web-Backend-2" ip: 192.168.10.12:80 @ 2,2
link client -- hap "HTTP :80"
link hap == web1 "roundrobin (check)"
link hap == web2 "roundrobin (check)"
note: Jika Web-Backend-1 mati, HAProxy otomatis mengalihkan seluruh trafik ke Web-Backend-2.
```

## Perintah dan Konfigurasi

Instalasi HAProxy di Debian 12:

```bash
sudo apt update
sudo apt install -y haproxy
```

Tambahkan konfigurasi frontend dan backend pada `/etc/haproxy/haproxy.cfg`:

```text
frontend http_front
    bind *:80
    mode http
    default_backend web_pool

backend web_pool
    mode http
    balance roundrobin
    option httpchk GET /
    server web1 192.168.10.11:80 check
    server web2 192.168.10.12:80 check
```

Validasi sintaks konfigurasi lalu muat ulang layanan:

```bash
sudo haproxy -c -f /etc/haproxy/haproxy.cfg
sudo systemctl enable --now haproxy
sudo systemctl reload haproxy
```

Uji pembagian trafik dari client atau server:

```bash
for i in 1 2 3 4; do curl -s http://192.168.10.10; done
```

## Output yang Diharapkan

```text
Configuration file is valid
Respon dari Web-Backend-1
Respon dari Web-Backend-2
Respon dari Web-Backend-1
Respon dari Web-Backend-2
```

> [!TIP]
> Selalu jalankan `haproxy -c -f /etc/haproxy/haproxy.cfg` sebelum me-restart layanan. Satu kesalahan ketik di `haproxy.cfg` dapat membuat layanan berhenti total.

## Kesalahan Umum

- **Port `80` sudah dipakai Nginx/Apache di server yang sama:** HAProxy gagal start (`cannot bind socket`). Hentikan atau pindahkan port web server lokal ke port lain (misalnya `8081` dan `8082`).
- **Lupa opsi `check`:** Jika backend mati, HAProxy tetap mengirim trafik sehingga sebagian client mendapat error `503 Service Unavailable`.

## Troubleshooting

1. Periksa status layanan: `sudo systemctl status haproxy`.
2. Cek port yang sedang mendengarkan: `sudo ss -tlnp | grep :80`.
3. Lihat log kesalahan terbaru: `sudo journalctl -u haproxy -n 30 --no-pager`.

## Latihan Praktik

1. Siapkan dua halaman HTML berbeda pada dua backend (`web1` dan `web2`), baik pada dua VM atau dua port lokal (`8081` dan `8082`).
2. Konfigurasikan HAProxy pada port `80` untuk membagi trafik secara `roundrobin`.
3. Matikan salah satu backend dan pastikan seluruh request tetap berhasil dilayani oleh backend yang aktif.

## Checklist Pengetahuan

- [ ] Saya memahami perbedaan frontend, backend, dan health check di HAProxy
- [ ] Saya dapat memvalidasi file konfigurasi HAProxy sebelum reload
- [ ] Saya sudah menguji skenario failover saat salah satu backend dimatikan
