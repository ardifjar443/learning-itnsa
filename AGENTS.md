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
