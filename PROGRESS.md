# Catatan Progres ITNSA Training Hub

Baca file ini dulu sebelum melanjutkan proyek. Perbarui setiap selesai mengerjakan sesuatu.
Terakhir diperbarui: 19 Desember 2026

## Tentang proyek
- Website statis platform pembelajaran mandiri untuk persiapan lomba LKS SMK bidang ITNSA (*IT Network Systems Administration*).
- Fokus: 2 modul inti tingkat Kabupaten (**Linux System Administration** dan **Network Systems Administration**), pengantar Troubleshooting/DevOps untuk Provinsi, serta area **Latihan**.
- Stack: React (JSX), Vite, Tailwind v4, React Router (`HashRouter`), `react-markdown` + `remark-gfm`, `lucide-react`.
- **Semua konten berbasis Markdown (`.md`)**: roadmap, daftar kompetensi, deskripsi/kurikulum modul, sub bab materi, dan soal latihan dibaca dari `src/content/` oleh `src/lib/content.js`.
- **Tema Light & Dark Mode**: default Light Mode bernuansa warm off-white dokumentasi teknis (`#faf9f6`), dengan tombol toggle ke Dark Mode di navigasi atas (tersimpan di `localStorage` kunci `itnsa-theme`).
- Belum memakai Git.

## Struktur penting
### Konten Markdown (`src/content/`)
- `src/content/roadmap.md` : roadmap 7 bulan (`## YYYY-MM | Judul`, `### Tingkat`, `### Level`, bagian modul, `### Praktik`, `### Output`)
- `src/content/kompetensi.md` : checklist kompetensi kesiapan lomba (`- id | Deskripsi`)
- `src/content/{linux,network,troubleshooting,devops}/_modul.md` : metadata dan daftar topik masing-masing modul
- `src/content/{linux,network,troubleshooting,devops}/` : file sub bab materi (`.md` / `.txt`) dengan struktur 10 bagian pembelajaran
- `src/content/_template.md` : template sub bab materi baru
- `src/content/labs/` : panduan praktikum hands-on (terpisah dari teori) beserta `src/content/labs/_template.md`

### Data & Logika (`src/lib/`)
- `src/lib/content.js` : parser `roadmap.md`, `kompetensi.md`, 4 modul beserta kurikulum & sub babnya, daftar `labs`, hook `useStored`, dan tracker aktivitas (`recordActivity`, `getRecentActivity`)

### Komponen Reusable (`src/components/`)
- `AppLayout.jsx` & `TopNavigation.jsx` : tata letak utama, navigasi (`Beranda`, `Materi`, `Latihan`, `Roadmap`), toggle Light/Dark mode
- `Breadcrumbs.jsx`, `ProgressIndicator.jsx`, `Checklist.jsx`
- `LessonCard.jsx`, `ExerciseCard.jsx`, `ModuleNavigation.jsx`, `PreviousNextNavigation.jsx`, `TableOfContents.jsx`
- `CodeBlock.jsx`, `LearningCallout.jsx` (mendukung `> [!NOTE]`, `> [!TIP]`, `> [!WARNING]`, `> [!IMPORTANT]`), `MarkdownRenderer.jsx` (termasuk checklist interaktif di dalam markdown)
- `RoadmapCard.jsx`, `RoadmapMap.jsx`, `ProgressTracker.jsx`

### Halaman (`src/pages/`)
- `Home.jsx` : dasbor belajar (ringkasan progres, lanjutkan belajar/rekomendasi, 2 jalur inti, strip roadmap 7 bulan, latihan tersedia, dan aktivitas belajar terbaru)
- `Materials.jsx` : daftar materi untuk 2 modul inti dan 2 modul pengantar Provinsi, dengan pencarian, filter, peta kurikulum, dan halaman baca 3 kolom
- `Labs.jsx` : daftar latihan (terpisah dari materi teori), agenda praktik mendatang dari roadmap, dan halaman detail soal latihan
- `Roadmap.jsx` : peta topik bercabang dan rincian roadmap Kabupaten/Provinsi beserta status progres, tautan materi/lab, dan checklist kompetensi

### Gaya & Aset
- `src/styles.css` & `src/materials.css` : design tokens Light/Dark mode, tipografi `Inter` + `JetBrains Mono`, blok kode terminal gelap
- `public/images/` : aset gambar/topologi (contoh: `topologi-dasar.svg`)

## Cara menambah konten
### 1. Menambah sub bab materi
1. Salin `src/content/_template.md` ke `src/content/linux/` atau `src/content/network/`.
2. Beri nama huruf kecil dengan tanda hubung (mis. `vlan-dan-trunk.md`).
3. Isi frontmatter (`title`, `month`, `order`, `difficulty`, `duration`, `prerequisites`, `summary`) dan ikuti 10 bagian struktur pembelajaran.
4. Simpan sebagai UTF-8. Sub bab otomatis tampil di Beranda, Materi, dan tertaut pada bulan terkait di Roadmap.

### 2. Menambah latihan
1. Salin `src/content/labs/_template.md` ke `src/content/labs/` (mis. `lab-03-vlan-intervlan.md`).
2. Isi frontmatter (`title`, `track`, `month`, `order`, `difficulty`, `duration`, `tools`, `summary`) dan gunakan format soal tanpa langkah konfigurasi.

## Menjalankan
- `npm install`
- `npm run dev` (server lokal)
- `npm run build` (build produksi)
- `npm run deploy` (GitHub Pages)

