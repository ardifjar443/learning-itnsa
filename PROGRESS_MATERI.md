# Progress Materi ITNSA

Terakhir diperbarui: 19 Desember 2026

## Cakupan roadmap

- **Tingkat Kabupaten:** dua modul inti, **Client Server Environment** (slug `linux`, fokus utama Debian Linux + pendahuluan Windows Server sebagai bekal cadangan) dan **Network Systems - Cisco Packet Tracer** (slug `network`). Target belajar sampai berjuang meraih juara tingkat Kabupaten.
- **Tingkat Provinsi:** tahap setelah Kabupaten, dengan pengantar modul **Network Troubleshooting - Packet Tracer** (slug `troubleshooting`) dan **Infrastructure Programmable & Automation** (slug `devops`). Materi lanjutan belum termasuk cakupan saat ini.

## Log Perubahan Terbaru

- **19 Des 2026 (Rename Modul):** Nama tampil 4 modul diperbarui di `_modul.md` dan antarmuka aplikasi. Folder/slug (`linux`, `network`, `troubleshooting`, `devops`) tetap dipertahankan.
- **19 Des 2026 (Format Topologi Reusable):** Ditambahkan format blok kode ` ```topology ` (`src/components/TopologyDiagram.jsx`) agar materi dan soal latihan bisa menampilkan diagram topologi interaktif langsung dari teks Markdown.
- **19 Des 2026 (Materi & Lab Kabupaten):** Ditambahkan `pendahuluan-windows-server.md` (bekal jaga-jaga Windows Server), `pengayaan-reverse-proxy-haproxy.md`, `lab-12-integrasi-client-server-linux.md`, dan `lab-13-pengenalan-topologi-windows-server.md`.
- **20 Des 2026 (Integrasi Diagram Topologi):** Blok ` ```topology ` sudah ditambahkan ke 5 materi Network (`vlan-access-port-dan-trunking`, `inter-vlan-routing`, `ospf-single-area`, `hsrp-redundansi-gateway`, `nat-statis-dinamis-dan-pat`), 2 materi baru Client Server, serta 7 soal latihan Kabupaten (`lab-01`, `lab-03`, `lab-05`, `lab-06`, `lab-07`, `lab-12`, `lab-13`).
- **20 Des 2026 (Layout Reader & Roadmap):** Lebar area baca materi diperluas di `src/materials.css` agar materi dan diagram topologi terbaca lega; nama modul pada `src/content/roadmap.md` dan `src/components/RoadmapMap.jsx` disinkronkan.
- **20 Des 2026 (Topologi Sisa Materi & Lab):** Blok ` ```topology ` ditambahkan ke 9 materi Network tersisa, 9 materi Client Server/Linux, dan 5 lab tersisa (`lab-04`, `lab-08`, `lab-09`, `lab-10`, `lab-11`). Total **37 file** kini memiliki diagram topologi interaktif (`lab-02` & `dasar-ip-subnetting-cisco` tetap mempertahankan `topologi-dasar.svg`).
- **20 Des 2026 (Perbaikan Keterbacaan Topologi):** Mesin tata letak `TopologyDiagram.jsx` ditingkatkan agar label penghubung dan garis antar perangkat tidak saling menumpuk atau tertutup kartu node.
- **20 Des 2026 (Client Server Tingkat Provinsi):** Ditambahkan 5 materi lanjutan (`windows-server-ad-ds-dan-dns`, `windows-server-dhcp-failover-dan-gpo`, `windows-server-iis-smb-dan-ca`, `linux-mail-server-dan-webmail`, `integrasi-hybrid-linux-dan-windows-server`) dan soal `lab-14-windows-server-adds-dhcp-gpo.md` pada bulan `2027-06` dan `2027-07`.
- **20 Des 2026 (Infra Automation Tingkat Provinsi — Acuan Modul B 2024):** Ditambahkan 5 materi Ansible (`ansible-arsitektur-inventory-dan-idempotensi`, `ansible-otomasi-linux-hostname-dns-dan-client`, `ansible-otomasi-nginx-jinja2-dan-users-csv`, `ansible-otomasi-windows-server-winrm`, `ansible-verifikasi-debugging-dan-best-practice`) dan soal `lab-15-otomasi-ansible-linux-dan-windows.md`.
- **20 Des 2026 (Penyesuaian Network Systems dengan Modul A Provinsi 2024):** Setelah audit cakupan terhadap soal Modul A, ditambahkan 6 materi Network yang belum ada tanpa menghapus materi lama: `konfigurasi-dasar-seluruh-perangkat` (2026-12), `vtp-v2-sinkronisasi-vlan` (2027-01), `link-wan-serial-dan-loopback` (2027-02), `pat-acl-bernama-dan-ssh-v2-isp` dan `hsrp-v1-v2-dan-interface-tracking` (2027-03), serta `studi-kasus-modul-a-provinsi-2024` (2027-06). Ditambahkan juga `lab-16-simulasi-modul-a-provinsi-2024.md` dan topik baru di `src/content/network/_modul.md`.

- **20 Des 2026 (Penyesuaian Client Server dengan Modul C Provinsi 2024):** Setelah audit cakupan terhadap soal Modul C, ditambahkan 7 materi Client Server yang belum ada tanpa menghapus materi lama: `bind9-master-slave-dan-forward-zone` dan `web-header-basic-auth-dan-file-server` (2027-02), `mail-server-tls-alias-dan-roundcube`, `load-balancer-haproxy-https-dan-nginx-reverse-proxy`, `firewall-antar-site-stateful-dnat-dns-dan-icmp`, dan `ssh-user-file-port-kustom-dan-key-based` (2027-03), serta `windows-server-iis-basic-auth-dan-backup` (2027-06). Ditambahkan juga `lab-17-simulasi-modul-c-provinsi-2024.md` serta topik baru di `src/content/linux/_modul.md` dan `src/content/roadmap.md`.

## Materi yang sudah tersedia

| Periode | Linux | Network | Modul tingkat Provinsi |
|---|---|---|---|
| Desember 2026 | Setup VMware Workstation, setup ESXi, **instalasi Debian Server**, IP statis dan SSH, CLI/filesystem/APT, user/group/permission, **Pendahuluan Windows Server** | Model OSI/TCP-IP dan media, IPv4/subnetting/VLSM, dasar Cisco IOS, konfigurasi IP dan SSH | — |
| Januari 2027 | Proses, systemd dan journalctl; storage, partisi dan fstab; RAID/LVM; cron dan Bash scripting | VLAN, trunk, inter-VLAN routing, STP/RSTP, EtherChannel, port security | — |
| Februari 2027 | BIND9, DHCP Server, Web Server/Virtual Host, HTTPS dengan CA internal | Static/default route, OSPF, DHCP router/relay, IPv6 dan static route | — |
| Maret 2027 | Firewall host dengan nftables, SSH hardening/backup/recovery, file sharing Samba, VPN server OpenVPN, **pengayaan HAProxy** | ACL standard/extended, NAT statis/dinamis/PAT, HSRP, VPN site-to-site GRE over IPsec | — |
| April–Mei 2027 | April: integrasi layanan dan otomasi Bash, troubleshooting server terstruktur. Mei: review konfigurasi inti dan checklist cepat | April: topologi terintegrasi dari requirement, troubleshooting konektivitas dan routing. Mei: review command Cisco dan checklist cepat | — |
| Juni 2027 | **Provinsi (Windows Server):** AD DS & DNS, DHCP & GPO, IIS, SMB & NTFS | — | Pengantar Troubleshooting; **Infra Automation:** Arsitektur Ansible & Idempotensi, Otomasi Linux (Hostname, BIND9, DNS Client, Nginx Jinja2, CSV Users) |
| Juli 2027 | **Provinsi (Hybrid & Mail):** Mail Server (Postfix & Dovecot), integrasi hybrid Windows Server & Debian Linux | — | **Infra Automation:** Otomasi Windows Server via WinRM (Hostname, RDP, DNS, IIS), Verifikasi & Debugging Playbook |

## Soal latihan yang tersedia

| Latihan | Periode | Track | Topik |
|---|---|---|---|
| Lab 01 | Desember 2026 | Linux | Setup dasar Debian, IP statis, user non-root, SSH |
| Lab 02 | Desember 2026 | Network | Subnetting /26 dan SSH Cisco |
| Lab 03 | Januari 2027 | Network | Multi-VLAN, trunk LACP, inter-VLAN, STP, port security |
| Lab 04 | Januari 2027 | Linux | LVM, mount permanen, backup terjadwal |
| Lab 05 | Februari 2027 | Network | OSPF multi-router, DHCP relay, IPv6 static route |
| Lab 06 | Februari 2027 | Linux | DNS BIND9, virtual host, HTTPS CA internal |
| Lab 07 | Maret 2027 | Network | ACL, NAT/PAT, HSRP |
| Lab 08 | Maret 2027 | Linux | Firewall, SSH hardening, Samba, OpenVPN, backup |
| Lab 09 | April 2027 | Network | Simulasi integrasi penuh 3-4 jam |
| Lab 10 | April 2027 | Network | Troubleshooting berbatas waktu (8 gangguan) |
| Lab 11 | Mei 2027 | Network | Tryout final berstandar waktu lomba dan audit hasil |
| Lab 12 | April 2027 | Linux (Client Server) | Integrasi penuh layanan Client Server Linux (DNS, DHCP, HTTPS, Samba, firewall, backup) |
| Lab 13 | Desember 2026 | Linux (Client Server) | Pengenalan topologi & kesiapan dasar Windows Server (AD DS, DNS, join domain) |
| Lab 14 | Juni 2027 | Linux (Client Server - Provinsi) | Integrasi Windows Server (AD DS, DNS, DHCP, GPO, IIS, SMB & NTFS) |
| Lab 15 | Juli 2027 | DevOps (Infra Automation - Provinsi) | Otomasi infrastruktur Linux & Windows dengan Ansible (Simulasi Modul B 2024) |
| Lab 16 | Juni 2027 | Network (Provinsi) | Simulasi Modul A 2024: EtherChannel LACP, VTPv2, STP, OSPF process 5, HSRP v1/v2, DHCP, PAT, SSH v2 |
| Lab 17 | Juli 2027 | Linux (Client Server - Provinsi) | Simulasi Modul C 2024: DHCP, DNS master-slave, CA, web, mail, SSH, HAProxy, firewall, AD DS, IIS, backup, reverse proxy |

Semua soal mengikuti format `AGENTS.md`: berisi tugas dan kondisi akhir yang dapat diuji, tanpa langkah atau perintah solusi.

## Posisi saat ini dan tindak lanjut

- Materi instalasi Debian Server sudah tersedia dan mendahului materi IP statis/SSH dalam urutan Linux Desember.
- Materi Linux dan Network untuk Desember–Februari sudah tersedia sesuai topik roadmap.
- Materi pengantar Troubleshooting dan DevOps tingkat Provinsi sudah tersedia di folder modul masing-masing.
- Lanjutkan penulisan materi keamanan Linux dan Network untuk Maret, lalu materi integrasi dan simulasi Kabupaten untuk April–Mei.
- Setelah target Kabupaten, lanjutkan praktik dan materi tingkat lanjut Troubleshooting dan DevOps sesuai kebutuhan.

## Catatan

- Tahap Provinsi dimulai setelah target Kabupaten, bukan jalur paralel.
- Troubleshooting yang tercantum sebagai praktik integrasi Linux/Network tetap bagian dari persiapan Kabupaten; modul Troubleshooting dan DevOps di Juni adalah pengantar tersendiri pada tingkat Provinsi.
- Jadwal kompetisi tetap mengikuti pengumuman resmi penyelenggara.
