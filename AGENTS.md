# Panduan Agen untuk Mengelola Konten

Dokumen ini dipakai oleh AI agent atau kontributor saat menambah atau mengubah materi, soal latihan, modul, roadmap, atau kompetensi.

## Sumber Kebenaran Konten

- Materi inti tingkat Kabupaten ada di `src/content/linux/` (**Client Server Environment** — fokus Linux + pendahuluan Windows Server) dan `src/content/network/` (**Network Systems - Cisco Packet Tracer**).
- Materi tambahan tingkat Provinsi ada di `src/content/troubleshooting/` (**Network Troubleshooting - Packet Tracer**) dan `src/content/devops/` (**Infrastructure Programmable & Automation**).
- Soal latihan ada di `src/content/labs/`.
- Roadmap ada di `src/content/roadmap.md`.
- Kompetensi ada di `src/content/kompetensi.md`.
- Template materi ada di `src/content/_template.md`.
- Template soal latihan ada di `src/content/labs/_template.md`.
- Parser konten ada di `src/lib/content.js`; ubah hanya jika format frontmatter atau Markdown perlu ditambah.

Jangan menambahkan konten langsung ke komponen React saat konten dapat dikelola sebagai Markdown.

**LMS (Laravel), sejak 23 Desember 2026:** isi materi dan latihan LMS disimpan di database. File di `src/content/` tetap menjadi sumber situs statis dan bahan impor awal (`php artisan content:import`, tidak menimpa baris yang sudah ada). Perubahan file sesudah impor tidak otomatis masuk ke LMS, dan suntingan di LMS tidak kembali ke file.

## Pemetaan Nama Modul (Slug Tetap)

| Slug Folder | Nama Tampil (`title`) | Short Title | Tahap |
|---|---|---|---|
| `linux` | Client Server Environment | Client Server | Kabupaten (fokus Linux + pendahuluan Windows Server) |
| `network` | Network Systems - Cisco Packet Tracer | Network Systems | Kabupaten |
| `troubleshooting` | Network Troubleshooting - Packet Tracer | Troubleshooting | Provinsi |
| `devops` | Infrastructure Programmable & Automation | Infra Automation | Provinsi |

## Log Perubahan Terbaru

