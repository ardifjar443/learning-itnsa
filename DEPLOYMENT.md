# Panduan Memasang LMS LKS TJK di Hostinger (Shared Hosting)

Status: **belum pernah dicoba di server**. Bagian bertanda *(cek di hPanel)* bergantung pada paket hosting dan belum diverifikasi.

## 1. Yang harus dipastikan dulu

| Kebutuhan | Cara cek |
|---|---|
| PHP 8.3 atau lebih baru untuk web **dan** terminal | hPanel → PHP Configuration; di SSH: `php -v` |
| Akses SSH *(cek di hPanel)* | hPanel → Advanced → SSH Access |
| Composer 2 | di SSH: `composer --version` atau `composer2 --version` |
| Database MySQL | hPanel → Databases |
| Domain atau subdomain dengan SSL aktif | hPanel → Domains dan SSL |

Panduan ini mengandaikan ada SSH. Jika paket Anda tidak punya, jangan lanjutkan dulu; langkahnya berbeda.

Jika `php -v` di terminal lebih lama dari 8.3, pakai jalur lengkap PHP yang sesuai untuk semua perintah `php artisan` dan Composer.

## 2. Siapkan di komputer lokal

Jalankan test dan buat aset. Folder `laravel-public/build` tidak ikut Git, jadi harus diunggah terpisah.

```powershell
php artisan test
```

```powershell
npm run build:laravel
```

```powershell
git push origin main
```

## 3. Susunan folder di server

Kode aplikasi **tidak boleh** berada di dalam `public_html`; hanya isi `laravel-public/` yang boleh terbuka ke web.

```text
~/domains/DOMAIN/
  lms/                      <- seluruh proyek (git clone)
    laravel-public/         <- satu-satunya folder publik
  public_html  ->  lms/laravel-public   (symlink)
```

Untuk subdomain, folder publiknya bisa berbeda (misalnya `public_html/NAMA_SUBDOMAIN`). Lihat jalurnya di hPanel *(cek di hPanel)*, lalu buat symlink di jalur itu.

## 4. Pemasangan pertama (di SSH)

```bash
cd ~/domains/DOMAIN
git clone https://github.com/ardifjar443/learning-itnsa.git lms
cd lms
composer install --no-dev --optimize-autoloader
cp .env.example .env
php artisan key:generate
```

Jika repository privat, pasang deploy key SSH di GitHub terlebih dahulu.

Ganti folder publik dengan symlink. Folder lama diganti nama, bukan dihapus:

```bash
cd ~/domains/DOMAIN
mv public_html public_html.lama
ln -s "$PWD/lms/laravel-public" public_html
```

Unggah aset dari komputer lokal (ganti `PORT`, `USER`, `HOST` sesuai halaman SSH Access):

```powershell
scp -P PORT -r laravel-public/build USER@HOST:domains/DOMAIN/lms/laravel-public/
```

## 5. `.env` produksi

Buat database dan penggunanya di hPanel, lalu ubah baris ini di `lms/.env`. Jangan pernah memasukkan `.env` ke Git.

```dotenv
APP_NAME="LMS LKS TJK"
APP_ENV=production
APP_DEBUG=false
APP_URL=https://DOMAIN
APP_LOCALE=id

LOG_LEVEL=warning

DB_HOST=localhost
DB_DATABASE=NAMA_DATABASE
DB_USERNAME=NAMA_PENGGUNA
DB_PASSWORD=PASSWORD_DATABASE

SESSION_DRIVER=file
SESSION_SECURE_COOKIE=true
CACHE_STORE=file
```

`APP_ENV=production` juga mencegah seeder membuat akun uji.

## 6. Database, konten, dan admin

Mulai dari database **kosong**. Jangan menyalin database lokal: di dalamnya ada akun uji berpassword contoh.

```bash
php artisan migrate --force
php artisan content:import
php artisan app:create-admin
php artisan optimize
chmod -R u+rwX storage bootstrap/cache
```

`content:import` memasukkan materi, latihan, dan roadmap ITNSA. Aman diulang: baris yang sudah ada tidak ditimpa.

## 7. Batas unggah

Jawaban siswa dibatasi 10 MB oleh aplikasi. Di hPanel → PHP Configuration *(cek di hPanel)*, pastikan `upload_max_filesize` minimal `12M` dan `post_max_size` minimal `16M`.

## 8. Periksa sesudah terpasang

- [ ] `https://DOMAIN/` menampilkan halaman depan lengkap dengan gayanya.
- [ ] `http://` dialihkan ke `https://`.
- [ ] `https://DOMAIN/.env` dan `https://DOMAIN/composer.json` menghasilkan 404.
- [ ] `https://DOMAIN/uji-inertia` menghasilkan 404.
- [ ] Login admin berhasil.
- [ ] Di menu **Bidang**, tekan **Aktifkan**. Bidang hasil impor berstatus nonaktif, dan selama itu siswa tidak bisa membuka kelasnya.
- [ ] Buat satu kelas dan satu siswa percobaan: buka materi dan roadmap, kirim berkas 9 MB, lalu nilai.
- [ ] Salah password 6 kali: muncul pesan "Terlalu banyak percobaan".

