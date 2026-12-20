<!-- Format: "## YYYY-MM | Judul", lalu ### Tingkat, ### Level, ### Tujuan, bagian modul, ### Praktik, dan ### Output. -->

## 2026-12 | Fondasi Client Server dan Jaringan
### Tingkat
Kabupaten
### Level
Pemula
### Tujuan
Membangun pemahaman dasar sistem operasi Debian Server, CLI Linux, pengalamatan IPv4/subnetting, serta akses jarak jauh melalui SSH.
### Linux
- Pengenalan Linux dan instalasi Debian Server di virtual machine
- Perintah CLI dasar, navigasi filesystem, dan manajemen paket (APT)
- Manajemen user, group, dan permission file
- Konfigurasi IP statis, hostname, dan layanan SSH
- Pendahuluan Windows Server (peran dasar AD DS, DNS, DHCP, dan perbandingan dengan Linux)
### Network
- Model OSI/TCP-IP dan media jaringan
- Pengalamatan IPv4, subnetting, dan VLSM
- Dasar Cisco IOS: mode CLI, hostname, banner, password, simpan konfigurasi
- Konfigurasi IP pada interface router dan akses SSH
- Konfigurasi dasar seluruh perangkat: hostname, domain name, enable secret, dan user admin ter-hash privilege 15
### Praktik
- Lab 01: Setup dasar Debian Server, IP statis, user non-root, dan SSH
- Lab 02: Perhitungan subnetting /26 dan konfigurasi IP + SSH pada Cisco router
### Output
Router/switch dan Debian Server memiliki alamat IP yang sesuai rencana subnetting, dapat saling ping, dan dapat dikelola melalui SSH tanpa konsol fisik.

## 2027-01 | Switching dan Administrasi Sistem
### Tingkat
Kabupaten
### Level
Pemula
### Tujuan
Menguasai segmentasi jaringan Layer 2 pada switch Cisco serta administrasi proses, penyimpanan, dan otomasi dasar pada server Debian.
### Linux
- Manajemen proses, unit systemd, dan pembacaan log dengan journalctl
- Manajemen storage, partisi disk, mount, dan konfigurasi /etc/fstab
- Pengenalan RAID dan LVM untuk fleksibilitas penyimpanan
- Penjadwalan tugas dengan cron dan dasar Bash scripting
### Network
- VLAN, access port, dan trunking (802.1Q)
- Inter-VLAN routing menggunakan router-on-a-stick dan SVI
- Spanning Tree Protocol (STP/RSTP) dan EtherChannel (LACP/PAgP)
- Keamanan port switch dengan port security
- VTP versi 2 untuk sinkronisasi VLAN antar switch (domain, password, primary server)
### Praktik
- Konfigurasi jaringan multi-VLAN dengan trunk antar switch dan routing antar VLAN
- Penambahan disk baru di Debian, pembuatan partisi/LVM, mount otomatis di fstab, dan skrip backup sederhana
### Output
Jaringan multi-VLAN lulus uji konektivitas lintas segmen tanpa loop, dan server Linux mampu mengelola layanan serta storage secara mandiri.

## 2027-02 | Routing dan Layanan Jaringan Inti
### Tingkat
Kabupaten
### Level
Menengah
### Tujuan
Mengimplementasikan routing dinamis dan statis di sisi jaringan sekaligus membangun layanan infrastruktur inti (DNS, DHCP, Web, HTTPS) di Linux.
### Linux
- BIND9 DNS Server: konfigurasi forward zone dan reverse zone
- ISC/Kea DHCP Server untuk distribusi IP otomatis
- Web Server (Apache/Nginx) dengan multiple Virtual Host
- Konfigurasi HTTPS menggunakan Certificate Authority (CA) internal dengan OpenSSL
- BIND9 master-slave, transfer zona, record NS/MX ganda, dan forward zone lintas domain
- Web server lanjutan: timezone, header HTTP kustom, basic authentication, dan file server HTTPS
### Network
- Static route dan default route antar jaringan
- Dynamic routing OSPF single-area
- DHCP server di router Cisco dan konfigurasi DHCP relay (ip helper-address)
- Pengenalan pengalamatan IPv6 dan static routing IPv6
- Link WAN serial point-to-point (DCE/DTE, clock rate, HDLC/PPP) dan interface loopback
### Praktik
- Membangun topologi multi-router OSPF yang terhubung ke server Debian penyedia DNS, DHCP, dan Web HTTPS
### Output
Client di berbagai subnet memperoleh IP secara otomatis, mampu melakukan resolve nama domain (forward & reverse), dan mengakses situs HTTPS internal tanpa error sertifikat.