- **19 Des 2026 (Rename Modul):** Mengubah nama tampil 4 modul menjadi **Client Server Environment** (`linux`), **Network Systems - Cisco Packet Tracer** (`network`), **Network Troubleshooting - Packet Tracer** (`troubleshooting`), dan **Infrastructure Programmable & Automation** (`devops`) tanpa mengubah slug folder/rute/`localStorage`. Label UI di `Home.jsx`, `Materials.jsx`, `Roadmap.jsx`, `Labs.jsx`, dan `ExerciseCard.jsx` ikut disinkronkan.
- **19 Des 2026 (Format Topologi Reusable):** Menambahkan komponen `src/components/TopologyDiagram.jsx` + gaya Light/Dark di `src/materials.css` + integrasi ` ```topology ` / ` ```topologi ` di `src/components/MarkdownRenderer.jsx` sehingga materi dan soal latihan bisa menampilkan diagram topologi interaktif tanpa membuat file gambar lebih dulu.
- **19 Des 2026 (Materi & Lab Kabupaten):** Menambahkan `src/content/linux/pendahuluan-windows-server.md`, `src/content/linux/pengayaan-reverse-proxy-haproxy.md`, `src/content/labs/lab-12-integrasi-client-server-linux.md`, dan `src/content/labs/lab-13-pengenalan-topologi-windows-server.md` untuk melengkapi modul Client Server Environment (Kabupaten) beserta bekal awal Windows Server.
- **20 Des 2026 (Integrasi Diagram Topologi):** Menambahkan blok diagram ` ```topology ` ke 5 materi Network (`vlan-access-port-dan-trunking.md`, `inter-vlan-routing.md`, `ospf-single-area.md`, `hsrp-redundansi-gateway.md`, `nat-statis-dinamis-dan-pat.md`) dan 5 lab Kabupaten (`lab-01`, `lab-03`, `lab-05`, `lab-06`, `lab-07`) serta pada 2 materi & 2 lab baru.
- **20 Des 2026 (Layout Reader & Sinkronisasi Roadmap):** Memperlebar container baca materi `.shell.reader-wrap` (`min(1480px, calc(100% - 36px))`) dan merampingkan kolom sidebar/TOC di `src/materials.css` agar konten tengah (teks, tabel, kode, topologi) tampil lega; menyinkronkan nama modul tersisa di `src/content/roadmap.md` dan `src/components/RoadmapMap.jsx` serta menambahkan topik pendahuluan Windows Server di bulan `2026-12`.
- **20 Des 2026 (Topologi Sisa Materi Network):** Menambahkan blok ` ```topology ` ke 9 materi Network tersisa (`acl-standard-dan-extended`, `dhcp-router-dan-relay`, `integrasi-topologi-dari-requirement`, `ipv6-dasar-dan-static-route`, `port-security-switch`, `static-dan-default-route`, `stp-rstp-dan-etherchannel`, `vpn-site-to-site-gre-ipsec`, `troubleshooting-konektivitas-dan-routing`).
- **20 Des 2026 (Topologi Sisa Materi Client Server):** Menambahkan blok ` ```topology ` ke 9 materi Client Server/Linux (`bind9-dns-server`, `dhcp-server`, `web-server-virtual-host`, `https-ca-internal-openssl`, `firewall-nftables`, `file-sharing-samba`, `vpn-server-openvpn`, `ssh-hardening-backup-recovery`, `integrasi-layanan-dan-otomasi-bash`).
- **20 Des 2026 (Topologi Sisa Lab Kabupaten):** Menambahkan blok ` ```topology ` ke 5 lab tersisa (`lab-04`, `lab-08`, `lab-09`, `lab-10`, `lab-11`). `lab-02` tetap mempertahankan aset gambar `images/topologi-dasar.svg`.
- **20 Des 2026 (Perbaikan Layout Topologi):** Memperbarui `src/components/TopologyDiagram.jsx` dan `src/materials.css` dengan jarak antar-node lebih lega (`COL_GAP=290`, `ROW_GAP=166`), anchor tepi kotak perangkat, jalur lengkung otomatis untuk link yang melewati node lain atau paralel, resolusi tabrakan label iteratif (anti-tumpuk antar label maupun node), garis bantu tipis jika label bergeser, dan layer label paling atas agar seluruh penghubung terbaca jelas.
- **20 Des 2026 (Materi & Lab Client Server Provinsi):** Menambahkan 5 materi Client Server Environment tingkat Provinsi (`windows-server-ad-ds-dan-dns.md`, `windows-server-dhcp-failover-dan-gpo.md`, `windows-server-iis-smb-dan-ca.md`, `linux-mail-server-dan-webmail.md`, `integrasi-hybrid-linux-dan-windows-server.md`) lengkap dengan diagram ` ```topology ` serta `lab-14-windows-server-adds-dhcp-gpo.md`, dan memperbarui `src/content/linux/_modul.md` serta `src/content/roadmap.md` (`2027-06` & `2027-07`).
- **20 Des 2026 (Materi & Lab Infra Automation Provinsi):** Menambahkan 5 materi **Infrastructure Programmable & Automation** mengacu pada soal LKS Provinsi 2024 Modul B (`ansible-arsitektur-inventory-dan-idempotensi.md`, `ansible-otomasi-linux-hostname-dns-dan-client.md`, `ansible-otomasi-nginx-jinja2-dan-users-csv.md`, `ansible-otomasi-windows-server-winrm.md`, `ansible-verifikasi-debugging-dan-best-practice.md`), menambahkan `lab-15-otomasi-ansible-linux-dan-windows.md`, dukungan filter/badge track `devops` di `Labs.jsx` & `ExerciseCard.jsx`, serta memperbarui `src/content/devops/_modul.md` & `src/content/roadmap.md`.

- **20 Des 2026 (Penyesuaian Network Systems dengan Modul A Provinsi 2024):** Setelah audit cakupan terhadap soal Modul A, ditambahkan 6 materi Network yang belum ada tanpa menghapus materi lama (`konfigurasi-dasar-seluruh-perangkat`, `vtp-v2-sinkronisasi-vlan`, `link-wan-serial-dan-loopback`, `pat-acl-bernama-dan-ssh-v2-isp`, `hsrp-v1-v2-dan-interface-tracking`, `studi-kasus-modul-a-provinsi-2024`), `lab-16-simulasi-modul-a-provinsi-2024.md`, serta topik baru di `src/content/network/_modul.md` dan `src/content/roadmap.md`.

- **20 Des 2026 (Penyesuaian Client Server dengan Modul C Provinsi 2024):** Setelah audit cakupan terhadap soal Modul C, ditambahkan 7 materi Client Server yang belum ada tanpa menghapus materi lama (`bind9-master-slave-dan-forward-zone`, `web-header-basic-auth-dan-file-server`, `mail-server-tls-alias-dan-roundcube`, `load-balancer-haproxy-https-dan-nginx-reverse-proxy`, `firewall-antar-site-stateful-dnat-dns-dan-icmp`, `ssh-user-file-port-kustom-dan-key-based`, `windows-server-iis-basic-auth-dan-backup`), `lab-17-simulasi-modul-c-provinsi-2024.md`, serta topik baru di `src/content/linux/_modul.md` dan `src/content/roadmap.md`.

## Menambah Materi atau Sub Bab

1. Salin `src/content/_template.md`.
2. Simpan ke folder modul yang sesuai di `src/content/` dengan nama file huruf kecil dan pemisah `-`.
3. Isi frontmatter: `title`, `month`, `order`, `difficulty`, `duration`, `prerequisites`, dan `summary`.
4. Pertahankan struktur pembelajaran yang ada pada template.
5. Pastikan seluruh perintah dan contoh sesuai lingkungan Debian/Cisco yang dipakai aplikasi.
6. Jangan mengubah slug secara sembarang karena slug juga dipakai untuk riwayat selesai dan tautan.

## Menambah atau Mengubah Soal Latihan

1. Salin `src/content/labs/_template.md`.
2. Simpan ke `src/content/labs/` dengan nama `lab-XX-nama-latihan.md`.
3. Isi frontmatter: `title`, `track`, `month`, `order`, `difficulty`, `duration`, `tools`, dan `summary`.
4. Gunakan istilah `Latihan` pada antarmuka. Isi soal menggunakan format:
   - `## Tujuan Lab`
   - `## Alat yang Dibutuhkan`
   - `## Topologi dan Lingkungan`
   - `## Soal Praktik`
   - `## Hasil yang Diharapkan`
   - `## Kriteria Penilaian`