Jika Hostinger memakai CDN atau proxy di depan situs *(cek di hPanel)*, semua pengunjung bisa terbaca sebagai satu IP sehingga batas login per IP (30) cepat habis. Matikan CDN atau atur *trusted proxies* sebelum dipakai satu kelas.

Jika muncul error 500, lihat `storage/logs/laravel.log`.

## 9. Memperbarui

Cadangkan dulu (bagian 10), lalu:

```bash
cd ~/domains/DOMAIN/lms
php artisan down
git pull --ff-only
composer install --no-dev --optimize-autoloader
php artisan migrate --force
php artisan optimize
```

Jika tampilan berubah, jalankan `npm run build:laravel` di lokal dan unggah lagi folder `build` (bagian 4). Sesudah itu:

```bash
php artisan up
```

## 10. Cadangan

Dua hal yang tidak ada di Git: database dan berkas jawaban siswa. Jalankan berkala, lalu **unduh** hasilnya ke komputer lain.

```bash
cd ~/domains/DOMAIN
mysqldump --no-tablespaces -u NAMA_PENGGUNA -p NAMA_DATABASE | gzip > db-$(date +%F).sql.gz
tar -czf berkas-$(date +%F).tar.gz -C lms/storage/app private   # lampiran siswa dan gambar materi
```

Simpan juga salinan `lms/.env` di tempat aman.

---

# Email aktivasi akun (Brevo)

Admin hanya mendaftarkan email. Pemiliknya menerima tautan (berlaku 7 hari), lalu membuat nama dan password sendiri.

1. Di Brevo, verifikasi alamat pengirim (menu **Senders**) dan buat **API key** (bukan SMTP key).
2. Isi `.env` di server (jangan di-commit):

```
APP_NAME="LMS LKS TJK"
APP_URL=http://127.0.0.1:8000
MAIL_FROM_ADDRESS="alamat-yang-diverifikasi"
BREVO_API_KEY="..."
```

`APP_URL` menjadi awalan tautan di email, jadi harus alamat yang bisa dibuka penerima. `127.0.0.1` hanya bisa dibuka di komputer server.

3. Jalankan `php artisan migrate` (menambah kolom `users.invited_at`), lalu `php artisan config:clear`.

Di Wasmer, simpan sebagai secret lalu unggah ulang:

```powershell
wasmer app secrets create BREVO_API_KEY "..."
```

```powershell
wasmer app secrets create MAIL_FROM_ADDRESS "..."
```

Kalau Brevo mengaktifkan pembatasan IP (**Authorised IPs**), IP server harus didaftarkan atau pembatasannya dimatikan. Email yang gagal tidak menghapus akun: tekan **Kirim ulang** di menu Akun. Penyebab gagalnya tercatat di log (`status` dan `code` dari Brevo).

# Uji coba di Wasmer (wasmer.app)

Status: **belum pernah dicoba di server**. Disusun dari dokumentasi Wasmer pada 23 Desember 2026.

**Pakai data percobaan saja**, bukan data siswa asli: paket gratis (Hobby) untuk proyek pribadi/non-komersial, database hanya 100 MB di Prancis.

## 1. Pasang CLI dan masuk

Buat akun di https://wasmer.io, lalu di PowerShell:

```powershell
iwr https://win.wasmer.io -useb | iex
```

```powershell
wasmer login
```

## 2. Susun folder unggahan

Commit dulu; skrip mengambil isi commit terakhir.

```powershell
powershell -ExecutionPolicy Bypass -File deploy/wasmer/siapkan.ps1
```

Buka `.wasmer-dist/app.yaml`: isi `owner` dengan username Wasmer. Kalau `name` sudah dipakai orang, ganti `name` dan `APP_URL`.

## 3. Kunci aplikasi dan unggah

```powershell
cd .wasmer-dist
```

```powershell
php artisan key:generate --show
```

```powershell
wasmer deploy
```

```powershell
wasmer app secrets create APP_KEY "tempel-hasil-key-generate"
```

Kalau secret belum terbaca, jalankan `wasmer deploy` sekali lagi.

## 4. Isi database (dari komputer lokal)

Ambil host, port, nama, pengguna, dan password database:

```powershell
wasmer app database list --with-password
```

Di jendela PowerShell **baru** (agar variabel ini hilang saat ditutup), dari folder `.wasmer-dist`:

```powershell
$env:DB_CONNECTION="mysql"; $env:DB_HOST="..."; $env:DB_PORT="..."; $env:DB_DATABASE="..."; $env:DB_USERNAME="..."; $env:DB_PASSWORD="..."; $env:DB_SSL="true"
```

```powershell
php artisan migrate --force
```

```powershell
php artisan content:import
```

```powershell
php artisan app:create-admin
```

Masuk ke situs, buka menu **Bidang**, lalu **Aktifkan**.

## 5. Yang perlu diperiksa

- [ ] Halaman depan tampil lengkap dengan gayanya (bila polos, aset diminta lewat `http://`).
- [ ] Login bertahan sesudah pindah halaman.
- [ ] Gambar di materi tampil; unggah jawaban berupa berkas, lalu unduh.
- [ ] Sesudah `wasmer deploy` ulang, berkas itu masih ada.

Memperbarui: commit, jalankan `siapkan.ps1`, lalu `wasmer deploy` dari `.wasmer-dist` (dan `migrate` bila ada migration baru). Mengubah nama `volumes` di `app.yaml` menghapus isinya.