## 2027-03 | Keamanan dan Layanan Lanjutan
### Tingkat
Kabupaten
### Level
Menengah
### Tujuan
Menerapkan kontrol akses lalu lintas jaringan, penerjemahan alamat, redundansi gateway, serta pengamanan dan layanan tambahan pada server Linux.
### Linux
- Firewall host dengan nftables: filtering dan port forwarding
- SSH hardening, strategi backup, dan prosedur recovery
- File sharing Samba dan VPN server dengan OpenVPN
- Pengayaan sesuai kisi-kisi: Mail Server, LDAP, atau reverse proxy HAProxy
- Mail server lengkap: TLS negotiable, alias email, dan webmail Roundcube dengan HTTPS
- Load balancer HAProxy HTTPS (round-robin) dan reverse proxy Nginx
- Firewall antar site: stateful, DNAT untuk DNS lewat IP eksternal, dan aturan ICMP
- SSH user file server: port kustom, tanpa sudo, dan login berbasis kunci
### Network
- Access Control List (ACL) standard dan extended
- Konfigurasi NAT statis, dinamis, dan PAT (NAT Overload)
- Redundansi default gateway dengan HSRP
- Koneksi antar situs menggunakan VPN site-to-site (GRE/IPsec)
- PAT dengan ACL bernama dan SSH versi 2 pada router ISP
- HSRP versi 1 dan versi 2 dengan preempt dan interface tracking
### Praktik
- Penerapan aturan ACL & NAT pada router tepi serta firewall nftables + SSH hardening pada server Debian
### Output
Seluruh aturan keamanan jaringan dan firewall server berjalan sesuai kebijakan akses, layanan remote aman, dan konfigurasi terdokumentasi.

## 2027-04 | Integrasi Sistem dan Mock Competition
### Tingkat
Kabupaten
### Level
Lanjutan
### Tujuan
Melatih kemampuan merancang dan mengintegrasikan seluruh komponen Linux dan Network dari nol berdasarkan dokumen studi kasus lomba.
### Linux
- Integrasi menyeluruh layanan DNS, DHCP, Web HTTPS, firewall, dan file sharing
- Otomasi konfigurasi berulang dengan Bash script (pengayaan: Ansible)
- Latihan troubleshooting kerusakan server secara terstruktur dan berbatas waktu
### Network
- Membangun topologi lengkap dari dokumen requirement tanpa panduan langkah demi langkah
- Integrasi VLAN, OSPF, ACL, NAT, dan redundansi gateway
- Latihan troubleshooting konektivitas dan routing berbatas waktu
### Praktik
- Simulasi soal integrasi penuh (full-stack network + server) berdurasi 3–4 jam
### Output
Peserta mampu menyelesaikan proyek integrasi end-to-end sesuai requirement soal tanpa membuka tutorial eksternal.

## 2027-05 | Persiapan Akhir dan Simulasi Lomba
### Tingkat
Kabupaten
### Level
Lanjutan
### Tujuan
Memantapkan kecepatan kerja, akurasi verifikasi, dan strategi pengerjaan soal menjelang pelaksanaan LKS tingkat Kabupaten.
### Linux
- Review cepat struktur direktori konfigurasi inti (/etc/network, bind, nginx/apache, nftables)
- Simulasi akhir modul Client Server Environment
- Evaluasi kesalahan umum dan checklist verifikasi cepat
### Network
- Review command verifikasi dan konfigurasi Cisco IOS penting
- Simulasi akhir modul Network Systems - Cisco Packet Tracer
- Remedial khusus pada topik yang masih lambat atau rawan keliru
### Praktik
- Tryout final berstandar waktu lomba + audit hasil konfigurasi menggunakan checklist penilaian
### Output
Target akhir tahap Kabupaten: peserta siap berjuang meraih juara LKS ITNSA tingkat Kabupaten. Hasil dan jadwal lomba mengikuti penyelenggara.