5. Bagian `Soal Praktik` harus menyebutkan tugas yang harus dikerjakan, bukan urutan langkah atau perintah selesai.
6. `Hasil yang Diharapkan` harus mendeskripsikan kondisi akhir yang dapat diamati atau diuji.
7. Jangan menyertakan contoh command, konfigurasi, atau walkthrough solusi.
8. Jika soal membutuhkan aset topologi, gunakan blok kode ` ```topology ` (direkomendasikan agar bisa langsung tampil tanpa membuat gambar dulu) atau simpan gambar ke `src/content/labs/images/` atau folder aset publik yang sudah dipakai.

## Format Topologi Reusable (` ```topology `)

Seluruh materi maupun soal latihan mendukung diagram topologi interaktif langsung di dalam Markdown tanpa file gambar eksternal melalui `src/components/TopologyDiagram.jsx` (terhubung di `src/components/MarkdownRenderer.jsx`):

````markdown
```topology
title: Judul Topologi
subtitle: Keterangan singkat (opsional)
zone "Nama Segmen" 0,1 2,2
node r1 [router] "R1-Gateway" ip: 192.168.10.1/24 @ 1,0
node sw1 [switch] "SW1" @ 1,1
node srv [linux] "Debian Server" ip: 192.168.10.10/24 @ 0,2
node ws [winserver] "Win Server" ip: 192.168.10.20/24 @ 1,2
node pc1 [pc] "PC-Client" ip: 192.168.10.50/24 @ 2,2
link r1 == sw1 "G0/0 ↔ G0/1 (Trunk)"
link sw1 -- srv "Fa0/2 · VLAN 10"
link sw1 -- ws "Fa0/3 · VLAN 10"
link sw1 -. pc1 "Fa0/4 · VLAN 20"
note: Catatan tambahan (opsional)
```
````

