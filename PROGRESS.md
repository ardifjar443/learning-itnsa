# Catatan Progres ITNSA Training Hub

Baca file ini dulu sebelum melanjutkan proyek. Perbarui setiap selesai mengerjakan sesuatu.
Terakhir diperbarui: 17 Desember 2026

## Tentang proyek
- Website statis untuk pembelajaran lomba ITNSA (LKS SMK).
- Fokus: 2 modul utama yaitu **Network Infrastructure** dan **Linux Environment**, target Mei 2027.
- Stack: React (JSX), Vite, Tailwind v4, React Router (`HashRouter`), `react-markdown` + `remark-gfm`, `lucide-react`.
- **Semua konten berbasis Markdown (`.md`)**: roadmap, daftar kompetensi, deskripsi modul, dan sub bab materi dibaca dari `src/content/` oleh `src/lib/content.js` (tidak lagi menggunakan `src/data/roadmap.js`).
- Mendukung **Light Mode & Dark Mode** (tersimpan di `localStorage` kunci `itnsa-theme`, otomatis mendeteksi preferensi OS saat kunjungan pertama).
- Belum memakai Git.

## Struktur penting
- `src/content/roadmap.md` : data roadmap per bulan (Des 2026 – Mei 2027)
- `src/content/kompetensi.md` : daftar checklist kompetensi kesiapan lomba
- `src/content/network/_modul.md` & `src/content/linux/_modul.md` : judul dan ringkasan untuk Modul 1 & Modul 2
- `src/content/network/` & `src/content/linux/` : file sub bab materi (`.md` atau `.txt`)
- `src/content/_template.md` : template penulisan sub bab materi baru
- `src/lib/content.js` : parser `roadmap.md`, `kompetensi.md`, metadata modul, sub bab materi, dan hook `useStored`
- `src/components/Layout.jsx` : navigasi utama (`Beranda`, `Materi`, `Roadmap`), toggle Light/Dark mode, footer
- `src/components/RoadmapCard.jsx` : kartu roadmap per bulan beserta tautan otomatis ke sub bab materi yang sesuai bulannya
- `src/components/ProgressTracker.jsx` : checklist kompetensi dari `kompetensi.md`
- `src/pages/Home.jsx` : halaman beranda (ringkasan progres, 2 modul beserta pratinjau sub bab, dan fokus bulan berjalan)
- `src/pages/Materials.jsx` : halaman daftar materi (filter modul + pencarian) dan halaman baca 3 kolom (sidebar sub bab, artikel markdown, TOC kanan, tombol tandai selesai, navigasi sebelumnya/berikutnya)
- `src/pages/Roadmap.jsx` : halaman roadmap bulanan dengan filter modul dan progress tracker
- `src/styles.css` & `src/materials.css` : token warna Light/Dark mode dan tata letak dokumentasi belajar
- `public/images/` : aset gambar/topologi materi (contoh: `topologi-dasar.svg`)

## Cara menambah / mengubah konten
### 1. Menambah sub bab materi
1. Salin `src/content/_template.md` ke `src/content/network/` (Modul 1) atau `src/content/linux/` (Modul 2).
2. Beri nama huruf kecil dengan tanda hubung, misalnya `vlan-dan-trunk.md`.
3. Isi frontmatter di bagian atas:
   - `title` : judul sub bab
   - `month` : bulan roadmap, format `YYYY-MM` (`2026-12` sampai `2027-05`)
   - `order` : urutan dalam bulan tersebut (angka)
   - `summary` : ringkasan satu kalimat
4. Kode/perintah: apit dengan tiga backtick dan nama bahasa (`bash`, `text`).
5. Gambar: simpan di `public/images/`, panggil dengan `![keterangan](images/nama.png)`.
6. Simpan sebagai UTF-8. Sub bab otomatis muncul di Beranda, halaman Materi (berurutan berdasarkan `month` lalu `order`), dan tertaut di bulan yang sama pada halaman Roadmap.

### 2. Mengubah roadmap
Edit `src/content/roadmap.md` dengan format:
```markdown
## YYYY-MM | Judul Bulan
### Network
- Topik 1
### Linux
- Topik 1
### Output
Ringkasan target output bulan ini.
```

### 3. Mengubah checklist kompetensi
Edit `src/content/kompetensi.md` dengan format:
```markdown
- id-unik | Deskripsi kompetensi
```

Setelah perubahan konten, website perlu di-build (`npm run build`) dan di-deploy ulang jika di-hosting online.

## Menjalankan
- `npm install`
- `npm run dev` (server lokal)
- `npm run build` (build produksi)
- `npm run deploy` (GitHub Pages)