## Sudah dikerjakan
- [x] Migrasi penuh roadmap (`roadmap.md`) dan checklist kompetensi (`kompetensi.md`) ke Markdown
- [x] Redesain platform berorientasi belajar (tanpa dekorasi AI slop): tipografi `Inter` + `JetBrains Mono`, warna latar warm off-white, aksen biru/cyan tenang, aksen lime halus untuk status selesai, serta toggle Light/Dark mode
- [x] Dasbor Belajar (`Home.jsx`) dengan ringkasan progres, panel *Lanjutkan Belajar*, ringkasan 2 jalur pembelajaran, strip roadmap 7 bulan, pratinjau lab, dan aktivitas belajar terbaru (`LocalStorage`)
- [x] Sistem komponen reusable (`AppLayout`, `TopNavigation`, `Breadcrumbs`, `ProgressIndicator`, `LessonCard`, `ExerciseCard`, `ModuleNavigation`, `CodeBlock`, `LearningCallout`, `Checklist`, `PreviousNextNavigation`, `TableOfContents`, `MarkdownRenderer`)
- [x] Pembaruan 2 materi awal Desember mengikuti struktur 10 bagian + checklist interaktif (`instalasi-dan-ip-statis-debian.md`, `dasar-ip-subnetting-cisco.md`)
- [x] Penambahan area khusus **Latihan** (`/lab` dan `/lab/:slug`) dengan 2 soal awal (`lab-01-setup-dasar-debian-ssh.md`, `lab-02-subnetting-dan-ssh-cisco.md`)
- [x] Peta visual roadmap bercabang (`RoadmapMap.jsx`) dan rincian 7 bulan yang membedakan tahap Kabupaten dan Provinsi
- [x] Materi pengantar Troubleshooting dan DevOps ditambahkan sebagai modul Provinsi terpisah
- [x] Materi instalasi Debian Server ditambahkan sebagai sub bab tersendiri dan diurutkan sebelum materi IP statis dan SSH
- [x] Verifikasi `npm run build` dan preview server berhasil

## Belum dikerjakan
### Penulisan Materi Sub Bab
**Linux System Administration (`src/content/linux/`)**
- [x] Des 2026: Instalasi Debian Server di VM, perintah CLI/filesystem/APT, user/group/permission
- [x] Jan 2027: Process & `systemd`/`journalctl`, storage/partisi/`fstab`, RAID & LVM, cron & Bash scripting dasar
- [x] Feb 2027: BIND9 (forward & reverse DNS), DHCP Server, Apache/Nginx & Virtual Host, HTTPS CA internal (OpenSSL)
- [ ] Mar 2027: `nftables` firewall & port forwarding, SSH hardening/backup/recovery, Samba, OpenVPN, pengayaan (Mail/LDAP/HAProxy)
- [ ] Apr – Mei 2027: Integrasi layanan server, otomasi Bash, troubleshooting & simulasi akhir

**Network Systems Administration (`src/content/network/`)**
- [x] Des 2026: Model OSI/TCP-IP, media jaringan, dan VLSM
- [x] Jan 2027: VLAN, access port, trunk 802.1Q, inter-VLAN routing, STP/RSTP, EtherChannel, port security
- [x] Feb 2027: Static & default route, OSPF single-area, DHCP router & relay, IPv6 addressing & static routing
- [ ] Mar 2027: ACL standard & extended, NAT/PAT, HSRP, VPN site-to-site (GRE/IPsec)
- [ ] Apr – Mei 2027: Topologi integrasi, troubleshooting berbatas waktu, review command Cisco & mock test

**Modul tambahan tingkat Provinsi**
- [x] Juni 2027: Pengantar Troubleshooting sistem/jaringan dan pengantar prinsip/alur DevOps
- [ ] Materi praktik dan topik lanjutan Troubleshooting/DevOps

### Penulisan Latihan (`src/content/labs/`)
- [ ] Lab Januari 2027: Multi-VLAN + Inter-VLAN Routing + STP/EtherChannel, serta Storage/LVM & Backup Cron di Debian
- [ ] Lab Februari 2027: Integrasi OSPF + BIND9 DNS + DHCP + Web HTTPS
- [ ] Lab Maret 2027: ACL/NAT/HSRP + `nftables` & SSH Hardening
- [ ] Lab April – Mei 2027: Mock Competition berbatas waktu (integrasi penuh Linux & Network)

### Pengecekan Teknis & Deployment
- [ ] Uji tampilan langsung di browser desktop dan mobile dengan `npm run dev` (Light/Dark mode, drawer mobile, semua rute)
- [ ] Uji seluruh perintah konfigurasi pada lab nyata (Debian 12 & Cisco/GNS3/Packet Tracer)
- [ ] Sinkronisasi roadmap dengan kisi-kisi resmi LKS ITNSA 2027 saat dirilis
- [ ] Mengunci versi dependency di `package.json`, inisialisasi Git, dan deploy ke GitHub Pages (`npm run deploy`)

## Catatan teknis
- Ringkasan status penulisan materi: `PROGRESS_MATERI.md`.
- Kunci `localStorage` yang dipakai aplikasi:
  - `itnsa-theme` : `'light'` atau `'dark'`
  - `itnsa-done-lessons` : array ID sub bab selesai (`["linux/instalasi-dan-ip-statis-debian", ...]`)
  - `itnsa-done-labs` : array slug lab lulus (`["lab-01-setup-dasar-debian-ssh", ...]`)
  - `itnsa-lesson-checks-<module>/<slug>` & `itnsa-lab-checks-<slug>` : checklist interaktif di dalam markdown
  - `itsna-training-progress-v1` : checklist kompetensi di halaman Roadmap
  - `itnsa-recent-activity` : maksimal 6 aktivitas belajar terakhir
- `vite.config.js` memakai `base: '/learning-itnsa/'`. Jika nama repository GitHub diubah, sesuaikan nilai `base`.