- Tipe node: `router`, `switch`, `l3switch`, `server`, `linux`, `winserver`, `pc`, `laptop`, `cloud`, `firewall`, `ap`.
- Tipe link: `--` (kabel biasa), `==` (trunk/EtherChannel), `-.` (logis/VPN/wireless).
- Posisi grid `@ col,row` opsional (mendukung desimal) dan otomatis menyesuaikan tema Light/Dark.

## Menambah atau Mengubah Modul

- Modul Linux, Network, Troubleshooting, dan DevOps masing-masing didefinisikan oleh file `_modul.md` di foldernya.
- Frontmatter wajib minimal berisi `title`, `shortTitle`, `difficulty`, dan `summary`.
- Daftar kurikulum modul ditulis sebagai daftar Markdown `- Nama topik`.
- Jika menambah modul baru, daftarkan foldernya pada glob dan urutan modul di `src/lib/content.js`.

## Mengubah Roadmap

Roadmap memakai format:

```markdown
## 2027-01 | Judul Bulan

### Tingkat
Kabupaten

### Level
Pemula

### Tujuan
Tulis tujuan fase dalam satu paragraf.

### Linux
- Topik Linux

### Network
- Topik Network

### Troubleshooting
- Topik Troubleshooting, bila masuk tahap Provinsi

### DevOps
- Topik DevOps, bila masuk tahap Provinsi

### Praktik
- Tugas latihan

### Output
Tuliskan output yang diharapkan pada akhir bulan.
```

Urutan bulan ditentukan oleh urutan blok di file. `Tingkat` membedakan Kabupaten dan Provinsi, sedangkan `Level` mengatur warna node pada peta visual. Tautan materi hanya muncul jika modul memiliki sub bab dengan bulan yang sama.

## Mengubah Kompetensi

Format di `src/content/kompetensi.md` adalah:

```text
- id | Deskripsi kompetensi
```

Pertahankan ID agar status checklist yang tersimpan di browser tidak berubah.

## Batas Perubahan

- Buat perubahan terkecil yang lengkap.
- Jangan mengganti rute `/lab` atau key LocalStorage seperti `itnsa-done-labs` tanpa kebutuhan yang jelas.
- Jangan menghapus konten lama atau membuang aset yang masih dirujuk.
- Setelah mengubah konten atau parser, jalankan `npm run build`.
- Jika mengubah format parser atau menambah data yang dibaca React, update dokumentasi dan `PROGRESS.md`.

---

# Panduan Pengembangan LMS Dinamis (Prioritas Utama)

## Tujuan Proyek

Mengembangkan website pembelajaran ITNSA yang saat ini berbasis React + Vite + GitHub Pages menjadi LMS dinamis yang dapat digunakan siswa, instruktur/guru, dan admin.

Pengembangan harus dilakukan bertahap dalam tugas-tugas kecil karena agent dapat menggunakan model AI gratis dengan batas token/konteks. Jangan mencoba membangun seluruh LMS dalam satu kali pengerjaan.

## Keputusan Arsitektur yang Sudah Disepakati

