# Catatan Progres ITNSA Training Hub

Baca file ini dulu sebelum melanjutkan proyek. Perbarui setiap selesai mengerjakan sesuatu.
Terakhir diperbarui: 19 Desember 2026

## Tentang proyek
- Website statis platform pembelajaran mandiri untuk persiapan lomba LKS SMK bidang ITNSA (*IT Network Systems Administration*).
- Fokus: 2 modul inti tingkat Kabupaten (**Client Server Environment** [slug `linux`, fokus Linux + pendahuluan Windows Server] dan **Network Systems - Cisco Packet Tracer** [slug `network`]), pengantar tingkat Provinsi (**Network Troubleshooting - Packet Tracer** [slug `troubleshooting`] dan **Infrastructure Programmable & Automation** [slug `devops`]), serta area **Latihan**.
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
- [x] Rename nama tampil 4 modul (`linux` → **Client Server Environment**, `network` → **Network Systems - Cisco Packet Tracer**, `troubleshooting` → **Network Troubleshooting - Packet Tracer**, `devops` → **Infrastructure Programmable & Automation**) di `_modul.md`, UI halaman, dan label lab tanpa mengubah slug
- [x] Penambahan format diagram topologi reusable ` ```topology ` (`src/components/TopologyDiagram.jsx`) yang mendukung Light/Dark mode dan dipakai langsung di materi maupun soal latihan tanpa harus membuat gambar dulu
- [x] Penambahan sub bab `pendahuluan-windows-server.md` (bekal jaga-jaga Windows Server di Client Server Environment) dan `pengayaan-reverse-proxy-haproxy.md`
- [x] Penambahan `lab-12-integrasi-client-server-linux.md` dan `lab-13-pengenalan-topologi-windows-server.md`
- [x] Integrasi diagram topologi reusable ` ```topology ` pada materi dan soal latihan tingkat Kabupaten (VLAN, Inter-VLAN, OSPF, HSRP, NAT, HAProxy, Windows Server, Lab 01/03/05/06/07/12/13)
- [x] Perlebar tampilan reader materi (`.shell.reader-wrap` ke `1480px`, sidebar `235px`, TOC `195px`, hide TOC ≤ `1180px`) agar konten tengah tidak sempit
- [x] Sinkronisasi nama modul yang tersisa di `src/content/roadmap.md` dan `src/components/RoadmapMap.jsx`
- [x] Penambahan diagram ` ```topology ` ke seluruh sisa materi Network (9 materi), Client Server (9 materi), dan soal latihan (`lab-04`, `lab-08`, `lab-09`, `lab-10`, `lab-11`)
- [x] Perbaikan anti-tumpuk pada `TopologyDiagram.jsx` (perimeter anchor, lengkung penghindar node, jarak grid lebih lega, dan collision avoidance label)
- [x] Penambahan 5 materi **Client Server Environment** tingkat Provinsi (AD DS/DNS, DHCP/GPO, IIS/SMB/NTFS, Mail Server Postfix+Dovecot, Integrasi Hybrid Windows+Linux) dan `lab-14-windows-server-adds-dhcp-gpo.md`
- [x] Penambahan 5 materi **Infrastructure Programmable & Automation** (acuan LKS Provinsi 2024 Modul B: Ansible, Jinja2, SSH/WinRM, CSV user import, idempotensi) dan `lab-15-otomasi-ansible-linux-dan-windows.md` serta filter/badge `Infra Automation Lab`
- [x] Verifikasi `npm run build` dan preview server berhasil

## Belum dikerjakan
### Penulisan Materi Sub Bab
**Client Server Environment (`src/content/linux/`)**
- [x] Des 2026: Instalasi Debian Server di VM, perintah CLI/filesystem/APT, user/group/permission, **Pendahuluan Windows Server**
- [x] Jan 2027: Process & `systemd`/`journalctl`, storage/partisi/`fstab`, RAID & LVM, cron & Bash scripting dasar
- [x] Feb 2027: BIND9 (forward & reverse DNS), DHCP Server, Apache/Nginx & Virtual Host, HTTPS CA internal (OpenSSL)
- [x] Mar 2027: `nftables` firewall & port forwarding, SSH hardening/backup/recovery, Samba, OpenVPN, pengayaan HAProxy
- [x] Apr – Mei 2027: Integrasi layanan server, otomasi Bash, troubleshooting & simulasi akhir

**Network Systems - Cisco Packet Tracer (`src/content/network/`)**
- [x] Des 2026: Model OSI/TCP-IP, media jaringan, dan VLSM
- [x] Jan 2027: VLAN, access port, trunk 802.1Q, inter-VLAN routing, STP/RSTP, EtherChannel, port security
- [x] Feb 2027: Static & default route, OSPF single-area, DHCP router & relay, IPv6 addressing & static routing
- [x] Mar 2027: ACL standard & extended, NAT/PAT, HSRP, VPN site-to-site (GRE/IPsec)
- [x] Apr – Mei 2027: Topologi integrasi, troubleshooting berbatas waktu, review command Cisco & mock test

**Modul tambahan tingkat Provinsi**
- [x] Juni 2027: Pengantar Network Troubleshooting - Packet Tracer dan pengantar Infrastructure Programmable & Automation
- [ ] Materi praktik dan topik lanjutan tingkat Provinsi

### Penulisan Latihan (`src/content/labs/`)
- [x] Lab Desember 2026 – Mei 2027: `lab-01` s.d. `lab-11` sudah tersedia
- [x] Tambahan Lab Kabupaten: `lab-12-integrasi-client-server-linux.md` dan `lab-13-pengenalan-topologi-windows-server.md`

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
