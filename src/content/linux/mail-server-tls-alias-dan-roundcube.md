---
title: Mail Server Lengkap: TLS Negotiable, Alias, dan Webmail Roundcube
month: 2027-03
order: 5
difficulty: Menengah
duration: 75 menit
prerequisites: BIND9 (record MX), HTTPS dengan CA internal OpenSSL, Web Server Apache, dan Linux Mail Server dasar (Postfix dan Dovecot)
summary: Melengkapi mail server Postfix dan Dovecot dengan TLS negotiable (STARTTLS) pada SMTP 25 dan IMAP 143 memakai sertifikat CA internal, membuat akun virtual-sederhana dan alias email, menyajikan webmail Roundcube di mail.utara.site dengan HTTPS, serta menguji kirim-terima email.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Mengaktifkan TLS negotiable (STARTTLS) pada Postfix (port 25) dan Dovecot (port 143) memakai sertifikat dari CA internal.
- Membuat akun email `admin@` dan `user@` dengan password yang ditentukan.
- Membuat alias email agar surat untuk satu alamat diterima alamat lain.
- Memasang Roundcube dan menyajikannya di `mail.utara.site` dengan HTTPS.
- Menguji pengiriman email antar akun dan lewat alias, serta memverifikasi TLS.

## Prasyarat

- Materi Linux Mail Server dasar (Postfix, Dovecot, Maildir, record MX).
- Materi BIND9 Master-Slave (record MX dan `mail` pada zona).
- Materi HTTPS dengan CA Internal OpenSSL (penerbitan sertifikat).
- Materi Web Server dan Virtual Host Apache.

## Penjelasan Konsep

Pada materi mail dasar, email hanya berjalan antar user lokal tanpa enkripsi. Soal tingkat Provinsi meminta layanan yang lebih lengkap.

| Kebutuhan | Komponen |
|---|---|
| Kirim email (SMTP) | Postfix, port 25 |
| Baca email (IMAP) | Dovecot, port 143 |
| Enkripsi jalur | TLS negotiable (STARTTLS) |
| Antarmuka web | Roundcube |
| Alamat tambahan | Alias |
| Identitas server | Sertifikat `mail.utara.site` dari CA internal |

**TLS negotiable** berarti koneksi dimulai tanpa enkripsi lalu ditingkatkan lewat perintah `STARTTLS`, jika client mendukung. Ini berbeda dari TLS implisit pada port 465 atau 993.

| Parameter Postfix | Arti |
|---|---|
| `smtpd_tls_security_level = may` | TLS ditawarkan, tidak dipaksa (negotiable) |
| `smtpd_tls_security_level = encrypt` | TLS dipaksa |

| Parameter Dovecot | Arti |
|---|---|
| `ssl = yes` | TLS tersedia dan ditawarkan |
| `ssl = required` | TLS dipaksa |

**Alias** memetakan satu alamat ke alamat lain. Surat ke `contact@utara.site` akan masuk ke kotak surat `admin`.

> [!WARNING]
> Kunci privat sertifikat mail harus hanya dapat dibaca root dan layanan yang memerlukannya. Jangan menyalin kunci ke direktori yang dapat dibaca semua user.

## Contoh Praktis

`LINSRV1` menjalankan Postfix, Dovecot, Apache, dan Roundcube untuk domain `utara.site`. Sertifikat `mail.utara.site` diterbitkan dari CA `Jabar 2024 CA` pada `LINSRV2`.

```topology
title: Mail Server Utara Site
subtitle: Postfix, Dovecot, dan Roundcube dengan TLS dari CA internal
zone "Utara Site 192.168.10.0/24" 0,0 2,1
node srv1 [linux] "LINSRV1 Â· Mail" ip: 192.168.10.11/24 @ 0,0
node ca [linux] "LINSRV2 Â· CA" ip: 192.168.10.12/24 @ 2,0
node clt [pc] "LINCLT" ip: DHCP @ 1,1
link clt -- srv1 "SMTP 25 Â· IMAP 143 Â· HTTPS 443"
link ca -. srv1 "Sertifikat mail.utara.site"
note: Webmail diakses melalui https://mail.utara.site dari LINCLT.
```

| Elemen | Nilai |
|---|---|
| Domain | `utara.site` |
| Nama host mail | `mail.utara.site` |
| Akun | `admin@utara.site` dan `user@utara.site` |
| Password | `Skills39s` |
| Alias | `contact@utara.site` menuju `admin@utara.site` |
| Sertifikat | `/etc/ssl/mail/mail.utara.site.crt` dan `.key` |