- Backend: Laravel.
- Frontend: React JSX melalui Inertia.js.
- Database: MySQL.
- Styling: pertahankan pendekatan dan komponen UI proyek yang sudah ada; gunakan Tailwind jika memang sudah menjadi bagian stack atau setelah audit kebutuhan.
- Build frontend: Vite + npm.
- Bahasa frontend: JavaScript JSX, bukan TypeScript/TSX.
- Package manager: npm, bukan Yarn.
- Hosting aplikasi LMS: Hostinger shared hosting yang mendukung versi PHP, Composer, ekstensi, dan kebutuhan Laravel yang dipakai.
- Autentikasi: session-based Laravel authentication.
- Otorisasi: middleware, policies, dan validasi server-side.
- Jangan membuat React SPA terpisah dengan REST API sebagai arsitektur default. Gunakan Laravel + Inertia agar frontend dan backend menjadi satu aplikasi.
- Jangan menambahkan layanan berbayar atau infrastruktur yang membutuhkan biaya tanpa persetujuan pengguna.
- Jangan mengasumsikan fitur, versi, konfigurasi hosting, atau dependency sudah tersedia sebelum memeriksa repository dan environment.

## Prioritas Produk

### Prioritas sekarang: LMS

Fokus sampai LMS inti berjalan dengan baik:
1. Audit dan pahami aplikasi statis yang sudah ada.
2. Rancang struktur aplikasi Laravel + Inertia tanpa merusak konten dan pengalaman belajar yang sudah ada.
3. Siapkan autentikasi dan role.
4. Siapkan fondasi multi-kompetisi.
5. Kelola kelas, keanggotaan, dan siswa.
6. Kelola materi dan modul.
7. Kelola tugas/latihan.
8. Kumpulkan jawaban atau hasil pengerjaan siswa.
9. Siapkan penilaian instruktur dan/atau penilaian otomatis untuk tipe soal yang memang dapat diperiksa otomatis.
10. Simpan progress belajar dan tampilkan dashboard siswa serta instruktur.
11. Siapkan administrasi, keamanan, pengujian, dan deployment.

### Prioritas nanti: Virtual Lab

Virtual Lab BUKAN bagian dari tahap implementasi LMS awal. Jangan mulai memasang GNS3, Docker lab, EVE-NG, atau membuat server praktikum saat ini.

Namun, desain LMS harus menyediakan ruang integrasi di masa depan tanpa mengimplementasikannya sekarang. Rencana jangka panjang:
- Cisco Lab, kemungkinan menggunakan GNS3/QEMU.
- Linux Lab, kemungkinan menggunakan container Docker.
- Keduanya akan dikelola oleh satu Virtual Lab Manager dengan provider yang berbeda.
- Akses praktikum melalui browser menggunakan gateway yang aman.
- Hasil evaluasi lab dapat dikirim kembali ke LMS.
- Lab akan ditempatkan pada server fisik sekolah, terpisah dari hosting LMS.
- Detail perangkat keras, kapasitas, lisensi image Cisco, jaringan, keamanan, dan biaya harus divalidasi sebelum implementasi.

Untuk saat ini, cukup siapkan konsep integrasi yang longgar, misalnya metadata tipe aktivitas `external_lab` atau kontrak integrasi yang terdokumentasi ketika memang diperlukan. Jangan membuat tabel, API, service, atau UI Virtual Lab terlalu dini tanpa kebutuhan tahap aktif.

## Kebutuhan Fungsional LMS

Sistem direncanakan mendukung:

### Role pengguna
- `admin`: mengelola konfigurasi, pengguna, kompetisi, dan data global.
- `instructor`: mengelola kelas yang menjadi tanggung jawabnya, materi/tugas kelas, memeriksa submission, memberi nilai, dan melihat progress siswa.
- `student`: mengikuti kompetisi/kelas, membaca materi, mengerjakan latihan/tugas, melihat nilai, dan memantau progress sendiri.

Jangan hanya mengandalkan penyembunyian tombol di frontend. Semua akses wajib diverifikasi di backend. Instruktur hanya boleh mengakses kelas dan submission yang menjadi kewenangannya. Siswa hanya boleh mengakses data miliknya dan materi yang memang tersedia untuknya.

### Multi-kompetisi
Produknya adalah **LMS LKS TJK** yang menampung banyak bidang (ITNSA, IT Cabling, dan lain-lain). Di UI LMS sebut "Bidang"; jangan menulis ITNSA sebagai nama aplikasi. Situs statis lama tetap khusus ITNSA.

