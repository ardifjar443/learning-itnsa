---
title: Linux Mail Server dengan Postfix dan Dovecot
month: 2027-07
order: 1
difficulty: Lanjutan
duration: 45 menit
prerequisites: BIND9 DNS Server dan dasar administrasi layanan Linux
summary: Membangun server email internal di Debian Linux menggunakan Postfix (SMTP), Dovecot (IMAP), integrasi record MX di BIND9, dan verifikasi kirim/terima email.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan peran komponen Mail Server: **MTA (Postfix/SMTP)**, **MDA/IMAP (Dovecot)**, dan **MUA (Thunderbird/Webmail)**.
- Menambahkan record `MX` dan `A` untuk layanan email pada DNS BIND9.
- Mengonfigurasi Postfix dan Dovecot dengan format penyimpanan `Maildir/`.
- Menguji pengiriman dan penerimaan email antar user lokal menggunakan perintah diagnostik.

## Prasyarat

- Server Debian 12 dengan DNS BIND9 (`provinsi.local`) sudah aktif dan mengarah ke IP server email.
- Minimal dua akun pengguna lokal (contoh: `alice` dan `bob`).

## Penjelasan Konsep

Pada kisi-kisi LKS ITNSA tingkat Provinsi, layanan email sering digunakan sebagai salah satu skenario integrasi DNS + Linux:

- **SMTP (Postfix, TCP `25` / `587`):** bertugas **mengirim** email antar server atau dari client ke server.
- **IMAP (Dovecot, TCP `143` / `993`):** bertugas **mengambil/membaca** email yang sudah tersimpan di kotak masuk (`~/Maildir`) tanpa menghapusnya dari server.
- **DNS MX Record:** memberi tahu server lain ke host mana email untuk suatu domain harus dikirim.

## Contoh Praktis

Server `mail.provinsi.local` (`10.10.10.20/24`) menerima dan menyimpan email untuk domain `provinsi.local`.

```topology
title: Arsitektur Mail Server Internal (Postfix + Dovecot)
subtitle: Integrasi DNS MX Record, SMTP untuk pengiriman, dan IMAP untuk pembacaan mailbox
node cli1 [pc] "Client-Alice" ip: MUA (Mail Client) @ 0,0
node mail [linux] "mail.provinsi.local" ip: Postfix + Dovecot @ 1,0
node dns [linux] "DNS (BIND9)" ip: MX → mail.provinsi.local @ 1,1
node cli2 [pc] "Client-Bob" ip: MUA (Mail Client) @ 2,0
link cli1 -- mail "SMTP :25 / IMAP :143"
link mail -- cli2 "IMAP :143"
link mail -. dns "MX Lookup"
note: Pastikan format Maildir sama persis di Postfix (home_mailbox) dan Dovecot (mail_location).
```

## Perintah dan Konfigurasi

1. Tambahkan record **A** dan **MX** pada file zona forward BIND9 untuk `provinsi.local`:

```text
@       IN  MX  10 mail.provinsi.local.
mail    IN  A      10.10.10.20
```

2. Instal **Postfix** (pilih *Internet Site*, system mail name `provinsi.local`) dan **Dovecot**:

```bash
sudo apt update
sudo apt install -y postfix dovecot-imapd mailutils
```

3. Atur parameter inti Postfix di `/etc/postfix/main.cf`:

```bash
sudo postconf -e "myhostname = mail.provinsi.local"
sudo postconf -e "mydomain = provinsi.local"
sudo postconf -e "myorigin = \$mydomain"
sudo postconf -e "inet_interfaces = all"
sudo postconf -e "mydestination = \$myhostname, localhost.\$mydomain, localhost, \$mydomain"
sudo postconf -e "mynetworks = 127.0.0.0/8 10.10.10.0/24"
sudo postconf -e "home_mailbox = Maildir/"
```

4. Sesuaikan Dovecot di `/etc/dovecot/conf.d/10-mail.conf`:

```text
mail_location = maildir:~/Maildir
```

5. Restart kedua layanan dan uji pengiriman email lokal:

```bash
sudo systemctl restart postfix dovecot
echo "Uji email dari Alice ke Bob" | mail -s "Tes Provinsi" bob@provinsi.local
sudo ls -la /home/bob/Maildir/new/
```

## Output yang Diharapkan

```text
# Muncul file pesan baru di dalam Maildir/new/ milik penerima
total 12
drwx------ 2 bob bob 4096 Jul  1 10:15 .
drwx------ 5 bob bob 4096 Jul  1 10:15 ..
-rw------- 1 bob bob  482 Jul  1 10:15 1782900900.V801I2345.mail
```

> [!TIP]
> Gunakan `sudo postqueue -p` untuk mengecek apakah ada email yang tersangkut di antrean (*mail queue*), dan `sudo journalctl -u postfix -u dovecot -n 30` untuk melacak error autentikasi atau izin direktori.

## Kesalahan Umum

- **Format mailbox tidak seragam:** Postfix menyimpan ke `mbox` (`/var/mail/user`) sementara Dovecot membaca `Maildir` (`~/Maildir`), akibatnya kotak masuk client selalu kosong.
- **Record MX lupa diakhiri titik (`.`):** `mail.provinsi.local` tanpa titik di akhir akan dibaca sebagai `mail.provinsi.local.provinsi.local`.
- **Firewall `nftables` memblokir port `25` atau `143`:** Pengujian lokal berhasil tetapi client dari jaringan lain gagal terhubung.

## Troubleshooting

1. Uji resolusi MX: `dig MX provinsi.local +short`.
2. Cek port SMTP dan IMAP aktif: `sudo ss -tlnp | grep -E ':(25|143)\b'`.
3. Periksa log pengiriman: `sudo journalctl -u postfix --since "10 minutes ago" --no-pager`.
4. Validasi konfigurasi Postfix: `sudo postfix check`.

## Latihan Praktik

1. Siapkan dua akun user lokal (`user1` dan `user2`) beserta record `MX` di BIND9.
2. Kirim email bolak-balik antar kedua user dan pastikan pesan masuk ke `Maildir/new/` masing-masing.
3. Aktifkan *TLS/IMAPS* (`993`) atau tambahkan client GUI Thunderbird untuk menguji pengambilan email via jaringan.

## Checklist Pengetahuan

- [ ] Saya memahami alur kerja DNS MX, SMTP (Postfix), dan IMAP (Dovecot)
- [ ] Saya dapat menyamakan konfigurasi `Maildir/` pada Postfix dan Dovecot
- [ ] Saya dapat mendiagnosa antrean email dan log pengiriman