## 2027-06 | Provinsi: Windows Server & Pengantar Modul Lanjutan
### Tingkat
Provinsi
### Level
Menengah
### Tujuan
Memulai persiapan tahap Provinsi setelah target tingkat Kabupaten tercapai. Fokus pada pendalaman Windows Server di modul Client Server Environment serta pengantar dua modul tambahan: Network Troubleshooting - Packet Tracer dan Infrastructure Programmable & Automation.
### Linux
- Windows Server: Active Directory (AD DS), DNS terintegrasi, OU/User/Group, dan Domain Join
- Windows Server: DHCP Server terotorisasi dan Group Policy Object (GPO)
- Windows Server: IIS Web Server, SMB Share, dan NTFS Permission
- Windows Server: IIS multi-situs dengan host header, Basic Authentication, dan Windows Server Backup terjadwal
### Network
- Studi kasus integrasi Modul A Provinsi 2024 (Cisco Packet Tracer): dasar perangkat, L2, L3, layanan, dan matriks verifikasi
### Troubleshooting
- Dasar alur identifikasi masalah, pengumpulan gejala, dan pemeriksaan berlapis pada sistem serta jaringan.
### DevOps
- Dasar kolaborasi pengembangan-operasi, version control, otomasi, dan alur CI/CD.
- Arsitektur Ansible (Bastion, managed nodes, SSH & WinRM), inventory dinamis, dan prinsip idempotensi
- Otomasi Linux dengan Ansible: hostname, BIND9 DNS server (template Jinja2), DNS client, Nginx dinamis, dan impor user dari CSV
### Praktik
- Lab 14: Integrasi Windows Server (AD DS, DNS, DHCP, GPO, IIS, dan SMB)
- Lab 16: Simulasi Modul A Provinsi 2024 (EtherChannel LACP, VTPv2, STP, OSPF process 5, HSRP v1/v2, DHCP, PAT, SSH v2)
- Mengelompokkan gejala pada satu skenario gangguan sederhana menggunakan pendekatan baca-saja.
- Menggambar alur perubahan kode sampai proses build dan deployment.
### Output
Peserta mampu membangun Domain Controller Windows Server lengkap dan memahami dasar modul Network Troubleshooting - Packet Tracer serta Infrastructure Programmable & Automation.

## 2027-07 | Provinsi: Mail Server & Integrasi Hybrid Client Server
### Tingkat
Provinsi
### Level
Lanjutan
### Tujuan
Menggabungkan layanan Windows Server dan Debian Linux secara menyeluruh termasuk Mail Server internal dan DNS Conditional Forwarder lintas sistem operasi.
### Linux
- Linux Mail Server dengan Postfix (SMTP), Dovecot (IMAP), dan DNS MX Record
- Integrasi hybrid Windows Server & Debian Linux dengan DNS Conditional Forwarder dua arah
### DevOps
- Otomasi Windows Server 2022 melalui WinRM (hostname, penonaktifan RDP, DNS, IIS)
- Verifikasi, debugging playbook (`--syntax-check`, `--check --diff`), dan uji idempotensi
### Praktik
- Lab 15: Otomasi Infrastruktur Linux & Windows dengan Ansible (Simulasi Modul B Provinsi)
- Lab 17: Simulasi Modul C Provinsi 2024 (site Utara Linux dan site Selatan Windows Server)
- Menghubungkan zona `provinsi.local` (Windows DNS) dan `app.local` (BIND9) serta menguji layanan email, web, dan file share lintas OS.
### Output
Lingkungan hybrid Windows Server dan Debian Linux saling terhubung penuh melalui DNS Conditional Forwarder dan lulus uji akses layanan dari sisi client.