LMS harus dirancang agar dapat menampung beberapa bidang kompetisi, bukan hanya ITNSA. ITNSA menjadi kompetisi pertama. Bidang lain yang mungkin ditambahkan kelak antara lain Web Technologies, Cyber Security, Cloud Computing, dan bidang lain.

Hindari menanam nama `ITNSA` secara permanen pada seluruh tabel, model, route, atau logika bisnis. Gunakan entitas/relasi kompetisi dan slug yang fleksibel. Jangan membuat sistem plugin kompleks jika relasi database sederhana sudah mencukupi.

### Konten yang sudah ada
Konten Markdown dan struktur React yang saat ini ada merupakan aset penting. Jangan menghapus, menulis ulang, atau memindahkan konten secara massal sebelum audit.

Perhatikan sumber kebenaran konten yang tercantum pada bagian awal dokumen ini, termasuk:
- `src/content/linux/`
- `src/content/network/`
- `src/content/troubleshooting/`
- `src/content/devops/`
- `src/content/labs/`
- `src/content/roadmap.md`
- `src/content/kompetensi.md`

Pertahankan slug, tautan, struktur Markdown, diagram `topology`, aset, dan perilaku LocalStorage lama selama belum ada rencana migrasi yang telah diuji. Buat strategi migrasi konten secara bertahap dan dapat diverifikasi.

## Protokol Kerja Wajib: Satu Tugas Kecil per Eksekusi

Agent wajib mengikuti aturan ini:

1. Baca `AGENTS.md` dan `PROGRESS.md` sebelum melakukan pekerjaan.
2. Periksa status repository (`git status`, branch, dan perubahan lokal) sebelum mengedit.
3. Jangan menimpa atau membuang perubahan pengguna yang belum di-commit.
4. Pilih hanya SATU tugas kecil dari bagian `NEXT TASK` di `PROGRESS.md`.
5. Jika tugas terlalu besar untuk satu sesi, pecah lagi menjadi sub-tugas yang dapat diselesaikan dan diverifikasi secara mandiri.
6. Sebelum mengedit, tuliskan secara singkat:
   - tujuan tugas;
   - file yang kemungkinan akan diubah;
   - batasan perubahan;
   - cara menguji hasilnya.
7. Implementasikan hanya ruang lingkup tugas tersebut. Jangan mengerjakan tugas berikutnya secara otomatis.
8. Jangan melakukan refactor besar, rename massal, upgrade dependency, atau perubahan arsitektur di luar tugas aktif.
9. Setelah implementasi, jalankan pemeriksaan yang relevan, misalnya test, lint, type/build check, atau `npm run build`. Jangan mengklaim test berhasil jika tidak benar-benar dijalankan.
10. Tinjau `git diff` untuk memastikan tidak ada perubahan tak sengaja.
11. Perbarui `PROGRESS.md` pada setiap sesi, termasuk ketika pekerjaan gagal atau belum selesai.
12. Catat keputusan teknis baru, asumsi, masalah, file yang diubah, perintah pengujian, hasil pengujian, dan langkah berikutnya.
13. Hentikan pekerjaan setelah satu tugas selesai. Jangan melanjutkan ke tugas berikutnya kecuali pengguna memerintahkan.
14. Jika konteks/token hampir habis, prioritaskan menyimpan keadaan kerja yang akurat ke `PROGRESS.md` daripada memulai pekerjaan baru.
15. Jika instruksi pengguna bertentangan dengan keputusan lama, ikuti instruksi terbaru setelah menjelaskan dampaknya dan perbarui dokumentasi keputusan.

## Format Pembagian Tugas

Gunakan tugas berukuran kecil, idealnya selesai dalam satu sesi AI. Contoh:
- Tugas: audit struktur repository dan dependency.
- Tugas: dokumentasikan arsitektur target.
- Tugas: siapkan skeleton Laravel tanpa mengubah frontend lama.
- Tugas: verifikasi koneksi MySQL lokal.
- Tugas: integrasi Inertia React pada satu halaman uji.
- Tugas: buat migration tabel users/roles sesuai desain yang disetujui.
- Tugas: implementasikan login.
- Tugas: implementasikan satu policy.
- Tugas: buat satu halaman dashboard untuk satu role.
- Tugas: migrasikan satu jenis konten Markdown.
- Tugas: buat satu jenis submission.
- Tugas: buat satu alur penilaian.