## Sudah dikerjakan
- [x] Migrasi penuh roadmap (`src/content/roadmap.md`) dan checklist kompetensi (`src/content/kompetensi.md`) ke format Markdown, serta menghapus `src/data/roadmap.js` dan `src/lib/materials.js`
- [x] Pembagian materi langsung menjadi 2 modul (`Modul 1: Network Infrastructure` & `Modul 2: Linux Environment`) dengan daftar sub bab bernomor per modul
- [x] Perbaikan pengurutan sub bab materi di `src/lib/content.js` berdasarkan `month` lalu `order`
- [x] Desain ulang UI menjadi gaya dokumentasi belajar yang bersih dan nyaman dibaca (menghapus elemen dekoratif berlebih / AI slop)
- [x] Implementasi Dark Mode dan Light Mode (`Layout.jsx`, `index.html`, `styles.css`, `materials.css`) dengan persistensi `localStorage` (`itnsa-theme`) dan deteksi preferensi sistem
- [x] Pencarian materi dan filter modul di halaman `/materi` (`MaterialList`)
- [x] Halaman baca sub bab (`MaterialDetail`) 3 kolom: sidebar daftar sub bab + switch antar modul (dengan drawer di layar kecil), blok kode dengan label bahasa dan tombol salin, tombol tandai selesai (`itnsa-done-lessons`), navigasi sebelumnya/berikutnya, serta TOC ("Di halaman ini")
- [x] Integrasi tautan sub bab materi langsung ke kartu bulan di halaman Roadmap (`RoadmapCard.jsx`)
- [x] 2 materi awal (Desember): subnetting + Cisco dasar (`dasar-ip-subnetting-cisco.md`) dan Debian IP statis + SSH (`instalasi-dan-ip-statis-debian.md`)
- [x] Verifikasi `npm run build` berhasil tanpa error

## Belum dikerjakan
### Penulisan Materi Sub Bab
**Modul 1: Network Infrastructure (`src/content/network/`)**
- [ ] Des 2026: Model OSI/TCP-IP, media jaringan, dan VLSM
- [ ] Jan 2027: VLAN, access port, trunk, inter-VLAN routing (router-on-a-stick & SVI), STP/RSTP, EtherChannel, port security
- [ ] Feb 2027: Static & default route, OSPF single-area, DHCP router & relay, IPv6 addressing & static routing
- [ ] Mar 2027: ACL standard & extended, NAT/PAT, HSRP, VPN site-to-site (GRE/IPsec)
- [ ] Apr – Mei 2027: Topologi integrasi, troubleshooting berbatas waktu, review command Cisco & mock test

**Modul 2: Linux Environment (`src/content/linux/`)**
- [ ] Des 2026: Instalasi Debian Server di VM, perintah CLI/filesystem/APT, user/group/permission
- [ ] Jan 2027: Process, `systemd` & `journalctl`, storage/partisi/mount/`fstab`, RAID & LVM dasar, cron & Bash scripting dasar
- [ ] Feb 2027: BIND9 (forward & reverse DNS), DHCP Server, Apache/Nginx & Virtual Host, HTTPS dengan CA internal (OpenSSL)
- [ ] Mar 2027: `nftables` (firewall & port forwarding), SSH hardening/backup/recovery, Samba, OpenVPN, pengayaan (Mail/LDAP/HAProxy)
- [ ] Apr – Mei 2027: Integrasi layanan server, otomasi Bash (pengayaan Ansible), troubleshooting server & simulasi akhir

### Fitur & Pengecekan Teknis
- [ ] Pengecekan visual langsung di browser desktop dan HP lewat `npm run dev` (uji kontras Light/Dark mode, drawer mobile di `/materi`, dan semua tautan)
- [ ] Uji coba seluruh materi dan perintah pada lab nyata (Debian & Cisco/GNS3/Packet Tracer)
- [ ] Verifikasi kesesuaian roadmap dengan kisi-kisi resmi LKS ITNSA 2027 saat dirilis
- [ ] Penambahan gambar topologi untuk sub bab lanjutan di `public/images/`
- [ ] Mengunci versi dependency di `package.json` (saat ini beberapa masih `"latest"`) agar build jangka panjang stabil
- [ ] Inisialisasi Git dan deploy ke GitHub Pages (`npm run deploy`)

## Catatan teknis
- Kunci `localStorage` yang digunakan aplikasi:
  - `itnsa-theme` : preferensi tema (`light` atau `dark`)
  - `itnsa-done-lessons` : daftar slug sub bab materi yang ditandai selesai (format `["network/dasar-ip-subnetting-cisco", ...]`)
  - `itsna-training-progress-v1` : daftar `id` kompetensi dari `kompetensi.md` yang dicentang di Roadmap
- Nama package dan base path di `vite.config.js` memakai `/itsna-training-hub/` (huruf terbalik dari ITNSA). Jika nama repository GitHub diganti, samakan `base` di `vite.config.js`.
