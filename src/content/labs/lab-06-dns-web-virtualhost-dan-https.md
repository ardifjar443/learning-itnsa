---
title: Lab 06: DNS BIND9, Web Virtual Host, dan HTTPS CA Internal
track: linux
month: 2027-02
order: 6
difficulty: Menengah
duration: 120 menit
tools: VMware Workstation / ESXi, ISO Debian 12, Terminal SSH, Browser dan klien DNS pada PC client
summary: Membangun layanan infrastruktur inti pada satu server Debian, yaitu DNS dengan forward dan reverse zone, web server dengan dua virtual host, dan HTTPS memakai sertifikat dari CA internal.
---

## Tujuan Lab

- Peserta mampu menyediakan layanan resolusi nama internal untuk domain lokal.
- Peserta mampu menyajikan lebih dari satu situs pada satu web server.
- Peserta mampu mengamankan situs dengan sertifikat yang diterbitkan CA internal dan dipercaya client.

## Alat yang Dibutuhkan

- 1 VM Debian 12 Server (`srv1`) dengan akses SSH
- 1 PC Client (Linux atau Windows) pada jaringan yang sama
- Terminal SSH dan browser pada komputer client

## Topologi dan Lingkungan

Server `srv1` memakai IP `192.168.30.10/24` dengan gateway `192.168.30.1`. `PC-Client` berada pada jaringan `192.168.30.0/24` dengan alamat `192.168.30.20/24` dan memakai `srv1` sebagai DNS.

```topology
title: Lab 06 — DNS BIND9, Virtual Host & HTTPS CA
subtitle: Satu server layanan melayani resolusi domain internal dan akses web aman
node gw [router] "Gateway" ip: 192.168.30.1/24 @ 1,0
node srv [linux] "srv1" ip: 192.168.30.10/24 @ 0,1
node pc [pc] "PC-Client" ip: 192.168.30.20/24 @ 2,1
link gw -- srv "192.168.30.0/24"
link gw -- pc "192.168.30.0/24"
link pc -. srv "DNS :53 / HTTPS :443"
note: Pasang sertifikat Root CA internal pada PC-Client agar browser mempercayai HTTPS tanpa peringatan.
```

Rencana domain dan layanan:

| Elemen | Nilai |
|---|---|
| Domain | `lks.local` |
| Nama server DNS | `ns1.lks.local` (`192.168.30.10`) |
| Situs 1 | `www.lks.local` (`192.168.30.10`) |
| Situs 2 | `intranet.lks.local` (`192.168.30.10`) |
| Alias | `web.lks.local` menuju `www.lks.local` |
| Host tambahan | `pc1.lks.local` (`192.168.30.20`) |
| Reverse zone | `30.168.192.in-addr.arpa` |
| Nama CA internal | `LKS-CA` |

Isi situs:

| Situs | Direktori | Isi halaman |
|---|---|---|
| `www.lks.local` | direktori khusus situs | Teks `Selamat Datang di WWW LKS` |
| `intranet.lks.local` | direktori khusus situs | Teks `Portal Intranet LKS` |

## Soal Praktik

Kerjakan seluruh konfigurasi secara mandiri. Peserta bebas menentukan cara dan urutan kerja.

- Pasang layanan DNS pada `srv1` dan buat zona `lks.local` beserta reverse zone sesuai tabel.
- Daftarkan seluruh nama dan alias pada tabel, termasuk catatan NS untuk `ns1`.
- Batasi layanan DNS agar hanya melayani query dari jaringan `192.168.30.0/24` dan meneruskan query domain lain ke DNS luar yang tersedia.
- Pasang web server dan buat dua virtual host berbasis nama dengan direktori dan halaman terpisah sesuai tabel.
- Pastikan masing-masing situs memiliki berkas log akses dan log kesalahan sendiri.
- Bangun CA internal bernama `LKS-CA`, lalu terbitkan sertifikat untuk kedua situs dengan nama yang sesuai.
- Aktifkan HTTPS pada kedua virtual host menggunakan sertifikat tersebut.
- Arahkan seluruh akses HTTP agar otomatis dialihkan ke HTTPS.
- Atur `PC-Client` agar memakai `srv1` sebagai DNS dan mempercayai `LKS-CA`.
- Pastikan seluruh layanan aktif otomatis setiap kali server dihidupkan.
- Verifikasi seluruh hasil dari `PC-Client`, termasuk resolusi nama maju dan balik, serta akses kedua situs lewat browser.

## Hasil yang Diharapkan

- Query nama untuk `www`, `intranet`, `web`, `ns1`, dan `pc1` mengembalikan alamat yang sesuai tabel.
- Query balik untuk `192.168.30.10` dan `192.168.30.20` mengembalikan nama yang tepat.
- `web.lks.local` terselesaikan sebagai alias dari `www.lks.local`.
- Query dari luar jaringan `192.168.30.0/24` ditolak oleh server DNS.
- Mengakses `www.lks.local` dan `intranet.lks.local` menampilkan halaman berbeda sesuai tabel.
- Akses `http://` ke kedua situs dialihkan ke `https://`.
- Browser pada `PC-Client` menampilkan koneksi aman tanpa peringatan sertifikat untuk kedua situs.
- Setiap situs menulis catatan akses pada log miliknya sendiri.
- Seluruh layanan kembali aktif setelah `srv1` di-reboot.

## Kriteria Penilaian

- [ ] Forward zone memuat semua catatan A, NS, dan CNAME sesuai tabel, dan reverse zone mengembalikan nama dengan benar
- [ ] Layanan DNS hanya melayani jaringan `192.168.30.0/24` dan meneruskan query domain lain
- [ ] Dua virtual host berbasis nama menyajikan halaman yang benar dan memiliki log terpisah
- [ ] CA internal `LKS-CA` menerbitkan sertifikat yang cocok dengan nama kedua situs
- [ ] HTTPS aktif pada kedua situs dan akses HTTP dialihkan ke HTTPS
- [ ] `PC-Client` mempercayai CA dan tidak menampilkan peringatan sertifikat
- [ ] Seluruh layanan aktif otomatis setelah reboot