## Perintah dan Konfigurasi

### 1. Memasang paket

```bash
apt update
DEBIAN_FRONTEND=noninteractive apt install -y postfix dovecot-imapd mailutils
```

Pilih tipe `Internet Site` dan nama sistem `utara.site` bila diminta.

### 2. Akun dan password

```bash
useradd -m -s /usr/sbin/nologin admin
useradd -m -s /usr/sbin/nologin user
echo 'admin:Skills39s' | chpasswd
echo 'user:Skills39s' | chpasswd
```

Akun ini adalah user sistem, sehingga alamat email-nya menjadi `admin@utara.site` dan `user@utara.site`.

### 3. Sertifikat dari CA internal

Terbitkan sertifikat dengan `CN = mail.utara.site` dari CA (lihat materi HTTPS dengan CA internal), lalu tempatkan:

```bash
mkdir -p /etc/ssl/mail
cp mail.utara.site.crt mail.utara.site.key cacert.pem /etc/ssl/mail/
chmod 600 /etc/ssl/mail/mail.utara.site.key
```

### 4. Konfigurasi Postfix

```bash
postconf -e "myhostname = mail.utara.site"
postconf -e "mydomain = utara.site"
postconf -e "myorigin = \$mydomain"
postconf -e "inet_interfaces = all"
postconf -e "mydestination = \$myhostname, localhost.\$mydomain, localhost, \$mydomain"
postconf -e "mynetworks = 127.0.0.0/8 192.168.10.0/24"
postconf -e "home_mailbox = Maildir/"
postconf -e "smtpd_tls_cert_file = /etc/ssl/mail/mail.utara.site.crt"
postconf -e "smtpd_tls_key_file = /etc/ssl/mail/mail.utara.site.key"
postconf -e "smtpd_tls_security_level = may"
postconf -e "smtp_tls_security_level = may"
postconf -e "alias_maps = hash:/etc/aliases"
```

### 5. Alias email

Tambahkan baris pada `/etc/aliases`:

```text
contact: admin
```

Lalu bangun ulang basis alias:

```bash
newaliases
postfix check
systemctl restart postfix
```

### 6. Konfigurasi Dovecot

Edit `/etc/dovecot/conf.d/10-mail.conf`:

```text
mail_location = maildir:~/Maildir
```

Edit `/etc/dovecot/conf.d/10-ssl.conf`:

```text
ssl = yes
ssl_cert = </etc/ssl/mail/mail.utara.site.crt
ssl_key = </etc/ssl/mail/mail.utara.site.key
```

Pastikan `/etc/dovecot/conf.d/10-auth.conf` memuat `disable_plaintext_auth = no` bila soal mengizinkan login tanpa TLS, lalu:

```bash
systemctl restart dovecot
```

### 7. Roundcube

Roundcube memerlukan web server dan basis data. Pada Debian 12:

```bash
apt install -y apache2 roundcube roundcube-sqlite3 php-intl
```

Jawab `Yes` untuk konfigurasi basis data otomatis (`dbconfig-common`) dan pilih `sqlite3` bila tidak memakai MySQL.

Edit `/etc/roundcube/config.inc.php`:

```text
$config['imap_host'] = 'localhost:143';
$config['smtp_host'] = 'localhost:25';
$config['smtp_user'] = '';
$config['smtp_pass'] = '';
$config['imap_conn_options'] = array('ssl' => array('verify_peer' => false, 'verify_peer_name' => false));
```

Buat virtual host HTTPS `/etc/apache2/sites-available/mail.conf`:

```text
<VirtualHost *:80>
    ServerName mail.utara.site
    Redirect permanent / https://mail.utara.site/
</VirtualHost>

<VirtualHost *:443>
    ServerName mail.utara.site
    DocumentRoot /usr/share/roundcube
    SSLEngine on
    SSLCertificateFile /etc/ssl/mail/mail.utara.site.crt
    SSLCertificateKeyFile /etc/ssl/mail/mail.utara.site.key
    <Directory /usr/share/roundcube>
        Require all granted
    </Directory>
</VirtualHost>
```

```bash
a2enmod ssl
a2ensite mail.conf
apachectl configtest
systemctl reload apache2
```

> [!NOTE]
> Apache pada `LINSRV1` juga melayani `www.utara.site` lewat HTTP. Virtual host berbasis nama memisahkan keduanya, jadi pastikan `ServerName` masing-masing berbeda.

### 8. Client mempercayai CA

Pada `LINCLT`:

```bash
cp cacert.pem /usr/local/share/ca-certificates/jabar2024.crt
update-ca-certificates
```

Impor CA juga pada browser bila memakai Firefox.

### 9. Uji kirim-terima dan alias

```bash
echo "Tes dari user" | mail -s "Tes 1" admin@utara.site
echo "Tes alias" | mail -s "Tes 2" contact@utara.site
ls /home/admin/Maildir/new/
sudo -u admin cat /home/admin/Maildir/new/* | head -20
```

Jalankan perintah `mail` sebagai user `user`. Untuk memeriksa TLS:

```bash
openssl s_client -connect mail.utara.site:25 -starttls smtp
openssl s_client -connect mail.utara.site:143 -starttls imap
```

### 10. Verifikasi

```bash
ss -tlnp | grep -E ':(25|143|443)\b'
postconf -n | grep -E 'tls|alias'
doveconf -n | grep -E 'ssl|mail_location'
postqueue -p
journalctl -u postfix -u dovecot --no-pager | tail -20
curl -I https://mail.utara.site
```

## Output yang Diharapkan

```text
$ openssl s_client -connect mail.utara.site:25 -starttls smtp
CONNECTED(00000003)
...
subject=CN = mail.utara.site
issuer=C = ID, O = LKS Jawa Barat, CN = Jabar 2024 CA
Verify return code: 0 (ok)
```

```text
$ ls /home/admin/Maildir/new/
1782900900.V801I2345.mail
1782900912.V801I2346.mail
```

Kedua surat, satu langsung ke `admin` dan satu lewat alias `contact`, muncul pada `Maildir/new/` milik `admin`. Halaman `https://mail.utara.site` menampilkan form login Roundcube tanpa peringatan sertifikat.

## Kesalahan Umum

- **Lupa `newaliases` setelah mengedit `/etc/aliases`:** Alias tidak berlaku.
- **Format mailbox berbeda antara Postfix dan Dovecot:** Kotak masuk client selalu kosong.
- **Nama sertifikat tidak sama dengan nama host:** `openssl` dan browser menampilkan peringatan.
- **Tanpa rantai CA pada client:** Verifikasi sertifikat gagal walau konfigurasi server benar.
- **`smtpd_tls_security_level = encrypt` saat soal meminta negotiable:** Client tanpa TLS ditolak.
- **Record MX atau A untuk `mail` tidak ada:** Email tidak dapat dikirim.
- **Virtual host Roundcube bentrok dengan situs lain:** Halaman yang tampil salah.
- **Kunci privat dapat dibaca user biasa:** Risiko keamanan.
- **Firewall memblokir 25, 143, atau 443:** Pengujian dari client gagal.

## Troubleshooting

Jika email tidak sampai atau webmail tidak terbuka:

1. `postqueue -p` dan `journalctl -u postfix` untuk melihat antrean dan galat pengiriman.
2. `postfix check` dan `doveconf -n` untuk memeriksa konfigurasi.
3. `dig MX utara.site` dan `dig mail.utara.site` memastikan DNS benar.
4. `openssl s_client` memeriksa TLS dan rantai sertifikat.
5. `tail -n 20 /var/log/apache2/error.log` untuk galat Roundcube.
6. Pastikan Roundcube terhubung ke `localhost:143` dan `localhost:25`.
7. Bila login webmail gagal, cek apakah akun ada dan password benar dengan `doveadm auth test admin Skills39s`.

## Latihan Praktik

1. Aktifkan TLS negotiable pada Postfix dan Dovecot dengan sertifikat CA internal dan buktikan dengan `openssl s_client -starttls`.
2. Buat akun `admin` dan `user`, lalu kirim email dari `user` ke `admin` dan buktikan masuk ke `Maildir/new/`.
3. Buat alias `contact` ke `admin`, kirim surat ke alias, dan buktikan diterima `admin`.
4. Pasang Roundcube di `mail.utara.site` dengan HTTPS dan buktikan login dari `LINCLT` tanpa peringatan sertifikat.
5. Ubah mode TLS menjadi dipaksa, amati dampaknya pada client tanpa TLS, lalu kembalikan.

## Checklist Pengetahuan

- [ ] Saya dapat membedakan TLS negotiable dan TLS dipaksa
- [ ] Saya dapat mengonfigurasi sertifikat CA internal pada Postfix dan Dovecot
- [ ] Saya dapat membuat alias email dan memverifikasinya
- [ ] Saya dapat memasang Roundcube dengan HTTPS di `mail.utara.site`
- [ ] Saya dapat menguji kirim-terima email dan TLS dari client