Jangan menggabungkan beberapa contoh tugas di atas menjadi satu pekerjaan besar. Sebelum membuat migration atau mengubah skema database, buat/validasi desain tabel dan relasinya terlebih dahulu.

## Format Pembaruan PROGRESS.md

`PROGRESS.md` adalah catatan kesinambungan proyek lintas sesi, lintas model, dan lintas batas token. File ini wajib menjadi ringkasan operasional yang aktual.

Setiap pembaruan minimal mencakup:
- tanggal;
- status proyek saat ini;
- fase aktif;
- tugas terakhir dan hasilnya;
- file yang dibuat/diubah;
- test/perintah yang dijalankan beserta hasil nyata;
- keputusan teknis yang sudah disepakati;
- masalah/risiko yang belum selesai;
- `NEXT TASK` yang spesifik dan kecil;
- hal yang tidak boleh dikerjakan dahulu.

Jangan mengandalkan riwayat chat sebagai satu-satunya sumber konteks. Jika informasi tidak diketahui, tulis `Belum diverifikasi`; jangan mengarang progres atau hasil pengujian.

## Protokol Memulai Sesi Baru / Ganti Model

Saat memulai sesi baru atau menggunakan model AI lain:
1. Baca `AGENTS.md` secara menyeluruh.
2. Baca `PROGRESS.md` secara menyeluruh.
3. Periksa repository dan perubahan lokal.
4. Cocokkan kondisi repository dengan catatan progress.
5. Jika ada perbedaan, jangan langsung mengubah kode. Laporkan perbedaan dan perbarui catatan setelah verifikasi.
6. Kerjakan hanya `NEXT TASK`.
7. Jangan meminta pengguna menjelaskan ulang keputusan yang sudah tercatat di kedua file.
8. Jika ada informasi penting yang belum tercatat dan tidak dapat disimpulkan dari repository, tanyakan hanya hal yang benar-benar diperlukan.

## Standar Kualitas dan Keamanan

- Validasi semua input di backend.
- Gunakan CSRF protection dan session security bawaan Laravel.
- Hash password dengan mekanisme Laravel; jangan pernah menyimpan password plaintext.
- Terapkan authorization pada setiap operasi baca/tulis yang sensitif.
- Cegah IDOR dengan memeriksa kepemilikan dan relasi kelas/kompetisi.
- Gunakan database transaction untuk operasi yang mengubah beberapa data terkait.
- Gunakan pagination untuk daftar data yang berpotensi besar.
- Hindari query N+1; gunakan eager loading bila sesuai.
- Jangan menyimpan secret/API key di repository atau frontend.
- Gunakan `.env.example` tanpa kredensial nyata.
- Jangan mengirim secret, password, token, atau data pribadi ke log.
- Jangan menonaktifkan middleware keamanan untuk sekadar membuat fitur bekerja.
- Sediakan migration dan seeder yang aman untuk pengembangan; jangan menjalankan operasi destruktif pada database pengguna.
- Jangan menghapus data atau menjalankan `migrate:fresh`, `db:wipe`, atau perintah destruktif tanpa persetujuan eksplisit.
- Jangan menganggap penilaian otomatis dapat memeriksa semua jawaban. Sediakan penilaian manual untuk tugas yang membutuhkan pertimbangan instruktur.

## Aturan Komunikasi Agent

- Gunakan Bahasa Indonesia untuk dokumentasi dan laporan kepada pengguna.
- Jelaskan perubahan dengan ringkas dan konkret.
- Sebutkan file yang benar-benar berubah.
- Bedakan fakta yang sudah diperiksa dari asumsi/rencana.
- Jangan mengklaim deployment, integrasi, atau pengujian berhasil tanpa bukti.
- Jangan membuat banyak file dokumentasi duplikat. `AGENTS.md` berisi aturan tetap; `PROGRESS.md` berisi keadaan proyek yang berubah dari waktu ke waktu.

