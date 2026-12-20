import{a as e,c as t,n,t as r}from"./index-Dhx676XR.js";var i={name:`arrow-right`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`m12 5 7 7-7 7`,key:`xquz4c`}]]};i.node;var a=n(i),o={name:`check`,size:24,node:[[`path`,{d:`M20 6 9 17l-5-5`,key:`1gmf2c`}]]};o.node;var s=n(o),c={name:`wrench`,size:24,node:[[`path`,{d:`M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z`,key:`1ngwbx`}]]};c.node;var l=n(c),u=t(e(),1),d=Object.assign({"../content/roadmap.md":`<!-- Format: "## YYYY-MM | Judul", lalu ### Tingkat, ### Level, ### Tujuan, bagian modul, ### Praktik, dan ### Output. -->\r
\r
## 2026-12 | Fondasi Client Server dan Jaringan\r
### Tingkat\r
Kabupaten\r
### Level\r
Pemula\r
### Tujuan\r
Membangun pemahaman dasar sistem operasi Debian Server, CLI Linux, pengalamatan IPv4/subnetting, serta akses jarak jauh melalui SSH.\r
### Linux\r
- Pengenalan Linux dan instalasi Debian Server di virtual machine\r
- Perintah CLI dasar, navigasi filesystem, dan manajemen paket (APT)\r
- Manajemen user, group, dan permission file\r
- Konfigurasi IP statis, hostname, dan layanan SSH\r
- Pendahuluan Windows Server (peran dasar AD DS, DNS, DHCP, dan perbandingan dengan Linux)\r
### Network\r
- Model OSI/TCP-IP dan media jaringan\r
- Pengalamatan IPv4, subnetting, dan VLSM\r
- Dasar Cisco IOS: mode CLI, hostname, banner, password, simpan konfigurasi\r
- Konfigurasi IP pada interface router dan akses SSH\r
- Konfigurasi dasar seluruh perangkat: hostname, domain name, enable secret, dan user admin ter-hash privilege 15\r
### Praktik\r
- Lab 01: Setup dasar Debian Server, IP statis, user non-root, dan SSH\r
- Lab 02: Perhitungan subnetting /26 dan konfigurasi IP + SSH pada Cisco router\r
### Output\r
Router/switch dan Debian Server memiliki alamat IP yang sesuai rencana subnetting, dapat saling ping, dan dapat dikelola melalui SSH tanpa konsol fisik.\r
\r
## 2027-01 | Switching dan Administrasi Sistem\r
### Tingkat\r
Kabupaten\r
### Level\r
Pemula\r
### Tujuan\r
Menguasai segmentasi jaringan Layer 2 pada switch Cisco serta administrasi proses, penyimpanan, dan otomasi dasar pada server Debian.\r
### Linux\r
- Manajemen proses, unit systemd, dan pembacaan log dengan journalctl\r
- Manajemen storage, partisi disk, mount, dan konfigurasi /etc/fstab\r
- Pengenalan RAID dan LVM untuk fleksibilitas penyimpanan\r
- Penjadwalan tugas dengan cron dan dasar Bash scripting\r
### Network\r
- VLAN, access port, dan trunking (802.1Q)\r
- Inter-VLAN routing menggunakan router-on-a-stick dan SVI\r
- Spanning Tree Protocol (STP/RSTP) dan EtherChannel (LACP/PAgP)\r
- Keamanan port switch dengan port security\r
- VTP versi 2 untuk sinkronisasi VLAN antar switch (domain, password, primary server)\r
### Praktik\r
- Konfigurasi jaringan multi-VLAN dengan trunk antar switch dan routing antar VLAN\r
- Penambahan disk baru di Debian, pembuatan partisi/LVM, mount otomatis di fstab, dan skrip backup sederhana\r
### Output\r
Jaringan multi-VLAN lulus uji konektivitas lintas segmen tanpa loop, dan server Linux mampu mengelola layanan serta storage secara mandiri.\r
\r
## 2027-02 | Routing dan Layanan Jaringan Inti\r
### Tingkat\r
Kabupaten\r
### Level\r
Menengah\r
### Tujuan\r
Mengimplementasikan routing dinamis dan statis di sisi jaringan sekaligus membangun layanan infrastruktur inti (DNS, DHCP, Web, HTTPS) di Linux.\r
### Linux\r
- BIND9 DNS Server: konfigurasi forward zone dan reverse zone\r
- ISC/Kea DHCP Server untuk distribusi IP otomatis\r
- Web Server (Apache/Nginx) dengan multiple Virtual Host\r
- Konfigurasi HTTPS menggunakan Certificate Authority (CA) internal dengan OpenSSL\r
- BIND9 master-slave, transfer zona, record NS/MX ganda, dan forward zone lintas domain\r
- Web server lanjutan: timezone, header HTTP kustom, basic authentication, dan file server HTTPS\r
### Network\r
- Static route dan default route antar jaringan\r
- Dynamic routing OSPF single-area\r
- DHCP server di router Cisco dan konfigurasi DHCP relay (ip helper-address)\r
- Pengenalan pengalamatan IPv6 dan static routing IPv6\r
- Link WAN serial point-to-point (DCE/DTE, clock rate, HDLC/PPP) dan interface loopback\r
### Praktik\r
- Membangun topologi multi-router OSPF yang terhubung ke server Debian penyedia DNS, DHCP, dan Web HTTPS\r
### Output\r
Client di berbagai subnet memperoleh IP secara otomatis, mampu melakukan resolve nama domain (forward & reverse), dan mengakses situs HTTPS internal tanpa error sertifikat.\r
\r
## 2027-03 | Keamanan dan Layanan Lanjutan\r
### Tingkat\r
Kabupaten\r
### Level\r
Menengah\r
### Tujuan\r
Menerapkan kontrol akses lalu lintas jaringan, penerjemahan alamat, redundansi gateway, serta pengamanan dan layanan tambahan pada server Linux.\r
### Linux\r
- Firewall host dengan nftables: filtering dan port forwarding\r
- SSH hardening, strategi backup, dan prosedur recovery\r
- File sharing Samba dan VPN server dengan OpenVPN\r
- Pengayaan sesuai kisi-kisi: Mail Server, LDAP, atau reverse proxy HAProxy\r
- Mail server lengkap: TLS negotiable, alias email, dan webmail Roundcube dengan HTTPS\r
- Load balancer HAProxy HTTPS (round-robin) dan reverse proxy Nginx\r
- Firewall antar site: stateful, DNAT untuk DNS lewat IP eksternal, dan aturan ICMP\r
- SSH user file server: port kustom, tanpa sudo, dan login berbasis kunci\r
### Network\r
- Access Control List (ACL) standard dan extended\r
- Konfigurasi NAT statis, dinamis, dan PAT (NAT Overload)\r
- Redundansi default gateway dengan HSRP\r
- Koneksi antar situs menggunakan VPN site-to-site (GRE/IPsec)\r
- PAT dengan ACL bernama dan SSH versi 2 pada router ISP\r
- HSRP versi 1 dan versi 2 dengan preempt dan interface tracking\r
### Praktik\r
- Penerapan aturan ACL & NAT pada router tepi serta firewall nftables + SSH hardening pada server Debian\r
### Output\r
Seluruh aturan keamanan jaringan dan firewall server berjalan sesuai kebijakan akses, layanan remote aman, dan konfigurasi terdokumentasi.\r
\r
## 2027-04 | Integrasi Sistem dan Mock Competition\r
### Tingkat\r
Kabupaten\r
### Level\r
Lanjutan\r
### Tujuan\r
Melatih kemampuan merancang dan mengintegrasikan seluruh komponen Linux dan Network dari nol berdasarkan dokumen studi kasus lomba.\r
### Linux\r
- Integrasi menyeluruh layanan DNS, DHCP, Web HTTPS, firewall, dan file sharing\r
- Otomasi konfigurasi berulang dengan Bash script (pengayaan: Ansible)\r
- Latihan troubleshooting kerusakan server secara terstruktur dan berbatas waktu\r
### Network\r
- Membangun topologi lengkap dari dokumen requirement tanpa panduan langkah demi langkah\r
- Integrasi VLAN, OSPF, ACL, NAT, dan redundansi gateway\r
- Latihan troubleshooting konektivitas dan routing berbatas waktu\r
### Praktik\r
- Simulasi soal integrasi penuh (full-stack network + server) berdurasi 3–4 jam\r
### Output\r
Peserta mampu menyelesaikan proyek integrasi end-to-end sesuai requirement soal tanpa membuka tutorial eksternal.\r
\r
## 2027-05 | Persiapan Akhir dan Simulasi Lomba\r
### Tingkat\r
Kabupaten\r
### Level\r
Lanjutan\r
### Tujuan\r
Memantapkan kecepatan kerja, akurasi verifikasi, dan strategi pengerjaan soal menjelang pelaksanaan LKS tingkat Kabupaten.\r
### Linux\r
- Review cepat struktur direktori konfigurasi inti (/etc/network, bind, nginx/apache, nftables)\r
- Simulasi akhir modul Client Server Environment\r
- Evaluasi kesalahan umum dan checklist verifikasi cepat\r
### Network\r
- Review command verifikasi dan konfigurasi Cisco IOS penting\r
- Simulasi akhir modul Network Systems - Cisco Packet Tracer\r
- Remedial khusus pada topik yang masih lambat atau rawan keliru\r
### Praktik\r
- Tryout final berstandar waktu lomba + audit hasil konfigurasi menggunakan checklist penilaian\r
### Output\r
Target akhir tahap Kabupaten: peserta siap berjuang meraih juara LKS ITNSA tingkat Kabupaten. Hasil dan jadwal lomba mengikuti penyelenggara.\r
\r
## 2027-06 | Provinsi: Windows Server & Pengantar Modul Lanjutan\r
### Tingkat\r
Provinsi\r
### Level\r
Menengah\r
### Tujuan\r
Memulai persiapan tahap Provinsi setelah target tingkat Kabupaten tercapai. Fokus pada pendalaman Windows Server di modul Client Server Environment serta pengantar dua modul tambahan: Network Troubleshooting - Packet Tracer dan Infrastructure Programmable & Automation.\r
### Linux\r
- Windows Server: Active Directory (AD DS), DNS terintegrasi, OU/User/Group, dan Domain Join\r
- Windows Server: DHCP Server terotorisasi dan Group Policy Object (GPO)\r
- Windows Server: IIS Web Server, SMB Share, dan NTFS Permission\r
- Windows Server: IIS multi-situs dengan host header, Basic Authentication, dan Windows Server Backup terjadwal\r
### Network\r
- Studi kasus integrasi Modul A Provinsi 2024 (Cisco Packet Tracer): dasar perangkat, L2, L3, layanan, dan matriks verifikasi\r
### Troubleshooting\r
- Dasar alur identifikasi masalah, pengumpulan gejala, dan pemeriksaan berlapis pada sistem serta jaringan.\r
### DevOps\r
- Dasar kolaborasi pengembangan-operasi, version control, otomasi, dan alur CI/CD.\r
- Arsitektur Ansible (Bastion, managed nodes, SSH & WinRM), inventory dinamis, dan prinsip idempotensi\r
- Otomasi Linux dengan Ansible: hostname, BIND9 DNS server (template Jinja2), DNS client, Nginx dinamis, dan impor user dari CSV\r
### Praktik\r
- Lab 14: Integrasi Windows Server (AD DS, DNS, DHCP, GPO, IIS, dan SMB)\r
- Lab 16: Simulasi Modul A Provinsi 2024 (EtherChannel LACP, VTPv2, STP, OSPF process 5, HSRP v1/v2, DHCP, PAT, SSH v2)\r
- Mengelompokkan gejala pada satu skenario gangguan sederhana menggunakan pendekatan baca-saja.\r
- Menggambar alur perubahan kode sampai proses build dan deployment.\r
### Output\r
Peserta mampu membangun Domain Controller Windows Server lengkap dan memahami dasar modul Network Troubleshooting - Packet Tracer serta Infrastructure Programmable & Automation.\r
\r
## 2027-07 | Provinsi: Mail Server & Integrasi Hybrid Client Server\r
### Tingkat\r
Provinsi\r
### Level\r
Lanjutan\r
### Tujuan\r
Menggabungkan layanan Windows Server dan Debian Linux secara menyeluruh termasuk Mail Server internal dan DNS Conditional Forwarder lintas sistem operasi.\r
### Linux\r
- Linux Mail Server dengan Postfix (SMTP), Dovecot (IMAP), dan DNS MX Record\r
- Integrasi hybrid Windows Server & Debian Linux dengan DNS Conditional Forwarder dua arah\r
### DevOps\r
- Otomasi Windows Server 2022 melalui WinRM (hostname, penonaktifan RDP, DNS, IIS)\r
- Verifikasi, debugging playbook (\`--syntax-check\`, \`--check --diff\`), dan uji idempotensi\r
### Praktik\r
- Lab 15: Otomasi Infrastruktur Linux & Windows dengan Ansible (Simulasi Modul B Provinsi)\r
- Menghubungkan zona \`provinsi.local\` (Windows DNS) dan \`app.local\` (BIND9) serta menguji layanan email, web, dan file share lintas OS.\r
### Output\r
Lingkungan hybrid Windows Server dan Debian Linux saling terhubung penuh melalui DNS Conditional Forwarder dan lulus uji akses layanan dari sisi client.\r
`}),f=Object.assign({"../content/kompetensi.md":`<!-- Format: "- id | Kompetensi yang harus dikuasai peserta" -->

- debian | Instalasi dan konfigurasi dasar Debian Server
- linux | Linux CLI, user, permission, dan service
- ssh | Remote administration menggunakan SSH
- vlan | VLAN, trunk, dan inter-VLAN routing
- stp | STP dan EtherChannel
- routing | Static routing dan OSPF
- dns | DNS forward dan reverse lookup
- dhcp | DHCP Server dan DHCP relay
- web | Web Server dan HTTPS
- security | Firewall, ACL, dan NAT
- integration | Integrasi server dan jaringan
- mock | Menyelesaikan mock competition
`}),p=Object.assign({"../content/devops/_modul.md":`---\r
title: Infrastructure Programmable & Automation\r
shortTitle: Infra Automation\r
difficulty: Menengah → Lanjutan\r
summary: Penguasaan otomasi infrastruktur Linux dan Windows Server menggunakan Ansible, Jinja2, inventory dinamis, dan prinsip idempotensi sesuai standar LKS ITNSA tingkat Provinsi.\r
---\r
\r
- Pengantar prinsip dan alur kerja DevOps / Infrastructure as Code\r
- Arsitektur Ansible (Bastion, managed nodes, SSH & WinRM), inventory, variabel, dan idempotensi\r
- Otomasi Linux dengan Ansible: hostname, BIND9 DNS server (template Jinja2), dan DNS client\r
- Otomasi layanan Web Nginx dengan variabel dinamis dan impor user massal dari CSV\r
- Otomasi Windows Server melalui WinRM: hostname, hardening layanan RDP, DNS, dan IIS\r
- Verifikasi, debugging playbook (\`--syntax-check\`, \`--check --diff\`), dan uji idempotensi\r
`,"../content/devops/ansible-arsitektur-inventory-dan-idempotensi.md":'---\ntitle: Ansible: Arsitektur Bastion, Inventory, Variabel, dan Idempotensi\nmonth: 2027-06\norder: 2\ndifficulty: Menengah\nduration: 35 menit\nprerequisites: Pengantar DevOps dan dasar administrasi Linux (SSH)\nsummary: Memahami cara kerja Ansible dari node pengendali (Bastion) ke target Linux dan Windows, pembacaan inventory beserta variabel dinamis, serta konsep wajib idempotensi.\n---\n\n## Tujuan Belajar\n\nSetelah mempelajari sub bab ini, peserta diharapkan mampu:\n\n- Menjelaskan arsitektur *agentless* Ansible (Control Node / **BASTION** mengelola target Linux lewat **SSH** dan Windows lewat **WinRM**).\n- Membaca file inventory (`hosts`) beserta grup host dan variabel (`hostname`, `webport`, `webcolor`) tanpa mengubah file inventory penilaian.\n- Menjelaskan arti **idempotensi** pada lomba LKS: menjalankan playbook kedua kalinya wajib menghasilkan status `ok` atau `skipped` (tanpa `changed`).\n- Menjalankan perintah ad-hoc `ping` / `win_ping` untuk menguji konektivitas seluruh target.\n\n## Prasyarat\n\n- Memahami navigasi CLI Linux, SSH, dan sintaks dasar YAML (indentasi 2 spasi, tanpa tab).\n- Tersedia VM `BASTION` dengan Ansible, Python 3, dan Jinja2 yang sudah terpasang.\n\n## Penjelasan Konsep\n\nPada lomba LKS ITNSA **Modul B (Infrastructure Programmable & Automation)**, peserta berperan sebagai engineer yang mengelola seluruh server secara **Infrastructure as Code (IaC)** dari satu mesin pengendali bernama **BASTION** — bukan mengonfigurasi server satu per satu secara manual.\n\n**Tiga Prinsip Kunci yang Wajib Dipegang:**\n\n1. **Jangan pernah mengubah file `hosts` bawaan soal:** Saat penilaian (*marking*), juri dapat mengubah nilai variabel seperti `hostname`, `webport`, atau `webcolor` di dalam `hosts` lalu menjalankan ulang playbook Anda.\n2. **Gunakan variabel, bukan hardcode:** Seluruh nama host, port, warna teks, dan daftar record DNS harus dibaca langsung dari inventory atau `users.csv`.\n3. **Wajib Idempoten:** Playbook yang dieksekusi untuk **kedua kalinya** tidak boleh menghasilkan perubahan baru (`changed=0`). Gunakan modul deklaratif bawaan Ansible (`hostname`, `template`, `package`, `service`, `user`) dan hindari `shell`/`command` kecuali benar-benar tidak ada modul khusus (serta beri `creates:` atau `changed_when:`).\n\n## Contoh Praktis\n\nTopologi standar manajemen Ansible untuk Modul B menggunakan satu jaringan manajemen `10.0.10.0/24`:\n\n```topology\ntitle: Arsitektur Otomasi Ansible (Control Node → Managed Nodes)\nsubtitle: BASTION mengelola server Debian Linux via SSH dan Windows Server via WinRM\nzone "Linux Group (SSH :22)" 0,1 1,1\nzone "Windows Group (WinRM :5985)" 2,1 2,1\nnode bastion [linux] "BASTION (Ansible)" ip: 10.0.10.1/24 @ 1,0\nnode lin1 [linux] "LIN1" ip: 10.0.10.11/24 @ 0,1\nnode lin2 [linux] "LIN2" ip: 10.0.10.12/24 @ 1,1\nnode win [winserver] "WIN" ip: 10.0.10.20/24 @ 2,1\nlink bastion -. lin1 "SSH :22"\nlink bastion -. lin2 "SSH :22"\nlink bastion -. win "WinRM :5985"\nnote: Seluruh playbook dijalankan dari direktori kerja /home/user/workfolder dengan flag -i hosts.\n```\n\n## Perintah dan Konfigurasi\n\nContoh struktur file inventory `/home/user/workfolder/hosts` (dibaca, **tidak diubah**):\n\n```ini\n[linux]\nLIN1 ansible_host=10.0.10.11 hostname=app1 webport=8080 webcolor=blue\nLIN2 ansible_host=10.0.10.12 hostname=app2 webport=8081 webcolor=green\n\n[dns]\nLIN1\n\n[web]\nLIN1\nLIN2\n\n[windows]\nWIN ansible_host=10.0.10.20 hostname=win-srv01\n```\n\nUji konektivitas seluruh target dari folder `/home/user/workfolder`:\n\n```bash\n# Lihat daftar host dan grup yang terbaca dari inventory\nansible-inventory -i hosts --graph\n\n# Uji koneksi SSH ke semua host Linux\nansible linux -i hosts -m ansible.builtin.ping\n\n# Uji koneksi WinRM ke host Windows\nansible windows -i hosts -m ansible.windows.win_ping\n```\n\nContoh menjalankan playbook dengan pola perintah penilaian:\n\n```bash\nansible-playbook -i hosts linux/1-hostname.yml\n```\n\n## Output yang Diharapkan\n\n```text\nLIN1 | SUCCESS => {\n    "changed": false,\n    "ping": "pong"\n}\nLIN2 | SUCCESS => {\n    "changed": false,\n    "ping": "pong"\n}\nWIN | SUCCESS => {\n    "changed": false,\n    "ping": "pong"\n}\n```\n\n> [!IMPORTANT]\n> Saat juri menilai, seluruh playbook dijalankan ulang secara berurutan dari `/home/user/workfolder` menggunakan perintah `ansible-playbook -i hosts linux/nama-playbook.yml`. Pastikan tidak ada path relatif yang salah ketika dipanggil dari root `workfolder`.\n\n## Kesalahan Umum\n\n- **Salah indentasi YAML (memakai Tab atau spasi tidak rata):** Ansible menolak membaca playbook dengan error sintaks. Selalu gunakan 2 spasi per level.\n- **Menulis IP atau hostname secara statis di playbook:** Saat juri mengganti variabel `hostname` atau `webport` di `hosts`, hasil pengujian langsung gagal.\n- **Menggunakan `ansible.builtin.shell` tanpa `changed_when`:** Setiap kali dijalankan ulang, task selalu berstatus `changed` sehingga gagal uji idempotensi.\n\n## Troubleshooting\n\n1. Periksa koneksi SSH manual jika `ansible.builtin.ping` gagal: `ssh root@10.0.10.11`.\n2. Periksa variabel yang benar-benar dimiliki sebuah host: `ansible-inventory -i hosts --host LIN1`.\n3. Gunakan flag `-vv` saat menjalankan playbook untuk melihat detail error autentikasi atau modul.\n\n## Latihan Praktik\n\n1. Buat struktur folder `/home/user/workfolder/linux` dan `/home/user/workfolder/windows`.\n2. Jalankan `ansible-inventory -i hosts --graph` dan catat variabel apa saja yang melekat pada `LIN1`, `LIN2`, dan `WIN`.\n3. Uji `ansible.builtin.ping` pada grup `linux` hingga semuanya mengembalikan `pong`.\n\n## Checklist Pengetahuan\n\n- [ ] Saya memahami peran BASTION sebagai Control Node serta perbedaan jalur SSH dan WinRM\n- [ ] Saya dapat membaca grup dan variabel dari file inventory `hosts` tanpa mengubahnya\n- [ ] Saya memahami syarat idempotensi (`ok` / `skipped` pada eksekusi kedua)\n- [ ] Saya dapat menjalankan `ansible-inventory` dan modul `ping` / `win_ping`\n',"../content/devops/ansible-otomasi-linux-hostname-dns-dan-client.md":`---
title: Ansible Linux: Otomasi Hostname, BIND9 DNS Server, dan DNS Client
month: 2027-06
order: 3
difficulty: Menengah
duration: 45 menit
prerequisites: Arsitektur Ansible, inventory, dan dasar konfigurasi BIND9
summary: Mengotomatiskan pengaturan hostname, instalasi dan zona BIND9 dengan template Jinja2 dinamis, serta konfigurasi DNS client pada seluruh host Linux secara idempoten.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Mengatur hostname setiap server Linux secara dinamis dari variabel inventory \`hostname\`.
- Mengotomatiskan instalasi dan konfigurasi **BIND9 DNS Server** pada grup \`dns\` menggunakan template **Jinja2 (\`.j2\`)**.
- Menghasilkan record \`A\` otomatis untuk setiap host pada grup \`linux\` menggunakan perulangan \`{% for host in groups['linux'] %}\` di dalam Jinja2.
- Mengatur DNS nameserver pada seluruh host Linux secara idempoten dan me-reload layanan hanya saat terjadi perubahan (*handler*).

## Prasyarat

- Memahami penggunaan inventory, variabel host, dan konsep idempotensi.
- Mengetahui struktur dasar file konfigurasi BIND9 (\`/etc/bind/named.conf.local\` dan file zona).

## Penjelasan Konsep

Daripada menulis record DNS satu per satu secara manual, **Jinja2** memungkinkan satu file template (\`.j2\`) menghasilkan file zona BIND9 secara otomatis dari isi file \`hosts\`:

- Jika juri mengubah variabel \`hostname\` pada \`LIN1\` dari \`app1\` menjadi \`web-utama\`, menjalankan ulang playbook akan langsung memperbarui file zona BIND9, me-reload layanan, dan menjaga record \`<hostname>.linux.com\` tetap akurat!
- **Handler** (\`notify: Reload bind9\`) memastikan layanan BIND9 hanya di-reload ketika file konfigurasi atau zona benar-benar berubah — sehingga eksekusi kedua tetap menghasilkan \`changed=0\`.

## Contoh Praktis

\`LIN1\` (grup \`dns\`) menyajikan zona \`linux.com\` dengan record dinamis untuk semua host pada grup \`linux\`, sementara \`LIN1\` dan \`LIN2\` menggunakan \`10.0.10.11\` dan \`10.0.10.20\` sebagai DNS client.

\`\`\`topology
title: Otomasi Hostname & DNS Linux dengan Ansible
subtitle: BASTION mendorong template zona BIND9 ke grup dns dan konfigurasi resolver ke grup linux
node bastion [linux] "BASTION" ip: 10.0.10.1 @ 1,0
node lin1 [linux] "LIN1 (dns + linux)" ip: 10.0.10.11 @ 0,1
node lin2 [linux] "LIN2 (linux)" ip: 10.0.10.12 @ 2,1
link bastion -. lin1 "1/2/3-playbook.yml"
link bastion -. lin2 "1/3-playbook.yml"
link lin2 -. lin1 "DNS Query :53"
note: Perulangan Jinja2 otomatis menulis record A untuk seluruh anggota groups['linux'].
\`\`\`

## Perintah dan Konfigurasi

**1. Playbook Hostname (\`linux/1-hostname.yml\`):**

\`\`\`yaml
---
- name: Configure hostname on Linux hosts
  hosts: linux
  become: true
  tasks:
    - name: Set hostname from inventory variable
      ansible.builtin.hostname:
        name: "{{ hostname }}"
\`\`\`

**2. Template Zona BIND9 (\`linux/templates/db.linux.com.j2\`):**

\`\`\`jinja2
$TTL    604800
@       IN      SOA     ns1.linux.com. admin.linux.com. (
                        2024050101 ; Serial
                        604800     ; Refresh
                        86400      ; Retry
                        2419200    ; Expire
                        604800 )   ; Negative Cache TTL
;
@       IN      NS      ns1.linux.com.
@       IN      A       10.0.10.11
ns1     IN      A       10.0.10.11
{% for host in groups['linux'] %}
{{ hostvars[host]['hostname'] }}    IN      A       {{ hostvars[host]['ansible_host'] }}
{% endfor %}
\`\`\`

**3. Playbook DNS Server (\`linux/2-dns-server.yml\`):**

\`\`\`yaml
---
- name: Configure BIND9 DNS Server
  hosts: dns
  become: true
  tasks:
    - name: Install BIND9 packages
      ansible.builtin.apt:
        name:
          - bind9
          - bind9utils
          - dnsutils
        state: present
        update_cache: true
        cache_valid_time: 3600

    - name: Deploy named.conf.local
      ansible.builtin.copy:
        dest: /etc/bind/named.conf.local
        content: |
          zone "linux.com" {
              type master;
              file "/etc/bind/db.linux.com";
          };
        mode: "0644"
      notify: Reload bind9

    - name: Deploy zone file from Jinja2 template
      ansible.builtin.template:
        src: templates/db.linux.com.j2
        dest: /etc/bind/db.linux.com
        mode: "0644"
        validate: "named-checkzone linux.com %s"
      notify: Reload bind9

    - name: Ensure BIND9 service is running and enabled
      ansible.builtin.service:
        name: bind9
        state: started
        enabled: true

  handlers:
    - name: Reload bind9
      ansible.builtin.service:
        name: bind9
        state: reloaded
\`\`\`

**4. Playbook DNS Client (\`linux/3-dns-client.yml\`):**

\`\`\`yaml
---
- name: Configure DNS nameservers on Linux hosts
  hosts: linux
  become: true
  tasks:
    - name: Set DNS nameservers in /etc/resolv.conf
      ansible.builtin.copy:
        dest: /etc/resolv.conf
        content: |
          nameserver 10.0.10.11
          nameserver 10.0.10.20
        mode: "0644"
\`\`\`

## Output yang Diharapkan

\`\`\`text
# Eksekusi kedua kali (uji idempotensi)
PLAY RECAP *********************************************************************
LIN1 : ok=5  changed=0  unreachable=0  failed=0  skipped=0  rescued=0  ignored=0
LIN2 : ok=2  changed=0  unreachable=0  failed=0  skipped=0  rescued=0  ignored=0
\`\`\`

> [!TIP]
> Opsi \`cache_valid_time: 3600\` pada modul \`apt\` mencegah status \`changed\` berulang akibat \`update_cache: true\` di eksekusi kedua, dan opsi \`validate: "named-checkzone linux.com %s"\` mencegah file zona yang salah merusak layanan BIND9.

## Kesalahan Umum

- **Memasukkan serial dinamis (\`ansible_date_time\`) di template zona:** Serial selalu berubah di setiap detik eksekusi sehingga template dianggap \`changed\` terus-menerus dan gagal uji idempotensi!
- **Lupa memastikan \`groups['linux']\` berisi variabel \`hostname\` dan \`ansible_host\`:** Gunakan \`hostvars[host]['hostname']\` agar nilai yang diambil berasal dari masing-masing host target, bukan host \`dns\` saja.
- **\`/etc/resolv.conf\` tertimpa oleh DHCP client / NetworkManager:** Pastikan interface manajemen memakai IP statis atau atur resolver melalui konfigurasi antarmuka/NetworkManager bila diperlukan.

## Troubleshooting

1. Validasi file zona langsung di server: \`named-checkzone linux.com /etc/bind/db.linux.com\`.
2. Uji resolusi record dinamis dari \`LIN2\`: \`dig <hostname>.linux.com @10.0.10.11 +short\`.
3. Periksa hasil render template tanpa mengubah server: \`ansible-playbook -i hosts linux/2-dns-server.yml --check --diff\`.

## Latihan Praktik

1. Buat \`linux/1-hostname.yml\`, \`linux/2-dns-server.yml\`, dan \`linux/3-dns-client.yml\`.
2. Jalankan ketiga playbook dua kali berturut-turut dan pastikan eksekusi kedua menghasilkan \`changed=0\`.
3. Uji dengan mengubah sementara nilai variabel \`hostname\` di salinan file inventory uji (\`hosts.test\`), lalu verifikasi bahwa record DNS ikut berubah otomatis.

## Checklist Pengetahuan

- [ ] Saya dapat menggunakan \`ansible.builtin.hostname\` untuk mengatur hostname dinamis
- [ ] Saya dapat menulis perulangan Jinja2 (\`{% for ... %}\`) untuk record DNS dari \`groups['linux']\`
- [ ] Saya memahami fungsi \`validate:\` dan \`handlers\` pada playbook BIND9
- [ ] Saya sudah menguji idempotensi pada eksekusi kedua (\`changed=0\`)
`,"../content/devops/ansible-otomasi-nginx-jinja2-dan-users-csv.md":`---
title: Ansible Linux: Otomasi Web Nginx (Jinja2) dan Impor User dari CSV
month: 2027-06
order: 4
difficulty: Menengah
duration: 45 menit
prerequisites: Ansible Linux (hostname & DNS) serta dasar Nginx dan manajemen user Linux
summary: Mengotomatiskan Nginx Virtual Host berbasis variabel dinamis (webport, webcolor, hostname) menggunakan Jinja2 serta impor user massal dari users.csv tanpa menimpa password user lama.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menginstal dan mengonfigurasi **Nginx** pada seluruh host di grup \`web\` menggunakan template Jinja2.
- Menghasilkan konfigurasi port dinamis (\`webport\`), \`server_name\` (\`<hostname>.linux.com\`), dan halaman HTML dengan warna teks (\`webcolor\`) dari inventory \`hosts\`.
- Membaca file **\`users.csv\`** menggunakan \`community.general.read_csv\` untuk membuat akun pengguna secara massal.
- Menerapkan parameter **\`update_password: on_create\`** agar password user yang sudah ada dengan username dan UID sama **tidak berubah** saat playbook dijalankan ulang.

## Prasyarat

- \`linux/1-hostname.yml\` dan \`linux/2-dns-server.yml\` sudah berjalan baik.
- Tersedia file \`/home/user/workfolder/users.csv\` (contoh kolom: \`username,uid,password\`).

## Penjelasan Konsep

Pada Modul B LKS Provinsi, dua tantangan klasik Ansible adalah:

1. **Konten & Konfigurasi Web Dinamis:** Juri dapat mengubah \`webport\` (misalnya \`8080\` → \`8090\`) atau \`webcolor\` (misalnya \`blue\` → \`red\`) lalu menjalankan ulang playbook. Dengan template Jinja2 (\`.j2\`), file vhost Nginx dan \`index.html\` langsung mengikuti variabel terbaru.
2. **Manajemen User Idempoten (\`update_password: on_create\`):** Secara default, modul \`ansible.builtin.user\` akan memperbarui password menjadi \`changed\` jika parameter \`password\` diberi hash berbeda atau jika user sudah ada. Parameter **\`update_password: on_create\`** memastikan password hanya disetel saat akun **pertama kali dibuat**.

## Contoh Praktis

Seluruh host pada grup \`web\` (\`LIN1\` dan \`LIN2\`) melayani situs \`<hostname>.linux.com:<webport>\` dengan pesan berwarna \`"Hello from <hostname> !"\`, dan seluruh host di grup \`linux\` memiliki akun pengguna hasil impor dari \`users.csv\`.

\`\`\`topology
title: Otomasi Nginx Dinamis & Impor User CSV
subtitle: Variabel per host dan users.csv diproses dari BASTION menuju seluruh node web & linux
node bastion [linux] "BASTION" ip: hosts + users.csv @ 1,0
node lin1 [linux] "LIN1 (web + linux)" ip: port: webport @ 0,1
node lin2 [linux] "LIN2 (web + linux)" ip: port: webport @ 2,1
link bastion -. lin1 "4-web / 5-users.yml"
link bastion -. lin2 "4-web / 5-users.yml"
note: Gunakan update_password: on_create agar user yang sudah ada tidak berubah passwordnya.
\`\`\`

## Perintah dan Konfigurasi

**1. Template Vhost Nginx (\`linux/templates/nginx-site.conf.j2\`):**

\`\`\`jinja2
server {
    listen {{ webport }};
    server_name {{ hostname }}.linux.com;

    root /var/www/{{ hostname }};
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
\`\`\`

**2. Template HTML Dinamis (\`linux/templates/index.html.j2\`):**

\`\`\`jinja2
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>{{ hostname }}.linux.com</title>
</head>
<body>
  <h1 style="color: {{ webcolor }};">Hello from {{ hostname }} !</h1>
</body>
</html>
\`\`\`

**3. Playbook Web Server (\`linux/4-web-server.yml\`):**

\`\`\`yaml
---
- name: Configure Nginx web server with dynamic variables
  hosts: web
  become: true
  tasks:
    - name: Install Nginx
      ansible.builtin.apt:
        name: nginx
        state: present
        update_cache: true
        cache_valid_time: 3600

    - name: Create document root directory
      ansible.builtin.file:
        path: "/var/www/{{ hostname }}"
        state: directory
        owner: www-data
        group: www-data
        mode: "0755"

    - name: Deploy index.html from template
      ansible.builtin.template:
        src: templates/index.html.j2
        dest: "/var/www/{{ hostname }}/index.html"
        mode: "0644"

    - name: Deploy Nginx virtual host config
      ansible.builtin.template:
        src: templates/nginx-site.conf.j2
        dest: /etc/nginx/sites-available/local-site.conf
        mode: "0644"
      notify: Reload nginx

    - name: Enable virtual host symlink
      ansible.builtin.file:
        src: /etc/nginx/sites-available/local-site.conf
        dest: /etc/nginx/sites-enabled/local-site.conf
        state: link
      notify: Reload nginx

    - name: Ensure Nginx is running and enabled
      ansible.builtin.service:
        name: nginx
        state: started
        enabled: true

  handlers:
    - name: Reload nginx
      ansible.builtin.service:
        name: nginx
        state: reloaded
\`\`\`

**4. Playbook Impor User dari CSV (\`linux/5-users.yml\`):**

\`\`\`yaml
---
- name: Import users from users.csv on all Linux hosts
  hosts: linux
  become: true
  tasks:
    - name: Read users.csv on Bastion
      community.general.read_csv:
        path: /home/user/workfolder/users.csv
      delegate_to: localhost
      become: false
      register: csv_users

    - name: Create users without overwriting existing passwords
      ansible.builtin.user:
        name: "{{ item.username }}"
        uid: "{{ item.uid | int }}"
        password: "{{ item.password | password_hash('sha512') }}"
        shell: /bin/bash
        create_home: true
        state: present
        update_password: on_create
      loop: "{{ csv_users.list }}"
\`\`\`

## Output yang Diharapkan

\`\`\`bash
# Uji akses HTTP dari BASTION atau node Linux
curl -s http://app1.linux.com:8080
\`\`\`

\`\`\`html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>app1.linux.com</title>
</head>
<body>
  <h1 style="color: blue;">Hello from app1 !</h1>
</body>
</html>
\`\`\`

> [!TIP]
> Gunakan \`delegate_to: localhost\` dan \`become: false\` saat membaca \`users.csv\`, karena file CSV berada di mesin **BASTION**, bukan di target \`LIN1\` atau \`LIN2\`.

## Kesalahan Umum

- **Password plain text langsung dimasukkan ke modul \`user\`:** Linux menyimpan password dalam format hash di \`/etc/shadow\`. Selalu gunakan filter \`| password_hash('sha512')\`.
- **Tidak memakai \`update_password: on_create\`:** Password user yang sudah ada akan tertimpa setiap kali playbook dijalankan ulang (atau selalu berstatus \`changed\`).
- **Port Nginx bentrok dengan \`default\` site di \`sites-enabled/\`:** Jika variabel \`webport\` bernilai \`80\`, nonaktifkan symlink \`/etc/nginx/sites-enabled/default\` terlebih dahulu atau pastikan \`server_name\` sesuai.

## Troubleshooting

1. Validasi sintaks Nginx pada node target: \`ansible web -i hosts -m shell -a "nginx -t"\`.
2. Cek apakah port \`webport\` sedang listen: \`ansible web -i hosts -m shell -a "ss -tlnp | grep nginx"\`.
3. Periksa nama kolom CSV agar sesuai dengan \`item.username\`, \`item.uid\`, dan \`item.password\`.
4. Pastikan koleksi \`community.general\` dan pustaka Python \`passlib\` terpasang di BASTION jika filter \`password_hash\` gagal.

## Latihan Praktik

1. Buat contoh file \`users.csv\` berisi 3 akun dengan UID unik, lalu jalankan \`linux/5-users.yml\`.
2. Ubah password salah satu user secara manual di \`LIN1\`, lalu jalankan ulang \`linux/5-users.yml\` dan buktikan password tidak berubah serta status tetap \`ok\`.
3. Ubah variabel \`webport\` dan \`webcolor\` pada inventory uji, jalankan \`linux/4-web-server.yml\`, dan verifikasi output \`curl\`.

## Checklist Pengetahuan

- [ ] Saya dapat membuat template Nginx & HTML dinamis dengan variabel \`hostname\`, \`webport\`, dan \`webcolor\`
- [ ] Saya memahami cara membaca CSV dari Control Node memakai \`delegate_to: localhost\`
- [ ] Saya menggunakan \`password_hash('sha512')\` dan \`update_password: on_create\`
- [ ] Saya dapat menguji idempotensi dan sintaks Nginx tanpa error
`,"../content/devops/ansible-otomasi-windows-server-winrm.md":`---
title: Ansible Windows Server: WinRM, Hostname, RDP, DNS, dan IIS
month: 2027-07
order: 1
difficulty: Lanjutan
duration: 50 menit
prerequisites: Arsitektur Ansible, dasar Windows Server, dan konektivitas WinRM
summary: Mengotomatiskan Windows Server 2022 melalui WinRM menggunakan koleksi ansible.windows dan community.windows untuk hostname, penonaktifan RDP, DNS Server/Client, dan IIS.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan perbedaan koneksi Ansible ke Linux (**SSH**) dan ke Windows Server (**WinRM**).
- Mengatur hostname Windows Server secara idempoten dengan \`ansible.windows.win_hostname\` dan menangani reboot bila diperlukan.
- Menghentikan dan menonaktifkan layanan Remote Desktop (\`TermService\`) menggunakan \`ansible.windows.win_service\`.
- Menginstal dan mengonfigurasi **DNS Server**, **DNS Client**, serta **IIS Web Server** (\`www.windows.com\`) melalui playbook Ansible.

## Prasyarat

- \`WIN\` (\`10.0.10.20\`) menjalankan Windows Server 2022 dengan WinRM aktif dan kredensial tersedia di \`hosts\`.
- Koleksi \`ansible.windows\` dan \`community.windows\` serta pustaka Python \`pywinrm\` terpasang di \`BASTION\`.

## Penjelasan Konsep

Ansible mengelola Windows Server menggunakan modul khusus berawalan \`win_\` melalui protokol **WinRM** (port HTTP \`5985\` atau HTTPS \`5986\`).

| Tugas | Modul Linux | Modul Windows |
|---|---|---|
| Uji koneksi | \`ansible.builtin.ping\` | \`ansible.windows.win_ping\` |
| Atur hostname | \`ansible.builtin.hostname\` | \`ansible.windows.win_hostname\` |
| Atur service | \`ansible.builtin.service\` | \`ansible.windows.win_service\` |
| Instal paket / role | \`ansible.builtin.apt\` | \`ansible.windows.win_feature\` |
| Salin file / konten | \`ansible.builtin.copy\` | \`ansible.windows.win_copy\` |
| DNS Server & Record | BIND9 + \`template\` | \`community.windows.win_dns_zone\` & \`win_dns_record\` |
| DNS Client | \`/etc/resolv.conf\` | \`ansible.windows.win_dns_client\` |
| Web Server | Nginx + \`template\` | \`community.windows.win_iis_website\` |

## Contoh Praktis

\`BASTION\` mengonfigurasi host \`WIN\` (\`10.0.10.20\`) secara berurutan melalui lima playbook di \`/home/user/workfolder/windows/\`.

\`\`\`topology
title: Otomasi Windows Server 2022 via WinRM
subtitle: BASTION mengelola seluruh role DNS, IIS, dan hardening RDP tanpa login GUI manual
node bastion [linux] "BASTION (Ansible)" ip: 10.0.10.1 (pywinrm) @ 0,0
node win [winserver] "WIN (Server 2022)" ip: 10.0.10.20 (DNS + IIS) @ 2,0
link bastion -. win "WinRM :5985 / Playbook 1–4"
note: Jangan gunakan modul apt/service/copy biasa pada host Windows; gunakan padanan win_*.
\`\`\`

## Perintah dan Konfigurasi

**1. Playbook Hostname (\`windows/1-hostname.yml\`):**

\`\`\`yaml
---
- name: Configure hostname on Windows hosts
  hosts: windows
  tasks:
    - name: Set Windows hostname from inventory variable
      ansible.windows.win_hostname:
        name: "{{ hostname }}"
      register: host_res

    - name: Reboot Windows host if hostname changed
      ansible.windows.win_reboot:
      when: host_res.reboot_required
\`\`\`

**2. Playbook Security & Logging (\`windows/2-sec-log.yml\`):**

\`\`\`yaml
---
- name: Disable Remote Desktop Service
  hosts: windows
  tasks:
    - name: Stop and disable TermService (RDP)
      ansible.windows.win_service:
        name: TermService
        state: stopped
        start_mode: disabled
\`\`\`

**3. Playbook DNS Server (\`windows/3-dns-server.yml\`):**

\`\`\`yaml
---
- name: Configure DNS Server on Windows hosts
  hosts: windows
  tasks:
    - name: Install DNS Server role and tools
      ansible.windows.win_feature:
        name: DNS
        include_management_tools: true
        state: present

    - name: Create primary zone windows.com
      community.windows.win_dns_zone:
        name: windows.com
        type: primary
        state: present

    - name: Create A record for windows.com
      community.windows.win_dns_record:
        name: "@"
        zone: windows.com
        type: A
        value: 10.0.10.20
        state: present

    - name: Create A record for <hostname>.windows.com
      community.windows.win_dns_record:
        name: "{{ hostname }}"
        zone: windows.com
        type: A
        value: "{{ ansible_host }}"
        state: present

    - name: Create A record for www.windows.com
      community.windows.win_dns_record:
        name: www
        zone: windows.com
        type: A
        value: 10.0.10.20
        state: present
\`\`\`

**4. Playbook DNS Client (\`windows/3-dns-client.yml\`):**

\`\`\`yaml
---
- name: Configure DNS client on Windows hosts
  hosts: windows
  tasks:
    - name: Gather network facts or set DNS on active Ethernet adapter
      ansible.windows.win_dns_client:
        adapter_names: "*"
        dns_servers:
          - 10.0.10.20
          - 10.0.10.11
\`\`\`

**5. Playbook IIS Web Server (\`windows/4-web-server.yml\`):**

\`\`\`yaml
---
- name: Configure IIS Web Server on Windows hosts
  hosts: windows
  tasks:
    - name: Install IIS Web Server feature
      ansible.windows.win_feature:
        name: Web-Server
        include_management_tools: true
        state: present

    - name: Ensure site directory exists
      ansible.windows.win_file:
        path: C:\\inetpub\\windows-site
        state: directory

    - name: Deploy index.html with dynamic hostname
      ansible.windows.win_copy:
        dest: C:\\inetpub\\windows-site\\index.html
        content: "<h1>Hello from {{ hostname }} !</h1>\\n"

    - name: Remove Default Web Site if conflicting on port 80
      community.windows.win_iis_website:
        name: Default Web Site
        state: absent

    - name: Create HTTP website for www.windows.com
      community.windows.win_iis_website:
        name: WindowsCom
        state: started
        port: 80
        hostname: www.windows.com
        physical_path: C:\\inetpub\\windows-site
\`\`\`

## Output yang Diharapkan

\`\`\`text
# Uji akses HTTP dari BASTION menggunakan header Host atau DNS
curl -s http://www.windows.com
<h1>Hello from win-srv01 !</h1>

# Eksekusi ulang playbook untuk uji idempotensi
WIN : ok=5  changed=0  unreachable=0  failed=0  skipped=0
\`\`\`

> [!WARNING]
> Pada \`windows/2-sec-log.yml\`, menonaktifkan \`TermService\` (RDP) **tidak** memutus koneksi **WinRM** Ansible. Namun Anda tidak lagi bisa mengakses desktop \`WIN\` via RDP — gunakan konsol VM bila perlu inspeksi GUI.

## Kesalahan Umum

- **Memakai \`become: true\` Linux pada host Windows:** Secara default tidak diperlukan (WinRM sudah login sebagai Administrator); memaksakan \`become\` sudo akan langsung error.
- **Lupa menangani \`reboot_required\` pada \`win_hostname\`:** Hostname baru tidak aktif di sistem sebelum reboot dilakukan.
- **Konflik \`Default Web Site\` pada port 80:** Menonaktifkan atau menghapus \`Default Web Site\` memastikan \`www.windows.com\` merespons tanpa error binding.

## Troubleshooting

1. Uji koneksi WinRM dasar: \`ansible windows -i hosts -m ansible.windows.win_ping\`.
2. Jika \`win_dns_client\` gagal menemukan adapter, ganti \`adapter_names: "*"\` dengan nama adapter spesifik (cek via \`Get-NetAdapter\`).
3. Uji resolusi DNS dan IIS dari \`BASTION\`: \`dig www.windows.com @10.0.10.20 +short\` dan \`curl -H "Host: www.windows.com" http://10.0.10.20\`.

## Latihan Praktik

1. Susun kelima playbook Windows di dalam \`/home/user/workfolder/windows/\`.
2. Jalankan seluruh playbook secara berurutan dari \`/home/user/workfolder\` menggunakan perintah \`ansible-playbook -i hosts windows/<nama>.yml\`.
3. Jalankan ulang seluruh playbook untuk kedua kalinya dan pastikan tidak ada task berstatus \`changed\`.

## Checklist Pengetahuan

- [ ] Saya memahami perbedaan koneksi SSH (Linux) dan WinRM (Windows)
- [ ] Saya dapat memilih modul \`ansible.windows\` / \`community.windows\` yang tepat
- [ ] Saya dapat menangani \`reboot_required\` secara idempoten dengan \`when:\`
- [ ] Saya sudah menguji idempotensi kelima playbook Windows
`,"../content/devops/ansible-verifikasi-debugging-dan-best-practice.md":`---
title: Verifikasi, Debugging Playbook, dan Uji Idempotensi Ansible
month: 2027-07
order: 2
difficulty: Lanjutan
duration: 30 menit
prerequisites: Playbook Ansible Linux dan Windows sudah dikuasai
summary: Strategi cepat memvalidasi sintaks, menguji perubahan secara aman (--check --diff), membuktikan idempotensi, dan mengaudit hasil sebelum waktu lomba berakhir.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Memvalidasi sintaks YAML dan playbook dengan \`--syntax-check\` sebelum dijalankan ke target.
- Mensimulasikan perubahan secara aman menggunakan mode **\`--check --diff\`**.
- Membuktikan idempotensi seluruh playbook pada eksekusi kedua (\`changed=0\`, hanya \`ok\` / \`skipped\`).
- Mendiagnosis kegagalan umum Ansible dengan cepat menggunakan flag verbose (\`-v\`, \`-vv\`).

## Prasyarat

- Seluruh playbook Linux (\`1\`–\`5\`) dan Windows (\`1\`–\`4\`) sudah dibuat di dalam \`/home/user/workfolder/\`.

## Penjelasan Konsep

Saat penilaian lomba Modul B (**Infrastructure Programmable & Automation**), juri biasanya menjalankan tiga jenis pemeriksaan:

1. **Struktur file & path:** Playbook berada tepat di direktori yang diminta (\`linux/\` dan \`windows/\`) dan file \`hosts\` asli tidak berubah.
2. **Uji fungsional dengan variabel berubah:** Juri mengganti \`hostname\`, \`webport\`, atau \`webcolor\` lalu menjalankan ulang playbook.
3. **Uji idempotensi (Run #2):** Playbook dijalankan untuk kedua kalinya — seluruh task wajib berstatus **\`ok\`** atau **\`skipped\`**.

## Contoh Praktis

Skema alur verifikasi berlapis dari \`BASTION\` sebelum menyerahkan hasil lomba:

\`\`\`topology
title: Alur Validasi & Uji Idempotensi Playbook
subtitle: Urutan pemeriksaan cepat sebelum sesi penilaian juri dimulai
node syntax [linux] "1. --syntax-check" ip: Validasi YAML @ 0,0
node dryrun [linux] "2. --check --diff" ip: Simulasi Aman @ 1,0
node run1 [server] "3. Eksekusi #1" ip: Terapkan Konfig @ 2,0
node run2 [server] "4. Eksekusi #2" ip: Wajib changed=0 @ 3,0
link syntax -- dryrun "Lulus"
link dryrun -- run1 "Terapkan"
link run1 -- run2 "Cek Idempoten"
note: Jika Eksekusi #2 masih menampilkan changed > 0, perbaiki task tersebut sebelum waktu habis.
\`\`\`

## Perintah dan Konfigurasi

Checklist perintah audit cepat dari \`/home/user/workfolder\`:

\`\`\`bash
# 1. Validasi sintaks semua playbook Linux
for f in linux/*.yml; do
  echo "=== CHECK $f ==="
  ansible-playbook -i hosts "$f" --syntax-check
done

# 2. Simulasi dry-run dengan diff (tidak mengubah server)
ansible-playbook -i hosts linux/4-web-server.yml --check --diff

# 3. Eksekusi ulang untuk membuktikan idempotensi (changed=0)
ansible-playbook -i hosts linux/1-hostname.yml
ansible-playbook -i hosts linux/2-dns-server.yml
ansible-playbook -i hosts linux/3-dns-client.yml
ansible-playbook -i hosts linux/4-web-server.yml
ansible-playbook -i hosts linux/5-users.yml

# 4. Uji hasil layanan akhir dari Bastion
dig linux.com @10.0.10.11 +short
dig www.windows.com @10.0.10.20 +short
curl -s http://www.windows.com
\`\`\`

## Output yang Diharapkan

\`\`\`text
playbook: linux/1-hostname.yml
playbook: linux/2-dns-server.yml
playbook: linux/3-dns-client.yml
playbook: linux/4-web-server.yml
playbook: linux/5-users.yml

PLAY RECAP *********************************************************************
LIN1 : ok=6  changed=0  unreachable=0  failed=0  skipped=0
LIN2 : ok=4  changed=0  unreachable=0  failed=0  skipped=0
WIN  : ok=5  changed=0  unreachable=0  failed=0  skipped=0
\`\`\`

> [!TIP]
> Bila waktu tersisa 10 menit terakhir, jangan menambahkan fitur eksperimental. Fokus jalankan ulang seluruh playbook untuk memastikan **semua \`failed=0\` dan \`changed=0\`**, serta pastikan file \`hosts\` asli tidak tersentuh.

## Kesalahan Umum

- **Salah path relatif template/CSV:** Playbook berhasil jika dijalankan dari dalam folder \`linux/\`, tetapi gagal saat juri menjalankannya dari \`/home/user/workfolder\`!
- **Task \`apt update_cache: true\` tanpa \`cache_valid_time\`:** Selalu muncul \`changed\` di eksekusi ulang.
- **Lupa menguji dengan nilai variabel baru:** Jika suatu parameter masih ter-hardcode, masalah baru ketahuan saat penilaian juri.

## Troubleshooting

1. Gunakan \`-vv\` untuk melihat argumen lengkap yang dikirim ke modul dan pesan error mentah dari target.
2. Periksa hasil render variabel menggunakan task sementara \`ansible.builtin.debug: var: ...\`.
3. Periksa kembali apakah \`users.csv\` dan \`hosts\` memiliki izin baca serta format akhir baris Unix (\`LF\`, bukan \`CRLF\`).

## Latihan Praktik

1. Jalankan skrip loop \`--syntax-check\` untuk seluruh playbook Linux dan Windows.
2. Buat satu file \`hosts-uji\` sementara dengan nilai \`hostname\`, \`webport\`, dan \`webcolor\` berbeda untuk memverifikasi tidak ada hardcode yang tertinggal (lalu hapus kembali \`hosts-uji\` setelah selesai).
3. Jalankan dua kali berturut-turut seluruh playbook dan dokumentasikan \`PLAY RECAP\` eksekusi kedua.

## Checklist Pengetahuan

- [ ] Saya selalu memvalidasi sintaks dengan \`--syntax-check\`
- [ ] Saya bisa menggunakan \`--check --diff\` untuk menguji perubahan dengan aman
- [ ] Seluruh playbook saya menghasilkan \`changed=0\` dan \`failed=0\` pada eksekusi kedua
- [ ] Saya selalu menjalankan playbook dari root direktori kerja (\`workfolder\`), bukan dari subfolder
`,"../content/devops/pengantar-prinsip-dan-alur-devops.md":`---\r
title: Pengantar Prinsip dan Alur DevOps\r
month: 2027-06\r
order: 1\r
difficulty: Pemula\r
duration: 40 menit\r
prerequisites: Memahami dasar sistem operasi, jaringan, dan tujuan version control\r
summary: Mengenal hubungan Dev dan Ops, version control, CI/CD, otomasi, Infrastructure as Code, serta praktik dasar keamanan perubahan.\r
---\r
\r
## Tujuan Belajar\r
\r
Setelah mempelajari sub bab ini, peserta mampu:\r
\r
- Menjelaskan tujuan DevOps sebagai cara kerja kolaboratif, bukan satu produk tertentu.\r
- Menggambarkan alur perubahan dari version control hingga deployment dan pemantauan.\r
- Membedakan konsep CI, continuous delivery, dan continuous deployment.\r
- Mengenali manfaat otomasi, Infrastructure as Code, dan container pada tingkat pengantar.\r
\r
## Prasyarat\r
\r
- Memahami dasar administrasi sistem dan jaringan.\r
- Mengenal tujuan version control seperti Git, tanpa perlu mengelola pipeline produksi.\r
\r
## Penjelasan Konsep\r
\r
DevOps menyatukan praktik pengembangan perangkat lunak (Development) dan operasi sistem (Operations) agar perubahan dapat dirilis dengan kolaborasi, umpan balik, dan verifikasi yang lebih baik. DevOps bukan hanya penggunaan tools atau pembuatan pipeline; komunikasi tim, pengulangan proses, pengukuran, dan tanggung jawab terhadap layanan juga penting.\r
\r
Alur umum perubahan:\r
\r
1. Perubahan dibuat dan ditinjau menggunakan version control.\r
2. **Continuous Integration (CI)** menjalankan pemeriksaan otomatis seperti build dan test.\r
3. **Continuous Delivery** menyiapkan perubahan yang lolos pemeriksaan agar siap dirilis dengan persetujuan yang sesuai.\r
4. **Continuous Deployment** secara otomatis merilis perubahan yang lolos ke lingkungan tujuan.\r
5. Sistem dipantau; temuan operasional menjadi umpan balik untuk perubahan berikutnya.\r
\r
**Infrastructure as Code (IaC)** mendeskripsikan konfigurasi infrastruktur dalam bentuk yang dapat ditinjau dan diulang. **Container** mengemas aplikasi dan dependensinya agar lingkungan eksekusi lebih konsisten. Keduanya adalah konsep pendukung, bukan pengganti pemahaman sistem dan jaringan.\r
\r
> [!WARNING]\r
> Credential, private key, token, dan data sensitif tidak boleh dimasukkan ke repository atau log pipeline. Gunakan mekanisme secret yang disediakan platform dan batasi hak aksesnya.\r
\r
## Contoh Praktis\r
\r
Tim memperbarui situs dokumentasi internal. Perubahan disimpan di repository, ditinjau oleh rekan, lalu pemeriksaan otomatis membangun situs dan memeriksa tautan. Jika lolos, hasilnya dapat dipromosikan ke staging untuk diperiksa sebelum deployment yang disetujui.\r
\r
## Perintah dan Konfigurasi\r
\r
### Mengenal repository\r
\r
\`\`\`bash\r
git status\r
git log --oneline -5\r
\`\`\`\r
\r
Perintah tersebut membantu melihat status kerja dan riwayat commit. Pada tahap pengantar ini, tidak ada konfigurasi pipeline atau deployment produksi yang perlu dibuat.\r
\r
### Peta istilah\r
\r
| Istilah | Peran pada alur |\r
|---|---|\r
| Version control | Menyimpan perubahan, riwayat, dan konteks peninjauan |\r
| CI | Menjalankan build dan pemeriksaan otomatis atas perubahan |\r
| Artifact | Hasil build yang dapat diuji atau diteruskan ke tahap rilis |\r
| Staging | Lingkungan pra-produksi untuk verifikasi tambahan |\r
| Deployment | Merilis versi aplikasi atau konfigurasi ke lingkungan tujuan |\r
| Monitoring | Mengamati kesehatan layanan setelah perubahan dirilis |\r
| IaC | Mengelola deskripsi konfigurasi infrastruktur secara terstruktur |\r
| Container | Mengemas aplikasi beserta dependensi runtime-nya |\r
\r
## Output yang Diharapkan\r
\r
- Peserta dapat menggambar alur version control → CI → pemeriksaan → staging/approval → deployment → monitoring.\r
- Peserta dapat menjelaskan perbedaan CI, continuous delivery, dan continuous deployment.\r
- Peserta memahami bahwa perubahan otomatis tetap memerlukan pengujian, kontrol akses, dan rencana pemulihan.\r
- Tidak ada credential atau data sensitif yang disimpan di dalam repository.\r
\r
## Kesalahan Umum\r
\r
- **Menganggap DevOps hanya tools:** perubahan cara kerja dan umpan balik lintas tim adalah bagian pentingnya.\r
- **Menganggap CI sama dengan deployment:** CI memeriksa perubahan; deployment adalah proses merilisnya.\r
- **Mengirim langsung ke produksi tanpa verifikasi:** pemeriksaan dan persetujuan harus sesuai dengan dampak perubahan.\r
- **Menyimpan token di repository:** rahasia dapat tersebar melalui riwayat commit dan log.\r
- **Menganggap container otomatis aman:** image dan hak akses tetap perlu diperiksa dan dikelola.\r
\r
## Troubleshooting\r
\r
Jika alur otomatis gagal, pada tahap pengantar cukup identifikasi bagian yang gagal:\r
\r
1. Tentukan apakah kegagalan terjadi saat checkout, build, test, penyimpanan artifact, atau deployment.\r
2. Baca pesan error dan log yang relevan tanpa menyalin rahasia ke laporan.\r
3. Bandingkan perubahan terakhir dengan build yang diketahui berhasil.\r
4. Hindari mengulang deployment produksi sebelum dampak dan kondisi target dipastikan.\r
\r
## Latihan Praktik\r
\r
1. Gambar alur perubahan situs dokumentasi dari commit sampai monitoring setelah rilis.\r
2. Tandai tahap yang memerlukan pemeriksaan otomatis dan tahap yang memerlukan persetujuan manusia.\r
3. Buat daftar tiga risiko saat otomasi deployment dan cara menguranginya.\r
4. Jelaskan mengapa credential tidak boleh disimpan pada repository.\r
\r
## Checklist Pengetahuan\r
\r
- [ ] Saya dapat menjelaskan tujuan kerja DevOps.\r
- [ ] Saya memahami urutan version control, CI, delivery/deployment, dan monitoring.\r
- [ ] Saya dapat membedakan CI, continuous delivery, dan continuous deployment.\r
- [ ] Saya memahami risiko credential dan kebutuhan verifikasi sebelum rilis.\r
`,"../content/linux/_modul.md":`---\r
title: Client Server Environment\r
shortTitle: Client Server\r
difficulty: Pemula → Menengah\r
summary: Penguasaan lingkungan client-server berbasis Debian Linux (fokus utama tingkat Kabupaten) beserta pengenalan awal Windows Server sebagai bekal cadangan dan transisi ke Provinsi.\r
---\r
\r
- Instalasi Debian Server di virtual machine\r
- Manajemen filesystem, direktori, dan perintah CLI dasar\r
- Manajemen user, group, dan permission/ownership\r
- Manajemen paket perangkat lunak dengan APT\r
- Manajemen proses dan layanan dengan systemd\r
- Konfigurasi IP statis, hostname, dan layanan SSH\r
- Pendahuluan Windows Server (peran dasar, AD DS, DNS, DHCP, dan perbandingan dengan Linux)\r
- Manajemen storage, partisi, mount, RAID, dan LVM\r
- DNS Server (BIND9 forward & reverse zone)\r
- DHCP Server untuk distribusi alamat IP otomatis\r
- Web Server (Apache/Nginx), Virtual Host, dan HTTPS\r
- Firewall host dengan nftables\r
- Backup, recovery, dan hardening dasar server\r
- [Provinsi] Windows Server: AD DS, DNS terintegrasi, OU/User/Group, dan Domain Join\r
- [Provinsi] Windows Server: DHCP Server terotorisasi dan Group Policy Object (GPO)\r
- [Provinsi] Windows Server: IIS Web Server, SMB Share, dan NTFS Permission\r
- [Provinsi] Linux Mail Server (Postfix & Dovecot) serta DNS MX Record\r
- [Provinsi] Integrasi hybrid Windows Server & Debian Linux (DNS Conditional Forwarder)\r
- [Provinsi] BIND9 master-slave, transfer zona, record NS/MX ganda, dan forward zone lintas domain\r
- [Provinsi] Web server lanjutan: timezone, header HTTP kustom, basic authentication, dan file server HTTPS\r
- [Provinsi] Mail server lengkap: TLS negotiable, alias email, dan webmail Roundcube\r
- [Provinsi] Load balancer HAProxy HTTPS dan reverse proxy Nginx\r
- [Provinsi] Firewall antar site: stateful, DNAT DNS, dan aturan ICMP\r
- [Provinsi] SSH user file server: port kustom, tanpa sudo, dan login berbasis kunci\r
- [Provinsi] Windows Server: IIS multi-situs, basic authentication, dan Windows Server Backup\r
`,"../content/linux/bind9-dns-server.md":`---
title: DNS Server dengan BIND9 (Forward dan Reverse Zone)
month: 2027-02
order: 1
difficulty: Menengah
duration: 60 menit
prerequisites: IP statis Debian, manajemen layanan systemd, dan pengalamatan IPv4
summary: Memasang BIND9 sebagai DNS server otoritatif dan caching, membuat forward zone dan reverse zone, record A, CNAME, MX, NS, PTR, serta menguji dengan dig dan nslookup.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan cara kerja DNS dan fungsi tiap jenis record.
- Memasang dan mengonfigurasi BIND9 pada Debian.
- Membuat forward zone dan reverse zone untuk domain lab.
- Menguji resolusi nama dan alamat dengan \`dig\`, \`nslookup\`, dan \`host\`.

## Prasyarat

- Debian Server dengan IP statis \`192.168.10.10/26\` (hostname \`srv1\`).
- Memahami \`systemctl\` dan \`journalctl\`.

## Penjelasan Konsep

**DNS** (*Domain Name System*) menerjemahkan nama domain menjadi alamat IP (forward lookup) dan sebaliknya (reverse lookup). DNS memakai port **UDP/TCP 53**.

| Record | Fungsi | Contoh |
|---|---|---|
| \`SOA\` | Informasi otoritas zone | Serial, refresh, retry |
| \`NS\` | Name server zone | \`ns1.lks.local.\` |
| \`A\` | Nama ke IPv4 | \`www IN A 192.168.10.10\` |
| \`AAAA\` | Nama ke IPv6 | \`www IN AAAA 2001:db8::10\` |
| \`CNAME\` | Alias nama | \`web IN CNAME www\` |
| \`MX\` | Mail exchanger | \`IN MX 10 mail.lks.local.\` |
| \`PTR\` | IP ke nama (reverse) | \`10 IN PTR www.lks.local.\` |

Peran server BIND9:

| Peran | Keterangan |
|---|---|
| Authoritative | Menjawab untuk zone yang dikelolanya (\`lks.local\`) |
| Recursive/caching | Menjawab untuk domain lain lewat forwarder |

Lokasi file di Debian:

| File | Isi |
|---|---|
| \`/etc/bind/named.conf.options\` | Opsi global (forwarder, listen, allow-query) |
| \`/etc/bind/named.conf.local\` | Deklarasi zone buatan administrator |
| \`/etc/bind/db.*\` | File zone |

> [!NOTE]
> Reverse zone untuk jaringan \`192.168.10.0/26\` memakai nama \`10.168.192.in-addr.arpa\` (oktet dibalik, tanpa oktet host). Untuk subnet bukan /24, cukup bagi PTR per host di zone yang sama.

## Contoh Praktis

Domain lab \`lks.local\` dengan data berikut:

\`\`\`topology
title: Alur Resolusi DNS Internal (BIND9)
subtitle: Client mengirim kueri forward dan reverse lookup ke server DNS internal lks.local
node cli [pc] "PC-Client" ip: DNS = srv1 @ 0,0
node dns [linux] "srv1 (BIND9)" ip: Zone lks.local @ 1,0
node web [server] "Web Server" ip: www.lks.local @ 2,0
link cli -. dns "UDP/TCP :53"
link dns -. web "A / PTR Record"
note: Pastikan DNS client mengarah ke IP srv1 agar domain internal lks.local dapat diterjemahkan.
\`\`\`

| Nama | Tipe | Nilai |
|---|---|---|
| \`ns1.lks.local\` | A | 192.168.10.10 |
| \`www.lks.local\` | A | 192.168.10.10 |
| \`web.lks.local\` | CNAME | www.lks.local |
| \`mail.lks.local\` | A | 192.168.10.11 |
| \`lks.local\` | MX 10 | mail.lks.local |
| \`r1.lks.local\` | A | 192.168.10.1 |

## Perintah dan Konfigurasi

### 1. Instalasi

\`\`\`bash
apt update
apt install -y bind9 bind9-utils dnsutils
systemctl enable --now bind9
systemctl status bind9 --no-pager
\`\`\`

### 2. Opsi global

Edit \`/etc/bind/named.conf.options\`:

\`\`\`text
options {
    directory "/var/cache/bind";
    listen-on { 127.0.0.1; 192.168.10.10; };
    allow-query { 192.168.10.0/24; localhost; };
    recursion yes;
    allow-recursion { 192.168.10.0/24; localhost; };
    forwarders { 8.8.8.8; };
    dnssec-validation no;
};
\`\`\`

### 3. Mendeklarasikan zone

Tambahkan di \`/etc/bind/named.conf.local\`:

\`\`\`text
zone "lks.local" {
    type master;
    file "/etc/bind/db.lks.local";
};

zone "10.168.192.in-addr.arpa" {
    type master;
    file "/etc/bind/db.192.168.10";
};
\`\`\`

### 4. File forward zone

\`\`\`bash
cp /etc/bind/db.local /etc/bind/db.lks.local
nano /etc/bind/db.lks.local
\`\`\`

Isi \`/etc/bind/db.lks.local\`:

\`\`\`text
$TTL    604800
@       IN      SOA     ns1.lks.local. admin.lks.local. (
                        2027020101      ; Serial
                        604800          ; Refresh
                        86400           ; Retry
                        2419200         ; Expire
                        604800 )        ; Negative Cache TTL
;
@       IN      NS      ns1.lks.local.
@       IN      MX  10  mail.lks.local.
ns1     IN      A       192.168.10.10
www     IN      A       192.168.10.10
mail    IN      A       192.168.10.11
r1      IN      A       192.168.10.1
web     IN      CNAME   www
\`\`\`

### 5. File reverse zone

\`\`\`bash
cp /etc/bind/db.127 /etc/bind/db.192.168.10
nano /etc/bind/db.192.168.10
\`\`\`

Isi \`/etc/bind/db.192.168.10\`:

\`\`\`text
$TTL    604800
@       IN      SOA     ns1.lks.local. admin.lks.local. (
                        2027020101      ; Serial
                        604800
                        86400
                        2419200
                        604800 )
;
@       IN      NS      ns1.lks.local.
10      IN      PTR     ns1.lks.local.
10      IN      PTR     www.lks.local.
11      IN      PTR     mail.lks.local.
1       IN      PTR     r1.lks.local.
\`\`\`

> [!IMPORTANT]
> Nama dalam file zone yang berupa FQDN harus diakhiri titik (\`ns1.lks.local.\`). Tanpa titik, BIND menambahkan nama zone sehingga hasilnya salah.

### 6. Validasi dan terapkan

\`\`\`bash
named-checkconf
named-checkzone lks.local /etc/bind/db.lks.local
named-checkzone 10.168.192.in-addr.arpa /etc/bind/db.192.168.10
systemctl restart bind9
rndc reload
\`\`\`

Naikkan nilai **Serial** setiap kali file zone diubah.

### 7. Mengarahkan resolver server dan client

Di server Debian, edit \`/etc/resolv.conf\`:

\`\`\`text
nameserver 192.168.10.10
search lks.local
\`\`\`

### 8. Pengujian

\`\`\`bash
dig @192.168.10.10 www.lks.local
dig @192.168.10.10 lks.local MX +short
dig @192.168.10.10 -x 192.168.10.10 +short
nslookup web.lks.local 192.168.10.10
host mail.lks.local 192.168.10.10
\`\`\`

Di Windows:

\`\`\`text
nslookup www.lks.local 192.168.10.10
\`\`\`

## Output yang Diharapkan

\`\`\`text
$ dig @192.168.10.10 www.lks.local +short
192.168.10.10

$ dig @192.168.10.10 -x 192.168.10.10 +short
ns1.lks.local.
www.lks.local.

$ dig @192.168.10.10 web.lks.local +short
www.lks.local.
192.168.10.10
\`\`\`

Pada \`dig\` penuh, flag \`aa\` (*authoritative answer*) muncul untuk zone yang dikelola server sendiri.

## Kesalahan Umum

- **Lupa titik di akhir FQDN:** Nama menjadi \`ns1.lks.local.lks.local.\`.
- **Serial tidak dinaikkan:** Perubahan tidak dikenali oleh secondary server.
- **Reverse zone salah urutan oktet:** Zone tidak cocok sehingga PTR tidak ditemukan.
- **\`allow-query\` terlalu sempit:** Client ditolak (\`REFUSED\`).
- **Record \`A\` untuk NS tidak ada:** Zone tidak valid.
- **Port 53 diblokir firewall:** Client time-out.
- **Mengedit file tanpa \`named-checkzone\`:** Layanan gagal start karena kesalahan sintaks.

## Troubleshooting

Jika BIND9 gagal start atau tidak menjawab:

1. \`systemctl status bind9 --no-pager\` dan \`journalctl -xeu bind9\`.
2. \`named-checkconf\` dan \`named-checkzone\` untuk kesalahan sintaks.
3. \`ss -tulpn | grep :53\` untuk memastikan BIND mendengarkan di IP yang benar.
4. Cek permission file zone agar bisa dibaca user \`bind\`.
5. Uji dari server sendiri: \`dig @127.0.0.1 lks.local SOA\`.
6. Jika status \`SERVFAIL\`, baca log; jika \`NXDOMAIN\`, periksa nama dan titik; jika \`REFUSED\`, periksa \`allow-query\`.

## Latihan Praktik

1. Pasang BIND9 dan buat forward zone \`lks.local\` dengan record A, CNAME, dan MX.
2. Buat reverse zone untuk \`192.168.10.0\` dan buktikan PTR dengan \`dig -x\`.
3. Tambahkan host \`ftp.lks.local\` (192.168.10.12) dan alias \`files\` yang mengarah ke \`ftp\`. Naikkan serial dan uji.
4. Konfigurasikan forwarder dan buktikan server dapat me-resolve domain internet (bila ada akses).

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan fungsi record A, CNAME, MX, NS, dan PTR
- [ ] Saya dapat membuat forward dan reverse zone di BIND9
- [ ] Saya dapat memvalidasi file zone dengan named-checkzone
- [ ] Saya dapat menguji DNS dengan dig dan nslookup
`,"../content/linux/bind9-master-slave-dan-forward-zone.md":`---
title: BIND9 Master-Slave, Transfer Zona, dan Forward Zone Lintas Domain
month: 2027-02
order: 5
difficulty: Menengah
duration: 60 menit
prerequisites: BIND9 DNS Server (forward dan reverse zone), IP statis, dan dasar firewall
summary: Membangun dua DNS server (master dan slave) untuk satu domain dengan transfer zona, record NS ganda, A, dan MX, menambahkan forward zone agar domain milik site lain dapat diresolusi, serta memverifikasi sinkronisasi zona.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan peran DNS master (primary) dan slave (secondary) serta alur transfer zona.
- Mengonfigurasi zona master dengan \`allow-transfer\` dan \`also-notify\`.
- Mengonfigurasi zona slave yang menyalin data dari master.
- Membuat record NS ganda, A, dan MX pada zona.
- Menambahkan forward zone ke DNS server site lain agar domain tersebut dapat diresolusi.
- Memverifikasi sinkronisasi zona dan memperbaiki kesalahan umum.

## Prasyarat

- Materi BIND9 DNS Server (forward zone, reverse zone, dan forwarder).
- Materi DHCP Server dan IP statis Debian.
- Dua server Debian pada satu jaringan.

## Penjelasan Konsep

Satu domain sebaiknya dilayani minimal dua name server agar tetap dapat diresolusi saat salah satu mati. Data zona hanya diedit di **master**, lalu **slave** menyalinnya otomatis lewat **transfer zona** (AXFR/IXFR).

| Peran | Fungsi | Berkas zona |
|---|---|---|
| Master (primary) | Sumber data, tempat zona diedit | \`/etc/bind/db.<domain>\` |
| Slave (secondary) | Salinan read-only dari master | \`/var/cache/bind/db.<domain>\` |

Alur sinkronisasi:

1. Master menaikkan **serial** pada SOA setelah zona diubah.
2. Master mengirim pesan \`NOTIFY\` ke slave (\`also-notify\`).
3. Slave membandingkan serial, lalu meminta transfer bila serial master lebih besar.
4. Master hanya melayani transfer ke alamat yang tercantum pada \`allow-transfer\`.

> [!WARNING]
> Jika serial tidak dinaikkan setelah mengedit zona, slave tidak menyalin perubahan dan kedua server memberi jawaban berbeda.

Jenis record yang dipakai pada materi ini:

| Tipe | Contoh | Keterangan |
|---|---|---|
| NS | \`@ IN NS ns1.utara.site.\` | Daftar name server resmi domain |
| A | \`ns1 IN A 192.168.10.11\` | Nama ke alamat IPv4 |
| MX | \`@ IN MX 10 mail.utara.site.\` | Server email, angka kecil berarti prioritas lebih tinggi |

**Forward zone** (\`type forward\`) mengarahkan query untuk domain tertentu ke DNS server lain. Ini berbeda dari \`forwarders\` global yang berlaku untuk semua domain.

> [!NOTE]
> Pada BIND 9.18 (Debian 12), istilah \`primary\` dan \`secondary\` menggantikan \`master\` dan \`slave\`. Kedua istilah lama tetap diterima.

## Contoh Praktis

Site utara memiliki \`LINSRV1\` (master) dan \`LINSRV2\` (slave) untuk domain \`utara.site\`. Domain \`selatan.site\` dilayani DNS server lain di \`103.10.70.120\`.

\`\`\`topology
title: DNS Master-Slave dan Forward Zone
subtitle: LINSRV1 master, LINSRV2 slave, dan forward ke DNS site selatan
zone "Utara Site 192.168.10.0/24" 0,0 2,1
node srv1 [linux] "LINSRV1 (Master)" ip: 192.168.10.11/24 @ 0,0
node srv2 [linux] "LINSRV2 (Slave)" ip: 192.168.10.12/24 @ 2,0
node clt [pc] "LINCLT" ip: DHCP @ 1,1
node fw [firewall] "FW-UTARA" ip: 192.168.10.1/24 @ 1,2
node sel [server] "DNS Selatan" ip: 103.10.70.120/23 @ 1,3
link srv1 -- srv2 "Transfer zona (TCP 53)"
link clt -- srv1 "Query DNS"
link srv1 -- fw "Gateway"
link fw -. sel "Forward selatan.site"
note: Zona hanya diedit di master. Slave menyalin lewat transfer zona.
\`\`\`

| Record | Nama | Nilai |
|---|---|---|
| NS | \`utara.site\` | \`ns1.utara.site\`, \`ns2.utara.site\` |
| A | \`ns1\` | \`192.168.10.11\` |
| A | \`ns2\` | \`192.168.10.12\` |
| A | \`linsrv1\` | \`192.168.10.11\` |
| A | \`linsrv2\` | \`192.168.10.12\` |
| A | \`www\` | \`103.10.70.110\` |
| A | \`file\` | \`192.168.10.12\` |
| MX | \`utara.site\` | \`10 mail.utara.site\` |

## Perintah dan Konfigurasi

### 1. Memasang BIND9 pada kedua server

\`\`\`bash
apt update
apt install -y bind9 bind9-utils dnsutils
systemctl enable --now named
\`\`\`

### 2. Opsi global pada \`LINSRV1\`

Edit \`/etc/bind/named.conf.options\`:

\`\`\`text
options {
    directory "/var/cache/bind";
    recursion yes;
    allow-query { any; };
    dnssec-validation no;
    listen-on { any; };
};
\`\`\`

### 3. Zona master pada \`LINSRV1\`

Edit \`/etc/bind/named.conf.local\`:

\`\`\`text
zone "utara.site" {
    type master;
    file "/etc/bind/db.utara.site";
    notify yes;
    allow-transfer { 192.168.10.12; };
    also-notify { 192.168.10.12; };
};

zone "selatan.site" {
    type forward;
    forward only;
    forwarders { 103.10.70.120; };
};
\`\`\`

Buat \`/etc/bind/db.utara.site\`:

\`\`\`text
$TTL 604800
@   IN  SOA ns1.utara.site. admin.utara.site. (
            2024050101 ; serial
            604800     ; refresh
            86400      ; retry
            2419200    ; expire
            604800 )   ; negative cache

@       IN  NS  ns1.utara.site.
@       IN  NS  ns2.utara.site.
@       IN  MX  10 mail.utara.site.

ns1     IN  A   192.168.10.11
ns2     IN  A   192.168.10.12
linsrv1 IN  A   192.168.10.11
linsrv2 IN  A   192.168.10.12
www     IN  A   103.10.70.110
file    IN  A   192.168.10.12
mail    IN  A   192.168.10.11
\`\`\`

Record \`mail\` ditambahkan agar nama pada MX dapat diresolusi.

Validasi dan muat ulang:

\`\`\`bash
named-checkconf
named-checkzone utara.site /etc/bind/db.utara.site
systemctl restart named
\`\`\`

### 4. Zona slave pada \`LINSRV2\`

Edit \`/etc/bind/named.conf.local\`:

\`\`\`text
zone "utara.site" {
    type slave;
    file "/var/cache/bind/db.utara.site";
    masters { 192.168.10.11; };
};
\`\`\`

Pada \`named.conf.options\` di \`LINSRV2\`, aktifkan \`recursion yes;\` dan \`allow-query { any; };\`. Lalu:

\`\`\`bash
named-checkconf
systemctl restart named
ls -l /var/cache/bind/
\`\`\`

Berkas \`db.utara.site\` muncul di \`/var/cache/bind/\` setelah transfer berhasil.

### 5. Firewall

Bila nftables aktif, izinkan DNS UDP dan TCP 53. Transfer zona memakai **TCP**:

\`\`\`text
        udp dport 53 accept
        tcp dport 53 accept
\`\`\`

### 6. Mengubah zona dan menguji sinkronisasi

Pada master, tambahkan record, naikkan serial, lalu muat ulang zona:

\`\`\`bash
rndc reload utara.site
\`\`\`

Pada slave, periksa serial:

\`\`\`bash
dig @192.168.10.12 utara.site SOA +short
\`\`\`

### 7. Verifikasi

\`\`\`bash
dig @192.168.10.11 utara.site NS +short
dig @192.168.10.12 utara.site NS +short
dig @192.168.10.12 www.utara.site +short
dig @192.168.10.11 utara.site MX +short
dig @192.168.10.11 www.selatan.site +short
dig @192.168.10.11 utara.site AXFR
journalctl -u named --no-pager | tail -20
\`\`\`

Perintah \`AXFR\` dari host yang tidak tercantum pada \`allow-transfer\` harus ditolak.

## Output yang Diharapkan

\`\`\`text
$ dig @192.168.10.12 utara.site NS +short
ns1.utara.site.
ns2.utara.site.
\`\`\`

\`\`\`text
$ dig @192.168.10.12 utara.site MX +short
10 mail.utara.site.
\`\`\`

\`\`\`text
$ dig @192.168.10.11 utara.site SOA +short
ns1.utara.site. admin.utara.site. 2024050101 604800 86400 2419200 604800
\`\`\`

Serial pada master dan slave sama. Query ke \`www.selatan.site\` dijawab lewat forward zone.

## Kesalahan Umum

- **Serial tidak dinaikkan:** Slave tidak menyalin perubahan.
- **\`allow-transfer\` salah alamat:** Transfer ditolak dan zona slave kosong.
- **TCP 53 diblokir firewall:** Transfer gagal walau query UDP berhasil.
- **Titik di akhir nama lengkap terlupa:** Nama dibaca sebagai \`ns1.utara.site.utara.site\`.
- **Record NS menunjuk nama tanpa record A:** Name server tidak dapat diresolusi.
- **Nama pada MX tidak punya record A:** Email tidak dapat dikirim.
- **Zona slave memakai nama berkas di \`/etc/bind\` tanpa izin tulis:** Gunakan \`/var/cache/bind\`.
- **Forward zone tanpa jalur ke DNS tujuan:** Query domain lain time out.

## Troubleshooting

Jika slave tidak memiliki data zona:

1. \`journalctl -u named --no-pager | tail -30\` pada slave untuk melihat pesan transfer.
2. \`dig @192.168.10.11 utara.site AXFR\` dari slave untuk menguji izin transfer.
3. Pastikan TCP 53 terbuka dan master dapat dijangkau dengan \`ping\`.
4. Bandingkan serial master dan slave dengan \`dig SOA\`.
5. \`named-checkconf\` dan \`named-checkzone\` pada master.
6. Paksa transfer dari slave dengan \`rndc retransfer utara.site\`.

Jika domain site lain tidak terselesaikan:

1. \`dig @192.168.10.11 www.selatan.site\` dan perhatikan status jawaban.
2. Pastikan alamat forwarder benar dan dapat dijangkau.
3. Pastikan firewall di antara kedua site mengizinkan DNS.

## Latihan Praktik

1. Konfigurasikan \`LINSRV1\` sebagai master dan \`LINSRV2\` sebagai slave untuk \`utara.site\`, lalu buktikan berkas zona muncul di slave.
2. Tambahkan satu record A di master, naikkan serial, dan buktikan record tersebut dijawab slave.
3. Hentikan \`named\` pada master dan buktikan slave tetap menjawab.
4. Buat forward zone untuk \`selatan.site\` dan buktikan resolusinya.
5. Uji \`AXFR\` dari host yang tidak diizinkan dan buktikan ditolak.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan alur transfer zona master ke slave
- [ ] Saya dapat mengonfigurasi \`allow-transfer\`, \`also-notify\`, dan zona slave
- [ ] Saya dapat membuat record NS ganda, A, dan MX
- [ ] Saya dapat membuat forward zone ke DNS site lain
- [ ] Saya dapat memverifikasi sinkronisasi dengan membandingkan serial
`,"../content/linux/cli-filesystem-dan-apt.md":"---\ntitle: Perintah CLI, Filesystem, dan Manajemen Paket APT\nmonth: 2026-12\norder: 5\ndifficulty: Pemula\nduration: 45 menit\nprerequisites: Debian Server sudah terpasang dan dapat login melalui console atau SSH\nsummary: Menguasai navigasi filesystem Linux, operasi file dan direktori, pencarian, redirection, pipe, editor nano, serta instalasi dan pembaruan paket dengan APT.\n---\n\n## Tujuan Belajar\n\nSetelah mempelajari sub bab ini, peserta diharapkan mampu:\n\n- Menjelaskan fungsi direktori penting pada hierarki filesystem Linux (FHS).\n- Membuat, menyalin, memindahkan, dan menghapus file serta direktori melalui CLI.\n- Mencari file dan teks, serta menggabungkan perintah dengan pipe dan redirection.\n- Mengelola paket dengan `apt` dan mengatur sumber repositori.\n\n## Prasyarat\n\n- Debian Server sudah terpasang (materi Instalasi Debian).\n- Dapat login sebagai user biasa dan berpindah ke `root` dengan `su -` atau `sudo`.\n\n## Penjelasan Konsep\n\nLinux memakai satu pohon direktori yang berawal dari `/` (root). Tidak ada drive `C:` atau `D:`; semua perangkat dan partisi di-*mount* ke dalam pohon ini.\n\n| Direktori | Isi |\n|---|---|\n| `/etc` | File konfigurasi sistem dan layanan |\n| `/home` | Direktori pribadi user |\n| `/root` | Direktori pribadi user `root` |\n| `/var` | Data yang berubah: log (`/var/log`), web (`/var/www`), cache |\n| `/usr` | Program dan pustaka |\n| `/bin`, `/sbin` | Perintah dasar sistem |\n| `/tmp` | File sementara |\n| `/mnt`, `/media` | Titik mount disk tambahan |\n| `/dev` | File perangkat (disk, terminal) |\n| `/proc` | Informasi proses dan kernel |\n\nPath **absolut** diawali `/` (contoh `/etc/network/interfaces`), sedangkan path **relatif** dihitung dari direktori aktif (contoh `../log`).\n\n**APT** (*Advanced Package Tool*) adalah pengelola paket Debian. Paket diambil dari repositori yang didaftarkan pada `/etc/apt/sources.list` dan `/etc/apt/sources.list.d/`.\n\n## Contoh Praktis\n\nPada soal lomba, Anda sering diminta menyiapkan struktur direktori kerja, mengedit file konfigurasi, mencari baris tertentu pada log, dan memasang paket layanan. Contoh: membuat folder `/opt/lks/backup`, menyalin `/etc/hosts` ke dalamnya, lalu memasang `curl` dan `tree`.\n\n## Perintah dan Konfigurasi\n\n### 1. Navigasi dan operasi file\n\n| Perintah | Fungsi | Contoh |\n|---|---|---|\n| `pwd` | Direktori aktif | `pwd` |\n| `ls -lah` | Daftar file lengkap | `ls -lah /etc` |\n| `cd` | Pindah direktori | `cd /var/log`, `cd ~`, `cd -` |\n| `mkdir -p` | Buat direktori bertingkat | `mkdir -p /opt/lks/backup` |\n| `touch` | Buat file kosong | `touch catatan.txt` |\n| `cp -a` | Salin (mempertahankan atribut) | `cp -a /etc/hosts /opt/lks/backup/` |\n| `mv` | Pindah atau ganti nama | `mv catatan.txt catatan-lama.txt` |\n| `rm -r` | Hapus (hati-hati) | `rm -r /opt/lks/tmp` |\n| `cat`, `less` | Tampilkan isi file | `less /var/log/syslog` |\n| `head`, `tail -n` | Awal dan akhir file | `tail -n 20 /var/log/auth.log` |\n\n> [!WARNING]\n> `rm -rf` tidak meminta konfirmasi dan tidak ada tempat sampah. Periksa path dengan `ls` sebelum menghapus, terutama saat bekerja sebagai `root`.\n\n### 2. Mencari file dan teks\n\n```bash\nfind /etc -name \"*.conf\" -type f\nfind /var/log -mtime -1\ngrep -rn \"PermitRootLogin\" /etc/ssh/\ngrep -v '^#' /etc/ssh/sshd_config | grep -v '^$'\n```\n\nPerintah terakhir menampilkan konfigurasi aktif tanpa komentar dan baris kosong, berguna untuk membaca file konfigurasi dengan cepat.\n\n### 3. Pipe dan redirection\n\n```bash\nip -br address > /root/ip-awal.txt\necho \"catatan tambahan\" >> /root/ip-awal.txt\nss -tulpn | grep LISTEN\ndpkg -l | wc -l\n```\n\n- `>` menimpa file, `>>` menambah di akhir.\n- `|` meneruskan keluaran satu perintah menjadi masukan perintah berikutnya.\n- `2>/dev/null` membuang pesan error.\n\n### 4. Mengedit file dengan nano\n\n```bash\nnano /etc/hosts\n```\n\nPintasan: `Ctrl+O` simpan, `Enter` konfirmasi, `Ctrl+X` keluar, `Ctrl+W` cari.\n\n### 5. Manajemen paket dengan APT\n\n```bash\napt update\napt upgrade -y\napt install -y curl tree vim\napt search nginx\napt show nginx\napt remove nginx\napt purge nginx\napt autoremove\ndpkg -l | grep openssh\ndpkg -L openssh-server\n```\n\n| Perintah | Fungsi |\n|---|---|\n| `apt update` | Menyegarkan daftar paket dari repositori |\n| `apt upgrade` | Memperbarui paket terpasang |\n| `apt remove` | Menghapus paket, konfigurasi dipertahankan |\n| `apt purge` | Menghapus paket beserta konfigurasi |\n\n### 6. Repositori APT\n\nPeriksa isi sumber paket:\n\n```bash\ncat /etc/apt/sources.list\n```\n\nContoh isi untuk Debian 12 (bookworm):\n\n```text\ndeb http://deb.debian.org/debian bookworm main contrib non-free-firmware\ndeb http://deb.debian.org/debian bookworm-updates main contrib non-free-firmware\ndeb http://security.debian.org/debian-security bookworm-security main contrib non-free-firmware\n```\n\nJika instalasi memakai ISO DVD, baris `deb cdrom:` dapat menghalangi `apt update` ketika media tidak terpasang. Beri tanda `#` di depan baris tersebut bila server memakai repositori jaringan.\n\n> [!TIP]\n> Pada soal lomba tanpa internet, repositori lokal atau ISO DVD biasanya disediakan. Baca keterangan soal sebelum mengubah `sources.list`.\n\n## Output yang Diharapkan\n\n```text\n$ tree -L 2 /opt/lks\n/opt/lks\nâ””â”€â”€ backup\n    â””â”€â”€ hosts\n\n2 directories, 1 file\n```\n\n```text\n$ dpkg -l | grep -E 'curl|tree'\nii  curl   7.88.1-10+deb12u5  amd64  command line tool for transferring data with URL syntax\nii  tree   2.1.0-1            amd64  displays directory tree, in color\n```\n\n## Kesalahan Umum\n\n- **Lupa `apt update` sebelum `apt install`:** Paket tidak ditemukan atau versi lama.\n- **Menjalankan `apt` tanpa hak root:** Muncul `Permission denied`. Gunakan `sudo` atau login sebagai `root`.\n- **Salah memakai `>` dan `>>`:** File konfigurasi tertimpa tanpa disadari.\n- **Spasi pada path:** `cd /opt/lks backup` dibaca sebagai dua argumen. Gunakan tanda kutip.\n- **Entri `deb cdrom:` masih aktif:** `apt update` gagal karena media tidak ditemukan.\n\n## Troubleshooting\n\nJika `apt install` gagal:\n\n1. Cek konektivitas dan DNS: `ping -c 2 deb.debian.org`.\n2. Cek `/etc/apt/sources.list` untuk salah ketik atau baris `cdrom`.\n3. Jalankan `apt update` dan baca pesan error pertama.\n4. Jika terkunci (`Could not get lock`), tunggu proses `apt` lain selesai: `ps aux | grep apt`.\n\n## Latihan Praktik\n\n1. Buat struktur `/opt/lks/{backup,log,script}` dengan satu perintah.\n2. Salin `/etc/ssh/sshd_config` ke `/opt/lks/backup/`, lalu tampilkan hanya baris konfigurasi aktif (tanpa komentar).\n3. Pasang paket `tree` dan `curl`, buktikan lewat `dpkg -l`, lalu hapus `tree` dengan `purge`.\n4. Simpan daftar port yang listen ke `/opt/lks/log/port.txt`.\n\n## Checklist Pengetahuan\n\n- [ ] Saya hafal fungsi direktori penting (`/etc`, `/var`, `/home`, `/dev`)\n- [ ] Saya dapat membuat, menyalin, memindahkan, dan menghapus file dengan aman\n- [ ] Saya dapat mencari teks dengan `grep` dan menggabungkan perintah dengan pipe\n- [ ] Saya dapat memasang, memperbarui, dan menghapus paket dengan `apt`\n","../content/linux/cron-dan-bash-scripting.md":`---
title: Penjadwalan Cron dan Dasar Bash Scripting
month: 2027-01
order: 4
difficulty: Menengah
duration: 55 menit
prerequisites: Perintah CLI dasar, permission Linux, manajemen storage dan mount
summary: Menulis skrip Bash (variabel, kondisi, perulangan, fungsi), membuat skrip backup sederhana, dan menjadwalkannya dengan cron serta timer systemd.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menulis skrip Bash dengan variabel, argumen, kondisi, perulangan, dan fungsi.
- Membuat skrip backup yang memberi nama file berdasarkan tanggal dan menghapus backup lama.
- Menjadwalkan skrip dengan \`crontab\` dan memahami format lima kolom waktu.
- Memverifikasi hasil eksekusi terjadwal lewat log.

## Prasyarat

- Materi User, Group, dan Permission serta Storage dan fstab.
- Direktori \`/data\` sudah ter-mount (dari materi sebelumnya) untuk contoh backup.

## Penjelasan Konsep

**Bash script** adalah file teks berisi perintah shell yang dijalankan berurutan. Baris pertama \`#!/bin/bash\` (*shebang*) menentukan interpreter, dan file harus executable (\`chmod +x\`).

**Cron** adalah penjadwal tugas berulang. Setiap baris crontab memiliki lima kolom waktu lalu perintah:

\`\`\`text
menit  jam  tanggal  bulan  hari-minggu  perintah
0-59   0-23  1-31    1-12   0-7
\`\`\`

| Ekspresi | Arti |
|---|---|
| \`*/5 * * * *\` | Setiap 5 menit |
| \`0 2 * * *\` | Setiap hari pukul 02:00 |
| \`30 1 * * 0\` | Setiap Minggu pukul 01:30 |
| \`0 8 1 * *\` | Tanggal 1 tiap bulan pukul 08:00 |
| \`@reboot\` | Sekali saat boot |

Lokasi konfigurasi cron:

| Lokasi | Keterangan |
|---|---|
| \`crontab -e\` | Crontab milik user aktif |
| \`/etc/crontab\` | Crontab sistem (ada kolom user) |
| \`/etc/cron.d/\` | File cron tambahan dari paket atau admin |
| \`/etc/cron.daily/\` dan sejenisnya | Skrip harian, mingguan, bulanan |

## Contoh Praktis

Server \`srv1\` harus membackup \`/etc\` dan \`/var/www\` ke \`/data/backup\` setiap hari pukul 02:00, dengan nama file memuat tanggal, dan menyimpan hanya 7 hari terakhir. Hasil dicatat di \`/var/log/backup.log\`.

## Perintah dan Konfigurasi

### 1. Dasar Bash

\`\`\`bash
#!/bin/bash
NAMA="peserta"
echo "Halo $NAMA"
echo "Tanggal: $(date +%F)"
echo "Argumen pertama: $1, jumlah argumen: $#"
\`\`\`

| Elemen | Contoh | Fungsi |
|---|---|---|
| Variabel | \`X=5\`, \`echo "$X"\` | Menyimpan nilai (tanpa spasi di sekitar \`=\`) |
| Substitusi perintah | \`$(date +%F)\` | Memakai keluaran perintah |
| Argumen | \`$1\`, \`$2\`, \`$#\`, \`$@\` | Parameter yang diberikan saat menjalankan |
| Kode keluar | \`$?\` | 0 berarti sukses |

### 2. Kondisi, perulangan, dan fungsi

\`\`\`bash
#!/bin/bash
if [ -d /data ]; then
  echo "Direktori /data ada"
elif [ -f /data ]; then
  echo "/data adalah file"
else
  echo "Tidak ditemukan"
fi

for svc in ssh cron; do
  if systemctl is-active --quiet "$svc"; then
    echo "$svc aktif"
  else
    echo "$svc TIDAK aktif"
  fi
done

cek_disk() {
  df -h / | tail -n 1
}
cek_disk
\`\`\`

| Uji | Arti |
|---|---|
| \`-f file\` | File biasa ada |
| \`-d dir\` | Direktori ada |
| \`-z "$X"\` | String kosong |
| \`$A -eq $B\` | Angka sama |
| \`"$A" = "$B"\` | String sama |

> [!TIP]
> Selalu beri tanda kutip pada variabel (\`"$X"\`) agar spasi atau nilai kosong tidak merusak perintah.

### 3. Skrip backup

Buat \`/usr/local/bin/backup.sh\`:

\`\`\`bash
#!/bin/bash
set -u
TUJUAN="/data/backup"
TANGGAL="$(date +%F)"
BERKAS="$TUJUAN/backup-$TANGGAL.tar.gz"
LOG="/var/log/backup.log"

mkdir -p "$TUJUAN"

if tar -czf "$BERKAS" /etc /var/www 2>/dev/null; then
  echo "$(date '+%F %T') OK $BERKAS" >> "$LOG"
else
  echo "$(date '+%F %T') GAGAL membuat $BERKAS" >> "$LOG"
  exit 1
fi

find "$TUJUAN" -name 'backup-*.tar.gz' -mtime +7 -delete
\`\`\`

Buat executable dan uji manual:

\`\`\`bash
chmod +x /usr/local/bin/backup.sh
/usr/local/bin/backup.sh
echo $?
ls -lh /data/backup
tail -n 3 /var/log/backup.log
\`\`\`

### 4. Menjadwalkan dengan cron

\`\`\`bash
crontab -e
crontab -l
\`\`\`

Isi crontab root:

\`\`\`text
0 2 * * * /usr/local/bin/backup.sh
*/10 * * * * /usr/bin/date >> /tmp/uji-cron.log
\`\`\`

Pakai **path absolut** untuk perintah, karena cron memiliki \`PATH\` yang terbatas.

Untuk menjalankan skrip tiap jam tanpa mengedit crontab, salin ke \`/etc/cron.hourly/\` (tanpa ekstensi \`.sh\`, executable).

Pantau eksekusi cron:

\`\`\`bash
systemctl status cron --no-pager
journalctl -u cron -n 20 --no-pager
grep CRON /var/log/syslog | tail
\`\`\`

### 5. Alternatif: timer systemd

File \`/etc/systemd/system/backup.service\`:

\`\`\`text
[Unit]
Description=Backup harian

[Service]
Type=oneshot
ExecStart=/usr/local/bin/backup.sh
\`\`\`

File \`/etc/systemd/system/backup.timer\`:

\`\`\`text
[Unit]
Description=Jadwal backup harian

[Timer]
OnCalendar=*-*-* 02:00:00
Persistent=true

[Install]
WantedBy=timers.target
\`\`\`

Aktifkan:

\`\`\`bash
systemctl daemon-reload
systemctl enable --now backup.timer
systemctl list-timers --no-pager
\`\`\`

### 6. Menjalankan tugas sekali (at)

\`\`\`bash
apt install -y at
echo "/usr/local/bin/backup.sh" | at now + 5 minutes
atq
\`\`\`

## Output yang Diharapkan

\`\`\`text
$ ls -lh /data/backup
-rw-r--r-- 1 root root 2.1M Jan  5 02:00 backup-2027-01-05.tar.gz

$ tail -n 2 /var/log/backup.log
2027-01-05 02:00:03 OK /data/backup/backup-2027-01-05.tar.gz
\`\`\`

\`\`\`text
$ crontab -l
0 2 * * * /usr/local/bin/backup.sh
\`\`\`

## Kesalahan Umum

- **Skrip tidak executable atau tanpa shebang:** Cron gagal dengan \`Permission denied\` atau salah interpreter.
- **Memakai perintah tanpa path absolut di cron:** Perintah tidak ditemukan karena \`PATH\` cron minim.
- **Spasi di sekitar \`=\` pada variabel:** \`X = 5\` dianggap perintah \`X\`.
- **Karakter \`%\` di crontab tanpa escape:** \`%\` berarti baris baru, tulis \`\\%\`.
- **Lupa baris baru di akhir crontab:** Baris terakhir tidak dijalankan.
- **Tidak menguji skrip manual lebih dulu:** Kesalahan baru terlihat besok pagi.
- **Waktu server salah:** Cek \`timedatectl\`.

## Troubleshooting

Jika tugas cron tidak berjalan:

1. \`systemctl status cron\` harus \`active (running)\`.
2. \`crontab -l\` untuk memastikan entri tersimpan pada user yang benar.
3. Jalankan skrip manual dengan \`bash -x /usr/local/bin/backup.sh\` untuk melihat langkahnya.
4. Cek \`journalctl -u cron\` atau \`/var/log/syslog\` untuk jejak eksekusi.
5. Arahkan keluaran ke file log: \`... >> /var/log/tugas.log 2>&1\`.
6. Periksa \`timedatectl\` agar zona waktu sesuai (misalnya \`Asia/Jakarta\`).

## Latihan Praktik

1. Buat skrip yang menampilkan status layanan \`ssh\`, \`cron\`, dan \`nginx\` (aktif atau tidak) memakai perulangan \`for\`.
2. Buat skrip backup \`/etc\` ke \`/data/backup\` dengan nama berisi tanggal, lalu hapus file yang lebih tua dari 7 hari.
3. Jadwalkan skrip tersebut pukul 02:00 setiap hari dan buktikan dengan log. Untuk pengujian, ubah sementara jadwal menjadi tiap 2 menit.
4. Ubah penjadwalan nomor 3 menjadi timer systemd dan tampilkan dengan \`systemctl list-timers\`.

## Checklist Pengetahuan

- [ ] Saya dapat menulis skrip Bash dengan kondisi, perulangan, dan fungsi
- [ ] Saya dapat membaca dan menulis ekspresi waktu cron lima kolom
- [ ] Saya dapat membuat skrip backup dengan rotasi sederhana
- [ ] Saya dapat memverifikasi eksekusi terjadwal lewat log
`,"../content/linux/dhcp-server.md":`---
title: DHCP Server di Debian (ISC DHCP dan Pengenalan Kea)
month: 2027-02
order: 2
difficulty: Menengah
duration: 50 menit
prerequisites: IP statis Debian, DNS BIND9, dan pengalamatan IPv4 serta subnetting
summary: Memasang ISC DHCP Server, membuat scope per subnet, reservasi IP berdasarkan MAC, opsi gateway dan DNS, serta menguji lease dari client dan memahami DHCP relay.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan proses DHCP (DORA) dan opsi yang dibagikan ke client.
- Memasang dan mengonfigurasi \`isc-dhcp-server\` untuk satu atau beberapa subnet.
- Membuat reservasi IP (host statis) berdasarkan MAC address.
- Memverifikasi lease di server dan client, serta memahami kebutuhan DHCP relay.

## Prasyarat

- Server Debian \`srv1\` dengan IP statis \`192.168.10.10/26\`.
- Materi DNS BIND9 (domain \`lks.local\` sudah berjalan).
- Client (Debian atau Windows) pada segmen jaringan yang sama.

## Penjelasan Konsep

**DHCP** (*Dynamic Host Configuration Protocol*) membagikan IP, mask, gateway, dan DNS secara otomatis. Server memakai **UDP 67**, client memakai **UDP 68**.

Proses **DORA**:

| Tahap | Pesan | Arah | Keterangan |
|---|---|---|---|
| D | Discover | Client ke broadcast | Mencari server DHCP |
| O | Offer | Server ke client | Menawarkan IP |
| R | Request | Client ke server | Meminta IP yang ditawarkan |
| A | Acknowledge | Server ke client | Konfirmasi dan lama sewa (lease) |

Karena Discover berupa broadcast, DHCP server hanya melayani subnet tempat interface-nya berada, kecuali ada **DHCP relay** pada router (\`ip helper-address\`) yang meneruskan permintaan ke server di subnet lain.

Perangkat lunak yang dikenal:

| Paket | Keterangan |
|---|---|
| \`isc-dhcp-server\` | Klasik, konfigurasi sederhana di \`dhcpd.conf\` |
| \`kea-dhcp4-server\` | Penerus ISC DHCP, konfigurasi JSON |

Isi modul ini memakai \`isc-dhcp-server\` agar ringkas. Pada Kea, konsep yang sama (subnet, pool, opsi, reservasi) ditulis dalam JSON di \`/etc/kea/kea-dhcp4.conf\`.

## Contoh Praktis

Server \`srv1\` melayani subnet \`192.168.10.0/26\` pada interface \`ens33\`:

\`\`\`topology
title: Distribusi IP Otomatis dengan DHCP Server
subtitle: srv1 membagikan IP, subnet mask, gateway, dan DNS kepada client di subnet /26
node r1 [router] "Gateway" ip: 192.168.10.1/26 @ 1,0
node srv [linux] "srv1 (DHCP)" ip: ens33 · /26 @ 0,1
node c1 [pc] "Client-1" ip: Lease Otomatis @ 1,1
node c2 [laptop] "Client-2" ip: Lease Otomatis @ 2,1
link r1 -- srv "LAN /26"
link r1 -- c1 "LAN /26"
link r1 -- c2 "LAN /26"
note: IP server dan gateway wajib dikecualikan dari rentang pool DHCP agar tidak terjadi konflik alamat IP.
\`\`\`

| Parameter | Nilai |
|---|---|
| Subnet | 192.168.10.0/26 |
| Pool | 192.168.10.30 sampai 192.168.10.60 |
| Gateway | 192.168.10.1 |
| DNS | 192.168.10.10 |
| Domain | lks.local |
| Lease | 1 jam (3600 detik) |
| Reservasi | \`pc-guru\` dengan MAC \`00:0c:29:aa:bb:cc\` mendapat 192.168.10.20 |

## Perintah dan Konfigurasi

### 1. Instalasi

\`\`\`bash
apt update
apt install -y isc-dhcp-server
\`\`\`

Pada instalasi pertama, layanan dapat gagal start karena belum dikonfigurasi. Hal ini normal.

### 2. Menentukan interface

Edit \`/etc/default/isc-dhcp-server\`:

\`\`\`text
INTERFACESv4="ens33"
INTERFACESv6=""
\`\`\`

### 3. Konfigurasi scope

Edit \`/etc/dhcp/dhcpd.conf\`:

\`\`\`text
default-lease-time 3600;
max-lease-time 7200;
authoritative;

option domain-name "lks.local";
option domain-name-servers 192.168.10.10;

subnet 192.168.10.0 netmask 255.255.255.192 {
    range 192.168.10.30 192.168.10.60;
    option routers 192.168.10.1;
    option subnet-mask 255.255.255.192;
    option broadcast-address 192.168.10.63;
}

host pc-guru {
    hardware ethernet 00:0c:29:aa:bb:cc;
    fixed-address 192.168.10.20;
}
\`\`\`

> [!IMPORTANT]
> Alamat reservasi (\`192.168.10.20\`) sebaiknya berada **di luar** pool dinamis agar tidak bentrok. Setiap pernyataan di \`dhcpd.conf\` harus diakhiri titik koma.

### 4. Subnet tambahan untuk relay (opsional)

Untuk melayani subnet lain lewat DHCP relay, deklarasikan subnet tersebut meskipun server tidak memiliki interface di sana:

\`\`\`text
subnet 192.168.10.64 netmask 255.255.255.192 {
    range 192.168.10.90 192.168.10.120;
    option routers 192.168.10.65;
    option domain-name-servers 192.168.10.10;
}
\`\`\`

Router pada subnet tersebut perlu \`ip helper-address 192.168.10.10\` (dibahas pada materi Network Februari).

### 5. Validasi dan jalankan

\`\`\`bash
dhcpd -t -cf /etc/dhcp/dhcpd.conf
systemctl restart isc-dhcp-server
systemctl enable isc-dhcp-server
systemctl status isc-dhcp-server --no-pager
ss -ulpn | grep :67
\`\`\`

### 6. Pengujian di client

Client Debian (interface memakai DHCP):

\`\`\`bash
dhclient -v ens33
ip -br address
ip route
cat /etc/resolv.conf
\`\`\`

Client Windows:

\`\`\`text
ipconfig /release
ipconfig /renew
ipconfig /all
\`\`\`

### 7. Memantau lease di server

\`\`\`bash
cat /var/lib/dhcp/dhcpd.leases
journalctl -u isc-dhcp-server -n 30 --no-pager
dhcp-lease-list
\`\`\`

Bila \`dhcp-lease-list\` belum tersedia, baca langsung file \`dhcpd.leases\`.

## Output yang Diharapkan

\`\`\`text
$ dhclient -v ens33
DHCPDISCOVER on ens33 to 255.255.255.255 port 67
DHCPOFFER of 192.168.10.30 from 192.168.10.10
DHCPREQUEST for 192.168.10.30 on ens33 to 255.255.255.255 port 67
DHCPACK of 192.168.10.30 from 192.168.10.10
bound to 192.168.10.30 -- renewal in 1700 seconds.
\`\`\`

\`\`\`text
$ ip -br address
ens33            UP             192.168.10.30/26
\`\`\`

Log server menampilkan urutan \`DHCPDISCOVER\`, \`DHCPOFFER\`, \`DHCPREQUEST\`, dan \`DHCPACK\` untuk MAC client.

## Kesalahan Umum

- **Interface salah di \`/etc/default/isc-dhcp-server\`:** Server tidak mendengarkan di jaringan lab.
- **Subnet pada \`dhcpd.conf\` tidak cocok dengan IP interface server:** Muncul \`No subnet declaration for ens33\`.
- **Lupa titik koma:** Layanan gagal start.
- **Pool bentrok dengan IP statis atau reservasi:** Konflik alamat.
- **DHCP bawaan lain masih aktif (misalnya VMware VMnet):** Client menerima IP dari server yang salah.
- **Salah broadcast atau mask untuk subnet /26:** Client tidak dapat berkomunikasi dengan benar.
- **Relay tidak dikonfigurasi:** Client di subnet lain tidak pernah mendapat IP.

## Troubleshooting

Jika client tidak mendapat IP:

1. \`systemctl status isc-dhcp-server\` dan \`journalctl -u isc-dhcp-server\` untuk pesan kesalahan.
2. \`dhcpd -t -cf /etc/dhcp/dhcpd.conf\` untuk memeriksa sintaks.
3. Pastikan server dan client berada pada segmen atau VLAN yang sama, atau relay aktif.
4. \`ss -ulpn | grep :67\` untuk memastikan server mendengarkan.
5. Pantau permintaan masuk dengan \`tcpdump -ni ens33 port 67 or port 68\` (pasang \`tcpdump\` bila perlu).
6. Cek firewall server yang mungkin memblokir UDP 67.
7. Pastikan tidak ada DHCP server lain pada segmen yang sama.

## Latihan Praktik

1. Pasang DHCP server untuk subnet \`192.168.10.0/26\` dengan pool \`.30\` sampai \`.60\`, gateway, dan DNS.
2. Buat reservasi berdasarkan MAC untuk satu client dan buktikan client tersebut selalu menerima IP yang sama.
3. Ubah lease time menjadi 10 menit, lalu amati perpanjangan lease di log.
4. Tambahkan deklarasi subnet kedua untuk simulasi relay dan jelaskan apa yang harus dikonfigurasi di router.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan proses DORA dan port yang dipakai
- [ ] Saya dapat membuat scope DHCP dengan gateway dan DNS
- [ ] Saya dapat membuat reservasi IP berdasarkan MAC
- [ ] Saya dapat memverifikasi lease di server dan client
`,"../content/linux/file-sharing-samba.md":`---
title: File Sharing dengan Samba
month: 2027-03
order: 3
difficulty: Menengah
duration: 60 menit
prerequisites: User/group/permission, firewall nftables, dan IP statis Debian
summary: Membangun file server Samba di Debian dengan share publik dan share terbatas per grup, akun Samba, pengaturan permission, pengaksesan dari client Linux dan Windows, serta verifikasi dan troubleshooting.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan fungsi Samba dan protokol SMB/CIFS.
- Memasang Samba dan membuat share publik maupun share terbatas per grup.
- Membuat akun Samba dan mengatur permission direktori dengan benar.
- Mengakses share dari client Linux dan Windows.
- Memverifikasi konfigurasi dan memperbaiki kesalahan umum.

## Prasyarat

- Materi User, Group, dan Permission.
- Materi Firewall nftables (port Samba perlu dibuka).
- Server Debian \`srv1\` dengan IP statis \`192.168.30.10/24\`.

## Penjelasan Konsep

**Samba** mengimplementasikan protokol **SMB/CIFS** sehingga server Linux dapat berbagi folder dengan client Windows maupun Linux. Pada soal LKS, Samba biasanya dipakai untuk menyediakan folder bersama per departemen dengan hak akses berbeda.

Komponen utama:

| Komponen | Fungsi |
|---|---|
| \`smbd\` | Layanan file sharing (port TCP 445) |
| \`nmbd\` | Layanan NetBIOS name (UDP 137/138, TCP 139), opsional |
| \`/etc/samba/smb.conf\` | Berkas konfigurasi utama |
| \`smbpasswd\` | Mengelola password akun Samba |

Permission pada Samba berlapis. Akses berhasil hanya jika **kedua** lapisan mengizinkan:

1. **Permission Samba** pada \`smb.conf\` (\`valid users\`, \`read only\`, \`writable\`).
2. **Permission filesystem Linux** pada direktori (\`chmod\`, \`chown\`, \`chgrp\`).

User Samba harus sudah ada sebagai user Linux, tetapi password Samba disimpan terpisah dari password Linux.

> [!WARNING]
> Dengan \`create mask\` dan \`directory mask\` yang tidak sesuai, file baru dapat dibuat dengan permission yang membuat anggota grup lain tidak bisa mengubahnya. Selalu uji dengan dua user berbeda.

## Contoh Praktis

Server \`srv1\` (\`192.168.30.10\`) menyediakan tiga share:

\`\`\`topology
title: Arsitektur File Sharing dengan Samba (SMB)
subtitle: Berbagi folder lintas sistem operasi antara server Debian dan client Windows/Linux
node srv [linux] "srv1 (Samba)" ip: 192.168.30.10 @ 1,0
node win [pc] "Client Windows" ip: \\\\192.168.30.10 @ 0,1
node lin [laptop] "Client Linux" ip: smb:// / mount @ 2,1
link win -- srv "SMB TCP :445"
link lin -- srv "SMB TCP :445"
note: Sesuaikan permission Linux (chmod/chown) sekaligus aturan valid users pada smb.conf agar hak akses konsisten.
\`\`\`

| Share | Direktori | Akses |
|---|---|---|
| \`publik\` | \`/srv/samba/publik\` | Semua orang membaca tanpa login (guest, hanya baca) |
| \`guru\` | \`/srv/samba/guru\` | Grup \`guru\` membaca dan menulis |
| \`siswa\` | \`/srv/samba/siswa\` | Grup \`siswa\` membaca dan menulis; grup \`guru\` hanya membaca |

Akun: \`guru1\` (grup \`guru\`) dan \`siswa1\` (grup \`siswa\`).

## Perintah dan Konfigurasi

### 1. Memasang Samba

\`\`\`bash
apt update
apt install -y samba smbclient cifs-utils
systemctl enable --now smbd nmbd
smbd --version
\`\`\`

### 2. Membuat grup, user, dan direktori

\`\`\`bash
groupadd guru
groupadd siswa
useradd -m -s /usr/sbin/nologin -G guru guru1
useradd -m -s /usr/sbin/nologin -G siswa siswa1

mkdir -p /srv/samba/publik /srv/samba/guru /srv/samba/siswa
chown -R root:guru /srv/samba/guru
chown -R root:siswa /srv/samba/siswa
chmod 2770 /srv/samba/guru /srv/samba/siswa
chmod 755 /srv/samba/publik
\`\`\`

Permission \`2770\` memakai bit **setgid** sehingga file baru mewarisi grup direktori. Shell \`nologin\` dipilih karena user ini hanya dipakai untuk Samba.

### 3. Membuat akun Samba

\`\`\`bash
smbpasswd -a guru1
smbpasswd -a siswa1
pdbedit -L
\`\`\`

Perintah \`smbpasswd -a\` meminta password yang akan dipakai client saat login Samba.

### 4. Konfigurasi \`smb.conf\`

Cadangkan berkas aslinya lalu edit:

\`\`\`bash
cp /etc/samba/smb.conf /etc/samba/smb.conf.bak
nano /etc/samba/smb.conf
\`\`\`

Pastikan bagian \`[global]\` berisi:

\`\`\`text
[global]
   workgroup = WORKGROUP
   server string = File Server LKS
   server role = standalone server
   map to guest = Bad User
   log file = /var/log/samba/log.%m
   max log size = 1000
\`\`\`

Tambahkan share di akhir berkas:

\`\`\`text
[publik]
   path = /srv/samba/publik
   browseable = yes
   read only = yes
   guest ok = yes

[guru]
   path = /srv/samba/guru
   browseable = yes
   read only = no
   guest ok = no
   valid users = @guru
   force group = guru
   create mask = 0660
   directory mask = 2770

[siswa]
   path = /srv/samba/siswa
   browseable = yes
   read only = no
   guest ok = no
   valid users = @siswa, @guru
   write list = @siswa
   force group = siswa
   create mask = 0660
   directory mask = 2770
\`\`\`

Pada share \`siswa\`, anggota \`guru\` bisa masuk (\`valid users\`) tetapi hanya anggota \`siswa\` yang bisa menulis (\`write list\`).

Periksa sintaks sebelum menerapkan:

\`\`\`bash
testparm
systemctl restart smbd nmbd
\`\`\`

> [!TIP]
> \`testparm\` menampilkan konfigurasi akhir yang dibaca Samba dan melaporkan kesalahan sintaks. Biasakan menjalankannya setiap selesai mengedit \`smb.conf\`.

### 5. Membuka firewall

Tambahkan pada chain \`input\` di \`/etc/nftables.conf\` bila firewall aktif:

\`\`\`text
        ip saddr 192.168.0.0/16 tcp dport { 139, 445 } accept
        ip saddr 192.168.0.0/16 udp dport { 137, 138 } accept
\`\`\`

Terapkan dengan memeriksa sintaks lebih dulu:

\`\`\`bash
nft -c -f /etc/nftables.conf
systemctl restart nftables
\`\`\`

### 6. Mengakses dari client Linux

\`\`\`bash
smbclient -L //192.168.30.10 -N
smbclient //192.168.30.10/guru -U guru1

mkdir -p /mnt/guru
mount -t cifs //192.168.30.10/guru /mnt/guru -o username=guru1,vers=3.0
df -h /mnt/guru
\`\`\`

Mount permanen melalui \`/etc/fstab\` memakai berkas kredensial yang aman:

\`\`\`bash
nano /root/.smbcred
chmod 600 /root/.smbcred
\`\`\`

Isi \`/root/.smbcred\`:

\`\`\`text
username=guru1
password=PasswordGuru1
\`\`\`

Baris \`/etc/fstab\`:

\`\`\`text
//192.168.30.10/guru  /mnt/guru  cifs  credentials=/root/.smbcred,vers=3.0,_netdev,nofail  0  0
\`\`\`

### 7. Mengakses dari client Windows

Buka File Explorer, ketik pada address bar:

\`\`\`text
\\\\192.168.30.10\\guru
\`\`\`

Masukkan \`guru1\` dan password Samba. Untuk menyambungkan sebagai drive jaringan:

\`\`\`text
net use Z: \\\\192.168.30.10\\guru /user:guru1
\`\`\`

### 8. Verifikasi di server

\`\`\`bash
testparm -s
smbstatus
ss -tlnp | grep -E '139|445'
ls -ld /srv/samba/*
tail -n 20 /var/log/samba/log.smbd
\`\`\`

## Output yang Diharapkan

\`\`\`text
$ smbclient -L //192.168.30.10 -N
        Sharename       Type      Comment
        ---------       ----      -------
        publik          Disk
        guru            Disk
        siswa           Disk
        IPC$            IPC       IPC Service (File Server LKS)
\`\`\`

\`\`\`text
$ ls -ld /srv/samba/*
drwxr-xr-x 2 root root  4096 Mar  6 09:10 /srv/samba/publik
drwxrws--- 2 root guru  4096 Mar  6 09:10 /srv/samba/guru
drwxrws--- 2 root siswa 4096 Mar  6 09:10 /srv/samba/siswa
\`\`\`

Pengujian yang harus sesuai:

- Guest dapat membaca \`publik\` tetapi gagal menulis.
- \`guru1\` dapat membuat file di \`guru\`; \`siswa1\` ditolak (\`NT_STATUS_ACCESS_DENIED\`).
- \`siswa1\` dapat menulis di \`siswa\`; \`guru1\` dapat melihat isi tetapi gagal membuat file.

## Kesalahan Umum

- **User belum dibuat dengan \`smbpasswd -a\`:** Login Samba gagal walaupun user Linux ada.
- **Permission direktori tidak cocok dengan \`smb.conf\`:** Akses ditolak karena lapisan filesystem menolak.
- **Lupa \`systemctl restart smbd\` setelah edit:** Perubahan tidak aktif.
- **Salah sintaks \`smb.conf\`:** Layanan gagal dimuat. Jalankan \`testparm\`.
- **Port 445 diblokir firewall:** Koneksi time out.
- **\`valid users\` tidak mencantumkan grup yang tepat:** Akses ditolak.
- **Tanda \`@\` terlupa untuk grup:** Samba mengira itu nama user.
- **Opsi \`guest ok\` dan \`map to guest\` tidak konsisten:** Guest tetap diminta login.
- **File kredensial \`.smbcred\` dapat dibaca user lain:** Password bocor. Gunakan \`chmod 600\`.
- **Entri \`fstab\` tanpa \`_netdev,nofail\`:** Boot tertahan bila server Samba belum aktif.

## Troubleshooting

Jika client tidak dapat mengakses share:

1. \`systemctl status smbd\` dan \`ss -tlnp | grep 445\` di server.
2. \`testparm\` untuk memeriksa sintaks.
3. \`pdbedit -L\` untuk memastikan akun Samba ada.
4. \`ls -ld /srv/samba/<share>\` dan pastikan grup serta permission benar.
5. \`smbclient -L //192.168.30.10 -U guru1\` dari client untuk memisahkan masalah jaringan dan autentikasi.
6. \`nft list ruleset\` untuk memastikan port 139 dan 445 diizinkan.
7. Baca \`/var/log/samba/log.smbd\` dan \`journalctl -u smbd\` untuk pesan kesalahan.

## Latihan Praktik

1. Buat share \`publik\` yang dapat dibaca tanpa login tetapi tidak dapat ditulis, lalu buktikan dari client.
2. Buat share \`guru\` untuk grup \`guru\`, buktikan \`siswa1\` ditolak.
3. Buat share \`siswa\` yang dapat dibaca grup \`guru\` tetapi hanya ditulis grup \`siswa\`.
4. Mount share \`guru\` otomatis lewat \`fstab\` memakai berkas kredensial yang aman, lalu reboot dan buktikan mount aktif.
5. Buat file dari dua user berbeda pada share yang sama dan buktikan kepemilikan grupnya benar.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan dua lapisan permission pada Samba
- [ ] Saya dapat membuat akun Samba dan share terbatas per grup
- [ ] Saya dapat memeriksa konfigurasi dengan \`testparm\`
- [ ] Saya dapat mengakses share dari client Linux dan Windows
- [ ] Saya dapat memperbaiki masalah akses dan permission pada Samba
`,"../content/linux/firewall-antar-site-stateful-dnat-dns-dan-icmp.md":`---
title: Firewall Antar Site: Stateful, DNAT untuk DNS, dan Aturan ICMP
month: 2027-03
order: 7
difficulty: Menengah
duration: 60 menit
prerequisites: Firewall host dengan nftables, routing dasar Linux, BIND9 DNS Server, dan IP forwarding
summary: Mengonfigurasi Debian sebagai firewall/gateway antar dua site dengan nftables stateful, DNAT untuk layanan DNS (UDP dan TCP 53) lewat IP eksternal ke DNS server internal, masquerade, serta aturan ICMP agar site tertentu dapat melakukan ping ke site lain.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Memastikan firewall berjalan stateful dengan connection tracking.
- Mengonfigurasi IP forwarding dan routing pada Debian yang berperan sebagai gateway antar site.
- Membuat DNAT untuk DNS (UDP dan TCP 53) dari alamat eksternal ke DNS server internal.
- Mengizinkan ping dari satu site ke site lain secara terkontrol.
- Memverifikasi aturan dengan \`nft list ruleset\`, \`conntrack\`, dan pengujian dari client.

## Prasyarat

- Materi Firewall Host dengan nftables (table, chain, hook, conntrack, DNAT dasar).
- Materi BIND9 Master-Slave dan Forward Zone.
- Dua firewall Debian dengan dua interface (internal dan eksternal).

## Penjelasan Konsep

Firewall **stateful** melacak status koneksi, sehingga balasan dari koneksi yang sah otomatis diizinkan tanpa aturan terpisah. Pada nftables, sifat ini diwujudkan lewat aturan \`ct state\`.

| Status conntrack | Arti |
|---|---|
| \`new\` | Paket pertama koneksi baru |
| \`established\` | Bagian dari koneksi yang sudah berjalan |
| \`related\` | Koneksi turunan, misalnya pesan galat ICMP |
| \`invalid\` | Paket tidak cocok dengan koneksi mana pun |

**DNAT** mengubah alamat tujuan paket pada hook \`prerouting\`. Pada soal, DNS server berada di jaringan internal, tetapi pihak luar hanya mengenal **IP eksternal** firewall. Paket DNS ke IP eksternal diteruskan ke DNS server internal.

| Arah | Hook | Fungsi |
|---|---|---|
| Paket masuk dari luar | \`prerouting\` | DNAT ke server internal |
| Paket lewat firewall | \`forward\` | Diizinkan sesuai kebijakan |
| Paket keluar ke luar | \`postrouting\` | Masquerade bila perlu |

DNS memakai **UDP** untuk query biasa dan **TCP** untuk transfer zona dan jawaban besar, sehingga DNAT dibuat untuk kedua protokol.

> [!WARNING]
> Kebijakan \`forward\` bernilai drop akan membuang hasil DNAT jika tidak ada aturan yang mengizinkannya. Selalu tambahkan aturan \`ct status dnat accept\` pada chain \`forward\`.

## Contoh Praktis

Site utara dan site selatan terhubung lewat jaringan \`103.10.70.0/23\`. Setiap site memiliki firewall Debian.

\`\`\`topology
title: Firewall Antar Site
subtitle: DNAT DNS lewat IP eksternal dan ICMP antar site
zone "Utara Site 192.168.10.0/24" 0,0 1,2
zone "Selatan Site 172.16.20.0/24" 4,0 5,2
node dns1 [linux] "LINSRV1 (DNS)" ip: 192.168.10.11/24 @ 0,0
node clt [pc] "LINCLT" ip: DHCP @ 0,2
node fwu [firewall] "FW-UTARA" ip: 103.10.70.110/23 @ 2,1
node fws [firewall] "FW-SELATAN" ip: 103.10.70.120/23 @ 3,1
node win [winserver] "WINSRV (DNS)" ip: 172.16.20.11/24 @ 5,1
link dns1 -- fwu "192.168.10.1"
link clt -- fwu "192.168.10.1"
link fwu == fws "103.10.70.0/23"
link fws -- win "172.16.20.1"
note: Antar site, DNS dijangkau lewat IP eksternal firewall lalu di-DNAT ke server internal.
\`\`\`

| Kebutuhan | FW-UTARA | FW-SELATAN |
|---|---|---|
| Interface internal | \`192.168.10.1/24\` | \`172.16.20.1/24\` |
| Interface eksternal | \`103.10.70.110/23\` | \`103.10.70.120/23\` |
| DNAT DNS ke | \`192.168.10.11\` | \`172.16.20.11\` |
| Ping ke site lain | Boleh ke \`103.10.70.120\` | Boleh ke \`103.10.70.110\` |

## Perintah dan Konfigurasi

### 1. Forwarding

\`\`\`bash
sysctl -w net.ipv4.ip_forward=1
echo "net.ipv4.ip_forward=1" > /etc/sysctl.d/99-forward.conf
sysctl --system
\`\`\`

### 2. Ruleset \`FW-UTARA\`

Sesuaikan nama interface dengan \`ip -br link\` (misalnya \`ens33\` internal dan \`ens36\` eksternal). Edit \`/etc/nftables.conf\`:

\`\`\`text
#!/usr/sbin/nft -f
flush ruleset

table inet filter {
    chain input {
        type filter hook input priority 0; policy drop;
        iif lo accept
        ct state established,related accept
        ct state invalid drop
        ip protocol icmp accept
        tcp dport 22 accept
    }

    chain forward {
        type filter hook forward priority 0; policy drop;
        ct state established,related accept
        ct state invalid drop
        ct status dnat accept
        iifname "ens33" accept
        ip protocol icmp accept
    }

    chain output {
        type filter hook output priority 0; policy accept;
    }
}

table ip nat {
    chain prerouting {
        type nat hook prerouting priority -100;
        iifname "ens36" ip daddr 103.10.70.110 udp dport 53 dnat to 192.168.10.11
        iifname "ens36" ip daddr 103.10.70.110 tcp dport 53 dnat to 192.168.10.11
    }
    chain postrouting {
        type nat hook postrouting priority 100;
        oifname "ens36" masquerade
    }
}
\`\`\`

Pada \`FW-SELATAN\`, ganti alamat eksternal dengan \`103.10.70.120\` dan tujuan DNAT dengan \`172.16.20.11\`.

> [!NOTE]
> Aturan \`ip protocol icmp accept\` pada chain \`input\` membuat firewall menjawab ping, sedangkan pada chain \`forward\` mengizinkan ping yang melewatinya. Persempit dengan \`ip saddr\` bila soal meminta site tertentu saja.

Batasi ping hanya dari site lawan pada chain \`input\` bila diminta:

\`\`\`text
        ip saddr 192.168.10.0/24 icmp type echo-request accept
\`\`\`

### 3. Menerapkan dan memeriksa sintaks

\`\`\`bash
nft -c -f /etc/nftables.conf
systemctl enable --now nftables
systemctl restart nftables
nft list ruleset
\`\`\`

### 4. Rute antar site

Pastikan masing-masing site mengetahui jaringan lawan lewat firewall. Pada server internal, default gateway diarahkan ke firewall. Bila soal memakai \`masquerade\`, rute balik tidak diperlukan pada server.

### 5. Verifikasi

Dari firewall dan client:

\`\`\`bash
ping -c 3 103.10.70.120
dig @103.10.70.110 www.utara.site +short
dig @103.10.70.110 www.utara.site +tcp +short
conntrack -L | head
nft list chain ip nat prerouting
tcpdump -ni ens36 port 53
\`\`\`

Paket pada \`tcpdump\` menunjukkan query tiba di IP eksternal, sedangkan \`tcpdump\` di sisi internal menunjukkan paket sudah menuju \`192.168.10.11\`.

## Output yang Diharapkan

\`\`\`text
$ ping -c 3 103.10.70.120
64 bytes from 103.10.70.120: icmp_seq=1 ttl=64 time=0.6 ms
3 packets transmitted, 3 received, 0% packet loss
\`\`\`

\`\`\`text
$ dig @103.10.70.110 www.utara.site +short
103.10.70.110
\`\`\`

\`\`\`text
$ conntrack -L | head -3
udp 17 25 src=103.10.70.120 dst=103.10.70.110 sport=41200 dport=53 ... [UNREPLIED]
\`\`\`

Query DNS ke IP eksternal dijawab oleh DNS server internal, dan ping antar site berhasil.

## Kesalahan Umum

- **Tidak ada \`ct state established,related accept\`:** Firewall tidak stateful dan balasan terblokir.
- **DNAT hanya untuk UDP:** Jawaban besar dan transfer zona gagal.
- **Chain \`forward\` drop tanpa \`ct status dnat accept\`:** DNAT tidak bekerja.
- **IP forwarding belum aktif:** Paket tidak diteruskan.
- **Nama interface salah pada aturan DNAT atau masquerade:** Aturan tidak pernah cocok.
- **ICMP tidak diizinkan pada chain \`input\`:** Firewall tidak menjawab ping.
- **Aturan tidak disimpan ke \`/etc/nftables.conf\`:** Hilang setelah reboot.
- **Policy drop pada \`input\` tanpa aturan SSH:** Sesi terputus.

## Troubleshooting

Jika DNS lewat IP eksternal tidak dijawab:

1. \`nft list ruleset\` dan periksa urutan aturan serta kebijakan.
2. \`sysctl net.ipv4.ip_forward\` harus bernilai \`1\`.
3. \`tcpdump -ni <eksternal> port 53\` untuk memastikan paket tiba.
4. \`tcpdump -ni <internal> port 53\` untuk memastikan paket diteruskan.
5. Pastikan DNS server internal mendengarkan (\`ss -ulnp | grep 53\`) dan mengizinkan query dari alamat firewall.
6. \`conntrack -L\` untuk melihat apakah koneksi tercatat.

## Latihan Praktik

1. Konfigurasikan firewall stateful dan buktikan balasan koneksi yang sah diterima tanpa aturan terpisah.
2. Buat DNAT UDP dan TCP 53 dari IP eksternal ke DNS internal, lalu buktikan dengan \`dig\` dari site lain.
3. Izinkan ping dari site lawan dan buktikan berhasil, lalu batasi hanya ke satu alamat.
4. Hapus \`ct status dnat accept\`, amati dampaknya, lalu pulihkan.
5. Reboot firewall dan buktikan seluruh aturan tetap aktif.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan firewall stateful dan status conntrack
- [ ] Saya dapat membuat DNAT UDP dan TCP untuk layanan DNS
- [ ] Saya dapat mengizinkan ICMP antar site secara terkontrol
- [ ] Saya dapat memeriksa aturan dengan \`nft\`, \`conntrack\`, dan \`tcpdump\`
`,"../content/linux/firewall-nftables.md":`---
title: Firewall Host dengan nftables (Filtering, NAT, dan Port Forwarding)
month: 2027-03
order: 1
difficulty: Menengah
duration: 60 menit
prerequisites: Layanan SSH, DNS, dan Web sudah berjalan; pemahaman port dan protokol TCP/UDP
summary: Membuat aturan firewall dengan nftables (tabel, chain, rule), kebijakan default drop, mengizinkan layanan yang dibutuhkan, port forwarding dengan DNAT, masquerade, serta menyimpan aturan secara permanen.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan struktur nftables: table, chain, rule, dan hook.
- Membuat firewall dengan kebijakan default drop yang tetap mengizinkan SSH, DNS, web, dan koneksi established.
- Mengonfigurasi port forwarding (DNAT) dan masquerade (SNAT) pada server Debian.
- Menyimpan aturan agar aktif setelah reboot dan mengujinya.

## Prasyarat

- Server Debian \`srv1\` dengan layanan SSH, DNS, dan Web yang sudah berjalan.
- Akses konsol VM (bukan hanya SSH), karena kesalahan aturan dapat memutus sesi SSH.
- Snapshot VM sudah diambil.

## Penjelasan Konsep

**nftables** adalah pengganti \`iptables\` pada Debian modern. Struktur utamanya:

| Komponen | Fungsi |
|---|---|
| Table | Wadah chain, berdasarkan family (\`inet\` untuk IPv4 dan IPv6, \`ip\`, \`ip6\`) |
| Chain | Daftar rule; chain *base* terpasang pada hook |
| Rule | Kondisi dan aksi (\`accept\`, \`drop\`, \`reject\`, \`dnat\`, \`masquerade\`) |

Hook penting:

| Hook | Lalu lintas |
|---|---|
| \`input\` | Masuk ke server itu sendiri |
| \`output\` | Keluar dari server itu sendiri |
| \`forward\` | Diteruskan melewati server (routing) |
| \`prerouting\` | Sebelum keputusan routing (dipakai DNAT) |
| \`postrouting\` | Setelah routing (dipakai SNAT dan masquerade) |

Aturan dievaluasi berurutan dari atas. Paket yang cocok dengan rule \`accept\` atau \`drop\` langsung diputuskan; bila tidak ada yang cocok, berlaku **policy** chain.

Koneksi dilacak oleh **conntrack**: \`ct state established,related accept\` mengizinkan balasan dari koneksi yang sah, sehingga rule cukup dibuat untuk arah awal koneksi.

> [!WARNING]
> Kebijakan \`policy drop\` pada chain \`input\` tanpa rule SSH akan langsung memutus sesi SSH Anda. Selalu kerjakan dari konsol VM dan tambahkan rule SSH sebelum memuat aturan.

## Contoh Praktis

Server \`srv1\` (\`192.168.10.10/26\`) harus:

\`\`\`topology
title: Perlindungan Host Server dengan nftables
subtitle: Filtering paket masuk hanya mengizinkan port layanan yang dibutuhkan
node cli [pc] "Client / Penguji" @ 0,0
node fw [firewall] "nftables (srv1)" ip: 192.168.10.10/26 @ 1,0
node svc [linux] "Layanan Lokal" ip: SSH / DNS / Web @ 2,0
link cli -- fw "Input Traffic"
link fw -- svc "Permit / Drop"
note: Pastikan aturan yang mengizinkan sesi SSH aktif dipasang lebih dulu agar tidak terkunci dari server.
\`\`\`

- Menerima SSH (22) hanya dari subnet \`192.168.10.0/24\`.
- Menerima DNS (53 UDP dan TCP), HTTP (80), dan HTTPS (443) dari mana saja.
- Menerima ping.
- Menolak semua lalu lintas masuk lainnya.
- Meneruskan port \`8080\` ke web server internal \`192.168.20.10:80\` (skenario forwarding).

## Perintah dan Konfigurasi

### 1. Memasang dan mengaktifkan

\`\`\`bash
apt update
apt install -y nftables
systemctl enable --now nftables
nft --version
nft list ruleset
\`\`\`

### 2. Konfigurasi dasar

Edit \`/etc/nftables.conf\`:

\`\`\`text
#!/usr/sbin/nft -f

flush ruleset

table inet filter {
    chain input {
        type filter hook input priority 0; policy drop;

        iif lo accept
        ct state established,related accept
        ct state invalid drop

        ip protocol icmp accept
        ip6 nexthdr icmpv6 accept

        ip saddr 192.168.10.0/24 tcp dport 22 accept
        tcp dport { 80, 443 } accept
        udp dport 53 accept
        tcp dport 53 accept
    }

    chain forward {
        type filter hook forward priority 0; policy drop;
        ct state established,related accept
    }

    chain output {
        type filter hook output priority 0; policy accept;
    }
}
\`\`\`

Validasi sintaks sebelum diterapkan:

\`\`\`bash
nft -c -f /etc/nftables.conf
systemctl restart nftables
nft list ruleset
\`\`\`

> [!TIP]
> Opsi \`-c\` hanya memeriksa sintaks tanpa menerapkan aturan. Biasakan menjalankannya sebelum \`restart\`.

### 3. Port forwarding (DNAT)

Aktifkan IP forwarding terlebih dahulu:

\`\`\`bash
sysctl -w net.ipv4.ip_forward=1
echo "net.ipv4.ip_forward=1" > /etc/sysctl.d/99-forward.conf
sysctl --system
\`\`\`

Tambahkan table NAT ke \`/etc/nftables.conf\` (setelah table \`filter\`):

\`\`\`text
table ip nat {
    chain prerouting {
        type nat hook prerouting priority -100;
        tcp dport 8080 dnat to 192.168.20.10:80
    }
    chain postrouting {
        type nat hook postrouting priority 100;
        oifname "ens36" masquerade
    }
}
\`\`\`

Izinkan hasil DNAT melewati chain \`forward\` dengan menambah rule pada chain \`forward\` table \`filter\`:

\`\`\`text
        ip daddr 192.168.20.10 tcp dport 80 ct status dnat accept
\`\`\`

Ganti \`ens36\` dengan nama interface keluar sesuai \`ip -br link\`.

### 4. Perintah manajemen aturan

\`\`\`bash
nft list ruleset
nft list table inet filter
nft -a list chain inet filter input
nft add rule inet filter input tcp dport 8443 accept
nft delete rule inet filter input handle 12
nft flush chain inet filter input
\`\`\`

Perubahan lewat \`nft add\` bersifat sementara. Agar permanen, tulis ke \`/etc/nftables.conf\` atau simpan dengan:

\`\`\`bash
nft list ruleset > /etc/nftables.conf
\`\`\`

Tambahkan baris \`#!/usr/sbin/nft -f\` dan \`flush ruleset\` di awal file bila hilang.

### 5. Pengujian

Dari client:

\`\`\`bash
ping -c 2 192.168.10.10
ssh peserta@192.168.10.10
curl -I http://192.168.10.10
nc -zv 192.168.10.10 3306
dig @192.168.10.10 www.lks.local +short
\`\`\`

Dari server:

\`\`\`bash
ss -tulpn
nft list ruleset | grep -n counter
journalctl -k | grep -i nft
\`\`\`

Untuk melihat paket yang ditolak, tambahkan rule log sebelum drop:

\`\`\`text
        limit rate 5/minute log prefix "NFT-DROP: "
\`\`\`

## Output yang Diharapkan

\`\`\`text
$ nft list ruleset
table inet filter {
    chain input {
        type filter hook input priority filter; policy drop;
        iif "lo" accept
        ct state established,related accept
        ct state invalid drop
        ...
    }
}
\`\`\`

\`\`\`text
$ nc -zv 192.168.10.10 3306
nc: connect to 192.168.10.10 port 3306 (tcp) timed out: Operation now in progress
\`\`\`

Port 22, 53, 80, dan 443 terhubung; port lain (misalnya 3306) ditolak atau time-out. \`curl http://IP-gateway:8080\` mencapai web server \`192.168.20.10\` setelah DNAT berjalan.

## Kesalahan Umum

- **Policy drop tanpa rule SSH:** Sesi SSH langsung terputus.
- **Lupa \`ct state established,related accept\`:** Balasan koneksi ikut diblokir.
- **Lupa \`iif lo accept\`:** Layanan lokal yang saling terhubung lewat loopback gagal.
- **Mengaktifkan DNAT tanpa \`ip_forward\`:** Paket tidak diteruskan.
- **Chain \`forward\` tetap drop tanpa rule untuk hasil DNAT:** Port forwarding tidak bekerja.
- **Aturan tidak disimpan ke \`/etc/nftables.conf\`:** Hilang setelah reboot.
- **Nama interface masquerade salah:** NAT tidak berjalan.
- **Menggunakan \`iptables\` dan \`nft\` bersamaan:** Aturan bercampur dan sulit dilacak.

## Troubleshooting

Jika layanan tidak dapat diakses setelah firewall aktif:

1. Dari konsol VM, \`nft list ruleset\` dan periksa urutan rule serta policy.
2. Tambahkan counter dan rule log sementara untuk melihat paket yang ditolak.
3. \`ss -tulpn\` untuk memastikan layanan mendengarkan pada port yang benar.
4. Jika terkunci, dari konsol: \`nft flush ruleset\` untuk membuka sementara, perbaiki file, lalu \`systemctl restart nftables\`.
5. Untuk forwarding, cek \`sysctl net.ipv4.ip_forward\`, rute kembali, dan chain \`forward\`.
6. Pantau lalu lintas dengan \`tcpdump -ni ens33 port 8080\`.

## Latihan Praktik

1. Buat firewall dengan policy drop yang mengizinkan SSH dari subnet admin, DNS, HTTP, HTTPS, dan ICMP. Buktikan port lain tertutup.
2. Batasi SSH hanya dari satu IP client dan buktikan client lain ditolak.
3. Konfigurasikan DNAT agar port \`8080\` meneruskan ke server web internal dan masquerade untuk akses keluar.
4. Buat aturan permanen, reboot, dan buktikan aturan tetap aktif.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan table, chain, rule, dan hook pada nftables
- [ ] Saya dapat membuat firewall policy drop yang tetap mengizinkan layanan penting
- [ ] Saya dapat mengonfigurasi DNAT dan masquerade
- [ ] Saya dapat menyimpan aturan secara permanen dan menguji hasilnya
`,"../content/linux/https-ca-internal-openssl.md":`---
title: HTTPS dengan Certificate Authority Internal (OpenSSL)
month: 2027-02
order: 4
difficulty: Menengah
duration: 60 menit
prerequisites: Web server Nginx atau Apache dengan virtual host, DNS BIND9
summary: Membuat Certificate Authority internal, menerbitkan sertifikat server dengan SAN, mengaktifkan HTTPS di Nginx dan Apache, redirect HTTP ke HTTPS, serta memasang sertifikat CA di client agar tidak muncul error sertifikat.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan fungsi TLS, sertifikat, private key, dan Certificate Authority.
- Membuat CA internal dan menerbitkan sertifikat server dengan OpenSSL.
- Mengaktifkan HTTPS pada Nginx atau Apache dan memaksa redirect dari HTTP.
- Memasang sertifikat CA di client dan memverifikasi rantai sertifikat.

## Prasyarat

- Virtual host \`www.lks.local\` dan \`web.lks.local\` sudah berjalan di port 80.
- DNS internal sudah me-resolve kedua nama tersebut.

## Penjelasan Konsep

**HTTPS** adalah HTTP di atas **TLS** pada port **TCP 443**. TLS memberi enkripsi dan autentikasi server lewat **sertifikat digital**.

| Istilah | Fungsi |
|---|---|
| Private key | Kunci rahasia server, tidak boleh dibagikan |
| CSR | *Certificate Signing Request*, permintaan penerbitan sertifikat |
| Sertifikat | Kunci publik server yang ditandatangani CA |
| CA | Pihak tepercaya yang menandatangani sertifikat |
| SAN | *Subject Alternative Name*, daftar nama yang sah untuk sertifikat |

Browser menerima sertifikat jika (1) ditandatangani CA yang dipercaya, (2) nama yang diakses ada di **SAN**, dan (3) masa berlaku belum habis. Pada lab, CA buatan sendiri tidak dikenal browser, sehingga **sertifikat CA** harus dipasang sebagai tepercaya di client.

Alur kerja:

\`\`\`text
Buat CA (key + sertifikat CA)
   --> Buat key server + CSR
   --> CA menandatangani CSR --> sertifikat server
   --> Pasang di web server
   --> Pasang sertifikat CA di client
\`\`\`

> [!NOTE]
> Browser modern mengabaikan \`Common Name\` dan hanya memeriksa **SAN**. Selalu cantumkan SAN pada sertifikat server.

## Contoh Praktis

CA internal bernama \`LKS Root CA\` menerbitkan satu sertifikat untuk \`www.lks.local\` dan \`web.lks.local\`. Seluruh file ditempatkan di \`/etc/ssl/lks/\`. Akses HTTP harus otomatis dialihkan ke HTTPS.

\`\`\`topology
title: Skema HTTPS dengan CA Internal (OpenSSL)
subtitle: Root CA menandatangani sertifikat server dan diimpor sebagai tepercaya di client
node ca [server] "LKS Root CA" ip: /etc/ssl/lks/ @ 0,0
node srv [linux] "srv1 (HTTPS :443)" ip: www/web.lks.local @ 1,0
node cli [pc] "Client Browser" ip: Trust Root CA @ 2,0
link ca -. srv "Tanda Tangan Cert"
link cli -. ca "Impor Root CA"
link cli -- srv "HTTPS :443 (TLS)"
note: Koneksi HTTP pada port 80 dialihkan otomatis (redirect 301) menuju HTTPS port 443.
\`\`\`

## Perintah dan Konfigurasi

### 1. Menyiapkan direktori

\`\`\`bash
mkdir -p /etc/ssl/lks
cd /etc/ssl/lks
chmod 700 /etc/ssl/lks
\`\`\`

### 2. Membuat CA internal

\`\`\`bash
openssl genrsa -out ca.key 4096
openssl req -x509 -new -nodes -key ca.key -sha256 -days 1825 \\
  -subj "/C=ID/O=LKS/CN=LKS Root CA" -out ca.crt
\`\`\`

### 3. Membuat key dan CSR server

\`\`\`bash
openssl genrsa -out server.key 2048
openssl req -new -key server.key \\
  -subj "/C=ID/O=LKS/CN=www.lks.local" -out server.csr
\`\`\`

### 4. Menandatangani dengan SAN

Buat file \`san.ext\`:

\`\`\`text
authorityKeyIdentifier=keyid,issuer
basicConstraints=CA:FALSE
keyUsage=digitalSignature,keyEncipherment
extendedKeyUsage=serverAuth
subjectAltName=DNS:www.lks.local,DNS:web.lks.local,IP:192.168.10.10
\`\`\`

Tandatangani:

\`\`\`bash
openssl x509 -req -in server.csr -CA ca.crt -CAkey ca.key -CAcreateserial \\
  -out server.crt -days 365 -sha256 -extfile san.ext
chmod 600 server.key ca.key
openssl x509 -in server.crt -noout -text | grep -A1 "Alternative"
openssl verify -CAfile ca.crt server.crt
\`\`\`

> [!WARNING]
> Jaga \`ca.key\` dan \`server.key\`. Siapa pun yang memiliki \`ca.key\` dapat menerbitkan sertifikat palsu yang dipercaya semua client dengan CA Anda.

### 5. Opsi A: HTTPS di Nginx

Ubah \`/etc/nginx/sites-available/sekolah\`:

\`\`\`text
server {
    listen 80;
    server_name www.lks.local;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl;
    server_name www.lks.local;
    root /var/www/sekolah;
    index index.html;
    ssl_certificate     /etc/ssl/lks/server.crt;
    ssl_certificate_key /etc/ssl/lks/server.key;
    ssl_protocols TLSv1.2 TLSv1.3;
}
\`\`\`

Lakukan hal serupa untuk situs \`perpus\` dengan \`server_name web.lks.local\`. Terapkan:

\`\`\`bash
nginx -t
systemctl reload nginx
\`\`\`

### 6. Opsi B: HTTPS di Apache

\`\`\`bash
a2enmod ssl rewrite
\`\`\`

Buat \`/etc/apache2/sites-available/sekolah-ssl.conf\`:

\`\`\`text
<VirtualHost *:443>
    ServerName www.lks.local
    DocumentRoot /var/www/sekolah
    SSLEngine on
    SSLCertificateFile    /etc/ssl/lks/server.crt
    SSLCertificateKeyFile /etc/ssl/lks/server.key
    <Directory /var/www/sekolah>
        Require all granted
    </Directory>
</VirtualHost>
\`\`\`

Tambahkan redirect pada \`sekolah.conf\` (port 80):

\`\`\`text
Redirect permanent / https://www.lks.local/
\`\`\`

Aktifkan:

\`\`\`bash
a2ensite sekolah-ssl.conf
apache2ctl configtest
systemctl reload apache2
\`\`\`

### 7. Memasang sertifikat CA di client

Client Debian atau Ubuntu:

\`\`\`bash
cp ca.crt /usr/local/share/ca-certificates/lks-root-ca.crt
update-ca-certificates
\`\`\`

Client Windows: buka \`ca.crt\`, pilih **Install Certificate > Local Machine > Place all certificates in the following store > Trusted Root Certification Authorities**.

Salin \`ca.crt\` ke client dengan \`scp\` (hanya \`ca.crt\`, bukan key):

\`\`\`bash
scp /etc/ssl/lks/ca.crt peserta@192.168.10.20:/tmp/
\`\`\`

### 8. Pengujian

\`\`\`bash
curl -I http://www.lks.local
curl -sI https://www.lks.local
openssl s_client -connect www.lks.local:443 -servername www.lks.local </dev/null 2>/dev/null | openssl x509 -noout -subject -issuer -dates
ss -tlnp | grep :443
\`\`\`

## Output yang Diharapkan

\`\`\`text
$ curl -I http://www.lks.local
HTTP/1.1 301 Moved Permanently
Location: https://www.lks.local/

$ curl -sI https://www.lks.local
HTTP/1.1 200 OK
\`\`\`

\`\`\`text
$ openssl verify -CAfile ca.crt server.crt
server.crt: OK
\`\`\`

Tidak ada peringatan sertifikat pada \`curl\` setelah CA terpasang di client. Sebelum CA dipasang, \`curl\` melaporkan \`unable to get local issuer certificate\`.

## Kesalahan Umum

- **SAN tidak dicantumkan:** Browser menolak sertifikat walaupun CN benar.
- **Nama yang diakses tidak ada di SAN:** Muncul peringatan \`NET::ERR_CERT_COMMON_NAME_INVALID\`.
- **CA tidak dipasang di client:** Muncul peringatan sertifikat tidak tepercaya.
- **Salah path atau permission key:** Web server gagal start.
- **Lupa membuka port 443 di firewall:** Koneksi time-out.
- **Redirect loop:** Rule redirect juga aktif di blok port 443.
- **Sertifikat kedaluwarsa atau jam server salah:** Cek \`date\` dan \`-dates\` sertifikat.
- **Membagikan \`ca.key\` ke client:** Mengancam seluruh kepercayaan CA.

## Troubleshooting

Jika HTTPS gagal:

1. \`nginx -t\` atau \`apache2ctl configtest\` untuk kesalahan konfigurasi.
2. \`ss -tlnp | grep :443\` untuk memastikan layanan mendengarkan.
3. \`openssl verify -CAfile ca.crt server.crt\` untuk memeriksa rantai.
4. \`openssl x509 -in server.crt -noout -ext subjectAltName\` untuk memeriksa SAN.
5. \`curl -v https://www.lks.local\` untuk membaca detail kesalahan TLS.
6. Pastikan key cocok dengan sertifikat: bandingkan \`openssl x509 -noout -modulus -in server.crt | md5sum\` dengan \`openssl rsa -noout -modulus -in server.key | md5sum\`.

## Latihan Praktik

1. Buat CA internal dan terbitkan sertifikat dengan SAN \`www.lks.local\` dan \`web.lks.local\`.
2. Aktifkan HTTPS pada kedua virtual host dan paksa redirect dari HTTP.
3. Pasang CA di client dan buktikan \`curl https://www.lks.local\` berhasil tanpa opsi \`-k\`.
4. Terbitkan sertifikat baru dengan masa berlaku 30 hari untuk \`blog.lks.local\`, lalu pasang pada situs ketiga.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan peran CA, CSR, sertifikat, dan SAN
- [ ] Saya dapat membuat CA dan menandatangani sertifikat server dengan OpenSSL
- [ ] Saya dapat mengaktifkan HTTPS dan redirect di Nginx atau Apache
- [ ] Saya dapat memasang CA di client dan memverifikasi rantai sertifikat
`,"../content/linux/instalasi-dan-ip-statis-debian.md":"---\r\ntitle: Debian Server: Perintah Dasar, IP Statis, dan SSH\r\nmonth: 2026-12\r\norder: 4\r\ndifficulty: Pemula\r\nduration: 30 menit\r\nprerequisites: Virtual machine Debian Server sudah terpasang dan dapat login melalui console\r\nsummary: Mengenal perintah dasar Linux, mengatur hostname, mengonfigurasi alamat IP statis, dan mengaktifkan remote access SSH.\r\n---\r\n\r\n## Tujuan Belajar\r\n\r\nSetelah menyelesaikan sub bab ini, peserta mampu:\r\n\r\n- Menggunakan perintah navigasi dan inspeksi jaringan dasar di terminal Debian.\r\n- Mengatur hostname server secara permanen.\r\n- Mengonfigurasi IP statis pada file `/etc/network/interfaces` agar tidak berubah saat restart.\r\n- Menginstal dan memverifikasi layanan OpenSSH Server untuk administrasi jarak jauh.\r\n\r\n## Prasyarat\r\n\r\n- Debian Server (disarankan Debian 12) sudah terinstal di VirtualBox, VMware, atau Proxmox.\r\n- Memiliki akses login sebagai `root` atau user dengan hak `sudo` di layar konsol VM.\r\n- Mengetahui rencana alamat IP, subnet mask (prefix), dan default gateway dari topologi lab.\r\n\r\n## Penjelasan Konsep\r\n\r\nDalam lomba ITNSA, hampir seluruh konfigurasi server dilakukan lewat tampilan teks (**CLI / Command Line Interface**) tanpa desktop grafis. Server harus memiliki **alamat IP statis** (tetap) karena server menyediakan layanan bagi client. Jika IP server berubah-ubah seperti client DHCP, maka client dan router tidak akan tahu ke mana harus mengakses layanan tersebut.\r\n\r\nSelain itu, administrator jarang mengetik langsung di konsol virtual machine sepanjang lomba. Layanan **SSH (Secure Shell)** berjalan pada port TCP `22` dan memungkinkan kamu mengelola server Debian dari laptop/PC client dengan layar yang lebih nyaman, bisa copy-paste perintah, dan lebih cepat saat mengedit konfigurasi.\r\n\r\n## Contoh Praktis\r\n\r\nPada skenario lab dasar Desember:\r\n- Hostname server: `srv1`\r\n- Interface jaringan VM: `ens33` (dapat berbeda tergantung hypervisor, misalnya `enp0s3` di VirtualBox)\r\n- Alamat IP statis: `192.168.10.10/26` (subnet mask `255.255.255.192`)\r\n- Default gateway (IP router `R1`): `192.168.10.1`\r\n- User biasa untuk login SSH: `peserta`\r\n\r\n## Perintah dan Konfigurasi\r\n\r\n### 1. Perintah dasar navigasi & pengecekan\r\n\r\n| Perintah | Fungsi | Contoh penggunaan |\r\n|---|---|---|\r\n| `pwd` | Menampilkan direktori aktif saat ini | `pwd` |\r\n| `ls -la` | Menampilkan daftar file beserta hak akses dan file tersembunyi | `ls -la /etc/network` |\r\n| `cd` | Berpindah direktori | `cd /etc` |\r\n| `ip link` | Melihat daftar interface jaringan fisik/virtual | `ip link` |\r\n| `ip address` | Melihat alamat IP yang sedang aktif | `ip address show` |\r\n| `ip route` | Melihat tabel routing dan default gateway | `ip route` |\r\n\r\n### 2. Mengatur hostname secara permanen\r\n\r\nJalankan sebagai `root` agar nama host tampil di prompt dan mudah dikenali saat membuka banyak terminal sekaligus:\r\n\r\n```bash\r\nhostnamectl set-hostname srv1\r\nhostnamectl status\r\n```\r\n\r\n### 3. Mengatur IP statis pada Debian (`ifupdown`)\r\n\r\nCek nama interface terlebih dahulu dengan `ip link`. Pastikan bukan `lo` (loopback). Setelah itu buka `/etc/network/interfaces` menggunakan `nano /etc/network/interfaces`:\r\n\r\n```text\r\nsource /etc/network/interfaces.d/*\r\n\r\n# Interface loopback\r\nauto lo\r\niface lo inet loopback\r\n\r\n# Interface jaringan lab\r\nauto ens33\r\niface ens33 inet static\r\n    address 192.168.10.10/26\r\n    gateway 192.168.10.1\r\n```\r\n\r\n> [!WARNING]\r\n> Jangan menerapkan restart jaringan dari dalam sesi SSH ketika mengganti IP, karena koneksi SSH akan terputus sebelum selesai. Lakukan langkah ini dari konsol VM.\r\n\r\nTerapkan konfigurasi jaringan baru:\r\n\r\n```bash\r\nsystemctl restart networking\r\nip address show ens33\r\nip route\r\n```\r\n\r\n### 4. Instalasi dan aktivasi OpenSSH Server\r\n\r\nJika server terhubung ke repositori lokal atau internet, instal paket `openssh-server`:\r\n\r\n```bash\r\napt update\r\napt install -y openssh-server\r\nsystemctl enable --now ssh\r\nsystemctl status ssh --no-pager\r\n```\r\n\r\nUntuk keamanan dasar, buat user biasa agar tidak perlu login langsung menggunakan `root` lewat SSH:\r\n\r\n```bash\r\nadduser peserta\r\n```\r\n\r\nDari PC client atau router/host lain dalam satu jaringan, uji koneksi SSH:\r\n\r\n```bash\r\nssh peserta@192.168.10.10\r\n```\r\n\r\n## Output yang Diharapkan\r\n\r\nSetelah `ip address show ens33` dijalankan, pastikan baris `inet` menampilkan IP dan prefix yang benar serta status interface `UP`:\r\n\r\n```text\r\n2: ens33: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc fq_codel state UP group default qlen 1000\r\n    link/ether 00:0c:29:4a:1b:2c brd ff:ff:ff:ff:ff:ff\r\n    inet 192.168.10.10/26 brd 192.168.10.63 scope global ens33\r\n       valid_lft forever preferred_lft forever\r\n```\r\n\r\nDan keluaran `systemctl status ssh` harus menunjukkan `active (running)`.\r\n\r\n## Kesalahan Umum\r\n\r\n- **Salah nama interface:** Menulis `eth0` di `/etc/network/interfaces` padahal di Debian 12 namanya `ens33` atau `enp0s3`. Akibatnya `systemctl restart networking` gagal.\r\n- **Lupa baris `auto ens33`:** Interface tidak otomatis aktif setelah server di-reboot.\r\n- **Salah prefix atau broadcast:** Menulis `/24` padahal topologi memakai `/26`, menyebabkan komunikasi ke perangkat di luar rentang tertentu bermasalah.\r\n- **Login SSH memakai `root` ditolak:** Secara default di Debian modern, `PermitRootLogin` bernilai `prohibit-password`, sehingga login password sebagai `root` ditolak. Gunakan user biasa lalu jalankan `su -` atau `sudo`.\r\n\r\n## Troubleshooting\r\n\r\nJika IP belum muncul atau SSH gagal terhubung:\r\n\r\n1. Jalankan `systemctl status networking --no-pager` dan `journalctl -xeu networking` untuk melihat baris mana yang salah ketik pada `/etc/network/interfaces`.\r\n2. Cek apakah kabel/adapter VM terhubung ke segmen bridge atau host-only yang sama dengan client.\r\n3. Jalankan `ss -tulpn | grep :22` untuk memastikan daemon SSH benar-benar mendengarkan port `22`.\r\n4. Uji ping ke diri sendiri (`ping -c 3 192.168.10.10`), lalu ke gateway (`ping -c 3 192.168.10.1`).\r\n\r\n## Latihan Praktik\r\n\r\n1. Ubah hostname Debian menjadi `srv-lks01` dan pastikan prompt terminal berubah setelah login ulang.\r\n2. Buat user baru bernama `adminlab` menggunakan `adduser adminlab`.\r\n3. Login melalui SSH dari host/PC lain menggunakan `adminlab`, lalu cek riwayat login SSH dengan perintah `journalctl -u ssh -n 20`.\r\n\r\n## Checklist Pengetahuan\r\n\r\n- [ ] Saya mengetahui cara mengecek nama interface aktif dengan `ip link`\r\n- [ ] Saya dapat mengonfigurasi `/etc/network/interfaces` untuk IP statis secara benar\r\n- [ ] Saya memahami mengapa login SSH sebaiknya memakai user non-root\r\n- [ ] Saya mampu mengecek status dan log error layanan `networking` dan `ssh`\r\n","../content/linux/instalasi-debian-server.md":`---\r
title: Instalasi Debian Server di Virtual Machine\r
month: 2026-12\r
order: 3\r
difficulty: Pemula\r
duration: 45 menit\r
prerequisites: VMware Workstation atau hypervisor lain sudah terpasang dan file ISO Debian 12 tersedia\r
summary: Memasang Debian 12 sebagai server tanpa desktop grafis, membuat akun administrator, mengatur partisi dasar, dan memverifikasi instalasi awal.\r
---\r
\r
## Tujuan Belajar\r
\r
Setelah mempelajari sub bab ini, peserta mampu:\r
\r
- Menyiapkan VM dan media instalasi Debian Server.\r
- Menyelesaikan instalasi Debian 12 dengan partisi dasar dan akun pengguna.\r
- Memilih komponen server yang diperlukan tanpa memasang desktop grafis.\r
- Memastikan sistem dapat boot dan siap dikonfigurasi untuk materi berikutnya.\r
\r
## Prasyarat\r
\r
- VMware Workstation atau hypervisor sejenis sudah terpasang.\r
- VM memiliki minimal 1 vCPU, RAM 1 GB, disk virtual 20 GB, dan satu adapter jaringan.\r
- ISO Debian 12 tersedia. Gunakan ISO DVD-1 bila lab tidak memiliki internet; ISO netinst memerlukan koneksi jaringan saat instalasi.\r
\r
## Penjelasan Konsep\r
\r
Debian Server dapat dipasang tanpa desktop grafis agar sumber daya VM digunakan untuk layanan jaringan. Untuk lab, instalasi dilakukan ke disk virtual kosong. Opsi partisi otomatis cukup untuk server awal; partisi dan storage khusus akan dibahas pada materi terpisah.\r
\r
Installer meminta konfigurasi identitas sistem, akun, zona waktu, partisi, repositori paket, komponen perangkat lunak, dan bootloader. Pilihan seperti nama host, akun administrator, serta adapter jaringan akan digunakan kembali saat mengatur IP statis dan SSH.\r
\r
> [!WARNING]\r
> Opsi partisi otomatis akan menghapus data pada disk yang dipilih. Gunakan disk virtual kosong dan pastikan disk target benar sebelum menyetujui perubahan partisi.\r
\r
## Contoh Praktis\r
\r
Siapkan VM \`srv1\` untuk lab ITNSA dengan Debian 12, hostname \`srv1\`, akun pengguna \`peserta\`, disk virtual 20 GB, dan akses SSH. Untuk instalasi awal, gunakan DHCP dari jaringan NAT atau repositori yang tersedia; IP statis akan dikonfigurasi pada sub bab berikutnya.\r
\r
## Perintah dan Konfigurasi\r
\r
### 1. Menyiapkan VM dan ISO\r
\r
1. Buat VM Linux 64-bit dengan 1 vCPU, RAM minimal 1 GB, dan disk virtual baru berukuran 20 GB.\r
2. Hubungkan CD/DVD virtual ke ISO Debian 12.\r
3. Hubungkan adapter jaringan ke NAT jika instalasi memerlukan repositori internet, atau siapkan media DVD-1 untuk lab offline.\r
4. Nyalakan VM dan pilih **Graphical install** pada menu boot Debian.\r
\r
### 2. Mengatur bahasa, lokasi, dan jaringan\r
\r
1. Pilih bahasa, lokasi, dan layout keyboard yang digunakan.\r
2. Masukkan hostname, misalnya \`srv1\`. Domain boleh dikosongkan untuk lab mandiri.\r
3. Jika installer meminta konfigurasi jaringan dan DHCP tersedia, gunakan konfigurasi otomatis. Jika tidak, lanjutkan instalasi tanpa jaringan dan siapkan repositori lokal/media instalasi.\r
\r
### 3. Membuat akun\r
\r
1. Atur kata sandi \`root\` khusus untuk VM lab dan jangan gunakan kata sandi akun lain.\r
2. Buat pengguna biasa, misalnya \`peserta\`, beserta kata sandinya.\r
3. Pilih zona waktu yang sesuai, misalnya \`WIB\` untuk wilayah Indonesia bagian barat.\r
\r
### 4. Membuat partisi sistem\r
\r
1. Pilih **Guided - use entire disk** untuk disk virtual yang kosong.\r
2. Pilih disk virtual VM yang telah disiapkan, bukan disk fisik host.\r
3. Untuk server awal, pilih skema semua file dalam satu partisi.\r
4. Tinjau ringkasan partisi, lalu setujui penulisan perubahan ke disk.\r
\r
### 5. Memilih mirror dan perangkat lunak\r
\r
1. Pilih mirror Debian yang tersedia. Lewati mirror jaringan jika memakai media offline tanpa konektivitas.\r
2. Pada pemilihan perangkat lunak, hilangkan pilihan desktop environment.\r
3. Pilih **SSH server** dan **standard system utilities** agar VM siap dikelola tanpa antarmuka grafis.\r
\r
### 6. Memasang bootloader dan menyelesaikan instalasi\r
\r
1. Setujui pemasangan GRUB saat installer menawarkannya.\r
2. Pilih disk virtual utama sebagai lokasi bootloader.\r
3. Setelah instalasi selesai, keluarkan ISO dari CD/DVD virtual dan reboot VM.\r
4. Login melalui konsol menggunakan akun yang dibuat saat instalasi.\r
\r
### 7. Memverifikasi sistem\r
\r
Jalankan perintah berikut setelah login:\r
\r
\`\`\`bash\r
cat /etc/debian_version\r
hostnamectl\r
ip link\r
systemctl status ssh --no-pager\r
\`\`\`\r
\r
Jika SSH server tidak dipilih saat instalasi, paket dapat dipasang setelah repositori tersedia:\r
\r
\`\`\`bash\r
apt update\r
apt install openssh-server\r
systemctl enable --now ssh\r
\`\`\`\r
\r
Jalankan perintah instalasi paket sebagai \`root\` atau melalui \`sudo\` yang sudah dikonfigurasi.\r
\r
## Output yang Diharapkan\r
\r
- VM berhasil boot ke prompt login Debian tanpa masuk ke desktop grafis.\r
- Versi Debian menunjukkan seri \`12\`.\r
- Hostname menampilkan \`srv1\` dan interface jaringan virtual terlihat.\r
- Layanan SSH berstatus \`active (running)\` jika SSH server dipilih atau berhasil dipasang.\r
\r
## Kesalahan Umum\r
\r
- **Installer tidak menemukan disk:** Pastikan VM sudah memiliki disk virtual dan controller disk yang didukung.\r
- **Instalasi netinst berhenti saat mengambil paket:** Periksa koneksi adapter NAT atau gunakan ISO DVD-1/media offline.\r
- **VM kembali ke installer setelah reboot:** Lepaskan ISO dari CD/DVD virtual atau ubah urutan boot.\r
- **VM boot ke desktop grafis:** Kembali ke pemilihan perangkat lunak dan pastikan desktop environment tidak dipilih.\r
- **Disk yang salah dipilih:** Batalkan sebelum menyetujui penulisan partisi; installer akan menghapus isi disk target.\r
\r
## Troubleshooting\r
\r
Jika sistem gagal boot setelah instalasi:\r
\r
1. Pastikan ISO sudah dilepas dan disk virtual menjadi perangkat boot pertama.\r
2. Buka pengaturan VM dan pastikan disk virtual masih terhubung.\r
3. Jika GRUB tidak muncul, boot kembali dari ISO Debian dan periksa opsi pemulihan bootloader.\r
4. Jika instalasi paket gagal, periksa koneksi jaringan atau gunakan media instalasi yang menyediakan paket yang dibutuhkan.\r
5. Catat pesan error yang tampil sebelum mengulang instalasi agar penyebabnya dapat diperiksa.\r
\r
## Latihan Praktik\r
\r
1. Buat VM Debian 12 bernama \`srv1\` dengan disk virtual kosong.\r
2. Pasang sistem tanpa desktop environment, buat akun \`peserta\`, dan pilih SSH server.\r
3. Reboot tanpa ISO, lalu verifikasi versi Debian, hostname, interface, dan status SSH.\r
4. Dokumentasikan spesifikasi VM serta pilihan partisi dan perangkat lunak yang digunakan.\r
\r
## Checklist Pengetahuan\r
\r
- [ ] Saya dapat menyiapkan VM dan menghubungkan ISO Debian.\r
- [ ] Saya dapat membedakan kebutuhan instalasi netinst dan DVD-1.\r
- [ ] Saya dapat memasang Debian Server tanpa desktop environment.\r
- [ ] Saya dapat memverifikasi hasil boot, hostname, interface jaringan, dan layanan SSH.\r
`,"../content/linux/integrasi-hybrid-linux-dan-windows-server.md":`---
title: Integrasi Hybrid Linux dan Windows Server (Client Server Provinsi)
month: 2027-07
order: 2
difficulty: Lanjutan
duration: 45 menit
prerequisites: Windows Server AD DS/DNS/DHCP/GPO dan layanan inti Debian Linux
summary: Menyatukan lingkungan Windows Server dan Debian Linux dalam satu topologi Provinsi melalui DNS Conditional Forwarder, reverse proxy, dan audit konektivitas lintas OS.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Merancang pembagian peran yang rapi antara **Windows Server** dan **Debian Linux** dalam satu skenario Provinsi.
- Mengonfigurasi **DNS Conditional Forwarder** agar client di domain Windows dapat me-resolve zona BIND9 Linux (dan sebaliknya).
- Mengintegrasikan layanan web/reverse proxy Linux dengan identitas dan layanan internal Windows Server.
- Melakukan audit end-to-end lintas sistem operasi secara terstruktur.

## Prasyarat

- \`WIN-DC01\` (\`10.10.10.10/24\`) mengelola domain \`provinsi.local\`.
- \`SRV-LINUX\` (\`10.10.10.20/24\`) mengelola layanan web/mail/DNS zona \`app.local\` melalui BIND9.

## Penjelasan Konsep

Pada lomba LKS ITNSA tingkat Provinsi, kedua sistem operasi hampir selalu berjalan **berdampingan** dalam satu jaringan:

- **Windows Server** kuat di manajemen identitas terpusat (**AD DS, GPO, Kerberos, SMB berbasis grup domain**).
- **Debian Linux** kuat di layanan jaringan terbuka & efisiensi (**BIND9, Nginx/HAProxy reverse proxy, OpenSSL, Mail Server, OpenVPN, firewall nftables**).

Kunci agar keduanya bekerja mulus tanpa bentrok adalah **DNS Conditional Forwarder**:
- Windows DNS menangani \`*.provinsi.local\`, dan meneruskan kueri \`*.app.local\` ke BIND9 Linux (\`10.10.10.20\`).
- BIND9 Linux menangani \`*.app.local\`, dan meneruskan kueri \`*.provinsi.local\` ke Windows DNS (\`10.10.10.10\`).

## Contoh Praktis

Client domain Windows (\`WIN-CLI01\`) tetap menggunakan \`WIN-DC01\` sebagai DNS utama, namun dapat langsung membuka \`https://portal.app.local\` yang disajikan oleh server Debian Linux.

\`\`\`topology
title: Integrasi Hybrid Windows Server + Debian Linux
subtitle: DNS Conditional Forwarder menyatukan zona provinsi.local dan app.local
zone "Windows Domain (provinsi.local)" 0,1 0,1
zone "Linux Services (app.local)" 2,1 2,1
node r1 [router] "GW-Core" ip: 10.10.10.1/24 @ 1,0
node ws [winserver] "WIN-DC01" ip: 10.10.10.10 (AD/DNS) @ 0,1
node lin [linux] "SRV-LINUX" ip: 10.10.10.20 (BIND/Web) @ 2,1
node cli [pc] "WIN-CLI01" ip: DNS → 10.10.10.10 @ 1,2
link r1 -- ws "VLAN Server"
link r1 -- lin "VLAN Server"
link ws -. lin "DNS Forwarder :53"
link cli -- ws "AD / DNS"
link cli -- lin "HTTPS :443"
note: Jangan arahkan DNS client Windows langsung ke server Linux agar autentikasi Active Directory tetap berjalan normal.
\`\`\`

## Perintah dan Konfigurasi

1. **Di Windows Server (\`WIN-DC01\`):** tambahkan *Conditional Forwarder* untuk \`app.local\` menuju server Linux \`10.10.10.20\`:

\`\`\`powershell
Add-DnsServerConditionalForwarderZone -Name "app.local" -MasterServers 10.10.10.20 -ReplicationScope "Forest"
\`\`\`

2. **Di Debian Linux (\`SRV-LINUX\`):** tambahkan zona \`type forward\` untuk \`provinsi.local\` di \`/etc/bind/named.conf.local\`:

\`\`\`text
zone "provinsi.local" {
    type forward;
    forward only;
    forwarders { 10.10.10.10; };
};
\`\`\`

Validasi dan reload BIND9:

\`\`\`bash
sudo named-checkconf
sudo systemctl reload bind9
\`\`\`

3. **Pengujian silang DNS dari kedua sisi:**

\`\`\`powershell
# Dari Windows Server atau WIN-CLI01
Resolve-DnsName portal.app.local
\`\`\`

\`\`\`bash
# Dari Debian Linux (SRV-LINUX)
dig WIN-DC01.provinsi.local @127.0.0.1 +short
\`\`\`

## Output yang Diharapkan

\`\`\`text
# Dari WIN-CLI01
Resolve-DnsName portal.app.local
Name                        Type   TTL   Section    IPAddress
----                        ----   ---   -------    ---------
portal.app.local            A      3600  Answer     10.10.10.20

# Dari SRV-LINUX
10.10.10.10
\`\`\`

> [!IMPORTANT]
> Pastikan **firewall host di kedua server** (\`Windows Defender Firewall\` dan \`nftables\`) mengizinkan kueri DNS **UDP & TCP port \`53\`** di antara \`10.10.10.10\` dan \`10.10.10.20\`.

## Kesalahan Umum

- **Memasukkan DNS Linux ke daftar DNS utama client Windows:** Menyebabkan kegagalan *domain login* atau *GPO refresh* jika BIND9 belum meneruskan record SRV AD DS.
- **Lupa mematikan \`dnssec-validation\` saat forwarding zona internal:** BIND9 bisa menolak jawaban zona lokal Windows (\`SERVFAIL\`). Untuk lab internal tertutup, gunakan \`dnssec-validation no;\` bila diperlukan.
- **Waktu sistem (clock skew) tidak sinkron:** Selalu samakan zona waktu dan NTP antara router, Windows Server, dan Debian Linux.

## Troubleshooting

1. Uji apakah port \`53\` terbuka dari Windows ke Linux: \`Test-NetConnection 10.10.10.20 -Port 53\`.
2. Cek log BIND9 saat kueri \`provinsi.local\` gagal: \`sudo journalctl -u bind9 -n 30 --no-pager\`.
3. Periksa daftar conditional forwarder di Windows: \`Get-DnsServerZone | Where-Object ZoneType -eq "Forwarder"\`.

## Latihan Praktik

1. Gabungkan hasil materi Windows Server (\`WIN-DC01\`) dengan server Linux (\`SRV-LINUX\`) menggunakan Conditional Forwarder dua arah.
2. Dari \`WIN-CLI01\`, uji resolusi nama domain \`WIN-DC01.provinsi.local\` sekaligus \`portal.app.local\`.
3. Pastikan akses \`https://portal.app.local\` dan \`\\\\WIN-DC01\\DokumenStaff\` keduanya bekerja lancar dari satu sesi user domain.

## Checklist Pengetahuan

- [ ] Saya memahami pembagian peran ideal antara Windows Server dan Debian Linux
- [ ] Saya dapat mengonfigurasi Conditional Forwarder dua arah antara Windows DNS dan BIND9
- [ ] Saya memahami alasan DNS utama client domain harus tetap mengarah ke Domain Controller
- [ ] Saya sudah menguji resolusi nama dan akses layanan lintas OS
`,"../content/linux/integrasi-layanan-dan-otomasi-bash.md":`---
title: Integrasi Layanan Server dan Otomasi dengan Bash
month: 2027-04
order: 1
difficulty: Lanjutan
duration: 90 menit
prerequisites: DNS BIND9, DHCP, Web Server HTTPS, nftables, Samba, cron, dan Bash scripting
summary: Strategi mengerjakan soal integrasi server dari dokumen requirement (membaca, merencanakan, urutan kerja, verifikasi bertahap), otomasi konfigurasi berulang dengan skrip Bash yang idempoten, skrip health check, dan pengenalan Ansible sebagai pengayaan.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Membaca dokumen requirement lalu mengubahnya menjadi tabel rencana dan daftar tugas yang berurutan.
- Menentukan urutan pengerjaan layanan berdasarkan ketergantungan antar layanan.
- Menulis skrip Bash yang aman dijalankan berulang (idempoten) untuk konfigurasi berulang.
- Membuat skrip health check untuk memverifikasi seluruh layanan dalam satu kali jalan.
- Menjelaskan konsep dasar Ansible sebagai alternatif otomasi.

## Prasyarat

- Seluruh materi Linux Desember sampai Maret, terutama DNS, DHCP, Web HTTPS, nftables, Samba, dan backup.
- Kemampuan Bash dasar: variabel, kondisi, perulangan, dan fungsi.

## Penjelasan Konsep

Pada soal integrasi, nilai tidak hanya ditentukan oleh kemampuan mengonfigurasi satu layanan, tetapi oleh kemampuan **mengerjakan banyak layanan secara berurutan dan terverifikasi dalam waktu terbatas**.

### Membaca dokumen requirement

Sebelum mengetik perintah apa pun, ekstrak informasi ke dalam tabel:

| Yang dicatat | Contoh |
|---|---|
| Hostname dan peran | \`srv1\` sebagai DNS, Web, dan File server |
| Alamat IP dan jaringan | \`192.168.30.10/24\`, gateway \`192.168.30.1\` |
| Nama domain dan record | \`lks.local\`, \`www\`, \`intranet\` |
| Layanan dan porta | DNS 53, HTTPS 443, Samba 445 |
| Akun dan grup | \`admin\`, \`guru1\`, \`siswa1\` |
| Kebijakan keamanan | SSH hanya kunci, firewall default drop |
| Syarat verifikasi | Hasil yang akan dinilai juri |

Tandai setiap kalimat yang mengandung kata kerja seperti *harus*, *hanya*, *tidak boleh*, atau *otomatis*. Kalimat itu hampir selalu menjadi butir penilaian.

### Urutan kerja berdasarkan ketergantungan

| Tahap | Pekerjaan | Alasan |
|---|---|---|
| 1 | Hostname, IP statis, \`/etc/hosts\`, SSH | Fondasi; tanpa jaringan layanan lain tak dapat diuji |
| 2 | Akun, grup, direktori, permission | Dibutuhkan Samba, web, dan backup |
| 3 | DNS | Layanan lain memakai nama |
| 4 | DHCP | Client memakai DNS dan gateway dari DHCP |
| 5 | Web dan sertifikat HTTPS | Bergantung pada nama dari DNS |
| 6 | Samba | Bergantung pada akun dan direktori |
| 7 | Backup dan cron | Mencakup hasil semua tahap sebelumnya |
| 8 | **Firewall** | Dikerjakan **terakhir** agar tidak menyulitkan pengujian |
| 9 | Hardening SSH | Setelah akses kunci terbukti berfungsi |
| 10 | Reboot dan verifikasi akhir | Memastikan semuanya permanen |

> [!WARNING]
> Firewall dan hardening SSH ditempatkan paling akhir karena kesalahan pada keduanya dapat mengunci Anda. Sebelum mengerjakan keduanya, ambil snapshot VM.

Prinsip kerja:

- Verifikasi **setiap layanan segera setelah selesai**, jangan menunda sampai akhir.
- Simpan salinan berkas konfigurasi sebelum mengubahnya (\`cp berkas berkas.bak\`).
- Catat hal yang belum selesai dan kembali setelah bagian lain aman.

### Skrip yang idempoten

Skrip **idempoten** menghasilkan kondisi akhir yang sama walaupun dijalankan berkali-kali. Contohnya: \`mkdir -p\` tidak gagal bila direktori sudah ada, sedangkan \`mkdir\` biasa gagal. Skrip idempoten aman dipakai ulang setelah terjadi kesalahan di tengah jalan.

## Contoh Praktis

Soal meminta tiga server dengan struktur yang sama: akun, direktori share, dan paket yang sama. Daripada mengetik ulang, dibuat satu skrip persiapan yang dijalankan di tiap server. Setelah semua layanan selesai, satu skrip health check menampilkan status \`OK\` atau \`GAGAL\` untuk setiap kriteria sehingga peserta dapat memeriksa pekerjaannya dalam hitungan detik.

\`\`\`topology
title: Otomasi Konfigurasi & Health Check Multi-Server
subtitle: Satu skrip Bash diterapkan ke beberapa server untuk menjaga konsistensi hasil
node admin [pc] "Admin / Skrip" ip: setup.sh + check.sh @ 1,0
node s1 [linux] "Server-1" ip: Target 1 @ 0,1
node s2 [linux] "Server-2" ip: Target 2 @ 1,1
node s3 [linux] "Server-3" ip: Target 3 @ 2,1
link admin -. s1 "Deploy & Check"
link admin -. s2 "Deploy & Check"
link admin -. s3 "Deploy & Check"
note: Skrip health check mempermudah audit akhir seluruh layanan dalam hitungan detik.
\`\`\`

## Perintah dan Konfigurasi

### 1. Kerangka skrip persiapan idempoten

Buat \`/usr/local/bin/persiapan-server.sh\`:

\`\`\`bash
#!/bin/bash
set -euo pipefail

PAKET=(bind9 dnsutils apache2 samba rsync nftables)
GRUP=(guru siswa)
USER_GURU="guru1"
USER_SISWA="siswa1"
DIREKTORI=(/srv/samba/publik /srv/samba/guru /srv/samba/siswa /backup)

info() { echo "[INFO] $*"; }

if [ "$(id -u)" -ne 0 ]; then
    echo "Jalankan sebagai root." >&2
    exit 1
fi

info "Memasang paket"
apt-get update -qq
DEBIAN_FRONTEND=noninteractive apt-get install -y -qq "\${PAKET[@]}"

info "Membuat grup"
for g in "\${GRUP[@]}"; do
    getent group "$g" > /dev/null || groupadd "$g"
done

info "Membuat user"
id "$USER_GURU" &> /dev/null || useradd -m -s /usr/sbin/nologin -G guru "$USER_GURU"
id "$USER_SISWA" &> /dev/null || useradd -m -s /usr/sbin/nologin -G siswa "$USER_SISWA"

info "Membuat direktori"
for d in "\${DIREKTORI[@]}"; do
    mkdir -p "$d"
done
chown root:guru /srv/samba/guru
chown root:siswa /srv/samba/siswa
chmod 2770 /srv/samba/guru /srv/samba/siswa
chmod 755 /srv/samba/publik

info "Selesai"
\`\`\`

Perhatikan pola yang dipakai:

- \`getent group ... || groupadd\` hanya membuat grup bila belum ada.
- \`id ... || useradd\` hanya membuat user bila belum ada.
- \`set -euo pipefail\` menghentikan skrip saat terjadi kesalahan, variabel kosong, atau kegagalan dalam pipa.

Jalankan:

\`\`\`bash
chmod 750 /usr/local/bin/persiapan-server.sh
/usr/local/bin/persiapan-server.sh
/usr/local/bin/persiapan-server.sh
\`\`\`

Jalankan **dua kali**. Eksekusi kedua tidak boleh gagal.

> [!NOTE]
> Password Samba tidak ditulis di dalam skrip. Atur secara manual dengan \`smbpasswd -a\`, agar password tidak tersimpan dalam berkas.

### 2. Menyalin konfigurasi dengan cadangan otomatis

\`\`\`bash
terapkan_konfigurasi() {
    local sumber="$1" tujuan="$2"
    if [ -f "$tujuan" ] && ! cmp -s "$sumber" "$tujuan"; then
        cp -a "$tujuan" "\${tujuan}.bak-$(date +%Y%m%d%H%M%S)"
    fi
    install -m 644 "$sumber" "$tujuan"
}
\`\`\`

Fungsi ini membuat cadangan bertanggal hanya jika isi berkas berubah.

### 3. Skrip health check

Buat \`/usr/local/bin/cek-layanan.sh\`:

\`\`\`bash
#!/bin/bash
LULUS=0
GAGAL=0

cek() {
    local deskripsi="$1"; shift
    if "$@" &> /dev/null; then
        echo "[OK]    $deskripsi"
        LULUS=$((LULUS + 1))
    else
        echo "[GAGAL] $deskripsi"
        GAGAL=$((GAGAL + 1))
    fi
}

cek "Layanan named aktif"       systemctl is-active --quiet named
cek "Layanan apache2 aktif"     systemctl is-active --quiet apache2
cek "Layanan smbd aktif"        systemctl is-active --quiet smbd
cek "Layanan nftables aktif"    systemctl is-active --quiet nftables
cek "Layanan ssh aktif"         systemctl is-active --quiet ssh

cek "DNS www.lks.local"         bash -c "dig @127.0.0.1 www.lks.local +short | grep -q '192.168.30.10'"
cek "DNS balik 192.168.30.10"   bash -c "dig @127.0.0.1 -x 192.168.30.10 +short | grep -q 'lks.local'"
cek "HTTPS www.lks.local"      curl -sk -o /dev/null --resolve www.lks.local:443:127.0.0.1 https://www.lks.local
cek "Daftar share Samba"       bash -c "smbclient -L //127.0.0.1 -N | grep -q 'publik'"
cek "Backup hari ini ada"      bash -c "ls /backup/*$(date +%F)* "
cek "Entri cron backup ada"    bash -c "crontab -l | grep -q backup"
cek "Root SSH ditolak"         bash -c "sshd -T | grep -q 'permitrootlogin no'"

echo "-----------------------------"
echo "Lulus: \${LULUS}  Gagal: \${GAGAL}"
[ "$GAGAL" -eq 0 ]
\`\`\`

Fungsi \`cek\` menjalankan perintah apa pun dan hanya menilai status keluarannya. Dengan pola ini daftar pemeriksaan mudah ditambah sesuai butir penilaian soal.

> [!TIP]
> Salin butir kriteria dari dokumen requirement menjadi daftar \`cek\` pada skrip. Dengan begitu skrip ini sekaligus menjadi checklist penilaian mandiri.

### 4. Pengayaan: Ansible

Ansible mengonfigurasi server melalui SSH tanpa agen. Konfigurasi ditulis dalam berkas YAML (*playbook*) yang bersifat deklaratif dan idempoten.

\`\`\`bash
apt install -y ansible
\`\`\`

Berkas \`inventory.ini\`:

\`\`\`text
[server]
srv1 ansible_host=192.168.30.10 ansible_user=admin
\`\`\`

Berkas \`persiapan.yml\`:

\`\`\`text
- hosts: server
  become: true
  tasks:
    - name: Pasang paket
      ansible.builtin.apt:
        name: [apache2, rsync]
        state: present
        update_cache: true

    - name: Pastikan grup guru ada
      ansible.builtin.group:
        name: guru
        state: present

    - name: Pastikan apache2 aktif
      ansible.builtin.service:
        name: apache2
        state: started
        enabled: true
\`\`\`

Uji dan jalankan:

\`\`\`bash
ansible -i inventory.ini server -m ping
ansible-playbook -i inventory.ini persiapan.yml --check
ansible-playbook -i inventory.ini persiapan.yml
\`\`\`

Opsi \`--check\` mensimulasikan perubahan tanpa menerapkannya. Pada lomba, Bash tetap pilihan utama karena tidak membutuhkan perangkat lunak tambahan.

## Output yang Diharapkan

\`\`\`text
$ /usr/local/bin/cek-layanan.sh
[OK]    Layanan named aktif
[OK]    Layanan apache2 aktif
[OK]    Layanan smbd aktif
[OK]    Layanan nftables aktif
[OK]    Layanan ssh aktif
[OK]    DNS www.lks.local
[OK]    DNS balik 192.168.30.10
[OK]    HTTPS www.lks.local
[OK]    Daftar share Samba
[OK]    Backup hari ini ada
[OK]    Entri cron backup ada
[OK]    Root SSH ditolak
-----------------------------
Lulus: 12  Gagal: 0
\`\`\`

Baris \`[GAGAL]\` menunjukkan layanan atau butir yang harus diperiksa kembali, dan skrip berakhir dengan status tidak nol.

## Kesalahan Umum

- **Langsung mengonfigurasi tanpa membaca seluruh dokumen:** Butir penting terlewat dan harus mengulang.
- **Mengerjakan firewall di awal:** Pengujian layanan lain terhambat dan risiko terkunci tinggi.
- **Tidak memverifikasi tiap layanan:** Kesalahan awal baru terlihat setelah banyak layanan menumpuk.
- **Skrip tidak idempoten:** Gagal saat dijalankan ulang karena user atau direktori sudah ada.
- **Menaruh password di skrip:** Berisiko bocor dan sering melanggar kebijakan soal.
- **Lupa \`chmod +x\` atau jalur absolut pada cron:** Skrip tidak berjalan saat dijadwalkan.
- **Tidak melakukan reboot untuk uji akhir:** Konfigurasi sementara hilang saat penilaian.
- **Skrip health check tidak mencerminkan butir soal:** Merasa lulus padahal ada butir yang belum dipenuhi.

## Troubleshooting

Jika skrip gagal atau layanan tidak berjalan:

1. Jalankan skrip dengan \`bash -x skrip.sh\` untuk melihat baris yang gagal.
2. Periksa status dengan \`systemctl status <layanan>\` dan \`journalctl -u <layanan> --no-pager | tail -30\`.
3. Validasi konfigurasi sebelum memuat ulang: \`named-checkconf\`, \`named-checkzone\`, \`apachectl configtest\`, \`testparm\`, \`nft -c -f\`, \`sshd -t\`.
4. Bandingkan dengan cadangan \`.bak\` untuk melihat perubahan terakhir.
5. Bila tidak ketemu dalam batas waktu yang Anda tentukan sendiri, tandai butir tersebut dan lanjutkan ke bagian lain.

## Latihan Praktik

1. Ubah dokumen requirement singkat menjadi tabel rencana, daftar tugas berurutan, dan daftar butir verifikasi.
2. Tulis skrip persiapan idempoten untuk akun, grup, direktori, dan paket, lalu jalankan dua kali tanpa kesalahan.
3. Tulis skrip health check yang mencakup seluruh layanan pada soal Lab 06 dan Lab 08.
4. Sengaja matikan satu layanan atau ubah satu konfigurasi, lalu buktikan skrip health check menangkapnya.
5. Buat playbook Ansible sederhana untuk memasang paket dan memastikan satu layanan aktif.

## Checklist Pengetahuan

- [ ] Saya dapat mengubah dokumen requirement menjadi tabel rencana dan urutan kerja
- [ ] Saya dapat menjelaskan alasan firewall dan hardening SSH dikerjakan terakhir
- [ ] Saya dapat menulis skrip persiapan yang idempoten
- [ ] Saya dapat membuat skrip health check berdasarkan butir penilaian
- [ ] Saya dapat menjelaskan konsep dasar Ansible
`,"../content/linux/linux-mail-server-dan-webmail.md":`---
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
- Menambahkan record \`MX\` dan \`A\` untuk layanan email pada DNS BIND9.
- Mengonfigurasi Postfix dan Dovecot dengan format penyimpanan \`Maildir/\`.
- Menguji pengiriman dan penerimaan email antar user lokal menggunakan perintah diagnostik.

## Prasyarat

- Server Debian 12 dengan DNS BIND9 (\`provinsi.local\`) sudah aktif dan mengarah ke IP server email.
- Minimal dua akun pengguna lokal (contoh: \`alice\` dan \`bob\`).

## Penjelasan Konsep

Pada kisi-kisi LKS ITNSA tingkat Provinsi, layanan email sering digunakan sebagai salah satu skenario integrasi DNS + Linux:

- **SMTP (Postfix, TCP \`25\` / \`587\`):** bertugas **mengirim** email antar server atau dari client ke server.
- **IMAP (Dovecot, TCP \`143\` / \`993\`):** bertugas **mengambil/membaca** email yang sudah tersimpan di kotak masuk (\`~/Maildir\`) tanpa menghapusnya dari server.
- **DNS MX Record:** memberi tahu server lain ke host mana email untuk suatu domain harus dikirim.

## Contoh Praktis

Server \`mail.provinsi.local\` (\`10.10.10.20/24\`) menerima dan menyimpan email untuk domain \`provinsi.local\`.

\`\`\`topology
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
\`\`\`

## Perintah dan Konfigurasi

1. Tambahkan record **A** dan **MX** pada file zona forward BIND9 untuk \`provinsi.local\`:

\`\`\`text
@       IN  MX  10 mail.provinsi.local.
mail    IN  A      10.10.10.20
\`\`\`

2. Instal **Postfix** (pilih *Internet Site*, system mail name \`provinsi.local\`) dan **Dovecot**:

\`\`\`bash
sudo apt update
sudo apt install -y postfix dovecot-imapd mailutils
\`\`\`

3. Atur parameter inti Postfix di \`/etc/postfix/main.cf\`:

\`\`\`bash
sudo postconf -e "myhostname = mail.provinsi.local"
sudo postconf -e "mydomain = provinsi.local"
sudo postconf -e "myorigin = \\$mydomain"
sudo postconf -e "inet_interfaces = all"
sudo postconf -e "mydestination = \\$myhostname, localhost.\\$mydomain, localhost, \\$mydomain"
sudo postconf -e "mynetworks = 127.0.0.0/8 10.10.10.0/24"
sudo postconf -e "home_mailbox = Maildir/"
\`\`\`

4. Sesuaikan Dovecot di \`/etc/dovecot/conf.d/10-mail.conf\`:

\`\`\`text
mail_location = maildir:~/Maildir
\`\`\`

5. Restart kedua layanan dan uji pengiriman email lokal:

\`\`\`bash
sudo systemctl restart postfix dovecot
echo "Uji email dari Alice ke Bob" | mail -s "Tes Provinsi" bob@provinsi.local
sudo ls -la /home/bob/Maildir/new/
\`\`\`

## Output yang Diharapkan

\`\`\`text
# Muncul file pesan baru di dalam Maildir/new/ milik penerima
total 12
drwx------ 2 bob bob 4096 Jul  1 10:15 .
drwx------ 5 bob bob 4096 Jul  1 10:15 ..
-rw------- 1 bob bob  482 Jul  1 10:15 1782900900.V801I2345.mail
\`\`\`

> [!TIP]
> Gunakan \`sudo postqueue -p\` untuk mengecek apakah ada email yang tersangkut di antrean (*mail queue*), dan \`sudo journalctl -u postfix -u dovecot -n 30\` untuk melacak error autentikasi atau izin direktori.

## Kesalahan Umum

- **Format mailbox tidak seragam:** Postfix menyimpan ke \`mbox\` (\`/var/mail/user\`) sementara Dovecot membaca \`Maildir\` (\`~/Maildir\`), akibatnya kotak masuk client selalu kosong.
- **Record MX lupa diakhiri titik (\`.\`):** \`mail.provinsi.local\` tanpa titik di akhir akan dibaca sebagai \`mail.provinsi.local.provinsi.local\`.
- **Firewall \`nftables\` memblokir port \`25\` atau \`143\`:** Pengujian lokal berhasil tetapi client dari jaringan lain gagal terhubung.

## Troubleshooting

1. Uji resolusi MX: \`dig MX provinsi.local +short\`.
2. Cek port SMTP dan IMAP aktif: \`sudo ss -tlnp | grep -E ':(25|143)\\b'\`.
3. Periksa log pengiriman: \`sudo journalctl -u postfix --since "10 minutes ago" --no-pager\`.
4. Validasi konfigurasi Postfix: \`sudo postfix check\`.

## Latihan Praktik

1. Siapkan dua akun user lokal (\`user1\` dan \`user2\`) beserta record \`MX\` di BIND9.
2. Kirim email bolak-balik antar kedua user dan pastikan pesan masuk ke \`Maildir/new/\` masing-masing.
3. Aktifkan *TLS/IMAPS* (\`993\`) atau tambahkan client GUI Thunderbird untuk menguji pengambilan email via jaringan.

## Checklist Pengetahuan

- [ ] Saya memahami alur kerja DNS MX, SMTP (Postfix), dan IMAP (Dovecot)
- [ ] Saya dapat menyamakan konfigurasi \`Maildir/\` pada Postfix dan Dovecot
- [ ] Saya dapat mendiagnosa antrean email dan log pengiriman
`,"../content/linux/load-balancer-haproxy-https-dan-nginx-reverse-proxy.md":`---
title: Load Balancer HAProxy HTTPS dan Reverse Proxy Nginx
month: 2027-03
order: 6
difficulty: Menengah
duration: 60 menit
prerequisites: Web Server dan Virtual Host, HTTPS dengan CA internal OpenSSL, dan pengayaan HAProxy dasar
summary: Membangun load balancer HTTP/HTTPS dengan HAProxy (terminasi TLS, round-robin, redirect, health check) untuk dua web server, serta reverse proxy HTTPS dengan Nginx di depan web server backend (misalnya IIS pada Windows Server), lengkap dengan verifikasi tanpa peringatan sertifikat.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan perbedaan load balancer dan reverse proxy serta kegunaan terminasi TLS.
- Menyiapkan berkas sertifikat gabungan (\`.pem\`) untuk HAProxy.
- Mengonfigurasi frontend HTTP dan HTTPS, backend round-robin, dan health check pada HAProxy.
- Mengonfigurasi Nginx sebagai reverse proxy HTTPS menuju backend HTTP.
- Memverifikasi pembagian beban dan akses tanpa peringatan sertifikat.

## Prasyarat

- Materi Web Server dan Virtual Host, serta Web Server Lanjutan (header \`X-Served-By\`).
- Materi HTTPS dengan CA Internal OpenSSL.
- Materi Pengayaan Reverse Proxy HAProxy (konsep frontend dan backend).

## Penjelasan Konsep

| Komponen | Fungsi |
|---|---|
| Load balancer | Membagi permintaan ke beberapa server backend agar beban merata dan layanan tetap hidup saat satu server mati |
| Reverse proxy | Menerima permintaan atas nama backend, menambah HTTPS, dan menyembunyikan alamat backend |
| Terminasi TLS | Enkripsi diakhiri di proxy, lalu diteruskan ke backend lewat HTTP |

Algoritma \`roundrobin\` memberi giliran bergantian ke setiap backend. Header \`X-Served-By\` pada tiap backend memudahkan pembuktian bahwa giliran benar-benar bergantian.

HAProxy membaca sertifikat dan kunci dari **satu berkas** gabungan:

\`\`\`text
cat server.crt server.key > server.pem
\`\`\`

> [!WARNING]
> Berkas \`.pem\` gabungan memuat kunci privat. Batasi izinnya (\`chmod 600\`) dan jangan simpan di direktori yang dapat dibaca user lain.

## Contoh Praktis

\`www.utara.site\` dilayani \`LINSRV1\` (Apache) dan \`LINSRV2\` (Nginx). Load balancer HAProxy menerima HTTP dan HTTPS, lalu membagi ke keduanya. Di site selatan, Nginx pada \`FW-SELATAN\` menjadi reverse proxy HTTPS untuk \`www.selatan.site\` yang di-host \`WINSRV\`.

\`\`\`topology
title: Load Balancer dan Reverse Proxy
subtitle: HAProxy membagi beban www.utara.site, Nginx meneruskan www.selatan.site
zone "Utara Site" 0,0 2,2
zone "Selatan Site" 4,0 5,2
node clt [pc] "LINCLT" ip: DHCP @ 0,1
node lb [linux] "HAProxy" ip: 192.168.10.1/24 @ 1,1
node srv1 [linux] "LINSRV1 Â· Apache" ip: 192.168.10.11/24 @ 2,0
node srv2 [linux] "LINSRV2 Â· Nginx" ip: 192.168.10.12/24 @ 2,2
node rp [linux] "Nginx Reverse Proxy" ip: 172.16.20.1/24 @ 4,1
node win [winserver] "WINSRV Â· IIS" ip: 172.16.20.11/24 @ 5,1
link clt -- lb "HTTP 80 Â· HTTPS 443"
link lb -- srv1 "roundrobin :80"
link lb -- srv2 "roundrobin :80"
link rp -- win "HTTP :80"
note: Pada soal, peran load balancer ditempatkan pada host yang ditentukan dokumen requirement.
\`\`\`

| Elemen | Nilai |
|---|---|
| Nama situs | \`www.utara.site\` |
| Backend | \`192.168.10.11:80\` dan \`192.168.10.12:80\` |
| Algoritma | \`roundrobin\` |
| Sertifikat | Dari CA \`Jabar 2024 CA\`, \`CN = www.utara.site\` |
| Reverse proxy selatan | \`www.selatan.site\` menuju \`172.16.20.11:80\` |

## Perintah dan Konfigurasi

### 1. HAProxy

\`\`\`bash
apt update
apt install -y haproxy
mkdir -p /etc/haproxy/certs
cat www.utara.site.crt www.utara.site.key > /etc/haproxy/certs/www.utara.site.pem
chmod 600 /etc/haproxy/certs/www.utara.site.pem
\`\`\`

Tambahkan di akhir \`/etc/haproxy/haproxy.cfg\`:

\`\`\`text
frontend web_http
    bind *:80
    mode http
    redirect scheme https code 301 if !{ ssl_fc }

frontend web_https
    bind *:443 ssl crt /etc/haproxy/certs/www.utara.site.pem
    mode http
    default_backend web_servers

backend web_servers
    mode http
    balance roundrobin
    option httpchk GET /
    server linsrv1 192.168.10.11:80 check
    server linsrv2 192.168.10.12:80 check
\`\`\`

Jika soal meminta HTTP tetap dilayani tanpa redirect, hapus baris \`redirect\` dan arahkan \`frontend web_http\` ke \`default_backend web_servers\`.

\`\`\`bash
haproxy -c -f /etc/haproxy/haproxy.cfg
systemctl restart haproxy
systemctl enable haproxy
ss -tlnp | grep haproxy
\`\`\`

### 2. Nginx sebagai reverse proxy

\`\`\`bash
apt install -y nginx
mkdir -p /etc/nginx/ssl
cp www.selatan.site.crt www.selatan.site.key /etc/nginx/ssl/
chmod 600 /etc/nginx/ssl/www.selatan.site.key
\`\`\`

Buat \`/etc/nginx/sites-available/selatan\`:

\`\`\`text
server {
    listen 80;
    server_name www.selatan.site;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl;
    server_name www.selatan.site;

    ssl_certificate     /etc/nginx/ssl/www.selatan.site.crt;
    ssl_certificate_key /etc/nginx/ssl/www.selatan.site.key;

    location / {
        proxy_pass http://172.16.20.11:80;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
\`\`\`

\`\`\`bash
ln -s /etc/nginx/sites-available/selatan /etc/nginx/sites-enabled/selatan
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl reload nginx
\`\`\`

Direktif \`proxy_set_header Host $host\` penting agar IIS memilih situs berdasarkan nama host yang benar.

### 3. Client mempercayai CA

\`\`\`bash
cp cacert.pem /usr/local/share/ca-certificates/jabar2024.crt
update-ca-certificates
\`\`\`

### 4. Verifikasi

\`\`\`bash
for i in 1 2 3 4; do curl -s -I https://www.utara.site | grep -i x-served-by; done
curl -I http://www.utara.site
curl -I https://www.selatan.site
openssl s_client -connect www.utara.site:443 -servername www.utara.site </dev/null | grep -E 'subject|issuer|Verify'
\`\`\`

Uji failover: hentikan \`apache2\` pada \`LINSRV1\`, ulangi \`curl\`, dan pastikan semua jawaban datang dari \`LINSRV2\`.

## Output yang Diharapkan

\`\`\`text
X-Served-By: linsrv1
X-Served-By: linsrv2
X-Served-By: linsrv1
X-Served-By: linsrv2
\`\`\`

\`\`\`text
$ curl -I https://www.selatan.site
HTTP/1.1 200 OK
Server: nginx
Content-Type: text/html
\`\`\`

Halaman menampilkan teks sesuai backend dan klien tidak menampilkan peringatan sertifikat.

## Kesalahan Umum

- **Sertifikat dan kunci tidak digabung pada satu berkas HAProxy:** Layanan gagal dimuat.
- **Port 80 dan 443 dipakai layanan lain:** HAProxy atau Nginx gagal start. Periksa \`ss -tlnp\`.
- **Lupa \`check\` pada baris server:** Backend mati tetap menerima giliran.
- **Header \`Host\` tidak diteruskan:** Backend memilih situs yang salah.
- **Nama pada sertifikat tidak sama dengan nama yang diakses:** Peringatan sertifikat muncul.
- **CA tidak dipercaya klien:** Peringatan muncul walau konfigurasi benar.
- **Backend tidak dapat dijangkau dari proxy:** Respons \`502 Bad Gateway\`.
- **Redirect membuat perulangan:** Backend ikut mengalihkan ke HTTPS padahal proxy memakai HTTP.
- **Firewall memblokir 80 atau 443:** Klien time out.

## Troubleshooting

Jika layanan tidak berjalan atau beban tidak terbagi:

1. \`haproxy -c -f /etc/haproxy/haproxy.cfg\` atau \`nginx -t\` untuk memeriksa sintaks.
2. \`systemctl status haproxy nginx --no-pager\` dan \`journalctl -u haproxy --no-pager | tail -20\`.
3. \`ss -tlnp | grep -E ':(80|443)\\b'\` untuk memastikan port mendengarkan.
4. \`curl -I http://192.168.10.11\` dan \`http://192.168.10.12\` langsung ke backend.
5. \`502\` atau \`503\`: periksa backend, firewall, dan alamat pada konfigurasi.
6. Peringatan sertifikat: bandingkan \`CN\` dengan nama yang diakses dan periksa rantai CA.

## Latihan Praktik

1. Konfigurasikan HAProxy HTTP dan HTTPS dengan round-robin untuk dua web server dan buktikan giliran lewat header \`X-Served-By\`.
2. Matikan satu backend dan buktikan layanan tetap berjalan.
3. Konfigurasikan Nginx reverse proxy HTTPS untuk web server backend pada host lain.
4. Buktikan klien mengakses kedua alamat tanpa peringatan sertifikat.
5. Hapus header \`Host\` dari konfigurasi proxy, amati dampaknya, lalu pulihkan.

## Checklist Pengetahuan

- [ ] Saya dapat membedakan load balancer dan reverse proxy
- [ ] Saya dapat membuat berkas \`.pem\` gabungan untuk HAProxy
- [ ] Saya dapat mengonfigurasi frontend HTTPS dan backend round-robin
- [ ] Saya dapat mengonfigurasi Nginx reverse proxy HTTPS
- [ ] Saya dapat memverifikasi pembagian beban dan failover
`,"../content/linux/mail-server-tls-alias-dan-roundcube.md":`---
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
- Membuat akun email \`admin@\` dan \`user@\` dengan password yang ditentukan.
- Membuat alias email agar surat untuk satu alamat diterima alamat lain.
- Memasang Roundcube dan menyajikannya di \`mail.utara.site\` dengan HTTPS.
- Menguji pengiriman email antar akun dan lewat alias, serta memverifikasi TLS.

## Prasyarat

- Materi Linux Mail Server dasar (Postfix, Dovecot, Maildir, record MX).
- Materi BIND9 Master-Slave (record MX dan \`mail\` pada zona).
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
| Identitas server | Sertifikat \`mail.utara.site\` dari CA internal |

**TLS negotiable** berarti koneksi dimulai tanpa enkripsi lalu ditingkatkan lewat perintah \`STARTTLS\`, jika client mendukung. Ini berbeda dari TLS implisit pada port 465 atau 993.

| Parameter Postfix | Arti |
|---|---|
| \`smtpd_tls_security_level = may\` | TLS ditawarkan, tidak dipaksa (negotiable) |
| \`smtpd_tls_security_level = encrypt\` | TLS dipaksa |

| Parameter Dovecot | Arti |
|---|---|
| \`ssl = yes\` | TLS tersedia dan ditawarkan |
| \`ssl = required\` | TLS dipaksa |

**Alias** memetakan satu alamat ke alamat lain. Surat ke \`contact@utara.site\` akan masuk ke kotak surat \`admin\`.

> [!WARNING]
> Kunci privat sertifikat mail harus hanya dapat dibaca root dan layanan yang memerlukannya. Jangan menyalin kunci ke direktori yang dapat dibaca semua user.

## Contoh Praktis

\`LINSRV1\` menjalankan Postfix, Dovecot, Apache, dan Roundcube untuk domain \`utara.site\`. Sertifikat \`mail.utara.site\` diterbitkan dari CA \`Jabar 2024 CA\` pada \`LINSRV2\`.

\`\`\`topology
title: Mail Server Utara Site
subtitle: Postfix, Dovecot, dan Roundcube dengan TLS dari CA internal
zone "Utara Site 192.168.10.0/24" 0,0 2,1
node srv1 [linux] "LINSRV1 Â· Mail" ip: 192.168.10.11/24 @ 0,0
node ca [linux] "LINSRV2 Â· CA" ip: 192.168.10.12/24 @ 2,0
node clt [pc] "LINCLT" ip: DHCP @ 1,1
link clt -- srv1 "SMTP 25 Â· IMAP 143 Â· HTTPS 443"
link ca -. srv1 "Sertifikat mail.utara.site"
note: Webmail diakses melalui https://mail.utara.site dari LINCLT.
\`\`\`

| Elemen | Nilai |
|---|---|
| Domain | \`utara.site\` |
| Nama host mail | \`mail.utara.site\` |
| Akun | \`admin@utara.site\` dan \`user@utara.site\` |
| Password | \`Skills39s\` |
| Alias | \`contact@utara.site\` menuju \`admin@utara.site\` |
| Sertifikat | \`/etc/ssl/mail/mail.utara.site.crt\` dan \`.key\` |

## Perintah dan Konfigurasi

### 1. Memasang paket

\`\`\`bash
apt update
DEBIAN_FRONTEND=noninteractive apt install -y postfix dovecot-imapd mailutils
\`\`\`

Pilih tipe \`Internet Site\` dan nama sistem \`utara.site\` bila diminta.

### 2. Akun dan password

\`\`\`bash
useradd -m -s /usr/sbin/nologin admin
useradd -m -s /usr/sbin/nologin user
echo 'admin:Skills39s' | chpasswd
echo 'user:Skills39s' | chpasswd
\`\`\`

Akun ini adalah user sistem, sehingga alamat email-nya menjadi \`admin@utara.site\` dan \`user@utara.site\`.

### 3. Sertifikat dari CA internal

Terbitkan sertifikat dengan \`CN = mail.utara.site\` dari CA (lihat materi HTTPS dengan CA internal), lalu tempatkan:

\`\`\`bash
mkdir -p /etc/ssl/mail
cp mail.utara.site.crt mail.utara.site.key cacert.pem /etc/ssl/mail/
chmod 600 /etc/ssl/mail/mail.utara.site.key
\`\`\`

### 4. Konfigurasi Postfix

\`\`\`bash
postconf -e "myhostname = mail.utara.site"
postconf -e "mydomain = utara.site"
postconf -e "myorigin = \\$mydomain"
postconf -e "inet_interfaces = all"
postconf -e "mydestination = \\$myhostname, localhost.\\$mydomain, localhost, \\$mydomain"
postconf -e "mynetworks = 127.0.0.0/8 192.168.10.0/24"
postconf -e "home_mailbox = Maildir/"
postconf -e "smtpd_tls_cert_file = /etc/ssl/mail/mail.utara.site.crt"
postconf -e "smtpd_tls_key_file = /etc/ssl/mail/mail.utara.site.key"
postconf -e "smtpd_tls_security_level = may"
postconf -e "smtp_tls_security_level = may"
postconf -e "alias_maps = hash:/etc/aliases"
\`\`\`

### 5. Alias email

Tambahkan baris pada \`/etc/aliases\`:

\`\`\`text
contact: admin
\`\`\`

Lalu bangun ulang basis alias:

\`\`\`bash
newaliases
postfix check
systemctl restart postfix
\`\`\`

### 6. Konfigurasi Dovecot

Edit \`/etc/dovecot/conf.d/10-mail.conf\`:

\`\`\`text
mail_location = maildir:~/Maildir
\`\`\`

Edit \`/etc/dovecot/conf.d/10-ssl.conf\`:

\`\`\`text
ssl = yes
ssl_cert = </etc/ssl/mail/mail.utara.site.crt
ssl_key = </etc/ssl/mail/mail.utara.site.key
\`\`\`

Pastikan \`/etc/dovecot/conf.d/10-auth.conf\` memuat \`disable_plaintext_auth = no\` bila soal mengizinkan login tanpa TLS, lalu:

\`\`\`bash
systemctl restart dovecot
\`\`\`

### 7. Roundcube

Roundcube memerlukan web server dan basis data. Pada Debian 12:

\`\`\`bash
apt install -y apache2 roundcube roundcube-sqlite3 php-intl
\`\`\`

Jawab \`Yes\` untuk konfigurasi basis data otomatis (\`dbconfig-common\`) dan pilih \`sqlite3\` bila tidak memakai MySQL.

Edit \`/etc/roundcube/config.inc.php\`:

\`\`\`text
$config['imap_host'] = 'localhost:143';
$config['smtp_host'] = 'localhost:25';
$config['smtp_user'] = '';
$config['smtp_pass'] = '';
$config['imap_conn_options'] = array('ssl' => array('verify_peer' => false, 'verify_peer_name' => false));
\`\`\`

Buat virtual host HTTPS \`/etc/apache2/sites-available/mail.conf\`:

\`\`\`text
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
\`\`\`

\`\`\`bash
a2enmod ssl
a2ensite mail.conf
apachectl configtest
systemctl reload apache2
\`\`\`

> [!NOTE]
> Apache pada \`LINSRV1\` juga melayani \`www.utara.site\` lewat HTTP. Virtual host berbasis nama memisahkan keduanya, jadi pastikan \`ServerName\` masing-masing berbeda.

### 8. Client mempercayai CA

Pada \`LINCLT\`:

\`\`\`bash
cp cacert.pem /usr/local/share/ca-certificates/jabar2024.crt
update-ca-certificates
\`\`\`

Impor CA juga pada browser bila memakai Firefox.

### 9. Uji kirim-terima dan alias

\`\`\`bash
echo "Tes dari user" | mail -s "Tes 1" admin@utara.site
echo "Tes alias" | mail -s "Tes 2" contact@utara.site
ls /home/admin/Maildir/new/
sudo -u admin cat /home/admin/Maildir/new/* | head -20
\`\`\`

Jalankan perintah \`mail\` sebagai user \`user\`. Untuk memeriksa TLS:

\`\`\`bash
openssl s_client -connect mail.utara.site:25 -starttls smtp
openssl s_client -connect mail.utara.site:143 -starttls imap
\`\`\`

### 10. Verifikasi

\`\`\`bash
ss -tlnp | grep -E ':(25|143|443)\\b'
postconf -n | grep -E 'tls|alias'
doveconf -n | grep -E 'ssl|mail_location'
postqueue -p
journalctl -u postfix -u dovecot --no-pager | tail -20
curl -I https://mail.utara.site
\`\`\`

## Output yang Diharapkan

\`\`\`text
$ openssl s_client -connect mail.utara.site:25 -starttls smtp
CONNECTED(00000003)
...
subject=CN = mail.utara.site
issuer=C = ID, O = LKS Jawa Barat, CN = Jabar 2024 CA
Verify return code: 0 (ok)
\`\`\`

\`\`\`text
$ ls /home/admin/Maildir/new/
1782900900.V801I2345.mail
1782900912.V801I2346.mail
\`\`\`

Kedua surat, satu langsung ke \`admin\` dan satu lewat alias \`contact\`, muncul pada \`Maildir/new/\` milik \`admin\`. Halaman \`https://mail.utara.site\` menampilkan form login Roundcube tanpa peringatan sertifikat.

## Kesalahan Umum

- **Lupa \`newaliases\` setelah mengedit \`/etc/aliases\`:** Alias tidak berlaku.
- **Format mailbox berbeda antara Postfix dan Dovecot:** Kotak masuk client selalu kosong.
- **Nama sertifikat tidak sama dengan nama host:** \`openssl\` dan browser menampilkan peringatan.
- **Tanpa rantai CA pada client:** Verifikasi sertifikat gagal walau konfigurasi server benar.
- **\`smtpd_tls_security_level = encrypt\` saat soal meminta negotiable:** Client tanpa TLS ditolak.
- **Record MX atau A untuk \`mail\` tidak ada:** Email tidak dapat dikirim.
- **Virtual host Roundcube bentrok dengan situs lain:** Halaman yang tampil salah.
- **Kunci privat dapat dibaca user biasa:** Risiko keamanan.
- **Firewall memblokir 25, 143, atau 443:** Pengujian dari client gagal.

## Troubleshooting

Jika email tidak sampai atau webmail tidak terbuka:

1. \`postqueue -p\` dan \`journalctl -u postfix\` untuk melihat antrean dan galat pengiriman.
2. \`postfix check\` dan \`doveconf -n\` untuk memeriksa konfigurasi.
3. \`dig MX utara.site\` dan \`dig mail.utara.site\` memastikan DNS benar.
4. \`openssl s_client\` memeriksa TLS dan rantai sertifikat.
5. \`tail -n 20 /var/log/apache2/error.log\` untuk galat Roundcube.
6. Pastikan Roundcube terhubung ke \`localhost:143\` dan \`localhost:25\`.
7. Bila login webmail gagal, cek apakah akun ada dan password benar dengan \`doveadm auth test admin Skills39s\`.

## Latihan Praktik

1. Aktifkan TLS negotiable pada Postfix dan Dovecot dengan sertifikat CA internal dan buktikan dengan \`openssl s_client -starttls\`.
2. Buat akun \`admin\` dan \`user\`, lalu kirim email dari \`user\` ke \`admin\` dan buktikan masuk ke \`Maildir/new/\`.
3. Buat alias \`contact\` ke \`admin\`, kirim surat ke alias, dan buktikan diterima \`admin\`.
4. Pasang Roundcube di \`mail.utara.site\` dengan HTTPS dan buktikan login dari \`LINCLT\` tanpa peringatan sertifikat.
5. Ubah mode TLS menjadi dipaksa, amati dampaknya pada client tanpa TLS, lalu kembalikan.

## Checklist Pengetahuan

- [ ] Saya dapat membedakan TLS negotiable dan TLS dipaksa
- [ ] Saya dapat mengonfigurasi sertifikat CA internal pada Postfix dan Dovecot
- [ ] Saya dapat membuat alias email dan memverifikasinya
- [ ] Saya dapat memasang Roundcube dengan HTTPS di \`mail.utara.site\`
- [ ] Saya dapat menguji kirim-terima email dan TLS dari client
`,"../content/linux/pendahuluan-windows-server.md":`---
title: Pendahuluan Windows Server (Bekal Client Server Environment)
month: 2026-12
order: 7
difficulty: Pemula
duration: 30 menit
prerequisites: Dasar jaringan IPv4 dan pemahaman peran server pada Linux
summary: Pengenalan dasar Windows Server, peran layanan inti (AD DS, DNS, DHCP), dan perbandingannya dengan Debian Linux sebagai bekal cadangan tingkat Kabupaten menuju Provinsi.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Memahami posisi Windows Server dalam modul **Client Server Environment**.
- Menjelaskan peran inti Windows Server (**AD DS**, **DNS**, **DHCP**, **File Server**, dan **IIS**) serta perbandingannya dengan padanan di Debian Linux.
- Membaca arsitektur dasar lingkungan client-server campuran (Windows Server + Linux + Client).
- Mengidentifikasi langkah persiapan awal ketika menemukan soal Windows Server di tingkat Kabupaten atau Provinsi.

> [!NOTE]
> Pada roadmap tingkat **Kabupaten**, fokus utama kita tetap **Debian Linux**. Sub bab ini disusun sebagai **pendahuluan dan bekal jaga-jaga** apabila soal Kabupaten menyertakan Windows Server, sekaligus menjadi jembatan sebelum mendalami Windows Server pada tingkat Provinsi.

## Prasyarat

- Memahami konsep IP statis, gateway, dan DNS pada sub bab sebelumnya.
- Mengenal peran layanan dasar server pada Linux (SSH, DNS, DHCP, Web, File Sharing).
- Opsional untuk praktik mandiri: VM Windows Server 2019/2022 Evaluation di VMware/VirtualBox.

## Penjelasan Konsep

Dalam kompetisi ITNSA, lingkungan **Client Server Environment** tidak selalu hanya berisi Linux. Di banyak kisi-kisi LKS (terutama tingkat Provinsi dan Nasional), peserta juga mengelola **Windows Server** sebagai pusat manajemen identitas dan layanan kantor.

**Peran Utama Windows Server:**

| Peran / Role | Fungsi Utama | Padanan di Debian Linux |
|---|---|---|
| **AD DS (Active Directory Domain Services)** | Mengelola user, grup, komputer, dan kebijakan terpusat (Group Policy / GPO) dalam satu domain | Samba AD DC / OpenLDAP |
| **DNS Server** | Resolusi nama domain internal (dan terintegrasi dengan AD DS) | BIND9 |
| **DHCP Server** | Membagikan alamat IP otomatis kepada client di jaringan | ISC DHCP / Kea |
| **IIS (Internet Information Services)** | Web server untuk aplikasi web berbasis Windows | Apache2 / Nginx |
| **File and Storage Services (SMB)** | Berbagi folder dan mengatur hak akses berbasis user/grup domain | Samba |
| **Remote Desktop (RDP)** | Akses administrasi jarak jauh berbasis GUI (port TCP \`3389\`) | SSH (port TCP \`22\`) |

**Perbedaan Cara Administrasi:**

- **Debian Linux:** Mayoritas berbasis **CLI** (SSH + file konfigurasi teks di \`/etc/\`). Ringan dan cepat diotomasi dengan Bash.
- **Windows Server:** Memiliki antarmuka **GUI** (*Server Manager*, MMC) dan juga **CLI modern** (*PowerShell*). Keduanya penting dikuasai agar konfigurasi tetap cepat dan rapi.

## Contoh Praktis

Sebuah sekolah/kantor memakai arsitektur campuran: router Cisco sebagai gateway, Windows Server sebagai **Domain Controller (AD DS + DNS + DHCP)** untuk PC Windows, dan Debian Server sebagai penyedia **Web HTTPS & Reverse Proxy**.

\`\`\`topology
title: Arsitektur Dasar Client-Server Campuran (Linux + Windows Server)
subtitle: Contoh skenario kesiapan jaga-jaga Kabupaten & transisi ke Provinsi
zone "Segmen Server (VLAN 10)" 0,2 1,2
zone "Segmen Client (VLAN 20)" 2,2 2,2
node r1 [router] "R1-Gateway" ip: 192.168.10.1 / .20.1 @ 1,0
node sw1 [switch] "SW1-Core" @ 1,1
node linux [linux] "Debian-Web" ip: 192.168.10.10/24 @ 0,2
node ws [winserver] "WIN-DC01 (AD/DNS)" ip: 192.168.10.20/24 @ 1,2
node pc1 [pc] "PC-WinClient" ip: DHCP (VLAN 20) @ 2,2
link r1 == sw1 "G0/0 ↔ G0/1 (Trunk)"
link sw1 -- linux "Fa0/2 · VLAN 10"
link sw1 -- ws "Fa0/3 · VLAN 10"
link sw1 -- pc1 "Fa0/4 · VLAN 20"
note: WIN-DC01 menangani domain internal & DHCP client; Debian-Web menyediakan layanan web publik/internal.
\`\`\`

## Perintah dan Konfigurasi

Saat baru menyalakan VM Windows Server, ada empat langkah awal yang selalu dikerjakan: **ubah nama komputer**, **pasang IP statis & DNS**, **pasang role lewat Server Manager / PowerShell**, dan **verifikasi konektivitas**.

Contoh pemeriksaan dan pengaturan awal melalui **PowerShell (Run as Administrator)**:

\`\`\`powershell
# 1. Lihat nama adapter jaringan dan IP aktif
Get-NetIPAddress -AddressFamily IPv4

# 2. Pasang IP statis (sesuaikan InterfaceAlias dengan VM Anda)
New-NetIPAddress -InterfaceAlias "Ethernet0" \`
  -IPAddress 192.168.10.20 -PrefixLength 24 -DefaultGateway 192.168.10.1

# 3. Arahkan DNS ke server sendiri (bila akan menjadi Domain Controller)
Set-DnsClientServerAddress -InterfaceAlias "Ethernet0" \`
  -ServerAddresses 192.168.10.20

# 4. Ubah hostname komputer (memerlukan restart)
Rename-Computer -NewName "WIN-DC01" -Restart
\`\`\`

Memeriksa role/fitur Windows Server yang sudah terpasang:

\`\`\`powershell
# Melihat daftar role yang terinstal
Get-WindowsFeature | Where-Object Installed -eq $true

# Menguji resolusi DNS dan konektivitas ke gateway
Test-Connection 192.168.10.1 -Count 2
Resolve-DnsName example.internal -ErrorAction SilentlyContinue
\`\`\`

## Output yang Diharapkan

\`\`\`text
# Contoh keluaran Get-WindowsFeature setelah instalasi role dasar
Display Name                                            Name
------------                                            ----
[X] Active Directory Domain Services                    AD-Domain-Services
[X] DNS Server                                          DNS
[X] File and Storage Services                           FileAndStorage-Services
\`\`\`

> [!TIP]
> Saat ujian praktik, biasakan mencatat **nama domain AD**, **IP Domain Controller**, dan **password DSRM (Directory Services Restore Mode)** karena ketiganya hampir pasti dibutuhkan kembali untuk join domain atau pemulihan.

## Kesalahan Umum

- **Membiarkan IP DHCP pada Domain Controller:** Server yang menjalankan AD DS/DNS wajib memakai IP statis agar client tidak kehilangan alamat server setelah restart.
- **Lupa mengarahkan DNS client ke Domain Controller:** PC Windows tidak akan bisa melakukan *join domain* jika DNS-nya masih mengarah ke ISP/Google (\`8.8.8.8\`) alih-alih IP AD DS/DNS internal.
- **Mengubah nama komputer setelah mempromosikan AD DS:** Ganti hostname (\`WIN-DC01\`) **sebelum** menginstal dan mempromosikan Active Directory.
- **Firewall Windows memblokir ping (ICMP):** Secara bawaan Windows Defender Firewall memblokir ICMP echo request sehingga uji \`ping\` terlihat gagal padahal jaringan sudah terhubung.

## Troubleshooting

Jika konfigurasi awal Windows Server bermasalah:

1. Periksa status interface dan alamat IP dengan \`Get-NetIPAddress -AddressFamily IPv4\`.
2. Periksa DNS server yang aktif dengan \`Get-DnsClientServerAddress\`.
3. Periksa konektivitas TCP ke layanan penting (misalnya port DNS \`53\` atau RDP \`3389\`) menggunakan \`Test-NetConnection <IP> -Port <port>\`.
4. Jika client gagal join domain, periksa kesesuaian waktu (NTP/jam sistem) antara client dan server — perbedaan lebih dari 5 menit dapat menggagalkan autentikasi Kerberos.

## Latihan Praktik

1. Buat sebuah VM Windows Server (opsional bila RAM mencukupi) atau buat tabel pemetaan padanan layanan antara Debian Linux dan Windows Server di catatan belajarmu.
2. Tentukan skema IP statis, hostname, dan alamat DNS untuk sebuah Domain Controller (\`WIN-DC01\`) yang terhubung ke router \`192.168.10.1/24\`.
3. Tuliskan urutan perintah PowerShell untuk memeriksa adapter, menetapkan IP statis, dan mengubah hostname tanpa melihat contoh di atas.

## Checklist Pengetahuan

- [ ] Saya memahami peran Windows Server dalam modul Client Server Environment
- [ ] Saya dapat menyebutkan padanan AD DS, DNS, DHCP, IIS, SMB, dan RDP pada Debian Linux
- [ ] Saya memahami mengapa fokus Kabupaten tetap Linux dan kapan Windows Server mulai dipakai
- [ ] Saya mengetahui empat konfigurasi awal wajib pada Windows Server baru (hostname, IP statis, DNS, verifikasi)
`,"../content/linux/pengayaan-reverse-proxy-haproxy.md":`---
title: Pengayaan Reverse Proxy dan Load Balancing dengan HAProxy
month: 2027-03
order: 5
difficulty: Menengah
duration: 30 menit
prerequisites: Web Server (Apache/Nginx) dengan Virtual Host dan dasar firewall nftables
summary: Materi pengayaan Maret untuk memahami cara menempatkan HAProxy di depan beberapa web server sebagai reverse proxy dan load balancer sederhana.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan fungsi reverse proxy dan load balancing pada arsitektur server lomba ITNSA.
- Mengonfigurasi frontend dan backend HAProxy di Debian Server.
- Memverifikasi distribusi trafik ke beberapa backend server serta status health check.

## Prasyarat

- Memahami konfigurasi web server (Apache/Nginx) pada sub bab Februari.
- Tersedia minimal 1 VM Debian untuk HAProxy dan 2 backend web (bisa dua port berbeda pada 1 VM untuk uji coba cepat).

## Penjelasan Konsep

Pada soal pengayaan tingkat Kabupaten maupun Provinsi, sering kali ada kebutuhan agar **satu alamat IP publik/utama** melayani beberapa web server di belakangnya (**reverse proxy**) atau membagi beban trafik secara merata (**load balancing**).

HAProxy bekerja pada:
- **Frontend:** titik masuk koneksi dari client (misalnya port \`80\` HTTP).
- **Backend:** kumpulan server tujuan (misalnya \`web1\` dan \`web2\`) beserta algoritma pembagian beban seperti \`roundrobin\`.
- **Health Check:** mekanisme pemeriksaan otomatis (\`check\`) agar trafik tidak dikirim ke server yang sedang mati.

## Contoh Praktis

Client mengakses \`http://192.168.10.10\`. HAProxy meneruskan permintaan secara bergantian ke \`web1\` (\`192.168.10.11:80\`) dan \`web2\` (\`192.168.10.12:80\`).

\`\`\`topology
title: Arsitektur Reverse Proxy & Load Balancing dengan HAProxy
subtitle: Satu titik masuk untuk beberapa web server backend
zone "Backend Pool" 2,0 2,2
node client [pc] "Client Browser" ip: 192.168.20.50 @ 0,1
node hap [linux] "HAProxy Server" ip: 192.168.10.10:80 @ 1,1
node web1 [server] "Web-Backend-1" ip: 192.168.10.11:80 @ 2,0
node web2 [server] "Web-Backend-2" ip: 192.168.10.12:80 @ 2,2
link client -- hap "HTTP :80"
link hap == web1 "roundrobin (check)"
link hap == web2 "roundrobin (check)"
note: Jika Web-Backend-1 mati, HAProxy otomatis mengalihkan seluruh trafik ke Web-Backend-2.
\`\`\`

## Perintah dan Konfigurasi

Instalasi HAProxy di Debian 12:

\`\`\`bash
sudo apt update
sudo apt install -y haproxy
\`\`\`

Tambahkan konfigurasi frontend dan backend pada \`/etc/haproxy/haproxy.cfg\`:

\`\`\`text
frontend http_front
    bind *:80
    mode http
    default_backend web_pool

backend web_pool
    mode http
    balance roundrobin
    option httpchk GET /
    server web1 192.168.10.11:80 check
    server web2 192.168.10.12:80 check
\`\`\`

Validasi sintaks konfigurasi lalu muat ulang layanan:

\`\`\`bash
sudo haproxy -c -f /etc/haproxy/haproxy.cfg
sudo systemctl enable --now haproxy
sudo systemctl reload haproxy
\`\`\`

Uji pembagian trafik dari client atau server:

\`\`\`bash
for i in 1 2 3 4; do curl -s http://192.168.10.10; done
\`\`\`

## Output yang Diharapkan

\`\`\`text
Configuration file is valid
Respon dari Web-Backend-1
Respon dari Web-Backend-2
Respon dari Web-Backend-1
Respon dari Web-Backend-2
\`\`\`

> [!TIP]
> Selalu jalankan \`haproxy -c -f /etc/haproxy/haproxy.cfg\` sebelum me-restart layanan. Satu kesalahan ketik di \`haproxy.cfg\` dapat membuat layanan berhenti total.

## Kesalahan Umum

- **Port \`80\` sudah dipakai Nginx/Apache di server yang sama:** HAProxy gagal start (\`cannot bind socket\`). Hentikan atau pindahkan port web server lokal ke port lain (misalnya \`8081\` dan \`8082\`).
- **Lupa opsi \`check\`:** Jika backend mati, HAProxy tetap mengirim trafik sehingga sebagian client mendapat error \`503 Service Unavailable\`.

## Troubleshooting

1. Periksa status layanan: \`sudo systemctl status haproxy\`.
2. Cek port yang sedang mendengarkan: \`sudo ss -tlnp | grep :80\`.
3. Lihat log kesalahan terbaru: \`sudo journalctl -u haproxy -n 30 --no-pager\`.

## Latihan Praktik

1. Siapkan dua halaman HTML berbeda pada dua backend (\`web1\` dan \`web2\`), baik pada dua VM atau dua port lokal (\`8081\` dan \`8082\`).
2. Konfigurasikan HAProxy pada port \`80\` untuk membagi trafik secara \`roundrobin\`.
3. Matikan salah satu backend dan pastikan seluruh request tetap berhasil dilayani oleh backend yang aktif.

## Checklist Pengetahuan

- [ ] Saya memahami perbedaan frontend, backend, dan health check di HAProxy
- [ ] Saya dapat memvalidasi file konfigurasi HAProxy sebelum reload
- [ ] Saya sudah menguji skenario failover saat salah satu backend dimatikan
`,"../content/linux/proses-systemd-dan-journalctl.md":`---\r
title: Manajemen Proses, systemd, dan Log dengan journalctl\r
month: 2027-01\r
order: 1\r
difficulty: Pemula - Menengah\r
duration: 45 menit\r
prerequisites: Perintah CLI dasar, user dan permission Linux\r
summary: Memantau dan mengendalikan proses, mengelola layanan dan unit systemd, membuat unit service sederhana, serta membaca log dengan journalctl.\r
---\r
\r
## Tujuan Belajar\r
\r
Setelah mempelajari sub bab ini, peserta diharapkan mampu:\r
\r
- Melihat, memantau, dan menghentikan proses dengan \`ps\`, \`top\`, \`kill\`, dan \`systemctl\`.\r
- Mengelola layanan: start, stop, restart, enable, disable, dan mask.\r
- Membuat unit service systemd sederhana.\r
- Membaca dan menyaring log dengan \`journalctl\` dan file di \`/var/log\`.\r
\r
## Prasyarat\r
\r
- Materi User, Group, dan Permission.\r
- Akses \`root\` atau \`sudo\` pada Debian Server.\r
\r
## Penjelasan Konsep\r
\r
**Proses** adalah program yang sedang berjalan, masing-masing punya **PID**. Proses pertama di sistem adalah \`systemd\` (PID 1), yang mengelola layanan (*service*) lewat **unit**.\r
\r
| Jenis unit | Ekstensi | Fungsi |\r
|---|---|---|\r
| Service | \`.service\` | Layanan (ssh, nginx, bind9) |\r
| Timer | \`.timer\` | Penjadwalan alternatif cron |\r
| Mount | \`.mount\` | Titik mount filesystem |\r
| Target | \`.target\` | Kumpulan unit (setara runlevel) |\r
\r
Dua status yang sering tertukar:\r
\r
| Perintah | Arti |\r
|---|---|\r
| \`start\` / \`stop\` | Menjalankan / menghentikan **sekarang** |\r
| \`enable\` / \`disable\` | Aktif / tidak aktif otomatis saat **boot** |\r
\r
Lokasi unit: bawaan paket di \`/lib/systemd/system/\`, buatan administrator di \`/etc/systemd/system/\`.\r
\r
Log sistem dikumpulkan oleh **journald** dan dibaca dengan \`journalctl\`. Log juga bisa berupa file teks di \`/var/log\` (misalnya \`auth.log\`, \`syslog\`).\r
\r
## Contoh Praktis\r
\r
Server \`srv1\` menjalankan SSH dan Nginx. Setelah mengubah konfigurasi, layanan harus dimuat ulang tanpa memutus pengguna. Ada pula skrip \`/usr/local/bin/cek-disk.sh\` yang harus berjalan sebagai layanan dan otomatis hidup lagi saat boot.\r
\r
## Perintah dan Konfigurasi\r
\r
### 1. Melihat dan mengendalikan proses\r
\r
\`\`\`bash\r
ps aux\r
ps -ef | grep ssh\r
top\r
pgrep -a sshd\r
kill 1234\r
kill -9 1234\r
pkill -f contoh\r
uptime\r
free -h\r
\`\`\`\r
\r
| Perintah | Fungsi |\r
|---|---|\r
| \`ps aux\` | Semua proses beserta pemilik dan penggunaan sumber daya |\r
| \`top\` | Pantauan real-time (\`q\` keluar, \`k\` kill) |\r
| \`kill PID\` | Kirim sinyal \`SIGTERM\` (penghentian sopan) |\r
| \`kill -9 PID\` | \`SIGKILL\`, paksa hentikan (pilihan terakhir) |\r
| \`free -h\` | Pemakaian memori |\r
\r
Proses latar belakang:\r
\r
\`\`\`bash\r
sleep 300 &\r
jobs\r
fg %1\r
\`\`\`\r
\r
### 2. Mengelola layanan dengan systemctl\r
\r
\`\`\`bash\r
systemctl status ssh --no-pager\r
systemctl start nginx\r
systemctl stop nginx\r
systemctl restart nginx\r
systemctl reload nginx\r
systemctl enable nginx\r
systemctl enable --now nginx\r
systemctl disable nginx\r
systemctl is-active nginx\r
systemctl is-enabled nginx\r
systemctl list-units --type=service --state=running\r
systemctl --failed\r
\`\`\`\r
\r
> [!TIP]\r
> Gunakan \`reload\` bila layanan mendukungnya agar koneksi aktif tidak terputus. Gunakan \`restart\` bila \`reload\` tidak cukup, misalnya setelah mengubah port.\r
\r
### 3. Membuat unit service sendiri\r
\r
Buat skrip:\r
\r
\`\`\`bash\r
nano /usr/local/bin/cek-disk.sh\r
chmod +x /usr/local/bin/cek-disk.sh\r
\`\`\`\r
\r
Isi skrip:\r
\r
\`\`\`text\r
#!/bin/bash\r
while true; do\r
  df -h / >> /var/log/cek-disk.log\r
  sleep 60\r
done\r
\`\`\`\r
\r
Buat unit di \`/etc/systemd/system/cek-disk.service\`:\r
\r
\`\`\`text\r
[Unit]\r
Description=Pencatat pemakaian disk\r
After=network.target\r
\r
[Service]\r
Type=simple\r
ExecStart=/usr/local/bin/cek-disk.sh\r
Restart=on-failure\r
\r
[Install]\r
WantedBy=multi-user.target\r
\`\`\`\r
\r
Aktifkan:\r
\r
\`\`\`bash\r
systemctl daemon-reload\r
systemctl enable --now cek-disk.service\r
systemctl status cek-disk.service --no-pager\r
\`\`\`\r
\r
### 4. Membaca log dengan journalctl\r
\r
\`\`\`bash\r
journalctl -u ssh -n 30 --no-pager\r
journalctl -u ssh -f\r
journalctl -p err -b\r
journalctl --since "1 hour ago"\r
journalctl --since "2027-01-05 08:00" --until "2027-01-05 09:00"\r
journalctl -b -1\r
journalctl --disk-usage\r
\`\`\`\r
\r
| Opsi | Fungsi |\r
|---|---|\r
| \`-u unit\` | Log satu layanan |\r
| \`-f\` | Mengikuti log secara langsung |\r
| \`-p err\` | Hanya level error ke atas |\r
| \`-b\` | Log sejak boot saat ini (\`-b -1\` boot sebelumnya) |\r
| \`--since\` / \`--until\` | Rentang waktu |\r
\r
Log file teks:\r
\r
\`\`\`bash\r
tail -f /var/log/auth.log\r
grep "Failed password" /var/log/auth.log\r
\`\`\`\r
\r
### 5. Target boot\r
\r
\`\`\`bash\r
systemctl get-default\r
systemctl list-dependencies multi-user.target\r
\`\`\`\r
\r
## Output yang Diharapkan\r
\r
\`\`\`text\r
$ systemctl status cek-disk.service --no-pager\r
* cek-disk.service - Pencatat pemakaian disk\r
     Loaded: loaded (/etc/systemd/system/cek-disk.service; enabled; preset: enabled)\r
     Active: active (running) since Sat 2027-01-02 09:12:41 WIB; 5s ago\r
   Main PID: 1421 (cek-disk.sh)\r
\`\`\`\r
\r
## Kesalahan Umum\r
\r
- **Lupa \`systemctl daemon-reload\`:** Perubahan file unit tidak terbaca.\r
- **Skrip tidak executable:** Layanan gagal dengan \`status=203/EXEC\`.\r
- **Mengira \`start\` berarti aktif saat boot:** Perlu \`enable\`.\r
- **Terlalu cepat memakai \`kill -9\`:** Proses tidak sempat membersihkan resource.\r
- **Salah menyebut nama unit:** Cek dengan \`systemctl list-units | grep nama\`.\r
\r
## Troubleshooting\r
\r
Jika layanan gagal berjalan:\r
\r
1. \`systemctl status namalayanan --no-pager\` dan baca baris \`Active\` serta log singkatnya.\r
2. \`journalctl -xeu namalayanan\` untuk detail error.\r
3. Uji sintaks konfigurasi bila tersedia (\`nginx -t\`, \`named-checkconf\`).\r
4. Cek port bentrok: \`ss -tulpn | grep :80\`.\r
5. Cek permission dan path pada \`ExecStart\`.\r
\r
## Latihan Praktik\r
\r
1. Hentikan dan nonaktifkan layanan \`ssh\`, buktikan statusnya, lalu aktifkan kembali (lakukan dari konsol VM, bukan dari sesi SSH).\r
2. Buat service \`cek-disk\` seperti contoh dan pastikan hidup otomatis setelah reboot.\r
3. Temukan 10 baris terakhir percobaan login gagal dari \`journalctl\` atau \`auth.log\`.\r
4. Jalankan \`sleep 600 &\`, cari PID-nya, lalu hentikan.\r
\r
## Checklist Pengetahuan\r
\r
- [ ] Saya dapat melihat dan menghentikan proses dengan benar\r
- [ ] Saya paham perbedaan \`start\`, \`enable\`, \`reload\`, dan \`restart\`\r
- [ ] Saya dapat membuat unit service sederhana\r
- [ ] Saya dapat menyaring log dengan \`journalctl\`\r
`,"../content/linux/raid-dan-lvm.md":`---
title: Pengenalan RAID dan LVM
month: 2027-01
order: 3
difficulty: Menengah
duration: 55 menit
prerequisites: Manajemen storage, partisi, mount, dan fstab
summary: Memahami level RAID 0/1/5/10 dan membuat RAID 1 dengan mdadm, serta memakai LVM (PV, VG, LV) untuk membuat, memperbesar, dan memperkecil volume tanpa mengganggu layanan.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan perbedaan RAID 0, 1, 5, dan 10 beserta toleransi kegagalannya.
- Membuat dan memantau array RAID 1 dengan \`mdadm\`.
- Membuat Physical Volume, Volume Group, dan Logical Volume dengan LVM.
- Memperbesar Logical Volume beserta filesystem-nya, dan menambah disk ke Volume Group.

## Prasyarat

- Materi Manajemen Storage, Partisi, Mount, dan fstab.
- VM Debian dengan minimal 3 disk tambahan kosong masing-masing 2 GB (misalnya \`sdb\`, \`sdc\`, \`sdd\`), dan snapshot VM sudah diambil.

## Penjelasan Konsep

**RAID** (*Redundant Array of Independent Disks*) menggabungkan beberapa disk untuk kecepatan, keandalan, atau keduanya.

| Level | Minimal disk | Kapasitas usable | Toleransi gagal | Keterangan |
|---|---|---|---|---|
| RAID 0 | 2 | Total semua disk | 0 disk | Cepat, tanpa redundansi |
| RAID 1 | 2 | Satu disk (mirror) | 1 disk | Data disalin ke semua disk |
| RAID 5 | 3 | N-1 disk | 1 disk | Paritas terdistribusi |
| RAID 10 | 4 | Setengah total | 1 disk per mirror | Gabungan mirror dan stripe |

> [!NOTE]
> RAID bukan pengganti backup. Jika file terhapus atau terkena ransomware, RAID ikut menyalin kesalahan tersebut.

**LVM** (*Logical Volume Manager*) menambah lapisan fleksibel di atas disk fisik:

\`\`\`text
Disk/Partisi --> PV (Physical Volume) --> VG (Volume Group) --> LV (Logical Volume) --> Filesystem
\`\`\`

| Komponen | Perintah | Fungsi |
|---|---|---|
| PV | \`pvcreate\`, \`pvs\` | Menandai disk untuk dipakai LVM |
| VG | \`vgcreate\`, \`vgs\` | Kumpulan PV sebagai satu kolam ruang |
| LV | \`lvcreate\`, \`lvs\` | Volume yang diformat dan di-mount |

Keunggulan LVM: ukuran volume dapat diubah saat sistem berjalan dan disk baru dapat ditambahkan ke kolam yang sama.

## Contoh Praktis

Server \`srv1\` membutuhkan penyimpanan \`/data\` yang bisa membesar seiring pertambahan file. Dua disk dijadikan LVM (VG \`vg_data\`, LV \`lv_web\` 3 GB), lalu setelah penuh, disk ketiga ditambahkan dan LV diperbesar tanpa unmount. Sebagai pembanding, dua disk lain dibuat RAID 1 untuk data penting.

## Perintah dan Konfigurasi

### 1. Memasang alat

\`\`\`bash
apt update
apt install -y mdadm lvm2
\`\`\`

### 2. RAID 1 dengan mdadm

\`\`\`bash
lsblk
mdadm --create /dev/md0 --level=1 --raid-devices=2 /dev/sdc /dev/sdd
cat /proc/mdstat
mdadm --detail /dev/md0
mkfs.ext4 /dev/md0
mkdir -p /raid
mount /dev/md0 /raid
\`\`\`

Simpan konfigurasi agar array dikenali saat boot:

\`\`\`bash
mdadm --detail --scan >> /etc/mdadm/mdadm.conf
update-initramfs -u
blkid /dev/md0
\`\`\`

Tambahkan ke \`/etc/fstab\` memakai UUID dari \`blkid\`:

\`\`\`text
UUID=ISI-UUID-MD0  /raid  ext4  defaults,nofail  0  2
\`\`\`

Simulasi kerusakan dan penggantian disk:

\`\`\`bash
mdadm /dev/md0 --fail /dev/sdd
mdadm /dev/md0 --remove /dev/sdd
mdadm /dev/md0 --add /dev/sdd
cat /proc/mdstat
\`\`\`

### 3. Membuat LVM

\`\`\`bash
pvcreate /dev/sdb
vgcreate vg_data /dev/sdb
lvcreate -n lv_web -L 1G vg_data
mkfs.ext4 /dev/vg_data/lv_web
mkdir -p /data
mount /dev/vg_data/lv_web /data
pvs
vgs
lvs
\`\`\`

Baris fstab (path mapper atau UUID):

\`\`\`text
/dev/vg_data/lv_web  /data  ext4  defaults  0  2
\`\`\`

### 4. Memperbesar LV

Jika VG masih punya ruang kosong:

\`\`\`bash
lvextend -L +500M /dev/vg_data/lv_web
resize2fs /dev/vg_data/lv_web
df -h /data
\`\`\`

Perintah ringkas yang memperbesar LV dan filesystem sekaligus:

\`\`\`bash
lvextend -r -L +500M /dev/vg_data/lv_web
\`\`\`

Menambah disk baru ke VG saat ruang habis:

\`\`\`bash
pvcreate /dev/sde
vgextend vg_data /dev/sde
lvextend -r -l +100%FREE /dev/vg_data/lv_web
\`\`\`

> [!WARNING]
> Memperkecil LV berisiko kehilangan data dan butuh unmount serta \`resize2fs\`/\`e2fsck\` lebih dulu. Selalu backup sebelum memperkecil. Memperbesar jauh lebih aman.

### 5. Snapshot LVM (opsional)

\`\`\`bash
lvcreate -s -n snap_web -L 200M /dev/vg_data/lv_web
lvs
lvremove /dev/vg_data/snap_web
\`\`\`

## Output yang Diharapkan

\`\`\`text
$ cat /proc/mdstat
md0 : active raid1 sdd[1] sdc[0]
      2094080 blocks super 1.2 [2/2] [UU]
\`\`\`

\`[UU]\` berarti kedua disk sehat. \`[U_]\` berarti satu disk hilang atau gagal.

\`\`\`text
$ lvs
  LV     VG      Attr       LSize
  lv_web vg_data -wi-ao---- 1.49g
\`\`\`

## Kesalahan Umum

- **Memperbesar LV tanpa \`resize2fs\`:** Ukuran LV bertambah, tetapi filesystem tetap kecil. Gunakan opsi \`-r\`.
- **Tidak menyimpan \`mdadm.conf\`:** Array bisa bernama \`md127\` setelah reboot.
- **Membuat RAID pada disk yang berisi data:** Data hilang.
- **Menganggap RAID sebagai backup:** Penghapusan file ikut tersalin ke semua disk.
- **Lupa \`nofail\` pada fstab RAID:** Boot tersendat bila array tidak aktif.
- **Salah memberi nama VG/LV:** Path \`/dev/vg/lv\` salah ketik membuat perintah gagal.

## Troubleshooting

Jika RAID atau LVM bermasalah:

1. \`cat /proc/mdstat\` dan \`mdadm --detail /dev/md0\` untuk status array.
2. \`lsblk\` untuk memastikan disk terdeteksi dan tidak dipakai ganda.
3. \`pvs\`, \`vgs\`, \`lvs\` untuk memeriksa ketiga lapisan LVM.
4. Jika VG tidak muncul setelah reboot: \`vgchange -ay\`.
5. Jika \`lvextend\` bilang ruang tidak cukup: cek \`vgs\` kolom \`VFree\`, tambah PV bila perlu.

## Latihan Praktik

1. Buat RAID 1 dari dua disk, mount di \`/raid\`, simulasikan satu disk gagal, lalu pulihkan.
2. Buat VG \`vg_data\` dan LV \`lv_web\` 1 GB di \`/data\` dengan fstab permanen.
3. Isi \`/data\` dengan file besar hingga hampir penuh, tambahkan disk baru, lalu perbesar LV tanpa unmount.
4. Jelaskan kapan memilih RAID 5 dibanding RAID 10 untuk server file.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan level RAID 0, 1, 5, dan 10
- [ ] Saya dapat membuat dan memantau RAID 1 dengan mdadm
- [ ] Saya dapat membuat PV, VG, dan LV serta me-mount-nya permanen
- [ ] Saya dapat memperbesar LV dan menambah disk ke VG
`,"../content/linux/review-konfigurasi-inti-dan-checklist-cepat.md":`---
title: Review Konfigurasi Inti Linux dan Checklist Verifikasi Cepat
month: 2027-05
order: 1
difficulty: Lanjutan
duration: 60 menit
prerequisites: Seluruh materi Linux Desember sampai April
summary: Peta cepat lokasi berkas konfigurasi inti Debian (jaringan, DNS, DHCP, web, Samba, SSH, nftables, cron, fstab), perintah validasi dan verifikasi per layanan, daftar kesalahan paling sering saat lomba, dan checklist akhir sebelum waktu habis.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menyebutkan lokasi berkas konfigurasi inti setiap layanan tanpa mencari.
- Memvalidasi konfigurasi sebelum memuat ulang layanan.
- Menjalankan verifikasi cepat untuk membuktikan setiap layanan berfungsi.
- Mengenali kesalahan yang paling sering menghilangkan poin dan menghindarinya.

## Prasyarat

- Seluruh materi Linux Desember sampai April, termasuk Integrasi Layanan dan Troubleshooting Server.

## Penjelasan Konsep

Pada tahap akhir, kecepatan ditentukan oleh seberapa hafal peserta terhadap lokasi berkas dan perintah validasi. Waktu yang terbuang untuk mencari berkas sering lebih besar daripada waktu mengonfigurasi.

Prinsip kerja cepat:

- Hafalkan peta berkas, bukan isi berkas. Isi dapat dilihat dari contoh bawaan.
- **Validasi sebelum restart**, lalu **verifikasi sesudah restart**.
- Setiap layanan selesai harus langsung dibuktikan dari sisi client.
- Layanan harus \`enable\`, bukan hanya \`start\`, agar bertahan setelah reboot.

## Contoh Praktis

Soal meminta DNS, web HTTPS, Samba, firewall, dan backup pada satu server dalam satu sesi. Peserta yang hafal peta berkas langsung membuka berkas yang tepat, memvalidasi, memuat ulang, lalu memverifikasi dari client sebelum berpindah ke layanan berikutnya.

## Perintah dan Konfigurasi

### 1. Peta berkas konfigurasi inti

| Area | Berkas atau direktori | Validasi | Layanan |
|---|---|---|---|
| Hostname | \`/etc/hostname\`, \`/etc/hosts\` | \`hostnamectl\` | - |
| IP statis | \`/etc/network/interfaces\` | \`ip -br addr\` | \`networking\` |
| DNS client | \`/etc/resolv.conf\` | \`dig\`, \`getent hosts\` | - |
| DNS server | \`/etc/bind/named.conf.options\`, \`named.conf.local\`, berkas zona | \`named-checkconf\`, \`named-checkzone\` | \`named\` |
| DHCP server | \`/etc/dhcp/dhcpd.conf\`, \`/etc/default/isc-dhcp-server\` | \`dhcpd -t -cf /etc/dhcp/dhcpd.conf\` | \`isc-dhcp-server\` |
| Apache | \`/etc/apache2/sites-available/\`, \`sites-enabled/\` | \`apachectl configtest\` | \`apache2\` |
| Nginx | \`/etc/nginx/sites-available/\` | \`nginx -t\` | \`nginx\` |
| Sertifikat | \`/etc/ssl/\` (lokasi yang dipilih sendiri) | \`openssl x509 -noout -subject -dates\` | - |
| Samba | \`/etc/samba/smb.conf\` | \`testparm\` | \`smbd\` |
| SSH | \`/etc/ssh/sshd_config\`, \`sshd_config.d/\` | \`sshd -t\`, \`sshd -T\` | \`ssh\` |
| Firewall | \`/etc/nftables.conf\` | \`nft -c -f /etc/nftables.conf\` | \`nftables\` |
| OpenVPN | \`/etc/openvpn/server/\` | \`journalctl -u openvpn-server@server\` | \`openvpn-server@server\` |
| Disk dan mount | \`/etc/fstab\` | \`mount -a\`, \`findmnt --verify\` | - |
| Penjadwalan | \`crontab -e\`, \`/etc/cron.d/\` | \`crontab -l\` | \`cron\` |
| User dan grup | \`/etc/passwd\`, \`/etc/group\` | \`id <user>\` | - |

> [!TIP]
> Nama unit layanan dapat berbeda antar paket. Jika ragu, jalankan \`systemctl list-unit-files | grep -i <kata>\`.

### 2. Pola validasi, muat ulang, verifikasi

\`\`\`bash
named-checkconf && named-checkzone lks.local /etc/bind/db.lks.local
systemctl restart named
systemctl is-active named
dig @127.0.0.1 www.lks.local +short
\`\`\`

Pola yang sama berlaku untuk layanan lain: validasi dengan perintah bawaannya, restart atau reload, cek status, lalu uji dari sisi pengguna.

### 3. Verifikasi cepat per layanan

\`\`\`bash
ip -br addr && ip route
ss -tulpn
systemctl --failed
systemctl is-enabled named apache2 smbd nftables ssh cron
dig @192.168.30.10 www.lks.local +short
dig @192.168.30.10 -x 192.168.30.10 +short
curl -I https://www.lks.local
smbclient -L //192.168.30.10 -N
nft list ruleset | head -40
sshd -T | grep -Ei 'permitrootlogin|passwordauthentication|allowusers'
ls -lh /backup
crontab -l
df -h && findmnt /data
\`\`\`

### 4. Daftar kesalahan yang paling sering menghilangkan poin

| Kesalahan | Cara menghindari |
|---|---|
| Layanan hanya \`start\`, tidak \`enable\` | \`systemctl enable --now\` sejak awal |
| Serial zona DNS tidak dinaikkan | Naikkan serial setiap mengubah zona |
| Typo titik koma atau titik di akhir nama zona | Selalu jalankan \`named-checkzone\` |
| Izin direktori web atau share salah | \`namei -l\` pada jalur berkas |
| Firewall dikerjakan di awal | Kerjakan di akhir, setelah snapshot |
| SSH dimatikan password sebelum kunci terbukti | Uji login kunci di sesi kedua |
| Entri \`fstab\` tidak diuji | \`mount -a\` sebelum reboot |
| Tidak reboot untuk uji akhir | Sisakan 10 menit terakhir untuk reboot dan verifikasi |
| Tidak membaca soal sampai selesai | Tandai kata *harus*, *hanya*, *tidak boleh* |
| Nama, port, atau path berbeda dari soal | Salin nama persis seperti pada dokumen |

### 5. Checklist akhir sebelum waktu habis

\`\`\`text
[ ] Semua layanan: active dan enabled
[ ] IP, hostname, dan DNS sesuai dokumen
[ ] Forward dan reverse DNS lulus uji
[ ] Situs dan sertifikat dapat diakses dari client
[ ] Samba: setiap share diuji dengan user yang benar dan yang salah
[ ] Firewall: hanya port yang diminta terbuka
[ ] SSH: kunci berhasil, root dan password sesuai kebijakan
[ ] Backup dan jadwal terpasang
[ ] Reboot dilakukan dan seluruh uji diulang
\`\`\`

## Output yang Diharapkan

\`\`\`text
$ systemctl is-enabled named apache2 smbd nftables ssh cron
enabled
enabled
enabled
enabled
enabled
enabled
\`\`\`

\`\`\`text
$ systemctl --failed
0 loaded units listed.
\`\`\`

## Kesalahan Umum

- **Mengubah berkas tanpa validasi:** Layanan gagal start dan waktu habis untuk mencari penyebab.
- **Menghafal isi berkas, bukan lokasi:** Salah mengetik parameter dan lambat mencari berkas.
- **Hanya menguji dari server:** Masalah firewall dan izin dari sisi client tidak terlihat.
- **Melewatkan uji setelah reboot:** Konfigurasi sementara tidak terdeteksi.

## Troubleshooting

Jika layanan tidak berjalan setelah dimuat ulang:

1. \`systemctl status <layanan> --no-pager\` dan \`journalctl -u <layanan> --no-pager | tail -30\`.
2. Jalankan perintah validasi untuk layanan tersebut.
3. Bandingkan dengan cadangan \`.bak\` bila ada.
4. Periksa port dengan \`ss -tulpn\` dan firewall dengan \`nft list ruleset\`.

## Latihan Praktik

1. Tuliskan dari ingatan peta berkas konfigurasi untuk DNS, DHCP, web, Samba, SSH, dan nftables, lalu cocokkan dengan tabel.
2. Ukur waktu yang dibutuhkan untuk memvalidasi dan memverifikasi seluruh layanan memakai daftar perintah cepat.
3. Siapkan skrip \`cek-layanan.sh\` pribadi dari materi integrasi dan sesuaikan dengan layanan yang sering keluar.
4. Lakukan satu putaran penuh dengan reboot di akhir dan catat butir yang gagal.

## Checklist Pengetahuan

- [ ] Saya hafal lokasi berkas konfigurasi inti setiap layanan
- [ ] Saya selalu memvalidasi sebelum restart dan memverifikasi sesudahnya
- [ ] Saya dapat memverifikasi seluruh layanan kurang dari 10 menit
- [ ] Saya mengenali kesalahan yang paling sering terjadi dan cara menghindarinya
`,"../content/linux/setup-vmware-esxi.md":`---
title: Setup VMware ESXi dan Membuat VM Debian
month: 2026-12
order: 2
difficulty: Pemula â†’ Menengah
duration: 50 menit
prerequisites: VMware Workstation sudah terpasang dan paham mode jaringan VM (materi Setup VMware Workstation)
summary: Memasang VMware ESXi 8 sebagai hypervisor Tipe 1 (nested di Workstation), mengatur management network, datastore, virtual switch, port group, lalu membuat VM Debian lewat vSphere Host Client.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan peran ESXi sebagai hypervisor Tipe 1 dan komponen utamanya (datastore, vSwitch, port group).
- Memasang ESXi pada VM nested di VMware Workstation.
- Mengatur management network melalui DCUI dan masuk ke vSphere Host Client lewat browser.
- Membuat datastore, mengunggah ISO, membuat VM Debian, dan mengelola snapshot.

## Prasyarat

- Materi **Setup VMware Workstation** sudah dipahami.
- Host dengan RAM minimal 16 GB (ESXi sendiri memakai 8 GB pada lab ini, sisanya untuk VM di dalamnya).
- File ISO VMware ESXi 8.x dan ISO Debian 12. Unduh ISO ESXi dari portal resmi Broadcom sesuai lisensi yang Anda miliki.

## Penjelasan Konsep

**ESXi** adalah hypervisor Tipe 1 (bare-metal): langsung dipasang di hardware server tanpa sistem operasi host. Pada lomba atau lingkungan produksi, ESXi dipakai untuk menjalankan banyak server virtual dalam satu mesin fisik.

Komponen yang wajib dipahami:

| Komponen | Fungsi |
|---|---|
| **DCUI** | Layar konsol teks ESXi untuk mengatur password root dan management network |
| **VMkernel adapter (\`vmk0\`)** | Antarmuka IP management ESXi |
| **Datastore** | Penyimpanan tempat file VM, ISO, dan snapshot disimpan |
| **Virtual Switch (vSwitch)** | Switch virtual yang menghubungkan VM ke NIC fisik (\`vmnic\`) |
| **Port Group** | Kelompok port pada vSwitch yang dapat diberi VLAN ID |
| **vSphere Host Client** | Antarmuka web untuk mengelola satu host ESXi (\`https://IP-ESXi\`) |

Hubungan jaringannya:

\`\`\`text
VM (vNIC) --> Port Group --> vSwitch --> vmnic (NIC fisik) --> jaringan
\`\`\`

> [!NOTE]
> vCenter Server dipakai untuk mengelola banyak host sekaligus. Untuk persiapan LKS cukup menguasai pengelolaan satu host lewat Host Client.

## Contoh Praktis

Skenario lab:

- ESXi berjalan sebagai VM nested di Workstation dengan hostname \`esxi01\`.
- Management IP: \`192.168.10.5/26\`, gateway \`192.168.10.1\`, terhubung ke \`VMnet1\` (Host-only).
- Di dalam ESXi dibuat VM Debian \`srv1\` yang memakai port group \`LAN-LAB\`.
- Host (laptop) membuka \`https://192.168.10.5\` untuk mengelola ESXi.

## Perintah dan Konfigurasi

### 1. Membuat VM ESXi di Workstation

Buat VM baru dengan **Guest OS: VMware ESXi 8.x** (kategori *Other*), lalu atur:

| Pengaturan | Nilai yang disarankan |
|---|---|
| vCPU | 2 atau lebih |
| RAM | 8 GB |
| Disk 1 (boot dan datastore) | 80 GB |
| Network Adapter | Host-only \`VMnet1\` (tambah NAT bila butuh internet) |
| Virtualization engine | Centang **Virtualize Intel VT-x/EPT or AMD-V/RVI** |

> [!IMPORTANT]
> Opsi **Virtualize Intel VT-x/EPT or AMD-V/RVI** wajib aktif. Tanpa opsi ini ESXi terpasang tetapi VM di dalamnya tidak dapat dinyalakan.

### 2. Instalasi ESXi

1. Boot dari ISO ESXi, pilih **ESXi-8.x Installer**.
2. Terima lisensi (\`F11\`), pilih disk 80 GB sebagai target instalasi.
3. Pilih layout keyboard dan isi **password root**.
4. Tekan \`F11\` untuk memasang, lalu keluarkan ISO dan reboot.

### 3. Mengatur management network lewat DCUI

Setelah boot, tekan \`F2\` dan login sebagai \`root\`, kemudian:

1. **Configure Management Network > IPv4 Configuration**: pilih **Set static IPv4 address**.
2. Isi \`192.168.10.5\`, subnet mask \`255.255.255.192\`, gateway \`192.168.10.1\`.
3. **DNS Configuration**: isi hostname \`esxi01\`.
4. Tekan \`Esc\`, konfirmasi \`Y\` untuk menerapkan perubahan.
5. Gunakan **Test Management Network** untuk menguji gateway.

Dari host, pastikan adapter VMnet1 berada di subnet yang sama, misalnya \`192.168.10.2/26\`, lalu buka di browser:

\`\`\`text
https://192.168.10.5
\`\`\`

Peringatan sertifikat self-signed adalah normal; lanjutkan dan login dengan \`root\`.

### 4. Menambah datastore

Jika disk belum menjadi datastore: **Storage > Datastores > New datastore > Create new VMFS datastore**, beri nama \`datastore1\`, pilih disk, gunakan seluruh ruang.

### 5. Mengunggah ISO Debian

**Storage > datastore1 > Datastore browser > Create directory** \`iso\`, masuk folder tersebut, klik **Upload**, pilih ISO Debian 12.

### 6. Membuat vSwitch dan Port Group

- **Networking > Virtual switches > Add standard virtual switch**: nama \`vSwitch-LAB\`, pilih uplink \`vmnic1\` bila ada adapter kedua.
- **Networking > Port groups > Add port group**: nama \`LAN-LAB\`, VLAN ID \`0\`, virtual switch \`vSwitch-LAB\`.

Secara bawaan ESXi sudah memiliki \`vSwitch0\` dengan port group \`VM Network\` dan \`Management Network\`, sehingga untuk lab sederhana Anda dapat memakai \`VM Network\`.

### 7. Membuat VM Debian

**Virtual Machines > Create / Register VM > Create a new virtual machine**:

| Pengaturan | Nilai |
|---|---|
| Guest OS family / version | Linux / Debian GNU/Linux 12 (64-bit) |
| Storage | \`datastore1\` |
| CPU / Memory | 1 vCPU / 1024 MB |
| Hard disk | 20 GB, Thin provisioned |
| Network adapter | \`LAN-LAB\` atau \`VM Network\` |
| CD/DVD | Datastore ISO file, pilih ISO Debian |

Nyalakan VM, buka konsol (**Console > Launch web console**), lalu lanjutkan instalasi Debian seperti pada materi instalasi Debian.

### 8. Snapshot VM

**Actions > Snapshots > Take snapshot**, isi nama \`bersih-setelah-instal\`. Gunakan **Manage snapshots** untuk restore atau hapus.

### 9. Perintah dasar lewat SSH ke ESXi (opsional)

Aktifkan SSH: **Host > Actions > Services > Enable Secure Shell (SSH)**. Setelah itu:

\`\`\`bash
ssh root@192.168.10.5
esxcli system version get
esxcli network ip interface ipv4 get
esxcli network vswitch standard list
vim-cmd vmsvc/getallvms
\`\`\`

## Output yang Diharapkan

\`\`\`text
   Product: VMware ESXi
   Version: 8.0.x
\`\`\`

\`\`\`text
Name  IPv4 Address  IPv4 Netmask     IPv4 Broadcast  Address Type  Gateway       DHCP DNS
----  ------------  ---------------  --------------  ------------  ------------  --------
vmk0  192.168.10.5  255.255.255.192  192.168.10.63   STATIC        192.168.10.1  false
\`\`\`

Di Host Client, VM \`srv1\` berstatus *Powered on* dan konsol menampilkan installer atau login Debian.

## Kesalahan Umum

- **Lupa mengaktifkan Virtualize VT-x/EPT:** VM di dalam ESXi gagal menyala.
- **RAM ESXi terlalu kecil:** Installer gagal atau host tidak stabil. Gunakan 8 GB untuk lab.
- **Subnet adapter host tidak sama dengan management IP:** Browser tidak bisa membuka Host Client.
- **Port group tidak terhubung ke uplink yang benar:** VM tidak punya konektivitas keluar.
- **Menghapus datastore atau file VM lewat browser tanpa memeriksa:** VM menjadi *orphaned*.

## Troubleshooting

Jika Host Client tidak bisa diakses:

1. Di DCUI, jalankan **Test Management Network** dan pastikan gateway merespons.
2. Cek IP adapter VMnet1 di host dan pastikan satu subnet dengan \`192.168.10.5\`.
3. Ping \`192.168.10.5\` dari host. Jika gagal, periksa firewall host dan koneksi adapter VM ESXi.
4. Pastikan alamat URL memakai \`https://\`, bukan \`http://\`.

Jika VM di dalam ESXi tidak mau menyala, cek ulang opsi virtualisasi pada VM ESXi di Workstation dan pastikan fitur Hyper-V di Windows tidak bentrok.

## Latihan Praktik

1. Pasang ESXi nested dengan IP management \`192.168.10.5/26\` dan hostname \`esxi01\`.
2. Buat port group \`LAN-LAB\` dan VM Debian \`srv1\` yang terhubung ke port group tersebut.
3. Ambil snapshot VM, ubah konfigurasi, lalu kembalikan snapshot dan jelaskan hasilnya.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan perbedaan ESXi dan VMware Workstation
- [ ] Saya dapat mengatur management network ESXi lewat DCUI
- [ ] Saya dapat membuat datastore, port group, dan VM Debian di Host Client
- [ ] Saya dapat mengambil dan mengembalikan snapshot VM
`,"../content/linux/setup-vmware-workstation.md":`---
title: Setup VMware Workstation untuk Lab Linux dan Network
month: 2026-12
order: 1
difficulty: Pemula
duration: 40 menit
prerequisites: PC/laptop dengan CPU mendukung virtualisasi (Intel VT-x atau AMD-V), RAM minimal 8 GB, dan ruang disk kosong minimal 60 GB
summary: Memasang VMware Workstation, mengatur Virtual Network Editor (Bridged, NAT, Host-only), membuat VM Debian, serta memakai snapshot dan clone untuk lab.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan fungsi hypervisor Tipe 2 dan perbedaannya dengan hypervisor Tipe 1 (ESXi).
- Memasang VMware Workstation dan memastikan virtualisasi hardware aktif.
- Memilih mode jaringan VM (Bridged, NAT, Host-only, LAN Segment) sesuai kebutuhan topologi.
- Membuat VM Debian Server dengan spesifikasi yang tepat, lalu memakai snapshot dan clone.

## Prasyarat

- Laptop/PC dengan fitur virtualisasi aktif di BIOS/UEFI (**Intel VT-x** atau **AMD-V**).
- RAM minimal 8 GB (disarankan 16 GB bila menjalankan beberapa VM sekaligus).
- File ISO Debian 12 (disarankan \`netinst\` atau DVD-1).
- Installer VMware Workstation. Lisensi dan cara unduh mengikuti kebijakan Broadcom saat ini, jadi periksa portal resmi VMware by Broadcom.

## Penjelasan Konsep

**Hypervisor** adalah perangkat lunak yang membagi sumber daya fisik (CPU, RAM, disk, NIC) menjadi beberapa mesin virtual (VM). Ada dua tipe:

| Tipe | Contoh | Berjalan di atas | Penggunaan |
|---|---|---|---|
| Tipe 1 (bare-metal) | VMware ESXi, Proxmox | Langsung di hardware | Server produksi dan lab server |
| Tipe 2 (hosted) | VMware Workstation, VirtualBox | Sistem operasi host (Windows/Linux) | Lab di laptop peserta |

Untuk latihan ITNSA, Workstation dipakai karena praktis: semua topologi (Debian + router virtual) bisa dijalankan di satu laptop.

VMware Workstation menyediakan **jaringan virtual** lewat *Virtual Network Editor*:

| Mode | VMnet default | Perilaku | Kapan dipakai |
|---|---|---|---|
| Bridged | VMnet0 | VM tampil sebagai perangkat di LAN fisik yang sama dengan host | VM perlu diakses perangkat lain di jaringan fisik |
| NAT | VMnet8 | VM berbagi internet host lewat NAT, jaringannya terpisah | VM butuh internet untuk \`apt\` |
| Host-only | VMnet1 | VM hanya bisa berkomunikasi dengan host dan VM lain di VMnet yang sama | Lab tertutup tanpa internet |
| LAN Segment | per-VM | Segmen privat antar VM tanpa melibatkan host | Topologi multi-VM terisolasi |

> [!NOTE]
> Pada lomba, topologi biasanya tertutup. Biasakan memakai **Host-only atau LAN Segment** untuk jaringan lab, dan tambahkan satu adapter **NAT** hanya saat perlu mengunduh paket.

## Contoh Praktis

Skenario lab Desember:

- VM \`srv1\` (Debian 12) dengan dua adapter: adapter 1 NAT (untuk \`apt\`), adapter 2 Host-only \`VMnet1\` (jaringan lab \`192.168.10.0/26\`).
- Host Windows/Linux Anda berperan sebagai PC client yang melakukan SSH ke \`srv1\`.

## Perintah dan Konfigurasi

### 1. Memastikan virtualisasi aktif

Di Windows, buka **Task Manager > Performance > CPU** dan cek \`Virtualization: Enabled\`. Jika \`Disabled\`, aktifkan Intel VT-x / AMD-V (SVM Mode) di BIOS/UEFI.

Di host Linux:

\`\`\`bash
grep -Ec '(vmx|svm)' /proc/cpuinfo
\`\`\`

Hasil lebih dari \`0\` berarti CPU mendukung virtualisasi.

> [!WARNING]
> Di Windows, fitur **Hyper-V**, **Virtual Machine Platform**, dan **Windows Hypervisor Platform** dapat bentrok dengan VM nested atau menurunkan performa Workstation. Jika VM gagal menyala dengan pesan terkait Hyper-V, nonaktifkan fitur tersebut lalu reboot.

### 2. Instalasi VMware Workstation

1. Jalankan installer sebagai Administrator, lalu ikuti wizard sampai selesai.
2. Reboot jika diminta.
3. Buka Workstation dan pilih mode lisensi sesuai yang Anda miliki.

### 3. Mengatur Virtual Network Editor

Buka **Edit > Virtual Network Editor > Change Settings** (butuh hak Administrator).

1. Pilih \`VMnet1\` (Host-only), centang **Connect a host virtual adapter to this network**.
2. **Matikan** opsi **Use local DHCP service to distribute IP address to VMs** agar tidak bentrok dengan DHCP server lab Anda.
3. Ubah **Subnet IP** menjadi \`192.168.10.0\` dan **Subnet mask** \`255.255.255.192\` sesuai rencana subnetting.
4. Biarkan \`VMnet8\` (NAT) memakai DHCP bawaan untuk akses internet.

### 4. Membuat VM Debian Server

Pilih **File > New Virtual Machine > Custom (advanced)**, lalu isi:

| Pengaturan | Nilai yang disarankan |
|---|---|
| Guest OS | Linux, versi Debian 12.x 64-bit |
| vCPU | 1-2 |
| RAM | 1024-2048 MB |
| Disk | 20 GB, SCSI/NVMe, *Store as a single file* tidak wajib |
| Network Adapter 1 | NAT |
| Network Adapter 2 (tambahkan setelahnya) | Host-only (\`VMnet1\`) |
| CD/DVD | Use ISO image, arahkan ke ISO Debian |

Setelah VM dibuat, tambahkan adapter kedua lewat **VM > Settings > Add > Network Adapter**.

### 5. Snapshot dan Clone

- **Snapshot**: \`VM > Snapshot > Take Snapshot\` sebelum mengubah konfigurasi besar (misalnya firewall atau LVM). Jika konfigurasi rusak, gunakan **Revert to Snapshot**.
- **Clone**: \`VM > Manage > Clone\`, pilih **Create a full clone** untuk membuat server kedua (misalnya \`srv2\`) dari \`srv1\` yang sudah dasar.

> [!TIP]
> Buat snapshot bernama \`bersih-setelah-instal\` tepat setelah Debian selesai dipasang. Snapshot ini menghemat waktu saat Anda ingin mengulang lab dari nol.

### 6. Mengecek nama interface di dalam VM

Adapter virtual default Workstation membuat interface bernama berbeda tergantung tipe NIC:

\`\`\`bash
ip link
\`\`\`

Biasanya terlihat \`ens33\` (NIC e1000) atau \`ens160\` (NIC vmxnet3). Pakai nama yang muncul di VM Anda pada file \`/etc/network/interfaces\`.

## Output yang Diharapkan

\`\`\`text
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN
2: ens33: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc fq_codel state UP
3: ens36: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc fq_codel state UP
\`\`\`

Dua adapter muncul: satu untuk NAT dan satu untuk Host-only. Dari host, adapter \`VMware Network Adapter VMnet1\` memiliki IP dalam subnet \`192.168.10.0/26\`.

## Kesalahan Umum

- **DHCP bawaan VMnet1 tetap aktif:** VM lab mendapat IP dari VMware, bukan dari DHCP server yang sedang dibangun, sehingga hasil uji menyesatkan.
- **Memakai Bridged di jaringan sekolah:** IP VM bentrok atau diblokir oleh jaringan fisik. Gunakan Host-only atau NAT untuk lab.
- **Alokasi RAM berlebihan:** Total RAM semua VM melebihi RAM host membuat laptop lambat dan VM crash.
- **Mengira nama interface selalu \`ens33\`:** Nama berubah mengikuti tipe NIC dan urutan slot PCI. Selalu cek dengan \`ip link\`.
- **Tidak membuat snapshot:** Konfigurasi yang salah memaksa instal ulang VM.

## Troubleshooting

Jika VM tidak bisa berkomunikasi dengan host:

1. Pastikan adapter VM terhubung (\`Connected\` dan \`Connect at power on\` tercentang pada Settings).
2. Di Windows, cek adapter \`VMware Network Adapter VMnet1\` aktif dan IP-nya sesuai subnet lab.
3. Pastikan IP VM berada dalam subnet yang sama dengan adapter host VMnet1.
4. Cek firewall host; izinkan ICMP atau SSH dari jaringan VMnet1.
5. Jika VMware tidak mau menyala dengan error virtualisasi, periksa kembali BIOS dan fitur Hyper-V.

## Latihan Praktik

1. Atur \`VMnet1\` ke subnet \`192.168.10.0/26\` tanpa DHCP, lalu buktikan dengan \`ipconfig\` atau \`ip address\` di host.
2. Buat VM kosong dengan dua adapter (NAT dan Host-only) dan ambil snapshot sebelum instalasi.
3. Clone VM tersebut sebagai \`srv2\`, lalu jelaskan mengapa clone perlu mengganti hostname dan MAC address.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan perbedaan hypervisor Tipe 1 dan Tipe 2
- [ ] Saya dapat memilih mode jaringan VM yang tepat untuk suatu topologi
- [ ] Saya dapat mengatur Virtual Network Editor tanpa DHCP bawaan
- [ ] Saya dapat membuat snapshot dan clone VM
`,"../content/linux/ssh-hardening-backup-recovery.md":`---
title: SSH Hardening, Strategi Backup, dan Prosedur Recovery
month: 2027-03
order: 2
difficulty: Menengah
duration: 70 menit
prerequisites: Layanan SSH, user/group/permission, cron, dan firewall nftables
summary: Mengamankan SSH (autentikasi kunci, pembatasan user, parameter sshd), membuat backup terjadwal dengan tar dan rsync, memverifikasi hasil restore, serta memulihkan server dari kesalahan konfigurasi dan lupa password root.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menerapkan hardening SSH: login berbasis kunci, menonaktifkan login root, dan membatasi user.
- Membuat backup penuh dan inkremental dengan \`tar\` dan \`rsync\`, lalu menjadwalkannya dengan cron.
- Memverifikasi backup dengan melakukan restore ke lokasi uji.
- Memulihkan server dari kesalahan \`sshd_config\`, kesalahan \`/etc/fstab\`, dan lupa password root.

## Prasyarat

- Materi Instalasi dan IP Statis Debian serta layanan SSH.
- Materi Cron dan Bash Scripting.
- Materi Firewall nftables.
- Akses konsol VM dan snapshot VM sudah diambil.

## Penjelasan Konsep

SSH adalah pintu masuk administrasi server sehingga menjadi target utama serangan tebak password. Hardening mengurangi permukaan serangan dengan tiga prinsip:

| Prinsip | Penerapan |
|---|---|
| Autentikasi kuat | Login memakai kunci publik, password dinonaktifkan |
| Hak akses minimal | Root tidak boleh login langsung, hanya user tertentu yang diizinkan |
| Pembatasan percobaan | Batas percobaan login dan waktu tunggu sesi |

**Backup** melindungi dari kerusakan disk, kesalahan konfigurasi, dan penghapusan tidak sengaja. Backup yang belum pernah diuji restore belum dapat dianggap valid.

| Jenis | Cara kerja | Kelebihan | Kekurangan |
|---|---|---|---|
| Penuh | Menyalin seluruh data terpilih | Restore sederhana | Besar dan lama |
| Inkremental | Menyalin hanya perubahan sejak backup terakhir | Cepat dan hemat ruang | Restore butuh rantai backup |
| Sinkronisasi (\`rsync\`) | Menyamakan folder tujuan dengan sumber | Efisien untuk salinan berkala | Tanpa riwayat versi bila tidak diatur |

Prinsip 3-2-1: tiga salinan data, dua media berbeda, satu salinan di lokasi lain.

> [!WARNING]
> Jangan menutup sesi SSH yang sedang aktif sebelum Anda berhasil login dari sesi SSH kedua memakai konfigurasi baru. Kesalahan pada \`sshd_config\` dapat mengunci Anda dari server.

## Contoh Praktis

Server \`srv1\` (\`192.168.30.10\`) harus memenuhi kebijakan:

\`\`\`topology
title: SSH Hardening & Strategi Backup Server
subtitle: Administrasi jarak jauh berbasis SSH Key dan pengarsipan konfigurasi rutin
node admin [pc] "Admin PC" ip: SSH Key Auth @ 0,0
node srv [linux] "srv1" ip: 192.168.30.10 @ 1,0
node bk [server] "Arsip Backup" ip: /backup atau remote @ 2,0
link admin -. srv "SSH Hardened"
link srv -- bk "Backup Terjadwal"
note: Uji login menggunakan akun non-root dan SSH Key pada sesi terminal kedua sebelum menutup sesi pertama.
\`\`\`

- User \`peserta\` login ke SSH memakai kunci, tanpa password.
- User \`root\` tidak boleh login lewat SSH.
- Hanya user \`peserta\` dan \`admin\` yang boleh login.
- Direktori \`/etc\`, \`/var/www\`, dan \`/home\` dibackup setiap hari pukul 01.00 ke \`/backup\`.
- Backup lama lebih dari 7 hari dihapus otomatis.

## Perintah dan Konfigurasi

### 1. Membuat dan memasang kunci SSH

Di client:

\`\`\`bash
ssh-keygen -t ed25519 -C "peserta@client"
ssh-copy-id peserta@192.168.30.10
ssh peserta@192.168.30.10
\`\`\`

Pastikan login dengan kunci berhasil sebelum menonaktifkan password.

### 2. Hardening sshd

Debian modern membaca file tambahan di \`/etc/ssh/sshd_config.d/\`. Buat \`/etc/ssh/sshd_config.d/10-hardening.conf\`:

\`\`\`text
PermitRootLogin no
PasswordAuthentication no
PubkeyAuthentication yes
PermitEmptyPasswords no
AllowUsers peserta admin
MaxAuthTries 3
LoginGraceTime 30
ClientAliveInterval 300
ClientAliveCountMax 2
X11Forwarding no
\`\`\`

Periksa sintaks sebelum diterapkan:

\`\`\`bash
sshd -t
systemctl reload ssh
sshd -T | grep -Ei 'permitrootlogin|passwordauthentication|allowusers'
\`\`\`

> [!TIP]
> Perintah \`sshd -T\` menampilkan konfigurasi yang benar-benar aktif. Gunakan untuk membuktikan bahwa nilai Anda diterapkan, karena file bawaan dapat menimpa nilai lain.

Uji dari sesi baru:

\`\`\`bash
ssh root@192.168.30.10
ssh -o PubkeyAuthentication=no peserta@192.168.30.10
ssh peserta@192.168.30.10
\`\`\`

Dua percobaan pertama harus ditolak, yang ketiga berhasil.

### 3. Mengganti port SSH (opsional)

Jika soal meminta, tambahkan \`Port 2222\` pada file hardening, izinkan port itu di nftables, lalu reload:

\`\`\`bash
nft add rule inet filter input tcp dport 2222 accept
systemctl reload ssh
ss -tlnp | grep sshd
\`\`\`

Ingat menyimpan aturan nftables ke \`/etc/nftables.conf\` agar permanen.

### 4. Backup penuh dengan tar

\`\`\`bash
mkdir -p /backup
tar -czpf /backup/srv1-$(date +%F).tar.gz /etc /var/www /home
ls -lh /backup
tar -tzf /backup/srv1-$(date +%F).tar.gz | head
\`\`\`

Opsi \`-p\` menjaga permission dan kepemilikan file.

### 5. Backup sinkronisasi dengan rsync

\`\`\`bash
apt install -y rsync
rsync -aH --delete /var/www/ /backup/www/
rsync -aH -e ssh /etc/ peserta@192.168.30.20:/backup/srv1-etc/
\`\`\`

Tanda \`/\` di akhir sumber berarti isi folder disalin, bukan folder itu sendiri. Opsi \`--delete\` ikut menghapus file di tujuan yang sudah tidak ada di sumber, jadi gunakan dengan hati-hati.

### 6. Skrip backup dan penjadwalan

Buat \`/usr/local/bin/backup-harian.sh\`:

\`\`\`bash
#!/bin/bash
set -euo pipefail

TUJUAN="/backup"
TANGGAL="$(date +%F)"
BERKAS="\${TUJUAN}/srv1-\${TANGGAL}.tar.gz"

mkdir -p "\${TUJUAN}"
tar -czpf "\${BERKAS}" /etc /var/www /home
find "\${TUJUAN}" -name 'srv1-*.tar.gz' -mtime +7 -delete
logger -t backup-harian "Backup selesai: \${BERKAS}"
\`\`\`

Aktifkan dan jadwalkan:

\`\`\`bash
chmod 750 /usr/local/bin/backup-harian.sh
crontab -e
\`\`\`

Tambahkan baris:

\`\`\`text
0 1 * * * /usr/local/bin/backup-harian.sh
\`\`\`

Uji skrip secara manual, lalu baca log:

\`\`\`bash
/usr/local/bin/backup-harian.sh
journalctl -t backup-harian --no-pager | tail
\`\`\`

### 7. Menguji restore

\`\`\`bash
mkdir -p /tmp/uji-restore
tar -xzpf /backup/srv1-$(date +%F).tar.gz -C /tmp/uji-restore
diff -r /etc /tmp/uji-restore/etc | head
\`\`\`

Untuk memulihkan satu berkas saja:

\`\`\`bash
tar -xzpf /backup/srv1-$(date +%F).tar.gz -C / etc/hosts
\`\`\`

### 8. Recovery: kesalahan sshd_config

Jika SSH tidak dapat dipakai setelah mengubah konfigurasi:

1. Masuk lewat konsol VM.
2. Jalankan \`sshd -t\` untuk melihat baris yang salah.
3. Perbaiki atau pindahkan file bermasalah: \`mv /etc/ssh/sshd_config.d/10-hardening.conf /root/\`.
4. \`systemctl restart ssh\`, lalu uji dari sesi SSH baru.

### 9. Recovery: kesalahan /etc/fstab

Jika server berhenti di *emergency mode* karena entri \`fstab\` salah:

\`\`\`bash
mount -o remount,rw /
nano /etc/fstab
mount -a
systemctl daemon-reload
reboot
\`\`\`

Berikan \`#\` di depan baris yang salah, atau tambahkan opsi \`nofail\` pada disk non-kritis.

### 10. Recovery: lupa password root

Pada layar GRUB, tekan \`e\` pada entri Debian, cari baris yang diawali \`linux\`, tambahkan di akhir baris:

\`\`\`text
init=/bin/bash
\`\`\`

Tekan \`Ctrl+X\` untuk boot, lalu:

\`\`\`bash
mount -o remount,rw /
passwd root
sync
exec /sbin/init
\`\`\`

Catatan: perubahan di GRUB bersifat sementara untuk satu kali boot. Jika sistem memakai SELinux atau AppArmor yang ketat, ikuti prosedur tambahan sesuai kebijakan.

> [!NOTE]
> Prosedur ini hanya untuk server milik sendiri atau lingkungan latihan. Pada server produksi, akses konsol dan GRUB sebaiknya dilindungi password.

## Output yang Diharapkan

\`\`\`text
$ sshd -T | grep -Ei 'permitrootlogin|passwordauthentication|allowusers'
permitrootlogin no
passwordauthentication no
allowusers peserta admin
\`\`\`

\`\`\`text
$ ssh root@192.168.30.10
root@192.168.30.10: Permission denied (publickey).
\`\`\`

\`\`\`text
$ ls -lh /backup
-rw-r--r-- 1 root root 38M Mar  5 01:00 srv1-2027-03-05.tar.gz
\`\`\`

\`\`\`text
$ diff -r /etc /tmp/uji-restore/etc
(tidak ada keluaran selain berkas yang memang berubah setelah backup)
\`\`\`

## Kesalahan Umum

- **Menonaktifkan password sebelum kunci berfungsi:** Server tidak dapat dimasuki lewat SSH.
- **Menutup sesi lama sebelum menguji sesi baru:** Terkunci ketika konfigurasi salah.
- **Lupa membuka port baru di firewall setelah mengganti port SSH:** Koneksi ditolak.
- **Permission \`~/.ssh\` salah:** \`~/.ssh\` harus \`700\` dan \`authorized_keys\` harus \`600\`, atau kunci diabaikan.
- **\`AllowUsers\` tidak mencantumkan user yang dipakai:** Login ditolak walaupun kunci benar.
- **Backup tidak pernah diuji restore:** Gagal saat dibutuhkan.
- **Backup disimpan di disk yang sama dengan data:** Hilang bersama data saat disk rusak.
- **\`--delete\` pada rsync dengan sumber atau tujuan salah:** Data penting ikut terhapus.
- **Path di cron tidak absolut:** Skrip gagal karena \`PATH\` cron terbatas.

## Troubleshooting

Jika SSH tidak dapat login setelah hardening:

1. Dari konsol, \`systemctl status ssh\` dan \`sshd -t\`.
2. \`journalctl -u ssh --no-pager | tail -30\` untuk melihat alasan penolakan.
3. \`ls -ld ~/.ssh\` dan \`ls -l ~/.ssh/authorized_keys\` untuk memeriksa permission.
4. Di client, \`ssh -v peserta@192.168.30.10\` untuk melihat tahap autentikasi yang gagal.
5. Periksa \`AllowUsers\` dan firewall dengan \`nft list ruleset\`.

Jika backup tidak berjalan:

1. \`crontab -l\` dan pastikan jadwalnya benar.
2. \`journalctl -t backup-harian\` dan \`journalctl -u cron\`.
3. Jalankan skrip manual untuk melihat pesan kesalahan.
4. Pastikan \`/backup\` punya ruang kosong dengan \`df -h\`.

## Latihan Praktik

1. Buat kunci SSH, pasang di server, lalu nonaktifkan login password dan login root. Buktikan keduanya ditolak.
2. Batasi login hanya untuk \`peserta\` dan \`admin\`, lalu buktikan user lain ditolak.
3. Buat skrip backup harian dengan retensi 7 hari dan jadwalkan lewat cron.
4. Hapus satu berkas konfigurasi, lalu pulihkan dari backup dan buktikan isinya sama.
5. Simulasikan kesalahan pada \`sshd_config\`, lalu pulihkan lewat konsol.

## Checklist Pengetahuan

- [ ] Saya dapat mengamankan SSH dengan kunci, pembatasan user, dan parameter sshd
- [ ] Saya dapat membuktikan konfigurasi aktif dengan \`sshd -T\`
- [ ] Saya dapat membuat backup dengan tar dan rsync serta menjadwalkannya
- [ ] Saya dapat menguji restore dan memverifikasi isinya
- [ ] Saya dapat memulihkan server dari kesalahan sshd, fstab, dan lupa password root
`,"../content/linux/ssh-user-file-port-kustom-dan-key-based.md":`---
title: SSH untuk User File Server: Port Kustom, Tanpa Sudo, dan Login Berbasis Kunci
month: 2027-03
order: 8
difficulty: Menengah
duration: 45 menit
prerequisites: SSH hardening, user/group/permission, firewall nftables, dan web file server Nginx
summary: Membuat user khusus file server dengan home direktori /data/file/, memastikan user tidak dapat memakai sudo atau menjadi root, mengganti port SSH ke 2024, dan menyiapkan login tanpa password dengan kunci SSH dari client, termasuk alias nama host dan verifikasi.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Membuat user dengan home direktori kustom dan password yang ditentukan.
- Memastikan user tidak memiliki hak sudo dan tidak dapat menjadi root.
- Mengganti port SSH bawaan dan menyesuaikan firewall.
- Menyiapkan autentikasi kunci dari user pada client tanpa password.
- Memverifikasi login, pembatasan hak, dan port baru.

## Prasyarat

- Materi SSH Hardening, Strategi Backup, dan Prosedur Recovery.
- Materi Web Server Lanjutan (direktori \`/data/file/\`).
- Materi Firewall Host dengan nftables.

## Penjelasan Konsep

User layanan seperti \`file\` hanya perlu mengelola berkas pada satu direktori. Hak yang diberikan harus seminimal mungkin.

| Kebutuhan | Cara |
|---|---|
| Home direktori kustom | \`useradd -d /data/file -m\` atau \`-d\` tanpa \`-m\` bila direktori sudah ada |
| Tidak dapat sudo | Jangan masukkan ke grup \`sudo\` dan jangan buat entri di \`/etc/sudoers\` |
| Tidak dapat menjadi root | Tidak ada hak sudo dan password root tidak diketahui user; \`su\` memerlukan password root |
| Tanpa password saat login | Kunci publik di \`~/.ssh/authorized_keys\` |
| Port kustom | Direktif \`Port\` pada konfigurasi sshd |

Untuk menjamin user tidak dapat memakai \`sudo\`, periksa keanggotaan grup dan sudoers, bukan hanya mengandalkan tidak adanya perintah.

> [!WARNING]
> Setelah mengganti port, firewall harus mengizinkan port baru sebelum layanan dimuat ulang. Jika tidak, sesi SSH terputus. Pertahankan satu sesi lama sampai login baru berhasil.

## Contoh Praktis

\`LINSRV2\` menjadi file server dengan direktori \`/data/file/\`. User \`file\` memakai password \`Skills39s\`, home di \`/data/file/\`, dan dapat diakses dari user \`user\` pada \`LINCLT\` lewat \`file@linsrv2.utara.site\` tanpa password pada port \`2024\`.

\`\`\`topology
title: SSH ke File Server dengan Kunci
subtitle: Port 2024, user file tanpa sudo, login tanpa password
node clt [pc] "LINCLT" ip: user@linclt @ 0,0
node srv2 [linux] "LINSRV2" ip: 192.168.10.12/24 @ 1,0
link clt -- srv2 "SSH :2024 Â· kunci publik"
note: Nama linsrv2.utara.site harus dapat diresolusi dari client.
\`\`\`

| Elemen | Nilai |
|---|---|
| User | \`file\` |
| Password | \`Skills39s\` |
| Home | \`/data/file/\` |
| Port SSH | \`2024\` |
| Login client | \`ssh -p 2024 file@linsrv2.utara.site\` sebagai user \`user\` |

## Perintah dan Konfigurasi

### 1. Membuat user

\`\`\`bash
mkdir -p /data/file
useradd -d /data/file -s /bin/bash file
echo 'file:Skills39s' | chpasswd
chown file:file /data/file
chmod 755 /data/file
id file
\`\`\`

Bila direktori \`/data/file/\` dipakai juga oleh web server, pastikan proses web tetap dapat membacanya, misalnya dengan \`chmod 755\` seperti di atas.

### 2. Memastikan tanpa hak sudo

\`\`\`bash
groups file
grep -rn 'file' /etc/sudoers /etc/sudoers.d/ || echo "tidak ada entri sudo"
sudo -l -U file
\`\`\`

Jika \`file\` ternyata anggota grup \`sudo\`, keluarkan:

\`\`\`bash
gpasswd -d file sudo
\`\`\`

### 3. Mengganti port SSH

Buat \`/etc/ssh/sshd_config.d/20-port.conf\`:

\`\`\`text
Port 2024
\`\`\`

Buka port baru di firewall lebih dulu:

\`\`\`bash
nft add rule inet filter input tcp dport 2024 accept
nft list ruleset > /etc/nftables.conf
sshd -t
systemctl restart ssh
ss -tlnp | grep sshd
\`\`\`

Sebelum menyimpan hasil \`nft list ruleset\` ke berkas konfigurasi, pastikan baris awal \`#!/usr/sbin/nft -f\` dan \`flush ruleset\` tetap ada. Alternatifnya, tambahkan aturan langsung ke \`/etc/nftables.conf\` dengan editor.

### 4. Kunci SSH dari client

Di \`LINCLT\`, sebagai user \`user\`:

\`\`\`bash
ssh-keygen -t ed25519 -N '' -f ~/.ssh/id_ed25519
ssh-copy-id -p 2024 file@linsrv2.utara.site
\`\`\`

Perintah \`ssh-copy-id\` memerlukan password \`Skills39s\` satu kali. Setelah itu login tidak lagi meminta password.

Bila ingin tidak mengetik port setiap kali, tambahkan \`~/.ssh/config\`:

\`\`\`text
Host linsrv2.utara.site
    Port 2024
    User file
\`\`\`

\`\`\`bash
chmod 600 ~/.ssh/config
\`\`\`

### 5. Verifikasi

\`\`\`bash
ssh -p 2024 file@linsrv2.utara.site
ssh -p 2024 -o PasswordAuthentication=no file@linsrv2.utara.site 'id; pwd'
ssh -p 2024 file@linsrv2.utara.site 'sudo -n true'
ssh -p 2024 file@linsrv2.utara.site 'su - root'
\`\`\`

Perintah ketiga harus gagal dengan pesan password diperlukan. Perintah keempat meminta password root, yang tidak diketahui user.

## Output yang Diharapkan

\`\`\`text
$ ssh -p 2024 -o PasswordAuthentication=no file@linsrv2.utara.site 'id; pwd'
uid=1001(file) gid=1001(file) groups=1001(file)
/data/file
\`\`\`

\`\`\`text
$ ssh -p 2024 file@linsrv2.utara.site 'sudo -n true'
sudo: a password is required
\`\`\`

\`\`\`text
$ ss -tlnp | grep sshd
LISTEN 0 128 0.0.0.0:2024 0.0.0.0:* users:(("sshd",pid=812,fd=3))
\`\`\`

## Kesalahan Umum

- **Port baru belum dibuka di firewall:** Koneksi time out setelah restart sshd.
- **Menutup sesi lama sebelum menguji port baru:** Terkunci dari server.
- **User ikut grup \`sudo\`:** Melanggar syarat tanpa hak root.
- **Permission \`~/.ssh\` salah:** Kunci diabaikan. Gunakan \`700\` untuk direktori dan \`600\` untuk \`authorized_keys\`.
- **Home \`/data/file/\` dimiliki root:** \`ssh-copy-id\` gagal membuat \`.ssh\`.
- **Lupa opsi \`-p\`:** Klien mencoba port 22 yang sudah tidak aktif.
- **Nama host tidak dapat diresolusi:** Pastikan record DNS \`linsrv2\` ada.
- **Salah user pembuat kunci:** Kunci harus dibuat oleh user \`user\` di client, bukan root.

## Troubleshooting

Jika login kunci masih meminta password:

1. \`ssh -v -p 2024 file@linsrv2.utara.site\` dan baca tahap autentikasi.
2. \`ls -ld /data/file /data/file/.ssh\` dan \`ls -l /data/file/.ssh/authorized_keys\`.
3. Pastikan kepemilikan home dan \`.ssh\` adalah user \`file\`.
4. \`journalctl -u ssh --no-pager | tail -20\` pada server.
5. \`sshd -T | grep -Ei 'port|pubkeyauthentication|allowusers'\`.
6. Jika \`AllowUsers\` aktif, pastikan \`file\` tercantum.

## Latihan Praktik

1. Buat user \`file\` dengan home \`/data/file/\` dan buktikan dengan \`getent passwd file\`.
2. Buktikan user tidak dapat memakai sudo maupun menjadi root.
3. Ganti port SSH ke 2024 dan buktikan port lama tidak lagi aktif.
4. Siapkan login berbasis kunci dari user \`user\` di client dan buktikan tanpa password.
5. Reboot server dan buktikan seluruh pengaturan tetap berlaku.

## Checklist Pengetahuan

- [ ] Saya dapat membuat user dengan home direktori kustom
- [ ] Saya dapat membuktikan user tidak memiliki hak sudo
- [ ] Saya dapat mengganti port SSH tanpa terkunci
- [ ] Saya dapat menyiapkan login berbasis kunci dari client
- [ ] Saya dapat memverifikasi seluruh pembatasan hak
`,"../content/linux/storage-partisi-mount-fstab.md":`---
title: Manajemen Storage, Partisi, Mount, dan fstab
month: 2027-01
order: 2
difficulty: Menengah
duration: 50 menit
prerequisites: Manajemen proses dan systemd, permission Linux, snapshot VM sudah dibuat
summary: Menambah disk baru di Debian, membuat partisi dengan fdisk, membuat filesystem ext4, mount manual dan otomatis lewat /etc/fstab dengan UUID, serta memeriksa pemakaian disk.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Mengenali perangkat blok (disk dan partisi) dengan \`lsblk\` dan \`blkid\`.
- Membuat partisi dengan \`fdisk\` dan filesystem dengan \`mkfs.ext4\`.
- Melakukan mount manual dan mount otomatis lewat \`/etc/fstab\` memakai UUID.
- Memantau pemakaian disk dan memperbaiki kesalahan fstab yang membuat boot gagal.

## Prasyarat

- Materi Manajemen Proses dan systemd.
- VM Debian dengan satu disk tambahan kosong (VMware: VM > Settings > Add > Hard Disk, 5 GB).
- Snapshot VM sudah diambil sebelum latihan.

## Penjelasan Konsep

Disk di Linux muncul sebagai file perangkat di \`/dev\`. Penamaan umum:

| Nama | Arti |
|---|---|
| \`/dev/sda\`, \`/dev/sdb\` | Disk SCSI/SATA pertama, kedua |
| \`/dev/sda1\` | Partisi pertama pada \`sda\` |
| \`/dev/nvme0n1p1\` | Partisi pertama pada disk NVMe |

Urutan menyiapkan disk baru: **partisi, filesystem, mount**.

| Tahap | Alat | Hasil |
|---|---|---|
| Partisi | \`fdisk\` / \`parted\` | Pembagian ruang disk |
| Filesystem | \`mkfs.ext4\` | Struktur penyimpanan file |
| Mount | \`mount\` / \`fstab\` | Penempatan ke pohon direktori |

File \`/etc/fstab\` berisi daftar filesystem yang di-mount saat boot. Setiap baris memiliki 6 kolom:

\`\`\`text
<device>   <mount point>   <type>   <options>   <dump>   <pass>
\`\`\`

Gunakan **UUID**, bukan \`/dev/sdb1\`, karena nama perangkat dapat berubah antar boot.

## Contoh Praktis

Server \`srv1\` mendapat disk kedua 5 GB. Disk dipakai untuk data web di \`/data\`. Partisi harus ter-mount otomatis setiap boot.

## Perintah dan Konfigurasi

### 1. Mengenali disk

\`\`\`bash
lsblk
lsblk -f
blkid
fdisk -l /dev/sdb
df -hT
\`\`\`

### 2. Membuat partisi dengan fdisk

\`\`\`bash
fdisk /dev/sdb
\`\`\`

Urutan tombol di dalam \`fdisk\`:

| Tombol | Fungsi |
|---|---|
| \`g\` | Membuat tabel partisi GPT baru |
| \`n\` | Partisi baru (Enter untuk nilai bawaan) |
| \`p\` | Menampilkan tabel partisi |
| \`w\` | Menulis perubahan dan keluar |
| \`q\` | Keluar tanpa menyimpan |

Perubahan baru ditulis ke disk setelah \`w\`. Muat ulang tabel bila perlu:

\`\`\`bash
partprobe /dev/sdb
lsblk /dev/sdb
\`\`\`

> [!WARNING]
> Pastikan nama disk benar (\`lsblk\`) sebelum menjalankan \`fdisk\` atau \`mkfs\`. Salah disk berarti data hilang.

### 3. Membuat filesystem

\`\`\`bash
mkfs.ext4 -L DATA /dev/sdb1
blkid /dev/sdb1
\`\`\`

### 4. Mount manual

\`\`\`bash
mkdir -p /data
mount /dev/sdb1 /data
df -hT /data
umount /data
\`\`\`

### 5. Mount otomatis lewat fstab

Ambil UUID:

\`\`\`bash
blkid -s UUID -o value /dev/sdb1
\`\`\`

Tambahkan baris di \`/etc/fstab\` (ganti UUID dengan hasil Anda):

\`\`\`text
UUID=11111111-2222-3333-4444-555555555555  /data  ext4  defaults  0  2
\`\`\`

Uji sebelum reboot:

\`\`\`bash
umount /data
mount -a
df -hT /data
findmnt --verify
\`\`\`

> [!IMPORTANT]
> Selalu jalankan \`mount -a\` setelah mengedit \`fstab\`. Baris yang salah dapat membuat server masuk emergency mode saat boot.

### 6. Opsi mount berguna

| Opsi | Fungsi |
|---|---|
| \`defaults\` | rw, suid, dev, exec, auto, nouser, async |
| \`noexec\` | Melarang eksekusi program dari partisi |
| \`ro\` | Hanya baca |
| \`nofail\` | Boot tidak gagal bila disk tidak ada |

### 7. Swap dan pemakaian disk

\`\`\`bash
free -h
swapon --show
du -sh /var/log
du -h --max-depth=1 /var | sort -h
df -h
\`\`\`

Membuat swap file:

\`\`\`bash
fallocate -l 512M /swapfile
chmod 600 /swapfile
mkswap /swapfile
swapon /swapfile
\`\`\`

Baris fstab untuk swap file:

\`\`\`text
/swapfile  none  swap  sw  0  0
\`\`\`

## Output yang Diharapkan

\`\`\`text
$ lsblk
NAME   MAJ:MIN RM  SIZE RO TYPE MOUNTPOINTS
sda      8:0    0   20G  0 disk
|-sda1   8:1    0   19G  0 part /
sdb      8:16   0    5G  0 disk
\`-sdb1   8:17   0    5G  0 part /data
\`\`\`

\`\`\`text
$ df -hT /data
Filesystem     Type  Size  Used Avail Use% Mounted on
/dev/sdb1      ext4  4.9G   24K  4.6G   1% /data
\`\`\`

## Kesalahan Umum

- **Memakai \`/dev/sdb1\` di fstab:** Nama bisa berubah. Gunakan UUID.
- **Tidak menguji \`mount -a\`:** Baris salah baru ketahuan saat boot gagal.
- **Membuat filesystem pada disk yang salah:** Data lama terhapus.
- **Mount ke direktori yang belum ada:** Muncul \`mount point does not exist\`.
- **Lupa \`chmod 600\` pada swap file:** Muncul peringatan permission tidak aman.
- **Salah kolom \`pass\`:** Root bernilai \`1\`, partisi lain \`2\`, swap dan non-fsck \`0\`.

## Troubleshooting

Jika server masuk emergency mode setelah reboot:

1. Login root lewat konsol, jalankan \`journalctl -xb\` dan cari baris error mount.
2. Periksa \`/etc/fstab\`: UUID salah, titik mount tidak ada, atau tipe filesystem keliru.
3. Beri tanda \`#\` pada baris bermasalah, atau tambahkan \`nofail\`.
4. Jalankan \`systemctl daemon-reload\` lalu \`mount -a\`, kemudian \`reboot\`.

Jika \`umount\` menolak (\`target is busy\`): jalankan \`lsof +f -- /data\` atau \`fuser -vm /data\`, keluar dari direktori tersebut, lalu ulangi.

## Latihan Praktik

1. Tambahkan disk 5 GB, buat satu partisi GPT, format ext4 berlabel \`DATA\`.
2. Mount ke \`/data\` secara permanen memakai UUID dan buktikan setelah \`reboot\`.
3. Buat swap file 512 MB yang aktif otomatis saat boot.
4. Temukan tiga direktori terbesar di \`/var\` dengan \`du\`.

## Checklist Pengetahuan

- [ ] Saya dapat mengenali disk dan partisi dengan \`lsblk\` dan \`blkid\`
- [ ] Saya dapat membuat partisi, filesystem, dan mount manual
- [ ] Saya dapat mengatur fstab dengan UUID dan mengujinya dengan \`mount -a\`
- [ ] Saya dapat memulihkan server yang gagal boot karena fstab
`,"../content/linux/troubleshooting-server-terstruktur.md":"---\ntitle: Troubleshooting Server Linux Secara Terstruktur dan Berbatas Waktu\nmonth: 2027-04\norder: 2\ndifficulty: Lanjutan\nduration: 90 menit\nprerequisites: Seluruh layanan Linux Desember sampai Maret, systemd dan journalctl, serta integrasi layanan\nsummary: Metode diagnosis berlapis untuk server Debian (jaringan, layanan, konfigurasi, izin, disk, boot), katalog gejala dan penyebab umum pada DNS, DHCP, web, Samba, SSH, firewall, dan storage, serta strategi membagi waktu saat soal troubleshooting berbatas waktu.\n---\n\n## Tujuan Belajar\n\nSetelah mempelajari sub bab ini, peserta diharapkan mampu:\n\n- Menerapkan alur diagnosis berlapis: gejala, lokalisasi, penyebab, perbaikan, verifikasi.\n- Memilih alat diagnosis yang tepat untuk setiap lapisan masalah.\n- Mengenali gejala dan penyebab umum pada layanan inti Linux.\n- Membagi waktu pada soal troubleshooting yang berbatas waktu.\n- Mendokumentasikan temuan dan perbaikan secara singkat.\n\n## Prasyarat\n\n- Materi Proses, systemd, dan journalctl.\n- Seluruh materi layanan: DNS, DHCP, Web, HTTPS, nftables, Samba, SSH.\n- Materi Integrasi Layanan Server dan Otomasi dengan Bash.\n\n## Penjelasan Konsep\n\nPada soal troubleshooting, server diberi sejumlah kerusakan yang sengaja ditanam. Peserta harus menemukan dan memperbaikinya dalam waktu terbatas. Kunci keberhasilan adalah **metode**, bukan menebak.\n\n### Alur diagnosis\n\n| Langkah | Pertanyaan | Contoh tindakan |\n|---|---|---|\n| 1. Gejala | Apa yang tidak berfungsi, dari sudut pandang siapa? | Ulangi masalah dari client, catat pesan galat |\n| 2. Lokalisasi | Di lapisan mana masalahnya? | Uji dari bawah ke atas: link, IP, rute, port, layanan, aplikasi |\n| 3. Penyebab | Apa yang berubah atau salah? | Baca log, bandingkan dengan konfigurasi yang benar |\n| 4. Perbaikan | Perubahan terkecil apa yang memperbaikinya? | Ubah satu hal, jangan banyak sekaligus |\n| 5. Verifikasi | Apakah gejala hilang dan tidak ada efek samping? | Uji ulang dari client, lalu `reboot` bila perlu |\n\n### Pemeriksaan berlapis dari bawah ke atas\n\n| Lapisan | Pertanyaan | Alat |\n|---|---|---|\n| Fisik dan link | Interface aktif? | `ip -br link`, `ethtool` |\n| Alamat dan rute | IP, gateway, dan DNS benar? | `ip -br addr`, `ip route`, `cat /etc/resolv.conf` |\n| Konektivitas | Host dapat dijangkau? | `ping`, `traceroute` |\n| Port dan firewall | Layanan mendengarkan? Port terbuka? | `ss -tulpn`, `nft list ruleset` |\n| Layanan | Proses berjalan tanpa galat? | `systemctl status`, `journalctl -u` |\n| Konfigurasi | Sintaks dan isi benar? | `named-checkconf`, `apachectl configtest`, `testparm`, `sshd -t` |\n| Izin dan kepemilikan | User layanan boleh membaca? | `ls -l`, `namei -l`, `id` |\n| Sumber daya | Disk, inode, atau memori habis? | `df -h`, `df -i`, `free -h` |\n\n> [!TIP]\n> Mulailah dengan pertanyaan murah: apakah layanan berjalan, apakah mendengarkan di port yang benar, dan apa kata log. Sebagian besar kerusakan terlihat dalam tiga pemeriksaan itu.\n\n### Disiplin waktu\n\n- Batasi waktu per kerusakan. Bila belum ada kemajuan, tandai lalu lanjut ke yang lain.\n- Kerjakan temuan yang mudah lebih dulu untuk mengamankan poin.\n- Sisakan waktu terakhir untuk reboot dan verifikasi akhir.\n- Ubah **satu hal pada satu waktu** agar penyebab perbaikan jelas.\n- Salin berkas sebelum mengubahnya (`cp berkas berkas.bak`).\n\n## Contoh Praktis\n\nServer `srv1` dilaporkan bermasalah: situs `www.lks.local` tidak dapat dibuka dari client. Pemeriksaan berlapis:\n\n1. Dari client: `ping 192.168.30.10` berhasil, `dig @192.168.30.10 www.lks.local` kosong.\n2. Masalah ada pada **DNS**, bukan jaringan.\n3. Di server: `systemctl status named` menunjukkan `failed`.\n4. `journalctl -u named | tail` menyebut kesalahan sintaks pada berkas zona.\n5. `named-checkzone lks.local /etc/bind/db.lks.local` menunjuk baris yang salah.\n6. Perbaiki baris tersebut, naikkan serial, `systemctl restart named`.\n7. Verifikasi dari client: `dig` mengembalikan alamat dan situs terbuka.\n\n## Perintah dan Konfigurasi\n\n### 1. Alat diagnosis umum\n\n```bash\nip -br addr\nip route\ncat /etc/resolv.conf\nss -tulpn\nsystemctl --failed\nsystemctl status <layanan> --no-pager\njournalctl -u <layanan> --no-pager | tail -30\njournalctl -p err -b --no-pager | tail -30\ndf -h\ndf -i\nfree -h\nlast -n 10\n```\n\n### 2. Validasi konfigurasi per layanan\n\n```bash\nnamed-checkconf\nnamed-checkzone lks.local /etc/bind/db.lks.local\napachectl configtest\ntestparm\nsshd -t\nnft -c -f /etc/nftables.conf\ndhcpd -t -cf /etc/dhcp/dhcpd.conf\n```\n\n### 3. Katalog gejala dan penyebab umum\n\n| Gejala | Penyebab yang sering ditanam | Pemeriksaan |\n|---|---|---|\n| Tidak ada akses jaringan | IP, mask, atau gateway salah; interface `down` | `ip -br addr`, `ip route`, `/etc/network/interfaces` |\n| Nama tidak terselesaikan | `resolv.conf` salah; `named` mati; zona salah atau serial tidak naik | `dig`, `named-checkzone`, `systemctl status named` |\n| DNS hanya gagal dari client lain | `allow-query` terlalu ketat; firewall memblokir port 53 | `named.conf.options`, `nft list ruleset` |\n| Client tidak mendapat IP | Layanan DHCP mati; interface salah; rentang atau subnet tidak cocok | `dhcpd -t`, `journalctl -u isc-dhcp-server`, `ss -ulpn` |\n| Situs tidak terbuka | Apache mati; `a2ensite` belum dijalankan; port salah; DocumentRoot salah | `apachectl configtest`, `apache2ctl -S`, `ss -tlnp` |\n| Halaman `403 Forbidden` | Izin direktori atau kepemilikan salah | `namei -l /var/www/situs/index.html` |\n| Halaman `404` atau halaman default | `ServerName` atau virtual host salah | `apache2ctl -S`, header `Host` |\n| Peringatan sertifikat | Nama tidak cocok; kedaluwarsa; CA tidak dipercaya | `openssl x509 -in cert.pem -noout -subject -dates` |\n| Share Samba ditolak | Akun Samba belum dibuat; `valid users` salah; izin direktori salah | `pdbedit -L`, `testparm`, `ls -ld` |\n| SSH ditolak | `AllowUsers`; izin `~/.ssh`; password dimatikan sebelum kunci terpasang | `sshd -T`, `journalctl -u ssh` |\n| Semua koneksi masuk gagal | Policy drop tanpa aturan layanan; urutan aturan salah | `nft list ruleset` |\n| Boot berhenti di emergency mode | Entri `fstab` salah | `journalctl -xb`, `mount -a` |\n| Disk penuh walau data sedikit | Inode habis; berkas log membesar | `df -i`, `du -xh / --max-depth=2 \\| sort -h` |\n| Tugas terjadwal tidak berjalan | Jalur tidak absolut; skrip tidak dapat dieksekusi; cron mati | `crontab -l`, `journalctl -u cron`, `ls -l` skrip |\n| Layanan gagal setelah reboot | Layanan tidak di-`enable`; ketergantungan belum siap | `systemctl is-enabled`, `systemctl status` |\n\n### 4. Menelusuri izin sepanjang jalur\n\n```bash\nnamei -l /var/www/lks/www/index.html\nsudo -u www-data cat /var/www/lks/www/index.html\n```\n\nPerintah `namei -l` menampilkan izin setiap komponen jalur. Satu direktori induk yang tidak dapat dilewati sudah cukup untuk membuat akses gagal.\n\n### 5. Menemukan perubahan terbaru\n\n```bash\nfind /etc -type f -mmin -60\nfind /etc -type f -newer /etc/hostname\nls -lt /etc/bind /etc/apache2/sites-available | head\ndiff berkas.bak berkas\n```\n\nBerkas yang baru berubah sering kali adalah lokasi kerusakan yang ditanam.\n\n### 6. Catatan temuan\n\nBuat catatan singkat per kerusakan:\n\n```text\n[1] Gejala   : www.lks.local tidak terselesaikan dari client\n    Penyebab : titik koma hilang pada zona lks.local (baris 12)\n    Perbaikan: perbaiki baris, naikkan serial, restart named\n    Verifikasi: dig www.lks.local mengembalikan 192.168.30.10\n```\n\n## Output yang Diharapkan\n\n```text\n$ named-checkzone lks.local /etc/bind/db.lks.local\ndb.lks.local:12: unexpected end of input\nzone lks.local/IN: loading from master file /etc/bind/db.lks.local failed: unexpected end of input\n```\n\nSetelah diperbaiki:\n\n```text\n$ named-checkzone lks.local /etc/bind/db.lks.local\nzone lks.local/IN: loaded serial 2027040101\nOK\n```\n\n```text\n$ systemctl --failed\n0 loaded units listed.\n```\n\n## Kesalahan Umum\n\n- **Menebak lalu mengubah banyak hal sekaligus:** Penyebab sebenarnya tidak diketahui dan muncul masalah baru.\n- **Tidak mengulang gejala dari sudut pandang client:** Perbaikan dilakukan pada layanan yang sebenarnya sehat.\n- **Tidak membaca log:** Pesan galat sudah menunjuk penyebabnya.\n- **Lupa menaikkan serial zona:** Perubahan DNS tidak tersebar.\n- **Lupa `systemctl restart` atau `reload`:** Perbaikan tidak aktif.\n- **Berlama-lama pada satu kerusakan:** Waktu untuk kerusakan lain habis.\n- **Tidak melakukan reboot dan verifikasi akhir:** Perbaikan sementara hilang setelah restart.\n- **Memperbaiki gejala, bukan penyebab:** Masalah kembali muncul.\n\n## Troubleshooting\n\nJika tidak menemukan penyebab setelah beberapa pemeriksaan:\n\n1. Kembali ke lapisan paling bawah dan ulangi pemeriksaan satu per satu.\n2. Bandingkan dengan host atau layanan serupa yang berfungsi.\n3. Cari berkas yang berubah belakangan dengan `find -mmin` atau `ls -lt`.\n4. Baca log dari waktu gejala pertama muncul dengan `journalctl --since`.\n5. Pulihkan dari cadangan `.bak` atau snapshot bila perubahan tidak jelas.\n6. Tandai kerusakan tersebut dan lanjutkan ke kerusakan lain.\n\n## Latihan Praktik\n\n1. Minta rekan merusak satu layanan secara sengaja (tanpa memberi tahu), lalu temukan dan perbaiki dengan alur diagnosis.\n2. Buat lima kerusakan berbeda pada satu server dan kerjakan dengan batas waktu 40 menit.\n3. Untuk setiap kerusakan, tulis catatan temuan dengan gejala, penyebab, perbaikan, dan verifikasi.\n4. Pulihkan server yang berhenti pada emergency mode akibat `fstab` yang salah.\n5. Bandingkan waktu pengerjaan Anda sebelum dan sesudah memakai alur terstruktur.\n\n## Checklist Pengetahuan\n\n- [ ] Saya dapat menjelaskan alur diagnosis lima langkah\n- [ ] Saya dapat memeriksa masalah dari lapisan bawah ke atas dengan alat yang tepat\n- [ ] Saya dapat memvalidasi konfigurasi setiap layanan inti sebelum memuat ulang\n- [ ] Saya dapat mengenali gejala dan penyebab umum pada layanan Linux\n- [ ] Saya dapat membagi waktu dan mendokumentasikan temuan pada soal berbatas waktu\n","../content/linux/user-group-dan-permission.md":"---\ntitle: Manajemen User, Group, dan Permission File\nmonth: 2026-12\norder: 6\ndifficulty: Pemula\nduration: 45 menit\nprerequisites: Perintah CLI dasar dan filesystem Linux (materi CLI, Filesystem, dan APT)\nsummary: Mengelola user dan group, memahami permission rwx, ownership, SUID/SGID/sticky bit, serta mengatur sudo untuk administrasi server.\n---\n\n## Tujuan Belajar\n\nSetelah mempelajari sub bab ini, peserta diharapkan mampu:\n\n- Membuat, mengubah, mengunci, dan menghapus user serta group.\n- Membaca dan mengatur permission file dengan notasi simbolik dan oktal.\n- Mengubah ownership file dan direktori dengan `chown` dan `chgrp`.\n- Memberi hak administrasi terbatas melalui `sudo`.\n\n## Prasyarat\n\n- Dapat login sebagai `root` atau user dengan hak `sudo`.\n- Memahami struktur direktori Linux dan perintah dasar CLI.\n\n## Penjelasan Konsep\n\nSetiap file di Linux memiliki **pemilik (user)**, **kelompok (group)**, dan **permission** untuk tiga kategori: pemilik (`u`), grup (`g`), dan lainnya (`o`).\n\n| Permission | Simbol | Nilai oktal | Pada file | Pada direktori |\n|---|---|---|---|---|\n| Read | `r` | 4 | Membaca isi | Melihat daftar isi |\n| Write | `w` | 2 | Mengubah isi | Membuat/menghapus file di dalamnya |\n| Execute | `x` | 1 | Menjalankan file | Masuk ke direktori (`cd`) |\n\nContoh `-rwxr-x---` berarti: pemilik `rwx` (7), grup `r-x` (5), lainnya `---` (0), jadi oktal `750`.\n\nInformasi akun disimpan pada:\n\n| File | Isi |\n|---|---|\n| `/etc/passwd` | Daftar user, UID, GID, home, shell |\n| `/etc/shadow` | Hash password (hanya terbaca `root`) |\n| `/etc/group` | Daftar group dan anggotanya |\n| `/etc/sudoers` | Aturan hak `sudo` |\n\n## Contoh Praktis\n\nSkenario server kantor: dibuat group `webdev` dan `guru`. User `budi` dan `sari` masuk `webdev`. Direktori `/srv/proyek` hanya boleh diakses anggota `webdev` (baca, tulis, masuk), sedangkan user lain tidak boleh melihat isinya. User `peserta` diberi hak `sudo`.\n\n## Perintah dan Konfigurasi\n\n### 1. Mengelola user\n\n```bash\nadduser budi\nuseradd -m -s /bin/bash sari\npasswd sari\nusermod -aG sudo peserta\nusermod -L budi\nusermod -U budi\nuserdel -r budi\nid peserta\nlast -n 5\n```\n\n| Perintah | Fungsi |\n|---|---|\n| `adduser` | Membuat user secara interaktif (disarankan di Debian) |\n| `useradd -m -s` | Membuat user non-interaktif dengan home dan shell |\n| `usermod -aG` | Menambah user ke group tambahan (`-a` wajib agar tidak menimpa) |\n| `usermod -L` / `-U` | Mengunci / membuka akun |\n| `userdel -r` | Menghapus user beserta home |\n\n> [!WARNING]\n> `usermod -G grup` tanpa `-a` **menggantikan** seluruh group tambahan user. Selalu gunakan `-aG` saat menambah group.\n\n### 2. Mengelola group\n\n```bash\ngroupadd webdev\ngroupadd guru\nusermod -aG webdev budi\nusermod -aG webdev sari\ngpasswd -d budi webdev\ngetent group webdev\ngroupdel guru\n```\n\n### 3. Membaca dan mengubah permission\n\n```bash\nls -l /srv/proyek\nchmod 750 /srv/proyek\nchmod u+x,g-w,o-rwx skrip.sh\nchmod -R 770 /srv/proyek\n```\n\nNotasi simbolik: `u` (user), `g` (group), `o` (others), `a` (semua); operator `+`, `-`, `=`.\n\n### 4. Mengubah ownership\n\n```bash\nmkdir -p /srv/proyek\nchown root:webdev /srv/proyek\nchown -R budi:webdev /srv/proyek/isi\nchgrp webdev /srv/proyek\n```\n\n### 5. Permission khusus\n\n| Bit | Oktal | Efek | Contoh |\n|---|---|---|---|\n| SUID | 4000 | Program berjalan dengan hak pemilik file | `/usr/bin/passwd` |\n| SGID | 2000 | Pada direktori, file baru mewarisi group direktori | Folder bersama tim |\n| Sticky | 1000 | Hanya pemilik file yang boleh menghapus isi direktori | `/tmp` |\n\nFolder bersama tim agar file baru otomatis memakai group `webdev`:\n\n```bash\nchmod 2770 /srv/proyek\nls -ld /srv/proyek\n```\n\n### 6. umask\n\n`umask` menentukan permission bawaan file baru. Nilai `022` menghasilkan file `644` dan direktori `755`. Nilai `027` menghasilkan file `640` dan direktori `750`.\n\n```bash\numask\numask 027\n```\n\n### 7. sudo\n\nEdit aturan dengan aman:\n\n```bash\nvisudo\n```\n\nContoh baris pada `/etc/sudoers.d/peserta` (buat dengan `visudo -f /etc/sudoers.d/peserta`):\n\n```text\npeserta ALL=(ALL:ALL) ALL\n```\n\nUntuk membatasi hanya perintah tertentu:\n\n```text\nsari ALL=(root) /usr/bin/systemctl restart nginx\n```\n\n> [!TIP]\n> Selalu gunakan `visudo`. Salah ketik pada `/etc/sudoers` bisa mengunci semua akses `sudo` dan baru dapat dipulihkan dari mode root atau recovery.\n\n### 8. Kebijakan password dan masa berlaku akun\n\n```bash\nchage -l sari\nchage -M 90 -W 7 sari\nchage -E 2027-06-30 sari\n```\n\n## Output yang Diharapkan\n\n```text\n$ ls -ld /srv/proyek\ndrwxrws--- 2 root webdev 4096 Dec 19 12:30 /srv/proyek\n```\n\n```text\n$ id sari\nuid=1002(sari) gid=1002(sari) groups=1002(sari),1003(webdev)\n```\n\nHuruf `s` pada posisi eksekusi grup menandakan SGID aktif. User di luar group `webdev` yang menjalankan `ls /srv/proyek` mendapat `Permission denied`.\n\n## Kesalahan Umum\n\n- **Memakai `chmod 777`:** Semua orang dapat mengubah file. Berikan hak seminimal yang diperlukan.\n- **Lupa `-a` pada `usermod -G`:** User kehilangan group lain, termasuk `sudo`.\n- **Permission direktori tanpa `x`:** User tidak bisa `cd` walaupun punya `r`.\n- **User sudah ditambahkan ke group tetapi belum login ulang:** Keanggotaan group baru berlaku setelah sesi baru.\n- **Mengedit `/etc/sudoers` langsung dengan editor biasa:** Risiko sintaks salah dan `sudo` rusak.\n- **`chown -R` pada path yang salah:** Dapat merusak kepemilikan sistem. Periksa path sebelum menjalankan.\n\n## Troubleshooting\n\nJika user tidak bisa mengakses direktori atau file:\n\n1. Jalankan `id namauser` dan pastikan group yang dibutuhkan ada.\n2. Cek `ls -ld` pada direktori tujuan **dan semua direktori induknya** (setiap tingkat butuh `x`).\n3. Cek `namei -l /srv/proyek/isi/file.txt` untuk melihat permission di setiap tingkat path.\n4. Jika user baru ditambahkan ke group, minta login ulang atau jalankan `newgrp webdev`.\n5. Jika `sudo` menolak, cek `sudo -l -U namauser` dan isi `/etc/sudoers.d/`.\n\n## Latihan Praktik\n\n1. Buat group `webdev` dan user `budi` serta `sari` sebagai anggotanya.\n2. Buat `/srv/proyek` dengan pemilik `root`, group `webdev`, permission `2770`. Buktikan `budi` dapat menulis file di dalamnya dan user lain ditolak.\n3. Beri user `peserta` hak `sudo` penuh, dan beri `sari` hak `sudo` hanya untuk `systemctl restart ssh`.\n4. Atur akun `sari` agar password kedaluwarsa tiap 60 hari dan akun berakhir pada 30 Juni 2027.\n\n## Checklist Pengetahuan\n\n- [ ] Saya dapat membaca permission `rwx` dan mengonversinya ke oktal\n- [ ] Saya dapat membuat user dan group serta menambah user ke group dengan benar\n- [ ] Saya dapat mengatur ownership dan SGID pada direktori bersama\n- [ ] Saya dapat mengatur `sudo` dengan aman menggunakan `visudo`\n","../content/linux/vpn-server-openvpn.md":`---
title: VPN Server Remote Access dengan OpenVPN
month: 2027-03
order: 4
difficulty: Menengah
duration: 70 menit
prerequisites: HTTPS dengan CA internal OpenSSL, firewall nftables, IP forwarding, dan routing dasar
summary: Membangun VPN remote access dengan OpenVPN di Debian (Easy-RSA untuk CA dan sertifikat, konfigurasi server, push route, forwarding dan firewall), membuat profil client, serta verifikasi dan troubleshooting.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan fungsi VPN remote access dan cara kerja OpenVPN (tun, TLS, sertifikat).
- Membuat CA, sertifikat server, dan sertifikat client dengan Easy-RSA.
- Mengonfigurasi server OpenVPN dengan subnet tunnel dan push route ke jaringan internal.
- Mengaktifkan IP forwarding dan membuka firewall nftables untuk OpenVPN.
- Membuat profil client \`.ovpn\`, menguji koneksi, dan memperbaiki kesalahan umum.

## Prasyarat

- Materi HTTPS dengan CA Internal OpenSSL (konsep CA, sertifikat, dan kunci).
- Materi Firewall nftables, termasuk IP forwarding dan chain \`forward\`.
- Server Debian \`srv1\` dengan IP statis \`192.168.30.10/24\` dan gateway \`192.168.30.1\`.
- Satu client uji (Linux atau Windows) yang dapat menjangkau \`srv1\` lewat jaringan.

## Penjelasan Konsep

**VPN remote access** membuat pengguna di luar kantor tersambung ke jaringan internal seolah-olah berada di dalamnya, dengan lalu lintas yang dienkripsi. **OpenVPN** memakai TLS untuk autentikasi dan pertukaran kunci, lalu mengenkripsi data melalui interface virtual.

| Komponen | Fungsi |
|---|---|
| Interface \`tun\` | Interface virtual Layer 3 yang membawa paket IP (dipakai pada materi ini) |
| Interface \`tap\` | Interface virtual Layer 2 (jarang dibutuhkan) |
| CA | Menandatangani sertifikat server dan client |
| Sertifikat server | Membuktikan identitas server ke client |
| Sertifikat client | Membuktikan identitas pengguna ke server |
| \`tls-crypt\` | Kunci statis tambahan untuk menyamarkan dan melindungi kanal kontrol |
| \`push route\` | Rute yang dikirim server ke client saat terhubung |

Alur koneksi: client mengirim permintaan ke UDP 1194, kedua sisi saling memverifikasi sertifikat terhadap CA yang sama, lalu server memberi client IP dari subnet tunnel (misalnya \`10.8.0.0/24\`) dan rute menuju jaringan internal.

> [!WARNING]
> Kunci privat CA (\`pki/private/ca.key\`) adalah aset paling sensitif. Siapa pun yang memilikinya dapat menerbitkan sertifikat sah. Pada lingkungan nyata, simpan di mesin terpisah. Jangan pernah menyalinnya ke client.

## Contoh Praktis

Server \`srv1\` menjadi VPN gateway untuk jaringan internal \`192.168.30.0/24\`.

\`\`\`topology
title: Remote Access VPN dengan OpenVPN
subtitle: Client jarak jauh terhubung aman ke LAN internal melalui tunnel terenkripsi tun0
node remote [laptop] "Client Remote" ip: OpenVPN Client @ 0,0
node isp [cloud] "Internet" @ 1,0
node srv [linux] "srv1 (OpenVPN)" ip: tun0 Gateway @ 2,0
node lan [server] "Jaringan Internal" ip: 192.168.30.0/24 @ 2,1
link remote -- isp "Koneksi Publik"
link isp -- srv "UDP :1194"
link remote -. srv "Tunnel tun0"
link srv -- lan "Forwarding + Route"
note: Aktifkan ip_forward pada srv1 dan push route 192.168.30.0/24 agar client dapat mengakses seluruh jaringan internal.
\`\`\`

| Elemen | Nilai |
|---|---|
| IP server | \`192.168.30.10/24\` |
| Port dan protokol | UDP \`1194\` |
| Subnet tunnel | \`10.8.0.0/24\` |
| Jaringan internal yang dapat diakses client | \`192.168.30.0/24\` |
| Nama sertifikat server | \`server\` |
| Nama sertifikat client | \`client1\` |

Kebutuhan: \`client1\` yang berada di luar jaringan dapat terhubung ke VPN, memperoleh IP \`10.8.0.x\`, lalu mengakses \`srv1\` dan host lain di \`192.168.30.0/24\`.

## Perintah dan Konfigurasi

### 1. Memasang paket

\`\`\`bash
apt update
apt install -y openvpn easy-rsa
openvpn --version | head -1
\`\`\`

### 2. Membuat CA dan sertifikat dengan Easy-RSA

\`\`\`bash
make-cadir /root/pki-vpn
cd /root/pki-vpn
./easyrsa init-pki
./easyrsa build-ca nopass
./easyrsa gen-req server nopass
./easyrsa sign-req server server
./easyrsa gen-dh
openvpn --genkey secret ta.key
\`\`\`

Saat \`build-ca\`, isi \`Common Name\` misalnya \`LKS-CA\`. Pada \`sign-req\`, ketik \`yes\` untuk konfirmasi.

Salin berkas yang dibutuhkan server:

\`\`\`bash
cp pki/ca.crt pki/issued/server.crt pki/private/server.key pki/dh.pem ta.key /etc/openvpn/server/
chmod 600 /etc/openvpn/server/server.key /etc/openvpn/server/ta.key
\`\`\`

### 3. Membuat sertifikat client

\`\`\`bash
cd /root/pki-vpn
./easyrsa gen-req client1 nopass
./easyrsa sign-req client client1
\`\`\`

Berkas yang dipakai client: \`pki/ca.crt\`, \`pki/issued/client1.crt\`, \`pki/private/client1.key\`, dan \`ta.key\`.

### 4. Konfigurasi server

Buat \`/etc/openvpn/server/server.conf\`:

\`\`\`text
port 1194
proto udp
dev tun

ca ca.crt
cert server.crt
key server.key
dh dh.pem
tls-crypt ta.key

topology subnet
server 10.8.0.0 255.255.255.0
ifconfig-pool-persist /var/log/openvpn/ipp.txt

push "route 192.168.30.0 255.255.255.0"

cipher AES-256-GCM
auth SHA256
keepalive 10 120
user nobody
group nogroup
persist-key
persist-tun

status /var/log/openvpn/openvpn-status.log
log-append /var/log/openvpn/openvpn.log
verb 3
\`\`\`

Buat direktori log lalu jalankan layanan:

\`\`\`bash
mkdir -p /var/log/openvpn
systemctl enable --now openvpn-server@server
systemctl status openvpn-server@server --no-pager
ip -br addr show tun0
\`\`\`

Nama unit \`openvpn-server@server\` mengikuti nama berkas \`server.conf\`.

> [!TIP]
> Jika layanan gagal, jalankan \`journalctl -u openvpn-server@server --no-pager | tail -30\`. Pesan kesalahan biasanya menyebut berkas sertifikat yang hilang atau salah nama.

### 5. IP forwarding

\`\`\`bash
sysctl -w net.ipv4.ip_forward=1
echo "net.ipv4.ip_forward=1" > /etc/sysctl.d/99-forward.conf
sysctl --system
\`\`\`

### 6. Firewall nftables

Tambahkan pada chain \`input\` di \`/etc/nftables.conf\`:

\`\`\`text
        udp dport 1194 accept
        iifname "tun0" accept
\`\`\`

Tambahkan pada chain \`forward\` agar client VPN dapat menjangkau jaringan internal dan menerima balasan:

\`\`\`text
        iifname "tun0" oifname "ens33" accept
        iifname "ens33" oifname "tun0" ct state established,related accept
\`\`\`

Ganti \`ens33\` dengan nama interface LAN sesuai \`ip -br link\`. Terapkan:

\`\`\`bash
nft -c -f /etc/nftables.conf
systemctl restart nftables
\`\`\`

Host internal perlu tahu cara membalas ke \`10.8.0.0/24\`. Ada dua pilihan:

- Tambahkan rute \`10.8.0.0/24\` via \`192.168.30.10\` pada router atau gateway jaringan internal.
- Atau gunakan masquerade pada \`srv1\` untuk lalu lintas dari \`tun0\` ke LAN, seperti pada materi firewall nftables.

### 7. Membuat profil client

Buat berkas \`client1.ovpn\` di mesin client:

\`\`\`text
client
dev tun
proto udp
remote 192.168.30.10 1194
resolv-retry infinite
nobind
persist-key
persist-tun
remote-cert-tls server
cipher AES-256-GCM
auth SHA256
verb 3

<ca>
(isi ca.crt)
</ca>
<cert>
(isi client1.crt)
</cert>
<key>
(isi client1.key)
</key>
<tls-crypt>
(isi ta.key)
</tls-crypt>
\`\`\`

Ganti \`(isi ...)\` dengan isi berkas yang bersangkutan. Pada simulasi, alamat \`remote\` diganti dengan IP server yang dapat dijangkau client.

Transfer berkas ke client lewat saluran aman:

\`\`\`bash
scp /root/pki-vpn/pki/issued/client1.crt peserta@192.168.30.20:/home/peserta/
\`\`\`

### 8. Menyambung dari client

Client Linux:

\`\`\`bash
apt install -y openvpn
openvpn --config client1.ovpn
\`\`\`

Client Windows: impor \`client1.ovpn\` pada OpenVPN GUI, lalu pilih **Connect**.

### 9. Verifikasi

Di client (terminal lain):

\`\`\`bash
ip -br addr show tun0
ip route | grep 192.168.30
ping -c 3 10.8.0.1
ping -c 3 192.168.30.10
\`\`\`

Di server:

\`\`\`bash
systemctl is-active openvpn-server@server
cat /var/log/openvpn/openvpn-status.log
ss -ulnp | grep 1194
journalctl -u openvpn-server@server --no-pager | tail
\`\`\`

### 10. Mencabut sertifikat client (opsional)

\`\`\`bash
cd /root/pki-vpn
./easyrsa revoke client1
./easyrsa gen-crl
cp pki/crl.pem /etc/openvpn/server/
\`\`\`

Tambahkan \`crl-verify crl.pem\` pada \`server.conf\`, lalu \`systemctl restart openvpn-server@server\`.

## Output yang Diharapkan

\`\`\`text
$ ip -br addr show tun0
tun0             UNKNOWN        10.8.0.1/24
\`\`\`

\`\`\`text
$ ip -br addr show tun0   (di client)
tun0             UNKNOWN        10.8.0.2/24
\`\`\`

\`\`\`text
$ ping -c 3 192.168.30.10   (dari client)
64 bytes from 192.168.30.10: icmp_seq=1 ttl=64 time=1.8 ms
3 packets transmitted, 3 received, 0% packet loss
\`\`\`

\`\`\`text
$ cat /var/log/openvpn/openvpn-status.log
OpenVPN CLIENT LIST
Common Name,Real Address,Bytes Received,Bytes Sent,Connected Since
client1,203.0.113.50:51234,4096,5120,2027-03-12 10:21:07
\`\`\`

Client memperoleh IP \`10.8.0.x\`, memiliki rute ke \`192.168.30.0/24\`, dan dapat mengakses host internal.

## Kesalahan Umum

- **Salah nama berkas pada \`server.conf\`:** Layanan gagal start dengan pesan berkas tidak ditemukan.
- **Client dan server memakai CA berbeda:** Handshake TLS gagal.
- **\`tls-crypt\` tidak ada di salah satu sisi:** Koneksi tidak pernah terbentuk dan hanya muncul time out.
- **Lupa membuka UDP 1194 di firewall:** Client terus mencoba menyambung tanpa hasil.
- **IP forwarding belum aktif:** Client terhubung ke \`10.8.0.1\`, tetapi tidak dapat menjangkau jaringan internal.
- **Chain \`forward\` masih drop:** Lalu lintas dari \`tun0\` dibuang.
- **Host internal tidak punya rute balik ke \`10.8.0.0/24\`:** Ping dari client terkirim, tetapi tidak ada balasan.
- **Parameter \`cipher\` atau \`auth\` berbeda antara client dan server:** Terjadi kegagalan negosiasi.
- **Kunci privat ikut tersebar:** Kunci CA atau kunci client berada di tempat yang dapat dibaca orang lain.
- **Waktu server dan client berselisih jauh:** Sertifikat dianggap belum berlaku atau kedaluwarsa.

## Troubleshooting

Jika client tidak dapat terhubung atau tidak dapat mengakses jaringan internal:

1. \`systemctl status openvpn-server@server\` dan \`journalctl -u openvpn-server@server\`.
2. \`ss -ulnp | grep 1194\` untuk memastikan server mendengarkan di port yang benar.
3. \`nft list ruleset\` untuk memastikan UDP 1194 diizinkan dan chain \`forward\` mencakup \`tun0\`.
4. Di client, jalankan \`openvpn --config client1.ovpn --verb 4\` dan baca tahap yang gagal.
5. \`ip route\` pada client untuk memastikan rute \`192.168.30.0/24\` ada lewat \`tun0\`.
6. \`sysctl net.ipv4.ip_forward\` untuk memastikan nilainya \`1\`.
7. \`tcpdump -ni tun0\` pada server sambil melakukan ping dari client untuk melihat arah paket.
8. \`date\` pada kedua sisi untuk memastikan jam sinkron.

## Latihan Praktik

1. Bangun CA internal dengan Easy-RSA, lalu terbitkan sertifikat untuk server dan \`client1\`.
2. Konfigurasikan server OpenVPN dengan subnet tunnel \`10.8.0.0/24\` dan buktikan \`tun0\` aktif.
3. Buat profil \`client1.ovpn\`, sambungkan, dan buktikan client memperoleh IP VPN.
4. Aktifkan forwarding dan atur firewall, lalu buktikan client dapat mengakses \`srv1\` dan host internal lain.
5. Cabut sertifikat \`client1\`, lalu buktikan client tidak dapat tersambung lagi.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan peran CA, sertifikat server, dan sertifikat client pada OpenVPN
- [ ] Saya dapat membuat CA dan sertifikat dengan Easy-RSA
- [ ] Saya dapat mengonfigurasi server OpenVPN dengan push route
- [ ] Saya dapat mengatur IP forwarding dan firewall untuk lalu lintas VPN
- [ ] Saya dapat membuat profil client, menguji koneksi, dan memperbaiki kegagalannya
`,"../content/linux/web-header-basic-auth-dan-file-server.md":`---
title: Web Server Lanjutan: Header Kustom, Basic Authentication, dan File Server HTTPS
month: 2027-02
order: 6
difficulty: Menengah
duration: 60 menit
prerequisites: Web Server dan Virtual Host, HTTPS dengan CA internal OpenSSL, dan BIND9 DNS Server
summary: Menambahkan header HTTP kustom (X-Served-By) pada Apache dan Nginx, mengamankan direktori dengan basic authentication (htpasswd), membangun file server berbasis Nginx dengan autoindex, HTTPS, dan redirect HTTP ke HTTPS, serta mengatur timezone dan hostname server.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Mengatur timezone dan hostname server sesuai kebutuhan site.
- Menambahkan header HTTP kustom pada Apache dan Nginx dengan nilai hostname server.
- Membuat berkas kredensial dengan \`htpasswd\` dan mengaktifkan basic authentication.
- Membangun file server Nginx dengan direktori yang dapat ditelusuri (\`autoindex\`).
- Mengaktifkan HTTPS dengan sertifikat CA internal dan mengalihkan HTTP ke HTTPS.
- Memverifikasi seluruh konfigurasi dari sisi client tanpa peringatan sertifikat.

## Prasyarat

- Materi Web Server dan Virtual Host (Apache dan Nginx).
- Materi HTTPS dengan CA Internal OpenSSL.
- Materi BIND9 DNS Server agar nama situs dapat diresolusi.

## Penjelasan Konsep

### Timezone dan hostname

Soal lomba sering menempatkan site berbeda pada zona waktu berbeda. Zona waktu memengaruhi cap waktu log, jadwal cron, dan sertifikat.

| Kebutuhan | Perintah |
|---|---|
| Melihat zona waktu | \`timedatectl\` |
| Menetapkan zona waktu | \`timedatectl set-timezone Asia/Makassar\` |
| Menetapkan hostname | \`hostnamectl set-hostname linsrv1\` |

### Header HTTP kustom

Header kustom membantu mengetahui server mana yang menjawab, terutama di belakang load balancer. Nilainya biasanya hostname server.

| Server | Direktif | Modul atau catatan |
|---|---|---|
| Apache | \`Header set X-Served-By "nilai"\` | Modul \`headers\` harus aktif |
| Nginx | \`add_header X-Served-By "nilai" always;\` | Berlaku di blok \`server\` atau \`location\` |

### Basic authentication

Basic authentication meminta username dan password sebelum konten ditampilkan. Kredensial disimpan sebagai hash pada berkas yang dibuat oleh \`htpasswd\`.

> [!WARNING]
> Basic authentication mengirim kredensial dengan pengkodean base64, bukan enkripsi. Selalu pasang bersama HTTPS agar kredensial tidak terbaca di jaringan.

### Redirect HTTP ke HTTPS

Agar seluruh akses terenkripsi, blok \`server\` pada port 80 hanya berisi pengalihan permanen (\`301\`) ke alamat HTTPS.

## Contoh Praktis

\`LINSRV1\` (Apache) dan \`LINSRV2\` (Nginx) melayani \`www.utara.site\` dengan HTTP saja. \`LINSRV2\` juga menyajikan \`file.utara.site\` sebagai file server dari \`/data/file/\` dengan HTTPS, redirect, dan basic authentication.

\`\`\`topology
title: Web Server dan File Server Utara Site
subtitle: Apache, Nginx, header X-Served-By, dan file server HTTPS
zone "Utara Site 192.168.10.0/24" 0,0 2,1
node srv1 [linux] "LINSRV1 Â· Apache" ip: 192.168.10.11/24 @ 0,0
node srv2 [linux] "LINSRV2 Â· Nginx" ip: 192.168.10.12/24 @ 2,0
node clt [pc] "LINCLT" ip: DHCP @ 1,1
link clt -- srv1 "HTTP www.utara.site"
link clt -- srv2 "HTTP www Â· HTTPS file"
note: Header X-Served-By berisi hostname server yang menjawab.
\`\`\`

| Elemen | Nilai |
|---|---|
| Situs web | \`www.utara.site\` (HTTP saja) |
| Isi halaman | \`Hello World from utara site\` |
| File server | \`file.utara.site\`, direktori \`/data/file/\` |
| User basic auth | \`rahasia\` dengan password \`Skills39s\` |
| Sertifikat | Dari CA internal \`Jabar 2024 CA\` |

## Perintah dan Konfigurasi

### 1. Timezone dan hostname

\`\`\`bash
timedatectl set-timezone Asia/Makassar
hostnamectl set-hostname linsrv1
timedatectl
hostnamectl
\`\`\`

Gunakan \`Asia/Jakarta\` untuk site yang berada pada WIB.

### 2. Apache pada \`LINSRV1\`

\`\`\`bash
apt install -y apache2 apache2-utils
a2enmod headers
mkdir -p /var/www/utara
echo "Hello World from utara site" > /var/www/utara/index.html
\`\`\`

Buat \`/etc/apache2/sites-available/utara.conf\`:

\`\`\`text
<VirtualHost *:80>
    ServerName www.utara.site
    DocumentRoot /var/www/utara
    Header set X-Served-By "linsrv1"
</VirtualHost>
\`\`\`

Aktifkan:

\`\`\`bash
a2ensite utara.conf
a2dissite 000-default.conf
apachectl configtest
systemctl reload apache2
\`\`\`

Nilai header dapat diisi otomatis dari hostname lewat variabel lingkungan: tulis \`Header set X-Served-By "%{HOSTNAME}e"\` setelah menambahkan \`PassEnv HOSTNAME\`.

### 3. Nginx pada \`LINSRV2\` (situs HTTP)

\`\`\`bash
apt install -y nginx apache2-utils
mkdir -p /var/www/utara
echo "Hello World from utara site" > /var/www/utara/index.html
\`\`\`

Buat \`/etc/nginx/sites-available/utara\`:

\`\`\`text
server {
    listen 80;
    server_name www.utara.site;
    root /var/www/utara;
    index index.html;
    add_header X-Served-By "linsrv2" always;
}
\`\`\`

Variabel bawaan \`$hostname\` pada Nginx dapat dipakai langsung: \`add_header X-Served-By $hostname always;\`.

\`\`\`bash
ln -s /etc/nginx/sites-available/utara /etc/nginx/sites-enabled/utara
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl reload nginx
\`\`\`

### 4. Berkas kredensial dan direktori file server

\`\`\`bash
mkdir -p /data/file
echo "isi contoh" > /data/file/contoh.txt
htpasswd -cb /etc/nginx/.htpasswd rahasia 'Skills39s'
chmod 640 /etc/nginx/.htpasswd
chown root:www-data /etc/nginx/.htpasswd
\`\`\`

Opsi \`-c\` membuat berkas baru, jadi jangan dipakai lagi saat menambah user kedua.

### 5. File server HTTPS dengan redirect

Terbitkan sertifikat \`file.utara.site\` dari CA internal sesuai materi HTTPS, lalu salin ke \`/etc/nginx/ssl/\`. Buat \`/etc/nginx/sites-available/file\`:

\`\`\`text
server {
    listen 80;
    server_name file.utara.site;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl;
    server_name file.utara.site;

    ssl_certificate     /etc/nginx/ssl/file.utara.site.crt;
    ssl_certificate_key /etc/nginx/ssl/file.utara.site.key;

    root /data/file;
    autoindex on;

    auth_basic "Area Terbatas";
    auth_basic_user_file /etc/nginx/.htpasswd;
}
\`\`\`

\`\`\`bash
ln -s /etc/nginx/sites-available/file /etc/nginx/sites-enabled/file
nginx -t
systemctl reload nginx
\`\`\`

Sertifikat harus memuat rantai lengkap bila CA memiliki perantara. Pada CA root tunggal, sertifikat server saja sudah cukup.

### 6. Client mempercayai CA

Pada \`LINCLT\`:

\`\`\`bash
cp cacert.pem /usr/local/share/ca-certificates/jabar2024.crt
update-ca-certificates
\`\`\`

Browser berbasis Firefox memakai penyimpanan sendiri, jadi impor CA lewat pengaturan sertifikat browser.

### 7. Verifikasi

\`\`\`bash
curl -I http://www.utara.site
curl -I http://file.utara.site
curl -I https://file.utara.site
curl -u rahasia:Skills39s https://file.utara.site/
nginx -t
apachectl configtest
\`\`\`

## Output yang Diharapkan

\`\`\`text
$ curl -I http://www.utara.site
HTTP/1.1 200 OK
Server: Apache/2.4.57 (Debian)
X-Served-By: linsrv1
\`\`\`

\`\`\`text
$ curl -I http://file.utara.site
HTTP/1.1 301 Moved Permanently
Location: https://file.utara.site/
\`\`\`

\`\`\`text
$ curl -I https://file.utara.site
HTTP/1.1 401 Unauthorized
WWW-Authenticate: Basic realm="Area Terbatas"
\`\`\`

\`\`\`text
$ curl -u rahasia:Skills39s https://file.utara.site/
<h1>Index of /</h1>
<a href="contoh.txt">contoh.txt</a>
\`\`\`

Klien yang sudah mempercayai CA mengakses HTTPS tanpa peringatan sertifikat.

## Kesalahan Umum

- **Modul \`headers\` Apache belum aktif:** Direktif \`Header\` menyebabkan konfigurasi gagal dimuat.
- **\`add_header\` tanpa \`always\`:** Header tidak muncul pada respons galat seperti 401 atau 404.
- **Berkas \`.htpasswd\` tidak dapat dibaca proses web:** Semua login ditolak atau galat 500.
- **Memakai \`-c\` pada \`htpasswd\` untuk user kedua:** Berkas lama tertimpa.
- **Basic auth tanpa HTTPS:** Kredensial dapat disadap.
- **Situs default tidak dinonaktifkan:** Nama yang tidak cocok jatuh ke situs default.
- **Nama pada sertifikat tidak sama dengan nama yang diakses:** Browser menampilkan peringatan.
- **CA tidak dipercaya oleh client:** Peringatan sertifikat muncul walau konfigurasi server benar.
- **Izin direktori file server salah:** Respons \`403 Forbidden\`.
- **Timezone tidak diatur sebelum membuat sertifikat atau cron:** Waktu tidak sesuai kebutuhan site.

## Troubleshooting

Jika situs atau file server tidak berfungsi:

1. \`nginx -t\` atau \`apachectl configtest\` untuk memeriksa sintaks.
2. \`ss -tlnp | grep -E ':(80|443)\\b'\` untuk memastikan port mendengarkan.
3. \`tail -n 20 /var/log/nginx/error.log\` atau \`/var/log/apache2/error.log\`.
4. \`namei -l /data/file/contoh.txt\` untuk memeriksa izin sepanjang jalur.
5. \`curl -v https://file.utara.site\` untuk membaca rantai sertifikat.
6. Pastikan DNS menyelesaikan nama dengan \`dig file.utara.site\`.

## Latihan Praktik

1. Atur timezone \`Asia/Makassar\` dan hostname pada server, lalu buktikan dengan \`timedatectl\` dan \`hostnamectl\`.
2. Buat situs HTTP di Apache dan Nginx dengan header \`X-Served-By\` berisi hostname, lalu buktikan dengan \`curl -I\`.
3. Buat file server \`/data/file/\` dengan \`autoindex\` dan basic authentication untuk user \`rahasia\`.
4. Aktifkan HTTPS dengan sertifikat CA internal dan buktikan HTTP dialihkan ke HTTPS.
5. Buktikan client mengakses file server tanpa peringatan sertifikat.

## Checklist Pengetahuan

- [ ] Saya dapat mengatur timezone dan hostname
- [ ] Saya dapat menambah header kustom pada Apache dan Nginx
- [ ] Saya dapat membuat basic authentication dengan \`htpasswd\`
- [ ] Saya dapat membuat file server Nginx dengan HTTPS dan redirect
- [ ] Saya dapat membuktikan client tidak menampilkan peringatan sertifikat
`,"../content/linux/web-server-virtual-host.md":`---
title: Web Server Nginx dan Apache dengan Virtual Host
month: 2027-02
order: 3
difficulty: Menengah
duration: 55 menit
prerequisites: DNS BIND9, manajemen layanan systemd, permission Linux
summary: Memasang Nginx dan Apache, membuat beberapa situs dengan name-based virtual host, mengatur document root dan permission, serta menguji dengan curl dan DNS internal.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan cara kerja HTTP dan konsep virtual host berbasis nama.
- Memasang dan mengonfigurasi Nginx serta Apache.
- Membuat dua situs atau lebih pada satu server dengan document root terpisah.
- Memvalidasi konfigurasi dan menguji dengan \`curl\` dan browser.

## Prasyarat

- Materi DNS BIND9 (record \`www.lks.local\` dan \`web.lks.local\` sudah ada).
- Server Debian \`srv1\` dengan IP statis \`192.168.10.10/26\`.

## Penjelasan Konsep

**Web server** melayani permintaan HTTP pada port **TCP 80** (HTTPS pada **443**). **Virtual host** memungkinkan satu server dan satu IP melayani banyak situs. Server memilih situs berdasarkan header \`Host\` pada permintaan.

| Aspek | Nginx | Apache (apache2) |
|---|---|---|
| Paket | \`nginx\` | \`apache2\` |
| Konfigurasi situs | \`/etc/nginx/sites-available/\` | \`/etc/apache2/sites-available/\` |
| Aktivasi situs | symlink ke \`sites-enabled/\` | \`a2ensite\` |
| Uji sintaks | \`nginx -t\` | \`apache2ctl configtest\` |
| Muat ulang | \`systemctl reload nginx\` | \`systemctl reload apache2\` |
| Log | \`/var/log/nginx/\` | \`/var/log/apache2/\` |
| Document root bawaan | \`/var/www/html\` | \`/var/www/html\` |

> [!IMPORTANT]
> Nginx dan Apache sama-sama memakai port 80. Jalankan **salah satu** pada IP dan port yang sama, atau ubah port salah satunya. Bagian Nginx dan Apache di bawah dipakai sebagai alternatif, bukan untuk dijalankan bersamaan.

## Contoh Praktis

Server \`srv1\` melayani dua situs:

\`\`\`topology
title: Web Server dengan Multiple Virtual Host
subtitle: Satu IP server melayani beberapa nama domain berdasarkan header HTTP Host
node cli [pc] "Browser Client" ip: Request Host Header @ 0,0
node srv [linux] "srv1 (Nginx/Apache)" ip: Satu IP · Port 80 @ 1,0
node site1 [server] "Virtual Host 1" ip: Situs Pertama @ 2,0
node site2 [server] "Virtual Host 2" ip: Situs Kedua @ 2,1
link cli -- srv "HTTP :80"
link srv -. site1 "Host: domain-1"
link srv -. site2 "Host: domain-2"
note: DNS internal harus mengarahkan kedua domain ke IP srv1 agar pemilihan Virtual Host bekerja benar.
\`\`\`

| Situs | Nama | Document root |
|---|---|---|
| Sekolah | \`www.lks.local\` | \`/var/www/sekolah\` |
| Perpustakaan | \`web.lks.local\` | \`/var/www/perpus\` |

Kedua nama sudah mengarah ke \`192.168.10.10\` lewat DNS.

## Perintah dan Konfigurasi

### 1. Menyiapkan document root

\`\`\`bash
mkdir -p /var/www/sekolah /var/www/perpus
echo "<h1>Situs Sekolah</h1>" > /var/www/sekolah/index.html
echo "<h1>Situs Perpustakaan</h1>" > /var/www/perpus/index.html
chown -R www-data:www-data /var/www/sekolah /var/www/perpus
chmod -R 755 /var/www/sekolah /var/www/perpus
\`\`\`

### 2. Opsi A: Nginx

\`\`\`bash
apt update
apt install -y nginx
systemctl enable --now nginx
\`\`\`

Buat \`/etc/nginx/sites-available/sekolah\`:

\`\`\`text
server {
    listen 80;
    server_name www.lks.local;
    root /var/www/sekolah;
    index index.html;
    access_log /var/log/nginx/sekolah.access.log;
    error_log  /var/log/nginx/sekolah.error.log;
    location / {
        try_files $uri $uri/ =404;
    }
}
\`\`\`

Buat \`/etc/nginx/sites-available/perpus\`:

\`\`\`text
server {
    listen 80;
    server_name web.lks.local;
    root /var/www/perpus;
    index index.html;
    access_log /var/log/nginx/perpus.access.log;
    error_log  /var/log/nginx/perpus.error.log;
}
\`\`\`

Aktifkan dan terapkan:

\`\`\`bash
ln -s /etc/nginx/sites-available/sekolah /etc/nginx/sites-enabled/
ln -s /etc/nginx/sites-available/perpus /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl reload nginx
\`\`\`

### 3. Opsi B: Apache

\`\`\`bash
apt update
apt install -y apache2
systemctl enable --now apache2
\`\`\`

Buat \`/etc/apache2/sites-available/sekolah.conf\`:

\`\`\`text
<VirtualHost *:80>
    ServerName www.lks.local
    DocumentRoot /var/www/sekolah
    ErrorLog \${APACHE_LOG_DIR}/sekolah.error.log
    CustomLog \${APACHE_LOG_DIR}/sekolah.access.log combined
    <Directory /var/www/sekolah>
        Require all granted
    </Directory>
</VirtualHost>
\`\`\`

Buat \`/etc/apache2/sites-available/perpus.conf\`:

\`\`\`text
<VirtualHost *:80>
    ServerName web.lks.local
    DocumentRoot /var/www/perpus
    ErrorLog \${APACHE_LOG_DIR}/perpus.error.log
    CustomLog \${APACHE_LOG_DIR}/perpus.access.log combined
    <Directory /var/www/perpus>
        Require all granted
    </Directory>
</VirtualHost>
\`\`\`

Aktifkan dan terapkan:

\`\`\`bash
a2ensite sekolah.conf perpus.conf
a2dissite 000-default.conf
apache2ctl configtest
systemctl reload apache2
\`\`\`

### 4. Pengujian

Dari server atau client yang memakai DNS lab:

\`\`\`bash
curl -s http://www.lks.local
curl -s http://web.lks.local
curl -I http://www.lks.local
curl -s -H "Host: web.lks.local" http://192.168.10.10
ss -tlnp | grep :80
\`\`\`

Jika DNS belum siap, uji dengan header \`Host\` seperti perintah ketiga, atau tambahkan entri sementara di \`/etc/hosts\`.

### 5. Log

\`\`\`bash
tail -f /var/log/nginx/sekolah.access.log
tail -f /var/log/apache2/sekolah.access.log
\`\`\`

## Output yang Diharapkan

\`\`\`text
$ curl -s http://www.lks.local
<h1>Situs Sekolah</h1>

$ curl -s http://web.lks.local
<h1>Situs Perpustakaan</h1>
\`\`\`

\`\`\`text
$ curl -I http://www.lks.local
HTTP/1.1 200 OK
Server: nginx
Content-Type: text/html
\`\`\`

Dua nama berbeda pada IP yang sama menampilkan isi berbeda, tanda virtual host berfungsi.

## Kesalahan Umum

- **Menjalankan Nginx dan Apache pada port 80 bersamaan:** Salah satu gagal start karena port bentrok.
- **Lupa membuat symlink atau \`a2ensite\`:** Situs tidak aktif.
- **Situs \`default\` tidak dinonaktifkan:** Permintaan jatuh ke halaman bawaan.
- **Permission document root salah:** Muncul \`403 Forbidden\`.
- **\`server_name\` atau \`ServerName\` tidak cocok dengan nama yang diakses:** Server menampilkan situs lain.
- **Tidak menjalankan uji sintaks sebelum reload:** Layanan gagal setelah restart.
- **Akses lewat IP langsung:** Menampilkan situs default, bukan virtual host.

## Troubleshooting

Jika situs tidak tampil benar:

1. \`systemctl status nginx\` atau \`apache2\` serta \`nginx -t\` atau \`apache2ctl configtest\`.
2. \`ss -tlnp | grep :80\` untuk melihat proses yang memakai port 80.
3. Baca log error di \`/var/log/nginx/\` atau \`/var/log/apache2/\`.
4. Cek \`ls -l /var/www/\` untuk pemilik dan permission.
5. Uji dengan \`curl -v -H "Host: nama" http://IP\` untuk memisahkan masalah DNS dan web server.
6. Pastikan firewall tidak memblokir TCP 80.

## Latihan Praktik

1. Pasang Nginx dan buat dua virtual host dengan document root berbeda.
2. Ulangi dengan Apache setelah menghentikan dan menonaktifkan Nginx.
3. Tambahkan situs ketiga \`blog.lks.local\` beserta record DNS-nya, lalu buktikan dengan \`curl\`.
4. Sengaja buat \`chmod 000\` pada document root, amati \`403\`, lalu perbaiki.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan virtual host berbasis nama
- [ ] Saya dapat membuat dua situs pada satu server dengan Nginx atau Apache
- [ ] Saya dapat memvalidasi konfigurasi sebelum reload
- [ ] Saya dapat memisahkan masalah DNS dan web server dengan curl
`,"../content/linux/windows-server-ad-ds-dan-dns.md":`---
title: Windows Server: Active Directory (AD DS), DNS, dan Domain Join
month: 2027-06
order: 1
difficulty: Menengah
duration: 45 menit
prerequisites: Pendahuluan Windows Server dan dasar DNS/IPv4
summary: Membangun Domain Controller Windows Server tingkat Provinsi menggunakan AD DS, DNS terintegrasi (forward & reverse zone), manajemen OU/User/Group, dan domain join client.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menginstal dan mempromosikan Windows Server menjadi Domain Controller (AD DS) untuk forest dan domain baru.
- Mengonfigurasi zona DNS forward dan reverse lookup yang terintegrasi dengan Active Directory.
- Membuat struktur Organizational Unit (OU), grup keamanan, dan akun pengguna sesuai skenario soal Provinsi.
- Menggabungkan komputer client Windows ke dalam domain dan memverifikasi autentikasi.

> [!NOTE]
> Sub bab ini merupakan bagian dari materi **Client Server Environment tingkat Provinsi**. Pastikan fondasi pengalamatan IP statis dan DNS pada materi pendahuluan Windows Server sudah dipahami sebelum memulai.

## Prasyarat

- VM Windows Server 2019/2022 (\`WIN-DC01\`) dengan RAM minimal 2 GB dan disk minimal 40 GB.
- 1 VM Windows 10/11 Client (\`WIN-CLI01\`) pada jaringan lokal (Host-Only/Internal) yang sama.
- Hostname, IP statis, gateway, dan DNS lokal sudah ditetapkan sebelum promosi AD DS.

## Penjelasan Konsep

**Active Directory Domain Services (AD DS)** adalah layanan direktori terpusat milik Microsoft yang menyimpan informasi user, grup, komputer, dan kebijakan keamanan dalam satu domain.

Komponen inti yang wajib dipahami pada lomba tingkat Provinsi:

- **Forest & Domain:** batas logis tertinggi (\`forest\`) yang berisi satu atau lebih domain (contoh: \`provinsi.local\`).
- **Domain Controller (DC):** server yang menjalankan AD DS, memproses autentikasi (Kerberos), dan biasanya sekaligus menjalankan **AD-integrated DNS**.
- **Organizational Unit (OU):** wadah untuk mengelompokkan user dan komputer (misalnya \`Staff\`, \`IT\`, \`Client-PC\`) agar kebijakan **Group Policy (GPO)** mudah diterapkan secara terarah.
- **Security Group:** digunakan untuk pemberian hak akses (folder share, akses aplikasi, delegasi) secara massal.

## Contoh Praktis

Sebuah kantor memiliki \`WIN-DC01\` sebagai pusat domain \`provinsi.local\` yang sekaligus menjadi server DNS internal untuk seluruh client.

\`\`\`topology
title: Arsitektur AD DS & DNS Internal (Tingkat Provinsi)
subtitle: WIN-DC01 bertindak sebagai Domain Controller sekaligus DNS utama untuk client Windows
zone "Segmen Server" 0,1 0,1
zone "Segmen Client" 2,1 2,1
node r1 [router] "GW-LAN" ip: 10.10.10.1/24 @ 1,0
node dc [winserver] "WIN-DC01" ip: 10.10.10.10/24 @ 0,1
node cli [pc] "WIN-CLI01" ip: 10.10.10.50/24 @ 2,1
link r1 -- dc "Gateway"
link r1 -- cli "Gateway"
link cli -. dc "Kerberos + DNS :53"
note: Pastikan DNS client diarahkan ke 10.10.10.10 agar proses join domain provinsi.local berhasil.
\`\`\`

## Perintah dan Konfigurasi

Seluruh langkah berikut dapat dijalankan melalui **PowerShell (Run as Administrator)** maupun *Server Manager*:

\`\`\`powershell
# 1. Instal role AD DS dan DNS Server beserta management tools
Install-WindowsFeature -Name AD-Domain-Services, DNS -IncludeManagementTools

# 2. Promosikan server menjadi Domain Controller forest baru
$dsrm = ConvertTo-SecureString "P@ssw0rdDSRM!" -AsPlainText -Force
Install-ADDSForest \`
  -DomainName "provinsi.local" \`
  -DomainNetbiosName "PROVINSI" \`
  -InstallDns:$true \`
  -SafeModeAdministratorPassword $dsrm \`
  -Force:$true
\`\`\`

*(Server akan restart otomatis setelah promosi selesai.)*

Setelah login kembali sebagai \`PROVINSI\\Administrator\`, buat **Reverse Lookup Zone**, **OU**, **Group**, dan **User**:

\`\`\`powershell
# 3. Buat Reverse Lookup Zone untuk subnet 10.10.10.0/24
Add-DnsServerPrimaryZone -NetworkId "10.10.10.0/24" -ReplicationScope "Forest"

# 4. Buat record PTR untuk WIN-DC01 dan tambahkan record A contoh
Add-DnsServerResourceRecordA -ZoneName "provinsi.local" -Name "portal" -IPv4Address "10.10.10.20" -CreatePtr

# 5. Buat OU, Security Group, dan akun pengguna uji
New-ADOrganizationalUnit -Name "Staff" -Path "DC=provinsi,DC=local"
New-ADGroup -Name "GG-Staff" -GroupScope Global -Path "OU=Staff,DC=provinsi,DC=local"
$pwd = ConvertTo-SecureString "LksUser#2027" -AsPlainText -Force
New-ADUser -Name "Budi Santoso" -SamAccountName "budi" \`
  -UserPrincipalName "budi@provinsi.local" \`
  -Path "OU=Staff,DC=provinsi,DC=local" \`
  -AccountPassword $pwd -Enabled $true
Add-ADGroupMember -Identity "GG-Staff" -Members "budi"
\`\`\`

Di sisi client (\`WIN-CLI01\`), arahkan DNS ke \`10.10.10.10\` lalu lakukan join domain:

\`\`\`powershell
Set-DnsClientServerAddress -InterfaceAlias "Ethernet0" -ServerAddresses 10.10.10.10
Add-Computer -DomainName "provinsi.local" -Restart
\`\`\`

## Output yang Diharapkan

\`\`\`text
# Verifikasi DNS forward & reverse dari client atau server
Resolve-DnsName WIN-DC01.provinsi.local
Name                        Type   TTL   Section    IPAddress
----                        ----   ---   -------    ---------
WIN-DC01.provinsi.local     A      3600  Answer     10.10.10.10

Resolve-DnsName 10.10.10.10
Name                        Type   TTL   Section    NameHost
----                        ----   ---   -------    --------
10.10.10.10.in-addr.arpa    PTR    3600  Answer     WIN-DC01.provinsi.local
\`\`\`

> [!TIP]
> Selalu periksa DNS client sebelum \`Add-Computer\`. Pada lomba Provinsi, hampir semua kegagalan join domain disebabkan oleh DNS client yang salah atau jam sistem yang berbeda jauh.

## Kesalahan Umum

- **Password DSRM lemah:** Promosi forest gagal jika password tidak memenuhi kebijakan kompleksitas Windows.
- **Lupa membuat Reverse Lookup Zone:** Record PTR gagal dibuat dan verifikasi reverse lookup (\`nslookup 10.10.10.10\`) tidak menampilkan nama host.
- **Salah path OU (\`DistinguishedName\`):** Pastikan \`DC=provinsi,DC=local\` sesuai nama domain yang dipilih.
- **Adapter NAT aktif tanpa isolasi:** DNS publik dari adapter NAT terkadang mengintervensi resolusi nama domain internal.

## Troubleshooting

1. Periksa layanan inti AD DS & DNS: \`Get-Service NTDS, DNS, Netlogon\`.
2. Jalankan diagnosa Domain Controller: \`dcdiag /test:dns\` atau \`dcdiag /q\`.
3. Periksa keanggotaan domain di client: \`Get-CimInstance Win32_ComputerSystem | Select-Object Name, Domain\`.
4. Cek sinkronisasi waktu antara client dan DC: \`w32tm /query /status\`.

## Latihan Praktik

1. Promosikan VM Windows Server baru menjadi Domain Controller untuk domain latihan \`lksprov.local\`.
2. Buat dua OU (\`IT\` dan \`Marketing\`), masing-masing berisi satu grup keamanan dan dua user aktif.
3. Gabungkan satu PC client ke domain, lalu login menggunakan salah satu user di OU \`Marketing\`.

## Checklist Pengetahuan

- [ ] Saya memahami hubungan forest, domain, OU, dan Domain Controller
- [ ] Saya dapat menginstal dan mempromosikan AD DS serta DNS melalui Server Manager atau PowerShell
- [ ] Saya dapat membuat Reverse Lookup Zone dan record A/PTR
- [ ] Saya sudah menguji proses domain join dan login akun domain di client
`,"../content/linux/windows-server-dhcp-failover-dan-gpo.md":`---
title: Windows Server: DHCP Server dan Group Policy (GPO)
month: 2027-06
order: 2
difficulty: Menengah
duration: 40 menit
prerequisites: Windows Server AD DS dan DNS sudah berjalan
summary: Distribusi IP otomatis terotorisasi AD DS dengan DHCP Server serta penerapan kebijakan terpusat pada user dan komputer menggunakan Group Policy Object (GPO).
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menginstal, mengotorisasi, dan mengonfigurasi DHCP Server (scope, exclusion, option, dan reservation) di Windows Server.
- Menjelaskan urutan penerapan GPO (*LSDOU*: Local, Site, Domain, OU).
- Membuat dan menautkan GPO dasar pada OU target (kebijakan password, mapped drive, dan pembatasan akses).
- Memverifikasi penerapan kebijakan di sisi client menggunakan \`gpupdate\` dan \`gpresult\`.

## Prasyarat

- Domain Controller (\`WIN-DC01\`, \`10.10.10.10/24\`) dengan domain \`provinsi.local\` aktif.
- Minimal satu OU (\`Staff\`) dan satu PC client (\`WIN-CLI01\`) yang sudah bergabung ke domain.

## Penjelasan Konsep

Pada jaringan Windows domain:

- **DHCP Server** wajib **diotorisasi (authorized)** di Active Directory agar server DHCP liar (*rogue DHCP*) tidak dapat membagikan IP secara bebas.
- **Group Policy Object (GPO)** adalah alat utama administrator Windows Server untuk mengendalikan konfigurasi ratusan user dan komputer dari satu tempat.
  - Urutan penerapan: **Local → Site → Domain → OU** (kebijakan paling spesifik di OU menang kecuali di-override dengan *Enforced*).
  - **Computer Configuration** berlaku saat komputer menyala (*startup*), sedangkan **User Configuration** berlaku saat user login.

## Contoh Praktis

\`WIN-DC01\` membagikan alamat IP \`10.10.10.100–10.10.10.200/24\` untuk client domain, memberikan reservasi tetap bagi printer/workstation tertentu, dan menerapkan GPO khusus pada OU \`Staff\`.

\`\`\`topology
title: DHCP Terotorisasi & Penerapan GPO pada Domain
subtitle: WIN-DC01 membagikan konfigurasi jaringan dan mendorong kebijakan ke OU Staff
node dc [winserver] "WIN-DC01" ip: DHCP + GPO @ 1,0
node pc1 [pc] "WIN-CLI01" ip: OU=Staff (DHCP) @ 0,1
node pc2 [laptop] "WIN-STAFF02" ip: OU=Staff (Reservation) @ 2,1
link dc -. pc1 "DHCP Lease + GPO"
link dc -. pc2 "Reserved IP + GPO"
note: Pastikan DHCP pool tidak beririsan dengan IP statis router maupun server.
\`\`\`

## Perintah dan Konfigurasi

Instalasi, otorisasi, dan konfigurasi scope DHCP melalui PowerShell:

\`\`\`powershell
# 1. Instal role DHCP Server
Install-WindowsFeature -Name DHCP -IncludeManagementTools

# 2. Otorisasi server DHCP di Active Directory
Add-DhcpServerInDC -DnsName "WIN-DC01.provinsi.local" -IPAddress 10.10.10.10

# 3. Buat scope IPv4 untuk LAN 10.10.10.0/24
Add-DhcpServerv4Scope -Name "LAN-Provinsi" \`
  -StartRange 10.10.10.100 -EndRange 10.10.10.200 \`
  -SubnetMask 255.255.255.0 -State Active

# 4. Atur option Router (003), DNS Server (006), dan Domain Name (015)
Set-DhcpServerv4OptionValue -ScopeId 10.10.10.0 \`
  -Router 10.10.10.1 \`
  -DnsServer 10.10.10.10 \`
  -DnsDomain "provinsi.local"

# 5. Contoh reservasi IP berdasarkan MAC Address
Add-DhcpServerv4Reservation -ScopeId 10.10.10.0 \`
  -IPAddress 10.10.10.150 -ClientId "00-0C-29-AA-BB-CC" \`
  -Description "PC Staff Reservasi"
\`\`\`

Membuat dan menautkan GPO kosong melalui PowerShell (pengaturan detail dilanjutkan lewat **Group Policy Management Console / \`gpmc.msc\`**):

\`\`\`powershell
# 6. Buat GPO dan tautkan ke OU Staff
New-GPO -Name "GPO-Staff-Restriction"
New-GPLink -Name "GPO-Staff-Restriction" -Target "OU=Staff,DC=provinsi,DC=local"

# 7. Atur kebijakan password domain default (contoh: panjang minimal 10 karakter)
Set-ADDefaultDomainPasswordPolicy -Identity "provinsi.local" -MinPasswordLength 10 -ComplexityEnabled $true
\`\`\`

Penerapan dan verifikasi di client (\`WIN-CLI01\`):

\`\`\`cmd
ipconfig /release && ipconfig /renew
gpupdate /force
gpresult /r
\`\`\`

## Output yang Diharapkan

\`\`\`text
# Ringkasan keluaran gpresult /r pada PC client
Applied Group Policy Objects
-----------------------------
    GPO-Staff-Restriction
    Default Domain Policy
\`\`\`

> [!TIP]
> Gunakan **Group Policy Modeling** atau \`gpresult /h C:\\gpo-report.html\` di client untuk melihat dengan cepat apakah GPO tertentu sudah diterapkan atau terhalang filter keamanan.

## Kesalahan Umum

- **DHCP Server belum diotorisasi di AD DS:** Layanan tampil terpasang namun tidak mau melayani permintaan IP client.
- **Menaruh User GPO pada OU yang hanya berisi objek Computer:** Kebijakan user hanya diterapkan pada OU tempat akun user berada (kecuali mengaktifkan *loopback processing*).
- **Lupa mematikan DHCP bawaan VMware/VirtualBox:** Client menerima IP dari hypervisor alih-alih \`WIN-DC01\`, sehingga gagal terhubung ke DNS domain.

## Troubleshooting

1. Cek status otorisasi DHCP: \`Get-DhcpServerInDC\`.
2. Lihat daftar lease aktif: \`Get-DhcpServerv4Lease -ScopeId 10.10.10.0\`.
3. Jika GPO tidak berlaku di client, pastikan komputer berada di jaringan domain dan jalankan \`gpupdate /force\`, lalu cek kembali \`gpresult /r\`.
4. Periksa event log DHCP atau Group Policy pada *Event Viewer*.

## Latihan Praktik

1. Buat scope DHCP kedua untuk subnet simulasi \`10.10.20.0/24\` (tanpa mengaktifkannya jika belum ada DHCP relay).
2. Di \`gpmc.msc\`, edit \`GPO-Staff-Restriction\` untuk menonaktifkan akses **Control Panel** bagi user di OU \`Staff\`, lalu uji dengan login user \`budi\`.
3. Simpan laporan \`gpresult /h\` di client sebagai bukti bahwa GPO berhasil aktif.

## Checklist Pengetahuan

- [ ] Saya memahami alasan DHCP Server harus diotorisasi di Active Directory
- [ ] Saya dapat membuat scope, option, dan reservation DHCP melalui GUI atau PowerShell
- [ ] Saya memahami urutan penerapan GPO (LSDOU) dan perbedaan User vs Computer Configuration
- [ ] Saya dapat memverifikasi GPO di client menggunakan \`gpupdate /force\` dan \`gpresult /r\`
`,"../content/linux/windows-server-iis-basic-auth-dan-backup.md":`---
title: Windows Server: IIS Multi-Situs, Basic Authentication, dan Windows Server Backup
month: 2027-06
order: 5
difficulty: Menengah
duration: 60 menit
prerequisites: Pendahuluan Windows Server, AD DS dan DNS, serta IIS, SMB, dan CA
summary: Menyajikan dua situs IIS berbasis host header (publik dan internal), mengaktifkan Basic Authentication untuk satu situs dengan user lokal, membuat reverse proxy target yang siap dipakai, serta menjadwalkan Windows Server Backup harian untuk folder situs, lengkap dengan DNS, firewall ping, dan verifikasi.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Membuat zona DNS Windows dengan record NS, A, dan forwarder ke DNS site lain.
- Membuat dua situs IIS dengan host header dan direktori fisik berbeda.
- Mengaktifkan Basic Authentication dan menonaktifkan Anonymous Authentication pada satu situs.
- Menjadwalkan Windows Server Backup harian untuk satu folder.
- Mengaktifkan balasan ping pada Windows Firewall dan memverifikasi seluruh layanan.

## Prasyarat

- Materi Windows Server AD DS dan DNS.
- Materi Windows Server IIS, SMB, dan CA.
- Akses \`Administrator\` pada Windows Server 2022.

## Penjelasan Konsep

**Host header** memungkinkan satu alamat IP dan port melayani banyak situs. IIS memilih situs berdasarkan nama pada header \`Host\`, sehingga nama tersebut harus diresolusi oleh DNS.

| Autentikasi IIS | Keterangan |
|---|---|
| Anonymous | Siapa pun dapat membuka situs (bawaan) |
| Basic | Meminta username dan password Windows, dikirim base64 |

Basic Authentication hanya efektif bila Anonymous dinonaktifkan pada situs yang sama.

> [!WARNING]
> Basic Authentication tidak terenkripsi. Pada situs sungguhan pasangkan dengan HTTPS. Untuk latihan internal, HTTP masih dapat diterima bila soal menetapkannya.

**Windows Server Backup** adalah fitur bawaan untuk mencadangkan folder atau volume. Fitur ini perlu dipasang terlebih dahulu dan job terjadwal dibuat lewat \`wbadmin\` atau PowerShell.

## Contoh Praktis

\`WINSRV\` (\`172.16.20.11/24\`) menjadi domain controller \`selatan.site\` sekaligus web server.

\`\`\`topology
title: IIS Multi-Situs dan Backup pada WINSRV
subtitle: www.selatan.site publik, manager.selatan.site dengan Basic Authentication
zone "Selatan Site 172.16.20.0/24" 0,0 2,1
node win [winserver] "WINSRV" ip: 172.16.20.11/24 @ 1,0
node fw [firewall] "FW-SELATAN" ip: 172.16.20.1/24 @ 0,1
node clt [pc] "LINCLT" ip: Client @ 2,1
link win -- fw "Gateway"
link clt -. win "HTTP www Â· manager"
note: Backup harian memakai folder C:\\backups sebagai tujuan.
\`\`\`

| Elemen | Nilai |
|---|---|
| Domain | \`selatan.site\` |
| Situs publik | \`www.selatan.site\`, \`C:\\inetpub\\wwwroot\`, teks \`Hello World from selatan site\` |
| Situs internal | \`manager.selatan.site\`, \`C:\\inetpub\\manager\`, teks \`Hello Managers !\` |
| User autentikasi | \`manager\` dengan password \`Skills39s\` |
| Backup | \`C:\\inetpub\\wwwroot\` setiap hari pukul 16.00 ke \`C:\\backups\` |

## Perintah dan Konfigurasi

Semua perintah dijalankan pada PowerShell sebagai Administrator.

### 1. DNS: record dan forwarder

\`\`\`text
Add-DnsServerResourceRecordA -ZoneName selatan.site -Name ns -IPv4Address 172.16.20.11
Add-DnsServerResourceRecordA -ZoneName selatan.site -Name www -IPv4Address 103.10.70.120
Add-DnsServerResourceRecordA -ZoneName selatan.site -Name manager -IPv4Address 172.16.20.11
Add-DnsServerForwarder -IPAddress 103.10.70.110
Add-DnsServerPrimaryZone -NetworkId 172.16.20.0/24 -ReplicationScope Domain
\`\`\`

Zona \`selatan.site\` dibuat otomatis saat server dipromosikan menjadi domain controller. Record NS \`ns.selatan.site\` sudah tersedia dari proses tersebut.

### 2. Pasang IIS dan buat situs

\`\`\`text
Install-WindowsFeature Web-Server, Web-Basic-Auth -IncludeManagementTools
New-Item -ItemType Directory -Path C:\\inetpub\\manager -Force
Set-Content C:\\inetpub\\wwwroot\\index.html 'Hello World from selatan site'
Set-Content C:\\inetpub\\manager\\index.html 'Hello Managers !'

Import-Module WebAdministration
Remove-WebSite -Name 'Default Web Site'
New-WebSite -Name 'www' -HostHeader 'www.selatan.site' -PhysicalPath 'C:\\inetpub\\wwwroot' -Port 80
New-WebSite -Name 'manager' -HostHeader 'manager.selatan.site' -PhysicalPath 'C:\\inetpub\\manager' -Port 80
\`\`\`

### 3. User lokal dan Basic Authentication

\`\`\`text
New-LocalUser -Name manager -Password (ConvertTo-SecureString 'Skills39s' -AsPlainText -Force) -PasswordNeverExpires
icacls C:\\inetpub\\manager /grant 'manager:(OI)(CI)RX'

Set-WebConfigurationProperty -Filter /system.webServer/security/authentication/anonymousAuthentication -Name enabled -Value false -PSPath IIS:\\ -Location manager
Set-WebConfigurationProperty -Filter /system.webServer/security/authentication/basicAuthentication -Name enabled -Value true -PSPath IIS:\\ -Location manager
\`\`\`

Pada domain controller, akun lokal tidak tersedia. Bila \`New-LocalUser\` ditolak, buat user domain dengan \`New-ADUser\` dan gunakan nama tersebut pada izin dan autentikasi.

### 4. Windows Server Backup

\`\`\`text
Install-WindowsFeature Windows-Server-Backup
New-Item -ItemType Directory -Path C:\\backups -Force

$policy = New-WBPolicy
$source = New-WBFileSpec -FileSpec 'C:\\inetpub\\wwwroot'
Add-WBFileSpec -Policy $policy -FileSpec $source
$target = New-WBBackupTarget -NetworkPath '\\\\localhost\\backups'
Add-WBBackupTarget -Policy $policy -Target $target
Set-WBSchedule -Policy $policy -Schedule ([datetime]'16:00')
Set-WBPolicy -Policy $policy
Get-WBPolicy
\`\`\`

Folder \`C:\\backups\` perlu dibagikan sebagai SMB agar dapat dipakai sebagai target jaringan:

\`\`\`text
New-SmbShare -Name backups -Path C:\\backups -FullAccess Administrators
\`\`\`

Backup pada volume yang sama dengan data tidak melindungi dari kerusakan disk. Untuk latihan, pakai disk atau lokasi terpisah bila tersedia.

### 5. Firewall: aktifkan ping

\`\`\`text
Enable-NetFirewallRule -Name FPS-ICMP4-ERQ-In
Get-NetFirewallRule -Name FPS-ICMP4-ERQ-In | Select-Object Name, Enabled
\`\`\`

### 6. Verifikasi

Di server:

\`\`\`text
Get-Website
Get-WBSchedule -Policy (Get-WBPolicy)
Resolve-DnsName www.selatan.site
Resolve-DnsName manager.selatan.site
\`\`\`

Dari client:

\`\`\`bash
curl -H 'Host: www.selatan.site' http://172.16.20.11
curl -i -H 'Host: manager.selatan.site' http://172.16.20.11
curl -u manager:Skills39s -H 'Host: manager.selatan.site' http://172.16.20.11
ping -c 3 172.16.20.11
\`\`\`

## Output yang Diharapkan

\`\`\`text
$ curl -H 'Host: www.selatan.site' http://172.16.20.11
Hello World from selatan site
\`\`\`

\`\`\`text
$ curl -i -H 'Host: manager.selatan.site' http://172.16.20.11
HTTP/1.1 401 Unauthorized
WWW-Authenticate: Basic realm="manager.selatan.site"
\`\`\`

\`\`\`text
$ curl -u manager:Skills39s -H 'Host: manager.selatan.site' http://172.16.20.11
Hello Managers !
\`\`\`

Jadwal backup menampilkan satu kali sehari pukul 16.00.

## Kesalahan Umum

- **Anonymous masih aktif:** Situs terbuka tanpa login walau Basic aktif.
- **Fitur \`Web-Basic-Auth\` belum dipasang:** Pengaturan autentikasi Basic tidak tersedia.
- **Situs \`Default Web Site\` masih ada pada port 80:** Bentrok dengan situs baru.
- **Host header tidak cocok dengan DNS:** Situs yang tampil salah atau tidak ada.
- **User tidak punya izin NTFS pada folder situs:** Respons \`401\` atau \`403\` walau password benar.
- **Backup ditaruh pada folder tanpa berbagi SMB:** Target jaringan tidak dapat dipakai.
- **Aturan firewall ICMP belum aktif:** Ping ke server gagal.
- **Mengira Basic Authentication aman di HTTP:** Kredensial dapat disadap.

## Troubleshooting

Jika situs atau backup tidak berjalan:

1. \`Get-Website\` untuk memastikan status \`Started\` dan binding benar.
2. \`Get-WebBinding\` untuk membaca host header.
3. Cek Event Viewer pada log \`Microsoft-Windows-Backup\` untuk kegagalan backup.
4. \`icacls C:\\inetpub\\manager\` untuk memeriksa izin.
5. \`Resolve-DnsName\` dari client memastikan DNS benar.
6. \`Get-WBPolicy\` untuk memastikan jadwal terpasang.

## Latihan Praktik

1. Buat dua situs IIS dengan host header berbeda dan buktikan masing-masing menampilkan teks yang benar.
2. Aktifkan Basic Authentication pada situs internal dan buktikan akses tanpa login ditolak.
3. Jadwalkan backup folder situs pukul 16.00 dan buktikan dengan \`Get-WBPolicy\`.
4. Aktifkan balasan ping dan buktikan dari client.
5. Tambahkan forwarder DNS ke site lain dan buktikan domain tersebut dapat diresolusi.

## Checklist Pengetahuan

- [ ] Saya dapat membuat situs IIS dengan host header
- [ ] Saya dapat mengaktifkan Basic Authentication dan menonaktifkan Anonymous
- [ ] Saya dapat menjadwalkan Windows Server Backup
- [ ] Saya dapat mengaktifkan ping pada Windows Firewall
- [ ] Saya dapat memverifikasi seluruh layanan dari client
`,"../content/linux/windows-server-iis-smb-dan-ca.md":`---
title: Windows Server: IIS Web Server, File Sharing (SMB), dan NTFS
month: 2027-06
order: 3
difficulty: Menengah
duration: 40 menit
prerequisites: Windows Server AD DS, DNS, dan GPO
summary: Menyediakan layanan web internal dengan IIS (multi-site host header) dan berbagi folder aman melalui kombinasi Share Permission + NTFS Permission berbasis grup domain.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menginstal IIS Web Server dan mengonfigurasi beberapa situs web menggunakan **Host Header Binding**.
- Membuat folder bersama (SMB Share) pada Windows Server yang terintegrasi dengan grup keamanan AD DS.
- Menerapkan kombinasi **Share Permission** dan **NTFS Permission** dengan prinsip hak akses minimum (*least privilege*).
- Memverifikasi akses web dan file share dari komputer client domain.

## Prasyarat

- Domain Controller \`WIN-DC01\` (\`10.10.10.10/24\`) dengan DNS \`provinsi.local\` dan grup \`GG-Staff\` aktif.
- Client \`WIN-CLI01\` sudah bergabung ke domain.

## Penjelasan Konsep

Pada soal LKS ITNSA Provinsi, Windows Server sering diminta menjadi pusat kolaborasi file dan web internal:

- **IIS (Internet Information Services):** web server bawaan Windows Server (padanan Apache/Nginx). Satu alamat IP bisa melayani banyak domain dengan mengatur **Host Name Binding** (mirip Virtual Host).
- **SMB Share vs NTFS Permission:**
  - **Share Permission** hanya berlaku saat folder diakses melalui jaringan (\`\\\\WIN-DC01\\Share\`).
  - **NTFS Permission** berlaku baik lokal maupun melalui jaringan (mengatur akses baca, ubah, tulis per subfolder/file).
  - **Aturan Emas:** Ketika keduanya diterapkan bersamaan, izin efektif yang berlaku adalah **yang paling ketat (most restrictive)**.

## Contoh Praktis

\`WIN-DC01\` menyajikan situs internal \`intranet.provinsi.local\` via IIS serta berbagi folder \`\\\\WIN-DC01\\DokumenStaff\` yang hanya dapat ditulis oleh anggota \`GG-Staff\`.

\`\`\`topology
title: Layanan IIS & SMB File Server pada Windows Server
subtitle: Satu server Windows melayani situs web berbasis hostname dan folder berbagi terautentikasi
node dc [winserver] "WIN-DC01 (IIS+SMB)" ip: 10.10.10.10 @ 1,0
node staff [pc] "WIN-CLI01 (GG-Staff)" ip: Read/Write Share @ 0,1
node guest [pc] "User Luar Grup" ip: Akses Ditolak @ 2,1
link staff -- dc "HTTP :80 / SMB :445"
link guest -. dc "Access Denied"
note: Berikan izin Modify pada NTFS hanya untuk grup yang berhak dan hapus grup Users jika folder bersifat rahasia.
\`\`\`

## Perintah dan Konfigurasi

Instalasi **IIS** dan pembuatan situs web dengan Host Header Binding:

\`\`\`powershell
# 1. Instal role IIS Web Server beserta console manajemen
Install-WindowsFeature -Name Web-Server -IncludeManagementTools

# 2. Siapkan folder dan halaman HTML situs internal
New-Item -Path "C:\\inetpub\\intranet" -ItemType Directory -Force
"<h1>Portal Intranet Provinsi</h1>" | Set-Content "C:\\inetpub\\intranet\\index.html"

# 3. Buat situs IIS dengan host header intranet.provinsi.local
Import-Module WebAdministration
New-Website -Name "Intranet" -Port 80 -HostHeader "intranet.provinsi.local" \`
  -PhysicalPath "C:\\inetpub\\intranet"

# 4. Pastikan DNS record A tersedia
Add-DnsServerResourceRecordA -ZoneName "provinsi.local" -Name "intranet" -IPv4Address "10.10.10.10"
\`\`\`

Pembuatan **SMB Share** dan pengaturan **NTFS Permission**:

\`\`\`powershell
# 5. Buat folder fisik dan bagikan melalui SMB
New-Item -Path "C:\\Data\\DokumenStaff" -ItemType Directory -Force
New-SmbShare -Name "DokumenStaff" -Path "C:\\Data\\DokumenStaff" -FullAccess "PROVINSI\\GG-Staff"

# 6. Sesuaikan NTFS Permission (nonaktifkan inheritance & beri izin Modify ke GG-Staff)
icacls "C:\\Data\\DokumenStaff" /inheritance:r
icacls "C:\\Data\\DokumenStaff" /grant "SYSTEM:(OI)(CI)F" "PROVINSI\\Administrators:(OI)(CI)F" "PROVINSI\\GG-Staff:(OI)(CI)M"
\`\`\`

## Output yang Diharapkan

\`\`\`text
# Akses web dari client (WIN-CLI01)
Invoke-WebRequest -Uri "http://intranet.provinsi.local" -UseBasicParsing | Select-Object StatusCode, Content
StatusCode Content
---------- -------
       200 <h1>Portal Intranet Provinsi</h1>

# Uji SMB Share dari client yang login sebagai anggota GG-Staff
Get-ChildItem "\\\\WIN-DC01\\DokumenStaff"
\`\`\`

> [!TIP]
> Praktik terbaik pada Windows Server: setel Share Permission ke \`Change/Full\` untuk grup \`Authenticated Users\` atau grup terkait, lalu kendalikan izin detail secara rapi di tab **Security (NTFS)** agar tidak membingungkan saat audit.

## Kesalahan Umum

- **Lupa mematikan inheritance pada NTFS:** Akun biasa di grup \`Users\` masih bisa membaca folder rahasia karena mewarisi izin dari \`C:\\\`.
- **Host Header tidak cocok dengan DNS:** Mengakses via IP (\`http://10.10.10.10\`) justru membuka *Default Web Site*, bukan situs \`intranet.provinsi.local\`.
- **Menguji share dengan akun Administrator:** Selalu uji akses menggunakan akun biasa (misalnya \`budi\`) dan satu akun yang *tidak* berada di grup \`GG-Staff\` untuk membuktikan pembatasan benar-benar bekerja.

## Troubleshooting

1. Periksa status situs IIS: \`Get-Website\`.
2. Periksa daftar SMB share dan izinnya: \`Get-SmbShare\` dan \`Get-SmbShareAccess -Name "DokumenStaff"\`.
3. Periksa ACL NTFS saat ini: \`icacls "C:\\Data\\DokumenStaff"\`.
4. Cek port \`80\` dan \`445\` dari client: \`Test-NetConnection 10.10.10.10 -Port 445\`.

## Latihan Praktik

1. Tambahkan situs kedua di IIS bernama \`Info\` dengan Host Header \`info.provinsi.local\` dan DNS record A yang sesuai.
2. Buat folder share baru bernama \`PublicRead\` yang dapat dibaca semua user domain namun hanya bisa ditulis oleh anggota grup \`GG-IT\`.
3. Uji kedua share dari client menggunakan dua akun berbeda.

## Checklist Pengetahuan

- [ ] Saya dapat membuat beberapa situs web IIS pada satu IP dengan Host Header
- [ ] Saya memahami perbedaan Share Permission dan NTFS Permission beserta aturan *most restrictive*
- [ ] Saya dapat menggunakan \`New-SmbShare\` dan \`icacls\` untuk mengatur akses folder berbasis grup AD
- [ ] Saya selalu menguji izin dengan akun biasa dan akun tanpa akses
`,"../content/network/_modul.md":`---\r
title: Network Systems - Cisco Packet Tracer\r
shortTitle: Network Systems\r
difficulty: Pemula → Menengah\r
summary: Penguasaan konsep jaringan, pengalamatan IPv4/subnetting, switching (VLAN, STP, EtherChannel), routing (Static, OSPF), NAT, ACL, dan troubleshooting menggunakan Cisco Packet Tracer.\r
---\r
\r
- Konsep dasar jaringan, model OSI/TCP-IP, dan media transmisi\r
- Pengalamatan IPv4, subnetting, dan VLSM\r
- Dasar Cisco IOS dan akses jarak jauh dengan SSH\r
- Switching dasar: VLAN, access port, dan trunking 802.1Q\r
- Inter-VLAN routing (Router-on-a-Stick dan SVI)\r
- Spanning Tree Protocol (STP/RSTP)\r
- EtherChannel (LACP dan PAgP)\r
- Static routing dan default routing\r
- Dynamic routing OSPF single-area\r
- NAT/PAT dan Access Control List (ACL)\r
- Keamanan jaringan dan redundansi gateway (Port Security, HSRP, VPN)\r
- Troubleshooting dan implementasi jaringan terintegrasi\r
- Konfigurasi dasar seluruh perangkat (hostname, domain name, enable secret, user ter-hash)\r
- VTP versi 2 untuk sinkronisasi VLAN antar switch\r
- Link WAN serial point-to-point (DCE/DTE, clock rate, HDLC/PPP) dan interface loopback\r
- PAT dengan ACL bernama dan SSH versi 2 pada router ISP\r
- HSRP versi 1 dan versi 2 dengan preempt dan interface tracking\r
- Studi kasus integrasi Modul A Provinsi 2024 (Cisco Packet Tracer)\r
`,"../content/network/acl-standard-dan-extended.md":`---
title: Access Control List (ACL) Standard dan Extended
month: 2027-03
order: 1
difficulty: Menengah
duration: 60 menit
prerequisites: Inter-VLAN routing, static/OSPF routing, dan dasar Cisco IOS CLI
summary: Memfilter lalu lintas pada router Cisco dengan ACL standard dan extended (numbered dan named), wildcard mask, penempatan inbound/outbound, pembatasan akses VTY, serta verifikasi dan troubleshooting ACL.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan fungsi ACL, cara router mengevaluasi aturan, dan peran implicit deny.
- Menghitung wildcard mask untuk host dan subnet.
- Membuat ACL standard dan extended (numbered maupun named) sesuai kebijakan akses.
- Menerapkan ACL pada interface (in/out) dan pada line VTY.
- Memverifikasi ACL menggunakan hit counter dan memperbaiki kesalahan umum.

## Prasyarat

- Materi Inter-VLAN Routing dan Static/Default Route.
- Materi Dasar Cisco IOS dan akses SSH.

## Penjelasan Konsep

**Access Control List (ACL)** adalah daftar aturan \`permit\` atau \`deny\` yang dievaluasi router terhadap setiap paket. Pada soal LKS, ACL dipakai untuk menerapkan kebijakan akses, misalnya "siswa tidak boleh mengakses router, hanya boleh membuka web server".

Cara kerja ACL:

1. Aturan dibaca **berurutan dari atas ke bawah**.
2. Begitu ada aturan yang cocok, aksinya dijalankan dan pemeriksaan berhenti.
3. Jika tidak ada yang cocok, paket dibuang oleh **implicit deny** di akhir ACL (tidak terlihat di konfigurasi).

| Jenis | Nomor | Kriteria yang diperiksa | Penempatan ideal |
|---|---|---|---|
| Standard | 1-99, 1300-1999 | Hanya IP sumber | Dekat **tujuan** |
| Extended | 100-199, 2000-2699 | Protokol, IP sumber, IP tujuan, port | Dekat **sumber** |
| Named | Nama bebas | Standard atau extended | Mengikuti jenisnya |

**Wildcard mask** adalah kebalikan subnet mask: bit \`0\` berarti harus sama, bit \`1\` berarti diabaikan.

| Subnet mask | Wildcard mask | Contoh |
|---|---|---|
| \`255.255.255.255\` | \`0.0.0.0\` | \`host 192.168.10.10\` |
| \`255.255.255.192\` | \`0.0.0.63\` | \`192.168.10.64 0.0.0.63\` |
| \`255.255.255.0\` | \`0.0.0.255\` | \`192.168.30.0 0.0.0.255\` |
| \`0.0.0.0\` | \`255.255.255.255\` | \`any\` |

Arah penerapan:

- **in**: dievaluasi saat paket masuk ke interface, sebelum routing.
- **out**: dievaluasi saat paket keluar dari interface, setelah routing.
- ACL pada interface hanya memfilter lalu lintas yang **melewati** router, bukan lalu lintas yang dibuat router sendiri.

> [!WARNING]
> Satu interface hanya boleh memiliki satu ACL per arah per protokol. Menerapkan ACL baru pada arah yang sama akan menggantikan yang lama.

## Contoh Praktis

Router \`R1\` menjadi gateway tiga segmen:

\`\`\`topology
title: Penerapan ACL Standard & Extended di Router R1
subtitle: Filtering lalu lintas antar segmen VLAN menuju server dan jaringan luar
node r1 [router] "R1 (ACL Policy)" ip: 3 Subinterface @ 1,0
node guru [pc] "Segmen GURU" ip: VLAN 10 @ 0,1
node siswa [pc] "Segmen SISWA" ip: VLAN 20 @ 1,1
node srv [linux] "Segmen Server" ip: VLAN 30 @ 2,1
link r1 -- guru "Gi0/0.10"
link r1 -- siswa "Gi0/0.20 (ACL in)"
link r1 -- srv "Gi0/0.30"
note: Pasang Extended ACL sedekat mungkin dengan sumber trafik agar paket terlarang langsung dibuang di interface masuk.
\`\`\`

| Segmen | Interface | Jaringan | Gateway |
|---|---|---|---|
| GURU (VLAN 10) | \`Gi0/0.10\` | \`192.168.10.0/26\` | \`192.168.10.1\` |
| SISWA (VLAN 20) | \`Gi0/0.20\` | \`192.168.10.64/26\` | \`192.168.10.65\` |
| SERVER | \`Gi0/1\` | \`192.168.30.0/24\` | \`192.168.30.1\` |

Server \`srv1\` memakai \`192.168.30.10\`. Kebijakan akses:

- Hanya jaringan GURU yang boleh mengelola \`R1\` lewat SSH.
- SISWA hanya boleh ke \`srv1\` untuk DNS (53), HTTP (80), HTTPS (443), dan ping.
- SISWA tidak boleh mengakses sisa jaringan SERVER, tetapi boleh ke segmen lain dan internet.
- GURU bebas mengakses semua segmen.

## Perintah dan Konfigurasi

### 1. ACL standard untuk membatasi VTY

\`\`\`text
configure terminal
access-list 10 permit 192.168.10.0 0.0.0.63
access-list 10 deny any log
line vty 0 4
 access-class 10 in
 transport input ssh
 end
copy running-config startup-config
\`\`\`

\`access-class\` dipakai untuk line VTY, sedangkan \`ip access-group\` dipakai untuk interface.

### 2. ACL extended bernama untuk segmen SISWA

\`\`\`text
configure terminal
ip access-list extended SISWA-IN
 remark Izinkan layanan ke srv1
 permit udp 192.168.10.64 0.0.0.63 host 192.168.30.10 eq 53
 permit tcp 192.168.10.64 0.0.0.63 host 192.168.30.10 eq 53
 permit tcp 192.168.10.64 0.0.0.63 host 192.168.30.10 eq 80
 permit tcp 192.168.10.64 0.0.0.63 host 192.168.30.10 eq 443
 permit icmp 192.168.10.64 0.0.0.63 host 192.168.30.10 echo
 remark Blok sisa jaringan SERVER
 deny ip 192.168.10.64 0.0.0.63 192.168.30.0 0.0.0.255 log
 remark Selain itu diizinkan
 permit ip any any
 exit
interface GigabitEthernet0/0.20
 ip access-group SISWA-IN in
 end
\`\`\`

ACL ditempatkan **inbound pada interface sumber** (\`Gi0/0.20\`) agar paket yang dilarang dibuang sedini mungkin.

> [!TIP]
> Aturan yang lebih spesifik harus berada di atas aturan yang lebih umum. Aturan \`permit\` layanan ke \`srv1\` harus ditulis sebelum \`deny\` ke seluruh segmen SERVER.

### 3. ACL numbered extended (bentuk lain)

\`\`\`text
configure terminal
access-list 120 permit tcp 192.168.10.64 0.0.0.63 host 192.168.30.10 eq 80
access-list 120 deny ip 192.168.10.64 0.0.0.63 192.168.30.0 0.0.0.255
access-list 120 permit ip any any
interface GigabitEthernet0/0.20
 ip access-group 120 in
 end
\`\`\`

### 4. Mengedit ACL dengan nomor urut

\`\`\`text
show access-lists SISWA-IN
configure terminal
ip access-list extended SISWA-IN
 no 60
 55 permit tcp 192.168.10.64 0.0.0.63 host 192.168.30.10 eq 8080
 end
\`\`\`

Aturan baru menyisip sesuai nomor urutnya. Tanpa nomor urut, aturan baru selalu masuk di baris paling bawah.

### 5. Menerapkan ACL outbound (contoh)

\`\`\`text
configure terminal
ip access-list standard KE-SERVER
 permit 192.168.10.0 0.0.0.63
 permit host 192.168.10.66
 exit
interface GigabitEthernet0/1
 ip access-group KE-SERVER out
 end
\`\`\`

### 6. Verifikasi

\`\`\`text
show access-lists
show ip access-lists SISWA-IN
show ip interface GigabitEthernet0/0.20 | include access list
show running-config | section access
clear access-list counters
\`\`\`

Dari client SISWA:

\`\`\`bash
ping 192.168.30.10
curl -I http://192.168.30.10
ping 192.168.30.1
ssh admin@192.168.10.65
\`\`\`

## Output yang Diharapkan

\`\`\`text
R1#show access-lists SISWA-IN
Extended IP access list SISWA-IN
    10 permit udp 192.168.10.64 0.0.0.63 host 192.168.30.10 eq domain (24 matches)
    20 permit tcp 192.168.10.64 0.0.0.63 host 192.168.30.10 eq domain
    30 permit tcp 192.168.10.64 0.0.0.63 host 192.168.30.10 eq www (12 matches)
    40 permit tcp 192.168.10.64 0.0.0.63 host 192.168.30.10 eq 443
    50 permit icmp 192.168.10.64 0.0.0.63 host 192.168.30.10 echo (4 matches)
    60 deny ip 192.168.10.64 0.0.0.63 192.168.30.0 0.0.0.255 log (8 matches)
    70 permit ip any any (31 matches)
\`\`\`

Ping dari SISWA ke \`srv1\` berhasil, ping ke \`192.168.30.1\` gagal (\`Destination host unreachable\` atau time out), dan SSH ke router dari SISWA gagal sedangkan dari GURU berhasil. Angka \`matches\` bertambah setiap kali aturan terpakai.

## Kesalahan Umum

- **Lupa \`permit ip any any\`:** Implicit deny membuang semua lalu lintas lain, termasuk DHCP dan routing antar segmen.
- **Urutan aturan terbalik:** \`deny\` umum di atas \`permit\` khusus membuat aturan \`permit\` tidak pernah tercapai.
- **Salah arah (in/out):** ACL terpasang tetapi tidak pernah cocok.
- **Salah wildcard mask:** Memakai subnet mask (\`255.255.255.192\`) alih-alih wildcard (\`0.0.0.63\`).
- **Standard ACL dipasang dekat sumber:** Lalu lintas sah ke tujuan lain ikut terblokir karena standard hanya memeriksa IP sumber.
- **Memakai \`ip access-group\` pada VTY:** Gunakan \`access-class\`.
- **Menghapus satu baris ACL numbered dengan \`no access-list\`:** Seluruh ACL ikut terhapus. Gunakan ACL named atau hapus lewat nomor urut.
- **Lupa balasan:** ACL extended pada arah lain dapat memblokir lalu lintas balasan karena ACL ini tidak stateful.

## Troubleshooting

Jika lalu lintas tidak sesuai kebijakan:

1. \`show ip interface <interface>\` untuk memastikan ACL terpasang dan pada arah yang benar.
2. \`show access-lists\` dan perhatikan counter \`matches\` untuk mengetahui aturan yang terkena.
3. Jika counter tidak bertambah, cek arah, interface, dan alamat sumber/tujuan.
4. Tambahkan \`log\` sementara pada aturan yang dicurigai lalu baca dengan \`show logging\`.
5. Uji dengan \`ping\` atau \`telnet <ip> <port>\` dari sumber yang tepat.
6. Jika terkunci dari SSH akibat access-class, masuk lewat konsol dan perbaiki ACL.

## Latihan Praktik

1. Batasi akses SSH ke router hanya dari jaringan GURU dan buktikan dari SISWA ditolak.
2. Buat ACL extended agar SISWA hanya dapat mengakses DNS, HTTP, dan HTTPS di \`srv1\`, lalu buktikan layanan lain ditolak.
3. Sisipkan satu aturan baru di tengah ACL menggunakan nomor urut dan buktikan lewat \`show access-lists\`.
4. Aktifkan \`log\` pada aturan \`deny\` dan baca pesan log saat ada pelanggaran.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan implicit deny dan urutan evaluasi ACL
- [ ] Saya dapat menghitung wildcard mask untuk host dan subnet
- [ ] Saya dapat membuat dan menerapkan ACL standard dan extended pada interface
- [ ] Saya dapat membatasi akses VTY dengan access-class
- [ ] Saya dapat memverifikasi ACL lewat hit counter dan memperbaiki kesalahannya
`,"../content/network/dasar-cisco-ios-cli.md":`---
title: Dasar Cisco IOS: Mode CLI, Password, Banner, dan Simpan Konfigurasi
month: 2026-12
order: 3
difficulty: Pemula
duration: 40 menit
prerequisites: Memahami model OSI/TCP-IP dan memiliki simulator (Packet Tracer, GNS3, atau EVE-NG)
summary: Mengenal mode CLI Cisco IOS, fitur bantuan, pengamanan akses (enable secret, console, VTY), banner, enkripsi password, serta menyimpan dan memulihkan konfigurasi.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Berpindah antar mode CLI Cisco IOS dan memahami fungsi tiap mode.
- Memakai fitur bantuan CLI (\`?\`, tab, singkatan perintah).
- Mengatur hostname, password, banner, dan enkripsi password.
- Menyimpan, memverifikasi, dan menghapus konfigurasi dengan benar.

## Prasyarat

- Memahami model OSI dan perintah diagnosis dasar (materi Model OSI, TCP/IP, dan Media Jaringan).
- Router atau switch Cisco di simulator sudah bisa diakses lewat console.

## Penjelasan Konsep

Cisco IOS memiliki beberapa mode. Perintah yang tersedia bergantung pada mode aktif.

| Mode | Prompt | Cara masuk | Fungsi |
|---|---|---|---|
| User EXEC | \`Router>\` | Default saat login | Pemeriksaan terbatas |
| Privileged EXEC | \`Router#\` | \`enable\` | Semua perintah \`show\`, \`copy\`, \`reload\` |
| Global Configuration | \`Router(config)#\` | \`configure terminal\` | Konfigurasi perangkat |
| Interface Configuration | \`Router(config-if)#\` | \`interface <nama>\` | Konfigurasi interface |
| Line Configuration | \`Router(config-line)#\` | \`line console 0\` / \`line vty 0 4\` | Konfigurasi akses console dan remote |

Perangkat menyimpan dua konfigurasi:

| Konfigurasi | Lokasi | Sifat |
|---|---|---|
| \`running-config\` | RAM | Aktif sekarang, hilang saat reload |
| \`startup-config\` | NVRAM | Dimuat saat perangkat menyala |

Perubahan baru permanen setelah \`running-config\` disalin ke \`startup-config\`.

## Contoh Praktis

Router \`R1\` baru dinyalakan tanpa konfigurasi. Anda diminta memberi nama \`R1\`, mengamankan akses privileged dengan password terenkripsi, mengamankan console, memasang banner peringatan, lalu menyimpan konfigurasi.

## Perintah dan Konfigurasi

### 1. Navigasi mode dan bantuan CLI

\`\`\`text
Router>enable
Router#configure terminal
Router(config)#interface GigabitEthernet0/0
Router(config-if)#exit
Router(config)#end
Router#disable
\`\`\`

| Pintasan | Fungsi |
|---|---|
| \`?\` | Menampilkan perintah yang tersedia |
| \`Tab\` | Melengkapi perintah |
| \`conf t\` | Singkatan \`configure terminal\` |
| \`Ctrl+Z\` | Kembali ke Privileged EXEC |
| \`Ctrl+C\` | Membatalkan input |
| Panah atas | Mengulang perintah sebelumnya |
| \`show ?\` | Daftar opsi \`show\` |

### 2. Konfigurasi dasar dan pengamanan

\`\`\`text
enable
configure terminal
hostname R1
no ip domain-lookup
enable secret GantiPasswordEnable
service password-encryption

line console 0
 password GantiPasswordConsole
 login
 logging synchronous
 exec-timeout 10 0
 exit

banner motd #
Akses hanya untuk administrator berwenang.
#
end
\`\`\`

| Perintah | Fungsi |
|---|---|
| \`hostname\` | Mengganti nama perangkat |
| \`no ip domain-lookup\` | Mencegah router menunggu DNS saat salah ketik perintah |
| \`enable secret\` | Password privileged EXEC (di-hash, lebih aman dari \`enable password\`) |
| \`service password-encryption\` | Mengenkripsi password teks biasa pada konfigurasi (enkripsi lemah, tipe 7) |
| \`login\` | Mewajibkan password pada line |
| \`logging synchronous\` | Mencegah pesan log memotong ketikan |
| \`exec-timeout\` | Memutus sesi idle (menit detik) |

> [!WARNING]
> Ganti seluruh password contoh dengan milik Anda sendiri. Jangan memakai password contoh pada perangkat yang terhubung ke jaringan nyata.

### 3. Memberi deskripsi dan mengaktifkan interface

\`\`\`text
configure terminal
interface GigabitEthernet0/0
 description LAN-KE-SW1
 ip address 192.168.10.1 255.255.255.192
 no shutdown
 end
\`\`\`

### 4. Menyimpan dan mengelola konfigurasi

\`\`\`text
copy running-config startup-config
write memory
show running-config
show startup-config
erase startup-config
reload
\`\`\`

| Perintah | Fungsi |
|---|---|
| \`copy running-config startup-config\` | Menyimpan konfigurasi (sama dengan \`write memory\`) |
| \`erase startup-config\` | Menghapus konfigurasi tersimpan |
| \`reload\` | Memulai ulang perangkat |

Mencadangkan konfigurasi ke server TFTP:

\`\`\`text
copy running-config tftp:
\`\`\`

### 5. Perintah verifikasi penting

\`\`\`text
show version
show running-config
show ip interface brief
show interfaces GigabitEthernet0/0
show ip route
show users
show clock
\`\`\`

Filter keluaran yang panjang:

\`\`\`text
show running-config | section line
show running-config | include hostname
show ip interface brief | exclude unassigned
\`\`\`

## Output yang Diharapkan

\`\`\`text
R1#show ip interface brief
Interface              IP-Address      OK? Method Status                Protocol
GigabitEthernet0/0     192.168.10.1    YES manual up                    up
GigabitEthernet0/1     unassigned      YES unset  administratively down down
\`\`\`

\`\`\`text
R1#show running-config | include hostname|enable
hostname R1
enable secret 5 $1$xxxx$xxxxxxxxxxxxxxxxxxxxxx
\`\`\`

Password \`enable secret\` tampil sebagai hash, bukan teks asli.

## Kesalahan Umum

- **Lupa \`copy running-config startup-config\`:** Semua konfigurasi hilang setelah \`reload\`.
- **Lupa \`no shutdown\`:** Interface tetap \`administratively down\`.
- **Lupa \`login\` pada line:** Password pada line tidak pernah diminta.
- **Memakai \`enable password\`:** Password tersimpan sebagai teks biasa. Gunakan \`enable secret\`.
- **Salah mode:** Perintah konfigurasi interface dijalankan di Global Configuration sehingga muncul \`Invalid input\`.
- **Banner tanpa delimiter yang sama:** Karakter pembuka dan penutup banner harus identik.

## Troubleshooting

Jika perintah ditolak atau konfigurasi tidak berlaku:

1. Periksa prompt untuk memastikan mode yang benar.
2. Gunakan \`?\` setelah sebagian perintah untuk melihat sintaks yang valid.
3. Pesan \`% Incomplete command\` berarti argumen kurang, \`% Invalid input detected\` berarti salah ketik atau salah mode.
4. Bandingkan \`show running-config\` dengan \`show startup-config\` untuk melihat perubahan yang belum disimpan.
5. Jika lupa password enable pada perangkat fisik, gunakan prosedur password recovery melalui ROMMON (sesuai model perangkat).

## Latihan Praktik

1. Ubah hostname router menjadi \`R-LKS01\`, pasang \`enable secret\`, dan buktikan password tidak tampil sebagai teks biasa.
2. Amankan console dengan password dan \`exec-timeout\` 5 menit, lalu uji dengan logout dan login ulang.
3. Pasang banner MOTD, lalu simpan konfigurasi dan lakukan \`reload\`. Buktikan semua pengaturan tetap ada.
4. Gunakan filter \`| section\` dan \`| include\` untuk menampilkan hanya konfigurasi line dan interface aktif.

## Checklist Pengetahuan

- [ ] Saya hafal mode CLI Cisco IOS beserta prompt dan cara masuknya
- [ ] Saya dapat mengatur hostname, enable secret, console, dan banner
- [ ] Saya paham perbedaan \`running-config\` dan \`startup-config\`
- [ ] Saya dapat memakai filter \`show\` untuk verifikasi cepat
`,"../content/network/dasar-ip-subnetting-cisco.md":`---\r
title: Subnetting dan Konfigurasi Dasar Cisco\r
month: 2026-12\r
order: 4\r
summary: Membagi jaringan /24, memberi IP pada router, dan mengaktifkan SSH.\r
---\r
\r
## Tujuan\r
\r
- Menghitung subnet dari sebuah jaringan /24\r
- Memberi IP pada interface router Cisco\r
- Mengakses router lewat SSH\r
\r
## Topologi\r
\r
![Topologi lab dasar](images/topologi-dasar.svg)\r
\r
## Subnetting\r
\r
Jaringan \`192.168.10.0/24\` dibagi menjadi 4 subnet \`/26\` (mask \`255.255.255.192\`). Tiap subnet punya 62 host.\r
\r
| Network | Host pertama | Host terakhir | Broadcast |\r
|---|---|---|---|\r
| 192.168.10.0 | .1 | .62 | .63 |\r
| 192.168.10.64 | .65 | .126 | .127 |\r
| 192.168.10.128 | .129 | .190 | .191 |\r
| 192.168.10.192 | .193 | .254 | .255 |\r
\r
## IP pada router\r
\r
Nama interface bisa berbeda pada tiap tipe router. Cek dengan \`show ip interface brief\`.\r
\r
\`\`\`text\r
enable\r
configure terminal\r
hostname R1\r
interface GigabitEthernet0/0\r
 ip address 192.168.10.1 255.255.255.192\r
 no shutdown\r
 exit\r
\`\`\`\r
\r
## Mengaktifkan SSH\r
\r
Ganti password contoh dengan milik Anda sendiri.\r
\r
\`\`\`text\r
ip domain-name lks.local\r
username admin privilege 15 secret GantiPasswordIni\r
crypto key generate rsa modulus 2048\r
ip ssh version 2\r
line vty 0 4\r
 login local\r
 transport input ssh\r
 end\r
copy running-config startup-config\r
\`\`\`\r
\r
## Verifikasi\r
\r
\`\`\`text\r
show ip interface brief\r
show ip ssh\r
\`\`\`\r
\r
Dari server: \`ssh admin@192.168.10.1\`\r
\r
## Latihan\r
\r
1. Bagi \`172.16.0.0/24\` menjadi 8 subnet. Berapa prefix dan jumlah host tiap subnet?\r
2. Bangun topologi di atas, lalu ping dari PC ke router dan server.\r
`,"../content/network/dhcp-router-dan-relay.md":`---
title: DHCP Server di Router Cisco dan DHCP Relay
month: 2027-02
order: 3
difficulty: Menengah
duration: 45 menit
prerequisites: OSPF atau static routing, Inter-VLAN routing, konsep DHCP (DORA)
summary: Mengonfigurasi DHCP pool di router Cisco, excluded-address, opsi default-router dan DNS, serta DHCP relay dengan ip helper-address agar client di subnet lain dilayani server DHCP Debian.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Mengonfigurasi router Cisco sebagai DHCP server dengan pool, exclusion, gateway, dan DNS.
- Menjelaskan mengapa broadcast DHCP tidak melewati router dan fungsi DHCP relay.
- Mengonfigurasi \`ip helper-address\` agar client dilayani server DHCP di subnet lain.
- Memverifikasi binding DHCP dan memecahkan masalah client yang tidak mendapat IP.

## Prasyarat

- Materi DHCP Server di Debian (proses DORA).
- Routing antar subnet sudah berfungsi (static atau OSPF).

## Penjelasan Konsep

Pesan DHCP Discover berupa **broadcast**, dan router tidak meneruskan broadcast. Ada dua solusi:

| Solusi | Cara kerja | Kapan dipakai |
|---|---|---|
| Router sebagai DHCP server | Pool dibuat langsung di router | Jaringan kecil, tanpa server DHCP |
| DHCP relay | Router mengubah broadcast menjadi unicast ke server DHCP | Server DHCP terpusat di subnet lain |

DHCP relay dikonfigurasi pada **interface yang menghadap client** dengan \`ip helper-address <IP-server>\`. Relay mengisi field \`giaddr\` dengan IP interface tersebut, sehingga server DHCP memilih pool subnet yang sesuai.

## Contoh Praktis

Topologi:

\`\`\`topology
title: DHCP Relay Antar Segmen (ip helper-address)
subtitle: Router meneruskan broadcast DHCP dari LAN client menuju server DHCP terpusat
node r1 [router] "R1" ip: Helper ke Server @ 1,0
node srv [linux] "DHCP Server" ip: Segmen Server @ 0,1
node client [pc] "PC-Client" ip: Broadcast Discover @ 2,1
link r1 -- srv "Unicast Relay"
link r1 -- client "Broadcast → Unicast"
note: Perintah ip helper-address dipasang pada interface gateway tempat client berada.
\`\`\`

| Perangkat | Peran | Alamat |
|---|---|---|
| \`srv1\` (Debian) | DHCP dan DNS server | 192.168.10.10/26 (VLAN SERVER) |
| \`R1\` | Gateway semua VLAN | Gi0/0.10 \`192.168.10.1\`, Gi0/0.20 \`192.168.10.65\` |
| Client VLAN SISWA | Perlu IP otomatis | Subnet 192.168.10.64/26 |

Skenario A: \`R1\` melayani pool VLAN GURU sendiri. Skenario B: client VLAN SISWA dilayani \`srv1\` lewat relay.

## Perintah dan Konfigurasi

### 1. DHCP server di router

\`\`\`text
configure terminal
ip dhcp excluded-address 192.168.10.1 192.168.10.10
ip dhcp pool GURU
 network 192.168.10.0 255.255.255.192
 default-router 192.168.10.1
 dns-server 192.168.10.10
 domain-name lks.local
 lease 0 2
 end
\`\`\`

| Perintah | Fungsi |
|---|---|
| \`ip dhcp excluded-address\` | Alamat yang tidak boleh dibagikan (gateway dan server) |
| \`network\` | Subnet pool |
| \`default-router\` | Gateway untuk client |
| \`dns-server\` | DNS untuk client |
| \`lease 0 2\` | Lama sewa: 0 hari 2 jam |

> [!IMPORTANT]
> Konfigurasikan \`excluded-address\` **sebelum** pool aktif digunakan. Jika tidak, router dapat membagikan IP gateway atau server ke client dan menyebabkan konflik alamat.

### 2. DHCP relay

Pada interface router yang menghadap client VLAN SISWA:

\`\`\`text
configure terminal
interface GigabitEthernet0/0.20
 ip helper-address 192.168.10.10
 end
\`\`\`

Server Debian harus memiliki deklarasi subnet \`192.168.10.64/26\` pada \`dhcpd.conf\` (lihat materi DHCP Debian) dan rute kembali menuju subnet client.

> [!NOTE]
> \`ip helper-address\` juga meneruskan beberapa layanan UDP lain secara bawaan (misalnya TFTP, DNS, NetBIOS). Batasi dengan \`no ip forward-protocol udp <port>\` bila perlu.

### 3. Client

Client Cisco (PC virtual) atau Debian dengan interface DHCP:

\`\`\`bash
dhclient -v ens33
ip -br address
\`\`\`

### 4. Menyimpan dan verifikasi

\`\`\`text
copy running-config startup-config
show ip dhcp binding
show ip dhcp pool
show ip dhcp conflict
show ip dhcp server statistics
show running-config interface GigabitEthernet0/0.20
\`\`\`

Menghapus binding atau konflik saat latihan:

\`\`\`text
clear ip dhcp binding *
clear ip dhcp conflict *
\`\`\`

## Output yang Diharapkan

\`\`\`text
R1#show ip dhcp binding
IP address       Client-ID/Hardware address   Lease expiration        Type
192.168.10.11    0100.0c29.aabb.cc            Dec 19 2026 02:00 PM    Automatic
\`\`\`

\`\`\`text
R1#show ip dhcp pool
Pool GURU :
 Current index        IP address range                    Leased addresses
 192.168.10.11        192.168.10.1 - 192.168.10.62        1
\`\`\`

Pada skenario relay, log \`srv1\` (\`journalctl -u isc-dhcp-server\`) memperlihatkan permintaan \`via 192.168.10.65\` yang menandakan relay bekerja.

## Kesalahan Umum

- **Lupa \`excluded-address\`:** Gateway atau server dibagikan ke client sehingga terjadi konflik IP.
- **\`ip helper-address\` dipasang di interface yang salah:** Harus di sisi client, bukan di sisi server.
- **Subnet client tidak dideklarasikan di server DHCP:** Server mengabaikan permintaan relay.
- **Server DHCP tidak punya rute kembali ke subnet client:** Offer tidak sampai.
- **Dua DHCP server aktif pada segmen yang sama:** Client menerima IP dari server yang salah.
- **Pool tidak cocok dengan IP interface router:** Router tidak melayani pool tersebut.
- **Lupa menyimpan konfigurasi:** Pool hilang setelah reload.

## Troubleshooting

Jika client tidak mendapat IP:

1. Pastikan client berada di VLAN dan subnet yang benar (\`show vlan brief\`).
2. Pastikan relay ada pada interface yang menghadap client: \`show running-config interface <if>\`.
3. Pastikan router dapat ping server DHCP: \`ping 192.168.10.10\`.
4. Pantau di server: \`tcpdump -ni ens33 port 67 or port 68\`.
5. Cek \`show ip dhcp conflict\` dan \`show ip dhcp pool\` untuk pool yang habis.
6. Pada server Debian, baca \`journalctl -u isc-dhcp-server\` untuk pesan \`no free leases\` atau \`unknown subnet\`.
7. Gunakan \`debug ip dhcp server events\` sebentar saja, lalu matikan dengan \`undebug all\`.

## Latihan Praktik

1. Buat DHCP pool di router untuk VLAN GURU dengan excluded-address untuk gateway dan server.
2. Konfigurasikan relay agar client VLAN SISWA dilayani \`srv1\`, dan buktikan dari log server.
3. Sengaja hapus deklarasi subnet di server Debian, amati kegagalan, lalu perbaiki.
4. Jelaskan perbedaan alur paket DHCP pada skenario router-sebagai-server dan relay.

## Checklist Pengetahuan

- [ ] Saya dapat membuat DHCP pool di router Cisco dengan exclusion dan opsi
- [ ] Saya dapat menjelaskan mengapa relay diperlukan dan di mana dipasang
- [ ] Saya dapat mengonfigurasi ip helper-address dan memverifikasinya
- [ ] Saya dapat memecahkan masalah client yang tidak mendapat IP
`,"../content/network/hsrp-redundansi-gateway.md":`---
title: Redundansi Default Gateway dengan HSRP
month: 2027-03
order: 3
difficulty: Menengah
duration: 50 menit
prerequisites: Inter-VLAN routing, OSPF single-area, dan dasar Cisco IOS CLI
summary: Menyediakan gateway cadangan dengan HSRP versi 2 (virtual IP, priority, preempt, interface tracking), membagi beban antar VLAN, serta memverifikasi failover dan memperbaiki kesalahan umum.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan masalah single point of failure pada default gateway dan solusi HSRP.
- Menjelaskan peran Active, Standby, virtual IP, priority, dan preempt.
- Mengonfigurasi HSRP versi 2 pada dua router atau switch Layer 3.
- Membagi beban antar VLAN dengan menentukan Active yang berbeda per VLAN.
- Memverifikasi failover dan memperbaiki kesalahan umum.

## Prasyarat

- Materi Inter-VLAN Routing (router-on-a-stick atau SVI).
- Materi OSPF Single-Area.

## Penjelasan Konsep

Host hanya memiliki satu alamat default gateway. Jika router yang menjadi gateway mati, seluruh host di segmen tersebut kehilangan akses keluar walaupun ada router lain yang sehat. **HSRP (Hot Standby Router Protocol)** adalah protokol milik Cisco yang membuat dua atau lebih router tampil sebagai satu gateway virtual.

Komponen utama:

| Komponen | Fungsi |
|---|---|
| Virtual IP | Alamat gateway yang dipasang di host |
| Virtual MAC | MAC yang dipakai router Active untuk menjawab ARP virtual IP |
| Active | Router yang meneruskan lalu lintas host |
| Standby | Router cadangan yang siap mengambil alih |
| Priority | Nilai 0-255 (bawaan 100); yang tertinggi menjadi Active |
| Preempt | Mengizinkan router berprioritas lebih tinggi merebut kembali peran Active |
| Hello / Hold | Interval pesan antar router (bawaan 3 detik / 10 detik) |

Jika priority sama, router dengan alamat IP interface tertinggi menjadi Active. Tanpa \`preempt\`, router yang sudah Active tidak akan digantikan walaupun router berprioritas lebih tinggi hidup kembali.

Versi HSRP:

| Versi | Alamat multicast | Format virtual MAC | Catatan |
|---|---|---|---|
| 1 | \`224.0.0.2\` | \`0000.0C07.ACxx\` | Grup 0-255 |
| 2 | \`224.0.0.102\` | \`0000.0C9F.Fxxx\` | Grup 0-4095, mendukung IPv6 |

> [!WARNING]
> Kedua router pada satu grup harus memakai versi yang sama. Versi 1 dan 2 tidak saling berkomunikasi, sehingga keduanya akan sama-sama menganggap diri sebagai Active.

## Contoh Praktis

Dua router, \`R1\` dan \`R2\`, menjadi gateway untuk VLAN GURU dan SISWA melalui subinterface pada trunk yang sama.

\`\`\`topology
title: Redundansi Default Gateway dengan HSRP
subtitle: R1 (Active) dan R2 (Standby) berbagi satu Virtual IP untuk client
node isp [cloud] "ISP / WAN" @ 1,0
node r1 [router] "R1 (Active)" ip: Priority Tinggi @ 0,1
node r2 [router] "R2 (Standby)" ip: Priority Normal @ 2,1
node sw1 [switch] "SW1" ip: Trunk ke R1 & R2 @ 1,2
node pc1 [pc] "Client VLAN 10/20" ip: GW = Virtual IP @ 1,3
link isp -- r1 "Uplink 1"
link isp -- r2 "Uplink 2"
link r1 == sw1 "Trunk 802.1Q"
link r2 == sw1 "Trunk 802.1Q"
link sw1 -- pc1 "Access Port"
note: Jika R1 atau link uplink-nya gagal, R2 otomatis mengambil alih Virtual IP tanpa mengubah gateway di client.
\`\`\`

| Segmen | Jaringan | Virtual IP | IP \`R1\` | IP \`R2\` | Active |
|---|---|---|---|---|---|
| GURU (VLAN 10) | \`192.168.10.0/26\` | \`192.168.10.1\` | \`192.168.10.2\` | \`192.168.10.3\` | \`R1\` (priority 110) |
| SISWA (VLAN 20) | \`192.168.10.64/26\` | \`192.168.10.65\` | \`192.168.10.66\` | \`192.168.10.67\` | \`R2\` (priority 110) |

PC GURU memakai gateway \`192.168.10.1\`, PC SISWA memakai \`192.168.10.65\`. Jika \`R1\` mati, \`R2\` mengambil alih VLAN 10 tanpa mengubah pengaturan PC. Pembagian Active per VLAN membuat kedua router bekerja bersamaan.

## Perintah dan Konfigurasi

### 1. Konfigurasi pada \`R1\`

\`\`\`text
configure terminal
interface GigabitEthernet0/0.10
 encapsulation dot1Q 10
 ip address 192.168.10.2 255.255.255.192
 standby version 2
 standby 10 ip 192.168.10.1
 standby 10 priority 110
 standby 10 preempt
 exit
interface GigabitEthernet0/0.20
 encapsulation dot1Q 20
 ip address 192.168.10.66 255.255.255.192
 standby version 2
 standby 20 ip 192.168.10.65
 standby 20 priority 90
 standby 20 preempt
 end
copy running-config startup-config
\`\`\`

### 2. Konfigurasi pada \`R2\`

\`\`\`text
configure terminal
interface GigabitEthernet0/0.10
 encapsulation dot1Q 10
 ip address 192.168.10.3 255.255.255.192
 standby version 2
 standby 10 ip 192.168.10.1
 standby 10 priority 90
 standby 10 preempt
 exit
interface GigabitEthernet0/0.20
 encapsulation dot1Q 20
 ip address 192.168.10.67 255.255.255.192
 standby version 2
 standby 20 ip 192.168.10.65
 standby 20 priority 110
 standby 20 preempt
 end
copy running-config startup-config
\`\`\`

Nomor grup (\`10\` dan \`20\`) boleh dibuat sama dengan nomor VLAN agar mudah diingat.

> [!NOTE]
> Pada switch Layer 3 yang memakai SVI, perintahnya sama dan dipasang pada \`interface vlan 10\` dan \`interface vlan 20\`.

### 3. Interface tracking (opsional)

Jika jalur uplink ke ISP putus, router tidak perlu tetap menjadi Active. Turunkan priority otomatis dengan tracking:

\`\`\`text
configure terminal
interface GigabitEthernet0/0.10
 standby 10 track GigabitEthernet0/2 30
 end
\`\`\`

Saat \`Gi0/2\` mati, priority \`R1\` turun 30 (dari 110 menjadi 80) sehingga \`R2\` yang bernilai 90 menjadi Active. Tracking hanya efektif bila \`preempt\` aktif.

### 4. Menyesuaikan timer (opsional)

\`\`\`text
configure terminal
interface GigabitEthernet0/0.10
 standby 10 timers 1 3
 end
\`\`\`

Timer yang lebih pendek mempercepat failover tetapi menambah lalu lintas hello. Pada kedua router, timer sebaiknya diseragamkan.

### 5. Pengaturan host

| Host | IP | Mask | Gateway |
|---|---|---|---|
| PC GURU | \`192.168.10.20\` | \`255.255.255.192\` | \`192.168.10.1\` |
| PC SISWA | \`192.168.10.100\` | \`255.255.255.192\` | \`192.168.10.65\` |

### 6. Verifikasi

\`\`\`text
show standby brief
show standby
show standby GigabitEthernet0/0.10
show ip interface brief
show running-config | section standby
\`\`\`

Uji failover dari PC GURU:

\`\`\`bash
ping -t 192.168.10.1
\`\`\`

Matikan \`Gi0/0.10\` atau \`Gi0/0\` pada \`R1\`, lalu amati balasan ping. Sebagian kecil paket mungkin hilang selama peralihan, kemudian ping kembali normal melalui \`R2\`.

## Output yang Diharapkan

\`\`\`text
R1#show standby brief
                     P indicates configured to preempt.
                     |
Interface   Grp  Pri P State   Active          Standby         Virtual IP
Gi0/0.10    10   110 P Active  local           192.168.10.3    192.168.10.1
Gi0/0.20    20   90  P Standby 192.168.10.67   local           192.168.10.65
\`\`\`

\`\`\`text
R2#show standby brief
Interface   Grp  Pri P State   Active          Standby         Virtual IP
Gi0/0.10    10   90  P Standby 192.168.10.2    local           192.168.10.1
Gi0/0.20    20   110 P Active  local           192.168.10.66   192.168.10.65
\`\`\`

Setelah \`R1\` dimatikan, \`R2\` menampilkan \`Active\` untuk kedua grup. Setelah \`R1\` hidup lagi dan \`preempt\` aktif, \`R1\` kembali menjadi Active untuk VLAN 10.

## Kesalahan Umum

- **Versi HSRP berbeda antar router:** Kedua router sama-sama Active.
- **Virtual IP tidak sama di kedua router:** Grup tidak terbentuk dengan benar.
- **Nomor grup tidak sama:** Router tidak saling mengenali.
- **Lupa \`preempt\`:** Router berprioritas tinggi tidak merebut kembali peran Active setelah pulih.
- **Host memakai IP asli router sebagai gateway:** Failover tidak berpengaruh bagi host.
- **VLAN tidak ada di trunk antar switch:** Pesan hello tidak sampai dan terjadi dua Active.
- **Tracking dipasang tanpa selisih priority yang cukup:** Peran Active tidak berpindah.
- **Lupa \`no shutdown\` atau subinterface belum \`up\`:** Status HSRP tetap \`Init\`.

## Troubleshooting

Jika HSRP tidak berjalan sesuai rencana:

1. \`show standby brief\` pada kedua router. Dua router berstatus Active menandakan hello tidak saling sampai.
2. Pastikan versi HSRP, nomor grup, dan virtual IP identik pada kedua router.
3. \`show ip interface brief\` untuk memastikan interface dan subinterface \`up/up\`.
4. \`show vlan brief\` dan \`show interfaces trunk\` pada switch untuk memastikan VLAN diteruskan.
5. Uji \`ping\` dari satu router ke IP interface router lainnya.
6. \`debug standby events\` sebentar untuk melihat perubahan status, lalu \`undebug all\`.

## Latihan Praktik

1. Konfigurasikan HSRP versi 2 untuk VLAN GURU dengan \`R1\` Active dan \`R2\` Standby, lalu buktikan dengan \`show standby brief\`.
2. Matikan interface \`R1\` saat ping berjalan dan buktikan \`R2\` mengambil alih.
3. Hidupkan kembali \`R1\` dan buktikan \`R1\` kembali menjadi Active karena \`preempt\`.
4. Konfigurasikan pembagian beban: \`R1\` Active untuk VLAN 10 dan \`R2\` Active untuk VLAN 20.
5. Tambahkan interface tracking pada uplink dan buktikan priority turun saat uplink diputus.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan peran Active, Standby, virtual IP, dan priority
- [ ] Saya dapat mengonfigurasi HSRP versi 2 pada dua router
- [ ] Saya dapat mengatur preempt dan interface tracking
- [ ] Saya dapat membagi beban antar VLAN
- [ ] Saya dapat memverifikasi failover dan memperbaiki kesalahan HSRP
`,"../content/network/hsrp-v1-v2-dan-interface-tracking.md":`---
title: HSRP Versi 1 dan Versi 2 dengan Preempt dan Interface Tracking
month: 2027-03
order: 6
difficulty: Menengah
duration: 50 menit
prerequisites: Inter-VLAN routing, HSRP dasar, OSPF single-area, dan link WAN serial
summary: Membedakan HSRP versi 1 dan versi 2 pada satu topologi (nomor grup, virtual MAC, multicast), mengatur virtual IP, priority, preempt, dan tracking interface agar router cadangan mengambil alih saat uplink gagal, serta memverifikasi failover.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan perbedaan HSRP versi 1 dan versi 2 serta konsekuensinya pada nomor grup dan kompatibilitas.
- Mengonfigurasi HSRP versi 1 untuk satu VLAN dan versi 2 untuk VLAN lain pada router yang sama.
- Mengatur priority, preempt, dan tracking sehingga router cadangan menjadi Active saat interface yang dipantau gagal.
- Mengarahkan host agar memakai virtual IP sebagai default gateway.
- Memverifikasi peran Active/Standby dan menguji failover.

## Prasyarat

- Materi Redundansi Default Gateway dengan HSRP.
- Materi Inter-VLAN Routing (subinterface) dan OSPF Single-Area.
- Materi PAT dengan ACL Bernama (agar jalur keluar tersedia saat failover).

## Penjelasan Konsep

HSRP dapat berjalan pada **versi 1** (bawaan) atau **versi 2**. Versi dipilih **per interface**, sehingga VLAN yang berbeda boleh memakai versi berbeda pada router yang sama. Dua router pada satu grup harus memakai versi yang sama.

| Aspek | Versi 1 | Versi 2 |
|---|---|---|
| Nomor grup | 0-255 | 0-4095 |
| Multicast | \`224.0.0.2\` | \`224.0.0.102\` |
| Virtual MAC | \`0000.0C07.ACxx\` | \`0000.0C9F.Fxxx\` |
| IPv6 | Tidak | Ya |
| Perintah | bawaan | \`standby version 2\` pada interface |

> [!WARNING]
> Nomor grup di atas 255 hanya valid pada versi 2. Jika soal menetapkan grup \`104\` untuk VLAN 10 tanpa menyebut versi, grup itu valid pada versi 1 (batas 255). Grup besar seperti \`1040\` memaksa versi 2.

Komponen yang selalu diminta soal failover:

| Komponen | Fungsi |
|---|---|
| \`priority\` | Router bernilai tertinggi menjadi Active (bawaan 100) |
| \`preempt\` | Router berprioritas lebih tinggi merebut kembali peran Active |
| \`track\` | Menurunkan priority bila interface yang dipantau mati |

Skenario soal: R3 harus Active, dan bila \`Gi0/1\` pada R3 gagal, R2 menjadi Active. Ada dua cara yang sah:

1. **Tracking ke interface sendiri**: pantau interface uplink. Saat mati, priority R3 turun di bawah R2.
2. **Priority statis**: R3 lebih tinggi daripada R2 sehingga jika subinterface R3 mati, hello berhenti dan R2 otomatis mengambil alih.

Jika interface fisik \`Gi0/1\` mati, seluruh subinterface (\`Gi0/1.10\`, \`Gi0/1.20\`) ikut mati, sehingga router tidak lagi mengirim hello dan lawannya menjadi Active walau tanpa tracking. Tracking tetap dipakai bila yang gagal adalah **jalur lain** (misalnya serial ke ISP) namun interface LAN masih hidup.

## Contoh Praktis

\`R3\` dan \`R2\` menjadi gateway VLAN 10 (HSRP versi 1, grup 104) dan VLAN 20 (HSRP versi 2, grup 20). Keduanya terhubung ke switch distribusi lewat trunk \`Gi0/1\`.

\`\`\`topology
title: Topologi HSRP Versi 1 dan Versi 2
subtitle: R3 Active untuk VLAN 10 dan 20, R2 Standby
zone "VLAN 10 Â· HSRP v1 Â· Grup 104" 0,1 0,2
zone "VLAN 20 Â· HSRP v2 Â· Grup 20" 2,1 2,2
node r3 [router] "R3" ip: 192.168.10.253/24 @ 0,0
node r2 [router] "R2" ip: 192.168.10.252/24 @ 2,0
node sw [switch] "SW1" @ 1,1
node srv [server] "HQ-SRV" ip: 192.168.10.1/24 @ 0,2
node cli [pc] "HQ-CLI" ip: DHCP @ 2,2
link r3 -- sw "Gi0/1 Â· Trunk"
link r2 -- sw "Gi0/1 Â· Trunk"
link sw -- srv "VLAN 10"
link sw -- cli "VLAN 20"
note: VIP VLAN 10 192.168.10.254, VIP VLAN 20 192.168.20.254.
\`\`\`

| VLAN | Versi | Grup | Virtual IP | \`R3\` | \`R2\` | Active |
|---|---|---|---|---|---|---|
| 10 | 1 | 104 | \`192.168.10.254\` | \`.253\` (priority 110) | \`.252\` (priority 100) | \`R3\` |
| 20 | 2 | 20 | \`192.168.20.254\` | \`.253\` (priority 110) | \`.252\` (priority 100) | \`R3\` |

## Perintah dan Konfigurasi

### 1. Konfigurasi pada \`R3\`

\`\`\`text
configure terminal
interface GigabitEthernet0/1.10
 encapsulation dot1Q 10
 ip address 192.168.10.253 255.255.255.0
 standby 104 ip 192.168.10.254
 standby 104 priority 110
 standby 104 preempt
 exit
interface GigabitEthernet0/1.20
 encapsulation dot1Q 20
 ip address 192.168.20.253 255.255.255.0
 standby version 2
 standby 20 ip 192.168.20.254
 standby 20 priority 110
 standby 20 preempt
 end
\`\`\`

Perhatikan: \`standby version 2\` hanya dipasang pada subinterface VLAN 20. Subinterface VLAN 10 tetap memakai versi 1.

### 2. Konfigurasi pada \`R2\`

\`\`\`text
configure terminal
interface GigabitEthernet0/1.10
 encapsulation dot1Q 10
 ip address 192.168.10.252 255.255.255.0
 standby 104 ip 192.168.10.254
 standby 104 priority 100
 standby 104 preempt
 exit
interface GigabitEthernet0/1.20
 encapsulation dot1Q 20
 ip address 192.168.20.252 255.255.255.0
 standby version 2
 standby 20 ip 192.168.20.254
 standby 20 priority 100
 standby 20 preempt
 end
\`\`\`

### 3. Tracking jalur lain (opsional)

Jika uplink serial R3 ke ISP mati padahal LAN hidup, turunkan priority agar R2 mengambil alih:

\`\`\`text
configure terminal
interface GigabitEthernet0/1.10
 standby 104 track Serial0/0/0 20
interface GigabitEthernet0/1.20
 standby 20 track Serial0/0/0 20
 end
\`\`\`

Saat \`Serial0/0/0\` mati, priority R3 turun 20 (110 menjadi 90) sehingga lebih rendah dari R2 (100) dan R2 menjadi Active. Tracking hanya efektif bila \`preempt\` aktif.

### 4. Pengaturan host

| Host | Gateway |
|---|---|
| \`HQ-SRV\` (\`192.168.10.1/24\`) | \`192.168.10.254\` |
| \`HQ-CLI\` (DHCP) | \`192.168.20.254\` (dibagikan oleh DHCP pool VLAN 20) |

Pada DHCP pool router, perintah \`default-router 192.168.20.254\` menetapkan VIP sebagai gateway client.

### 5. Verifikasi dan uji failover

\`\`\`text
show standby brief
show standby GigabitEthernet0/1.10
show standby GigabitEthernet0/1.20
show running-config | section standby
\`\`\`

Uji dari \`HQ-CLI\`:

\`\`\`text
ping -t 192.168.20.254
\`\`\`

Matikan \`Gi0/1\` pada \`R3\` (\`shutdown\`) dan amati ping beralih melalui \`R2\`. Aktifkan kembali dan amati \`R3\` merebut kembali peran Active karena \`preempt\`.

## Output yang Diharapkan

\`\`\`text
R3#show standby brief
                     P indicates configured to preempt.
Interface   Grp  Pri P State   Active          Standby         Virtual IP
Gi0/1.10    104  110 P Active  local           192.168.10.252  192.168.10.254
Gi0/1.20    20   110 P Active  local           192.168.20.252  192.168.20.254
\`\`\`

\`\`\`text
R2#show standby brief
Interface   Grp  Pri P State   Active          Standby         Virtual IP
Gi0/1.10    104  100 P Standby 192.168.10.253  local           192.168.10.254
Gi0/1.20    20   100 P Standby 192.168.20.253  local           192.168.20.254
\`\`\`

Setelah \`Gi0/1\` pada \`R3\` dimatikan, \`R2\` menampilkan \`Active\` untuk kedua grup.

## Kesalahan Umum

- **\`standby version 2\` hanya di satu router:** Dua router pada grup yang sama sama-sama Active.
- **Versi dipasang pada interface yang salah:** VLAN 10 ikut berubah ke versi 2 sehingga tidak cocok dengan router lawan.
- **Grup di atas 255 pada versi 1:** Perintah ditolak.
- **Lupa \`preempt\`:** R3 tidak merebut kembali peran Active setelah pulih.
- **Selisih priority tracking terlalu kecil:** Priority turun tetapi tetap lebih tinggi dari lawan.
- **Host memakai IP router asli sebagai gateway:** Failover tidak terasa oleh host.
- **Virtual IP berbeda antar router:** Grup tidak terbentuk.
- **Subinterface belum \`up\` atau VLAN tidak ada pada trunk:** Status HSRP tetap \`Init\`.

## Troubleshooting

Jika failover tidak berjalan sesuai soal:

1. \`show standby brief\` pada kedua router. Dua Active berarti hello tidak saling sampai atau versi berbeda.
2. \`show standby <interface>\` untuk membaca versi, grup, dan timer.
3. \`show ip interface brief\` untuk memastikan subinterface \`up/up\`.
4. \`show interfaces trunk\` pada switch untuk memastikan VLAN diteruskan.
5. Periksa priority setelah interface yang dilacak mati dengan \`show standby\`.
6. \`debug standby events\` sebentar, lalu \`undebug all\`.

## Latihan Praktik

1. Konfigurasikan HSRP versi 1 grup \`104\` untuk VLAN 10 dan versi 2 grup \`20\` untuk VLAN 20, dengan R3 Active.
2. Matikan \`Gi0/1\` pada R3 dan buktikan R2 menjadi Active untuk kedua VLAN.
3. Hidupkan kembali dan buktikan R3 kembali Active berkat \`preempt\`.
4. Tambahkan tracking ke interface serial dan buktikan priority turun saat serial dimatikan.
5. Arahkan \`HQ-SRV\` ke \`192.168.10.254\` dan \`HQ-CLI\` ke VIP VLAN 20 lewat DHCP, lalu buktikan ping.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan perbedaan HSRP versi 1 dan 2
- [ ] Saya dapat memasang versi berbeda pada VLAN berbeda di router yang sama
- [ ] Saya dapat mengatur priority, preempt, dan tracking
- [ ] Saya dapat mengarahkan host ke virtual IP
- [ ] Saya dapat menguji dan memverifikasi failover
`,"../content/network/integrasi-topologi-dari-requirement.md":`---
title: Membangun Topologi Terintegrasi dari Dokumen Requirement
month: 2027-04
order: 1
difficulty: Lanjutan
duration: 90 menit
prerequisites: VLAN, inter-VLAN routing, OSPF, DHCP relay, ACL, NAT/PAT, HSRP, dan VPN site-to-site
summary: Strategi mengubah dokumen requirement menjadi rencana pengalamatan, urutan implementasi berlapis (Layer 2, gateway, routing, layanan, keamanan, NAT), checklist verifikasi bertahap, dan dokumentasi konfigurasi pada soal integrasi jaringan.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Mengekstrak kebutuhan dari dokumen requirement menjadi tabel VLAN, subnet, dan peran perangkat.
- Menyusun urutan implementasi yang meminimalkan kesalahan dan memudahkan verifikasi.
- Mengintegrasikan VLAN, routing OSPF, DHCP relay, ACL, NAT, dan redundansi gateway dalam satu topologi.
- Memverifikasi setiap lapisan sebelum melanjutkan ke lapisan berikutnya.
- Mendokumentasikan hasil konfigurasi secara ringkas dan konsisten.

## Prasyarat

- Seluruh materi Network Desember sampai Maret.
- Materi Integrasi Layanan Server dan Otomasi dengan Bash (untuk strategi membaca requirement).

## Penjelasan Konsep

Soal integrasi tidak menyebutkan langkah. Dokumen hanya memuat **kondisi akhir** yang harus dicapai, sehingga peserta menentukan sendiri apa yang dikonfigurasi dan dalam urutan apa.

### Membaca requirement menjadi rencana

| Yang dicatat | Contoh |
|---|---|
| Daftar perangkat dan peran | \`R1\` router tepi, \`SW1\` distribusi, \`SW2\` akses |
| VLAN dan nama | 10 GURU, 20 SISWA, 30 ADMIN, 99 NATIVE |
| Blok jaringan dan kebutuhan host | \`192.168.10.0/24\` dibagi sesuai jumlah host (VLSM) |
| Pengalamatan antar router | Link point-to-point \`/30\` |
| Protokol routing | OSPF area 0, router ID tetap |
| Layanan | DHCP pusat, DNS, web |
| Kebijakan akses | Siapa boleh ke mana (ACL) |
| Akses internet | PAT, NAT statis untuk server |
| Ketersediaan | HSRP, EtherChannel |
| Manajemen | SSH, banner, password terenkripsi |

Tandai kata kunci seperti *hanya*, *tidak boleh*, *harus*, dan *otomatis*. Kalimat itu menjadi butir penilaian.

### Urutan implementasi berlapis

| Tahap | Pekerjaan | Verifikasi sebelum lanjut |
|---|---|---|
| 1 | Rencana: tabel VLAN, subnet VLSM, IP perangkat | Tabel selesai dan tidak ada subnet tumpang tindih |
| 2 | Dasar perangkat: hostname, password, SSH, banner | \`show running-config\` |
| 3 | Layer 2: VLAN, access, trunk, EtherChannel, STP | \`show vlan brief\`, \`show interfaces trunk\`, \`show etherchannel summary\` |
| 4 | Gateway: router-on-a-stick atau SVI, lalu HSRP | \`show ip interface brief\`, \`show standby brief\` |
| 5 | Routing: static/default atau OSPF | \`show ip route\`, \`show ip ospf neighbor\` |
| 6 | Layanan: DHCP relay (\`ip helper-address\`) dan server | Client memperoleh IP otomatis |
| 7 | Kebijakan: ACL | Uji sesuai kebijakan dan lihat counter |
| 8 | NAT/PAT ke ISP | \`show ip nat translations\` |
| 9 | Keamanan switch: port security, port tidak terpakai | \`show port-security\` |
| 10 | Simpan konfigurasi dan uji akhir | \`reload\` lalu ulangi uji kunci |

> [!WARNING]
> Pasang ACL **setelah** konektivitas dasar terbukti berfungsi. Jika ACL dipasang terlalu awal, sulit membedakan masalah routing dari masalah ACL.

Prinsip kerja:

- Bangun dari bawah ke atas: Layer 2, lalu Layer 3, lalu layanan, lalu kebijakan.
- Uji setiap tahap dengan ping sederhana sebelum menambah fitur.
- Simpan konfigurasi (\`copy running-config startup-config\`) setelah setiap tahap yang stabil.
- Catat IP, VLAN, dan nama interface pada satu tabel agar tidak keliru saat mengetik.

## Contoh Praktis

Requirement ringkas: kantor memiliki dua switch, dua router tepi, satu server, dan koneksi ISP. Kebutuhan: tiga VLAN, gateway cadangan, OSPF antar router, DHCP dari server pusat, kebijakan SISWA dibatasi, dan seluruh jaringan keluar lewat PAT.

\`\`\`topology
title: Arsitektur Integrasi Penuh (Requirement ke Topologi)
subtitle: Gabungan VLAN, HSRP, OSPF, ACL, NAT/PAT, dan Server terpusat
zone "Edge (HSRP + NAT + OSPF)" 0,1 2,1
zone "LAN Switch (3 VLAN)" 0,2 2,2
node isp [cloud] "ISP / WAN" @ 1,0
node r1 [router] "R1 (Active)" ip: HSRP + PAT @ 0,1
node r2 [router] "R2 (Standby)" ip: HSRP + PAT @ 2,1
node sw1 [switch] "SW1" ip: VLAN 10/20/30 @ 0,2
node sw2 [switch] "SW2" ip: VLAN 10/20/30 @ 2,2
node srv [linux] "Server Pusat" ip: DHCP/DNS/Web @ 2,3
link isp -- r1 "Uplink 1"
link isp -- r2 "Uplink 2"
link r1 -- r2 "OSPF Area 0"
link r1 == sw1 "Trunk"
link r2 == sw2 "Trunk"
link sw1 == sw2 "EtherChannel"
link sw2 -- srv "VLAN 30"
note: Petakan seluruh kebutuhan di dokumen soal menjadi zona, node, dan kebijakan per interface sebelum mulai mengetik konfigurasi.
\`\`\`

Urutan yang dipakai:

1. Hitung subnet VLSM dan isi tabel pengalamatan.
2. Konfigurasikan dasar perangkat dan SSH pada semua perangkat.
3. Buat VLAN dan trunk, lalu EtherChannel antar switch dan STP root.
4. Pasang subinterface atau SVI, lalu HSRP dengan pembagian peran per VLAN.
5. Aktifkan OSPF, lalu pastikan semua jaringan muncul di tabel routing.
6. Pasang \`ip helper-address\` dan uji DHCP dari client.
7. Pasang ACL dan uji kebijakan.
8. Pasang default route dan PAT, lalu uji akses ke internet.
9. Pasang port security dan nonaktifkan port tidak terpakai.
10. Simpan, \`reload\`, dan ulangi uji kunci.

## Perintah dan Konfigurasi

### 1. Kerangka rencana pengalamatan

Buat tabel seperti berikut sebelum mengonfigurasi apa pun:

| Segmen | Jaringan | Gateway virtual | \`R1\` | \`R2\` | Jumlah host |
|---|---|---|---|---|---|
| GURU (VLAN 10) | \`192.168.10.0/26\` | \`.1\` | \`.2\` | \`.3\` | 40 |
| SISWA (VLAN 20) | \`192.168.10.64/26\` | \`.65\` | \`.66\` | \`.67\` | 50 |
| ADMIN (VLAN 30) | \`192.168.10.128/27\` | \`.129\` | \`.130\` | \`.131\` | 20 |
| Link \`R1\`-\`R2\` | \`10.0.12.0/30\` | â€” | \`.1\` | \`.2\` | 2 |

Pemeriksaan cepat: setiap subnet harus muat jumlah host ditambah dua (alamat jaringan dan broadcast), dan tidak boleh ada rentang yang saling beririsan.

### 2. Daftar verifikasi per lapisan

\`\`\`text
show vlan brief
show interfaces trunk
show etherchannel summary
show spanning-tree summary
show ip interface brief
show standby brief
show ip route
show ip ospf neighbor
show ip nat translations
show access-lists
show port-security
show running-config | include hostname|ip ssh|helper
\`\`\`

### 3. Daftar uji konektivitas

Buat matriks uji dan centang setelah masing-masing berhasil:

| Dari | Ke | Hasil yang benar |
|---|---|---|
| PC GURU | Gateway virtual | Berhasil |
| PC GURU | PC SISWA | Berhasil |
| PC SISWA | Server (web) | Berhasil |
| PC SISWA | Server (layanan lain) | Ditolak |
| PC SISWA | Router (SSH) | Ditolak |
| PC GURU | Router (SSH) | Berhasil |
| Semua PC | Host internet | Berhasil |
| Internet | Server (web) | Berhasil |
| Internet | Server (layanan lain) | Ditolak |

> [!TIP]
> Matriks uji sekaligus menjadi checklist penilaian mandiri. Lakukan sebelum waktu habis agar ada kesempatan memperbaiki.

### 4. Dokumentasi konfigurasi

Simpan konfigurasi ke berkas teks untuk setiap perangkat bila diminta, atau gunakan pada tahap akhir:

\`\`\`text
show running-config
show ip interface brief
show ip route
\`\`\`

Catat pada dokumen: hostname, tabel IP, VLAN, protokol routing, kebijakan ACL, dan konfigurasi NAT secara ringkas.

## Output yang Diharapkan

\`\`\`text
R1#show ip ospf neighbor
Neighbor ID     Pri   State           Dead Time   Address         Interface
2.2.2.2           1   FULL/DR         00:00:35    10.0.12.2       GigabitEthernet0/1
\`\`\`

\`\`\`text
R1#show standby brief
Interface   Grp  Pri P State   Active          Standby         Virtual IP
Gi0/0.10    10   110 P Active  local           192.168.10.3    192.168.10.1
Gi0/0.20    20   90  P Standby 192.168.10.67   local           192.168.10.65
\`\`\`

\`\`\`text
R1#show ip nat translations
Pro Inside global         Inside local          Outside local         Outside global
icmp 203.0.113.2:1        192.168.10.20:1       8.8.8.8:1             8.8.8.8:1
\`\`\`

Seluruh baris pada matriks uji sesuai hasil yang benar, dan konfigurasi tetap ada setelah \`reload\`.

## Kesalahan Umum

- **Langsung mengetik konfigurasi tanpa rencana:** Alamat bertabrakan dan banyak perbaikan di tengah jalan.
- **Menghitung subnet keliru:** Rentang host tidak cukup atau tumpang tindih.
- **Memasang ACL sebelum konektivitas dasar terbukti:** Sulit menentukan sumber masalah.
- **Lupa menyimpan konfigurasi:** Hilang setelah \`reload\`.
- **VLAN tidak diizinkan pada trunk:** Segmen tidak terhubung lintas switch.
- **Native VLAN berbeda antar ujung trunk:** Muncul peringatan dan lalu lintas bocor antar VLAN.
- **Lupa \`ip helper-address\` pada gateway:** Client lintas segmen tidak mendapat IP.
- **Lupa mengecualikan lalu lintas internal dari NAT:** Komunikasi antar jaringan rusak.
- **Tidak menguji setelah \`reload\`:** Konfigurasi sementara tidak terdeteksi.
- **Tidak membandingkan hasil dengan requirement:** Butir penilaian terlewat walaupun jaringan tampak berfungsi.

## Troubleshooting

Jika jaringan tidak sesuai requirement:

1. Tentukan lapisan bermasalah dengan uji dari bawah ke atas: link, VLAN, gateway, routing, layanan, kebijakan.
2. Bandingkan hasil \`show\` dengan tabel rencana, terutama IP, VLAN, dan mask.
3. Pada konektivitas lintas segmen, jalankan \`traceroute\` untuk melihat hop terakhir yang berhasil.
4. Pada masalah kebijakan, periksa counter ACL dan arah penerapannya.
5. Pada masalah NAT, periksa peran inside dan outside, ACL NAT, dan default route.
6. Ubah satu hal pada satu waktu, lalu uji ulang.

## Latihan Praktik

1. Dari dokumen requirement singkat, susun tabel VLAN, subnet VLSM, dan matriks uji tanpa mengonfigurasi apa pun.
2. Bangun topologi dua switch dan dua router dengan tiga VLAN, HSRP, dan OSPF, lalu verifikasi tiap lapisan.
3. Tambahkan DHCP relay, ACL, dan PAT, lalu lengkapi seluruh matriks uji.
4. Simpan konfigurasi, \`reload\` seluruh perangkat, dan ulangi uji kunci.
5. Catat waktu pengerjaan tiap tahap untuk menemukan tahap yang paling lambat.

## Checklist Pengetahuan

- [ ] Saya dapat mengubah requirement menjadi tabel pengalamatan, VLAN, dan matriks uji
- [ ] Saya dapat menjelaskan urutan implementasi dan alasannya
- [ ] Saya dapat mengintegrasikan VLAN, HSRP, OSPF, DHCP relay, ACL, dan NAT dalam satu topologi
- [ ] Saya dapat memverifikasi tiap lapisan sebelum melanjutkan
- [ ] Saya dapat mendokumentasikan konfigurasi secara ringkas
`,"../content/network/inter-vlan-routing.md":`---
title: Inter-VLAN Routing: Router-on-a-Stick dan SVI
month: 2027-01
order: 2
difficulty: Menengah
duration: 50 menit
prerequisites: VLAN, access port, dan trunking 802.1Q
summary: Menghubungkan VLAN yang berbeda dengan router-on-a-stick (subinterface dot1Q) dan SVI pada switch Layer 3, serta memverifikasi dan memecahkan masalah routing antar VLAN.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan mengapa VLAN berbeda membutuhkan perangkat Layer 3 untuk berkomunikasi.
- Mengonfigurasi router-on-a-stick dengan subinterface 802.1Q.
- Mengonfigurasi SVI dan mengaktifkan \`ip routing\` pada switch Layer 3.
- Memverifikasi dan memecahkan masalah routing antar VLAN.

## Prasyarat

- Materi VLAN, Access Port, dan Trunking 802.1Q.
- Topologi dengan router, switch, dan PC di VLAN 10, 20, dan 30.

## Penjelasan Konsep

Perangkat pada VLAN berbeda berada di subnet berbeda dan domain broadcast berbeda. Agar saling berkomunikasi, paket harus melewati **gateway Layer 3**. Ada dua metode umum:

| Metode | Perangkat | Cara kerja | Kelebihan | Kekurangan |
|---|---|---|---|---|
| Router-on-a-stick | Router + switch Layer 2 | Satu link trunk, satu subinterface per VLAN | Murah, mudah | Satu link menjadi bottleneck |
| SVI | Switch Layer 3 | Interface VLAN virtual sebagai gateway | Cepat (hardware) | Perlu switch Layer 3 |

Rencana alamat:

| VLAN | Subnet | Gateway |
|---|---|---|
| 10 GURU | 192.168.10.0/26 | 192.168.10.1 |
| 20 SISWA | 192.168.10.64/26 | 192.168.10.65 |
| 30 SERVER | 192.168.10.128/26 | 192.168.10.129 |

Gateway setiap VLAN adalah IP subinterface atau SVI untuk VLAN tersebut.

## Contoh Praktis

\`R1\` terhubung ke \`SW1\` lewat \`Gi0/0\` (router) ke \`Gi0/1\` (trunk di switch). PC GURU di VLAN 10 harus dapat ping server di VLAN 30. Pada skenario kedua, \`SW-L3\` menggantikan router dan memakai SVI.

\`\`\`topology
title: Inter-VLAN Routing (Router-on-a-Stick)
subtitle: Satu interface fisik router dipecah menjadi subinterface untuk masing-masing VLAN
node r1 [router] "R1 (ROAS)" ip: Gi0/0.10 / .30 @ 1,0
node sw1 [switch] "SW1" ip: Gi0/1 Trunk @ 1,1
node guru [pc] "PC-GURU" ip: VLAN 10 @ 0,2
node srv [linux] "Server" ip: VLAN 30 @ 2,2
link r1 == sw1 "Gi0/0 ↔ Gi0/1 (802.1Q)"
link sw1 -- guru "Access VLAN 10"
link sw1 -- srv "Access VLAN 30"
note: Trafik dari VLAN 10 ke VLAN 30 naik ke R1 lewat trunk, dirutekan, lalu turun kembali ke VLAN 30.
\`\`\`

## Perintah dan Konfigurasi

### 1. Router-on-a-stick

Switch: pastikan port ke router adalah trunk.

\`\`\`text
configure terminal
interface GigabitEthernet0/1
 switchport mode trunk
 switchport trunk allowed vlan 10,20,30,99
 end
\`\`\`

Router:

\`\`\`text
configure terminal
interface GigabitEthernet0/0
 no shutdown
interface GigabitEthernet0/0.10
 encapsulation dot1Q 10
 ip address 192.168.10.1 255.255.255.192
interface GigabitEthernet0/0.20
 encapsulation dot1Q 20
 ip address 192.168.10.65 255.255.255.192
interface GigabitEthernet0/0.30
 encapsulation dot1Q 30
 ip address 192.168.10.129 255.255.255.192
 end
copy running-config startup-config
\`\`\`

Jika memakai native VLAN pada router, gunakan \`encapsulation dot1Q 99 native\` pada subinterface yang sesuai.

> [!IMPORTANT]
> Interface fisik \`Gi0/0\` tidak diberi IP, tetapi **harus** \`no shutdown\`. Jika tidak, semua subinterface ikut mati.

### 2. SVI pada switch Layer 3

\`\`\`text
configure terminal
ip routing
vlan 10
 name GURU
vlan 20
 name SISWA
vlan 30
 name SERVER
interface vlan 10
 ip address 192.168.10.1 255.255.255.192
 no shutdown
interface vlan 20
 ip address 192.168.10.65 255.255.255.192
 no shutdown
interface vlan 30
 ip address 192.168.10.129 255.255.255.192
 no shutdown
 end
copy running-config startup-config
\`\`\`

SVI akan \`up/up\` bila VLAN tersebut ada dan setidaknya satu port aktif berada di VLAN itu (access atau trunk).

### 3. Pengaturan pada PC dan server

Contoh server Debian di VLAN 30 (\`/etc/network/interfaces\`):

\`\`\`text
auto ens33
iface ens33 inet static
    address 192.168.10.130/26
    gateway 192.168.10.129
\`\`\`

PC GURU: IP \`192.168.10.10\`, mask \`255.255.255.192\`, gateway \`192.168.10.1\`.

### 4. Verifikasi

\`\`\`text
show ip interface brief
show ip route
show vlan brief
show interfaces trunk
show interfaces GigabitEthernet0/0.10
ping 192.168.10.130
\`\`\`

Dari PC (Linux):

\`\`\`bash
ping -c 3 192.168.10.1
ping -c 3 192.168.10.130
traceroute 192.168.10.130
\`\`\`

## Output yang Diharapkan

\`\`\`text
R1#show ip route
C    192.168.10.0/26 is directly connected, GigabitEthernet0/0.10
L    192.168.10.1/32 is directly connected, GigabitEthernet0/0.10
C    192.168.10.64/26 is directly connected, GigabitEthernet0/0.20
C    192.168.10.128/26 is directly connected, GigabitEthernet0/0.30
\`\`\`

\`\`\`text
$ traceroute 192.168.10.130
 1  192.168.10.1  1.2 ms
 2  192.168.10.130  2.5 ms
\`\`\`

Satu hop menuju gateway lalu tujuan menandakan paket dirutekan oleh router atau switch Layer 3.

> [!TIP]
> Samakan nomor subinterface dengan VLAN ID (misalnya \`Gi0/0.10\` untuk VLAN 10). Ini memudahkan pembacaan konfigurasi saat troubleshooting.

## Kesalahan Umum

- **Interface fisik router \`shutdown\`:** Semua subinterface down.
- **VLAN ID pada \`encapsulation dot1Q\` tidak cocok dengan VLAN di switch:** Trafik tidak diteruskan.
- **Port switch ke router masih mode access:** Hanya satu VLAN yang lewat.
- **Lupa \`ip routing\` pada switch Layer 3:** SVI naik tetapi tidak merutekan.
- **Gateway PC salah:** Ping dalam subnet berhasil, antar VLAN gagal.
- **VLAN tidak ada di database switch:** SVI tetap down.
- **Allowed VLAN pada trunk tidak mencakup semua VLAN:** VLAN tersebut tidak sampai ke router.

## Troubleshooting

Jika PC di VLAN berbeda tidak bisa saling ping:

1. Ping gateway dari PC. Bila gagal, periksa IP, mask, dan VLAN port PC.
2. \`show ip interface brief\` pada router atau switch Layer 3: subinterface atau SVI harus \`up/up\`.
3. \`show interfaces trunk\` pada switch: VLAN harus ada di daftar allowed dan forwarding.
4. \`show ip route\`: pastikan ada rute connected untuk tiap subnet.
5. Periksa gateway default pada kedua host.
6. Jika ping hanya gagal pertama kali lalu berhasil, itu normal (proses ARP).

## Latihan Praktik

1. Bangun router-on-a-stick untuk VLAN 10, 20, dan 30, lalu buktikan ping antar VLAN dari tiap PC.
2. Ganti router dengan switch Layer 3 yang memakai SVI, lalu ulangi pengujian.
3. Sengaja ubah \`encapsulation dot1Q\` menjadi VLAN yang salah, catat gejalanya, lalu perbaiki.
4. Bandingkan hasil \`traceroute\` pada kedua metode dan jelaskan perbedaan jalurnya.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan mengapa antar VLAN butuh perangkat Layer 3
- [ ] Saya dapat mengonfigurasi router-on-a-stick dengan subinterface dot1Q
- [ ] Saya dapat mengonfigurasi SVI dan mengaktifkan ip routing
- [ ] Saya dapat memverifikasi dan memecahkan masalah routing antar VLAN
`,"../content/network/ipv4-subnetting-dan-vlsm.md":`---
title: Pengalamatan IPv4, Subnetting, dan VLSM
month: 2026-12
order: 2
difficulty: Pemula â†’ Menengah
duration: 50 menit
prerequisites: Memahami model OSI/TCP-IP dan konversi biner dasar
summary: Menguasai struktur alamat IPv4, kelas dan alamat privat, perhitungan subnet dengan block size, serta perancangan VLSM untuk kebutuhan host yang berbeda-beda.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan struktur alamat IPv4, subnet mask, dan notasi prefix.
- Menghitung network address, rentang host, broadcast, dan jumlah host sebuah subnet.
- Membagi satu blok jaringan menjadi beberapa subnet sama besar.
- Merancang pembagian VLSM dari kebutuhan host yang berbeda-beda secara efisien.

## Prasyarat

- Memahami lapisan Network pada model OSI.
- Dapat mengubah angka desimal 0-255 ke biner dan sebaliknya.

## Penjelasan Konsep

Alamat IPv4 terdiri dari **32 bit**, ditulis dalam 4 oktet desimal (contoh \`192.168.10.10\`). Subnet mask menentukan bagian **network** dan bagian **host**. Notasi prefix \`/26\` berarti 26 bit pertama adalah bagian network.

### Alamat privat dan khusus

| Rentang | Prefix | Keterangan |
|---|---|---|
| \`10.0.0.0\` - \`10.255.255.255\` | \`10.0.0.0/8\` | Privat (RFC 1918) |
| \`172.16.0.0\` - \`172.31.255.255\` | \`172.16.0.0/12\` | Privat (RFC 1918) |
| \`192.168.0.0\` - \`192.168.255.255\` | \`192.168.0.0/16\` | Privat (RFC 1918) |
| \`127.0.0.0/8\` | - | Loopback |
| \`169.254.0.0/16\` | - | APIPA (gagal mendapat DHCP) |

### Tabel prefix penting (oktet terakhir)

| Prefix | Subnet mask | Block size | Jumlah host usable |
|---|---|---|---|
| /24 | 255.255.255.0 | 256 | 254 |
| /25 | 255.255.255.128 | 128 | 126 |
| /26 | 255.255.255.192 | 64 | 62 |
| /27 | 255.255.255.224 | 32 | 30 |
| /28 | 255.255.255.240 | 16 | 14 |
| /29 | 255.255.255.248 | 8 | 6 |
| /30 | 255.255.255.252 | 4 | 2 |

Rumus: jumlah host usable = \`2^h - 2\`, dengan \`h\` adalah jumlah bit host. Dikurangi 2 karena alamat pertama adalah **network address** dan alamat terakhir adalah **broadcast**.

### Metode block size

1. Tentukan oktet yang berubah (oktet tempat mask tidak \`255\` dan tidak \`0\`).
2. Block size = \`256 - nilai mask pada oktet tersebut\`.
3. Network address adalah kelipatan block size.
4. Broadcast = network berikutnya dikurangi 1.
5. Host pertama = network + 1, host terakhir = broadcast - 1.

## Contoh Praktis

### Contoh 1: Membagi menjadi 8 subnet sama besar

Blok \`172.16.5.0/24\` dibagi 8 subnet. Dibutuhkan 3 bit tambahan (2^3 = 8), jadi prefix baru \`/27\` (mask \`255.255.255.224\`, block size 32, 30 host).

| Subnet | Network | Host pertama | Host terakhir | Broadcast |
|---|---|---|---|---|
| 1 | 172.16.5.0/27 | .1 | .30 | .31 |
| 2 | 172.16.5.32/27 | .33 | .62 | .63 |
| 3 | 172.16.5.64/27 | .65 | .94 | .95 |
| 4 | 172.16.5.96/27 | .97 | .126 | .127 |
| 5 | 172.16.5.128/27 | .129 | .158 | .159 |
| 6 | 172.16.5.160/27 | .161 | .190 | .191 |
| 7 | 172.16.5.192/27 | .193 | .222 | .223 |
| 8 | 172.16.5.224/27 | .225 | .254 | .255 |

### Contoh 2: Menentukan subnet sebuah host

Host \`192.168.10.77/26\`. Block size 64, kelipatan 64 terdekat di bawah 77 adalah 64. Jadi network \`192.168.10.64\`, broadcast \`192.168.10.127\`, rentang host \`.65\` - \`.126\`.

### Contoh 3: VLSM

**VLSM** (*Variable Length Subnet Mask*) memakai prefix berbeda-beda agar alamat tidak terbuang. Kebutuhan pada blok \`192.168.50.0/24\`:

| Segmen | Kebutuhan host | Prefix yang dipilih |
|---|---|---|
| LAN A | 100 | /25 (126 host) |
| LAN B | 50 | /26 (62 host) |
| LAN C | 25 | /27 (30 host) |
| Link WAN R1-R2 | 2 | /30 (2 host) |

Aturan VLSM: **urutkan dari kebutuhan terbesar ke terkecil**, lalu alokasikan berurutan tanpa tumpang tindih.

| Segmen | Network | Host usable | Broadcast |
|---|---|---|---|
| LAN A | 192.168.50.0/25 | .1 - .126 | .127 |
| LAN B | 192.168.50.128/26 | .129 - .190 | .191 |
| LAN C | 192.168.50.192/27 | .193 - .222 | .223 |
| WAN | 192.168.50.224/30 | .225 - .226 | .227 |

Sisa ruang \`192.168.50.228\` ke atas masih bebas untuk pengembangan.

> [!NOTE]
> Link point-to-point antar router cukup memakai \`/30\` (2 host). Memakai \`/24\` untuk link WAN adalah pemborosan alamat.

## Perintah dan Konfigurasi

Perhitungan dapat diverifikasi di Linux dengan alat bantu (opsional):

\`\`\`bash
apt install -y ipcalc
ipcalc 192.168.10.77/26
\`\`\`

Penerapan alamat hasil VLSM pada interface router Cisco:

\`\`\`text
interface GigabitEthernet0/0
 description LAN-A
 ip address 192.168.50.1 255.255.255.128
 no shutdown
interface GigabitEthernet0/1
 description LAN-B
 ip address 192.168.50.129 255.255.255.192
 no shutdown
interface Serial0/0/0
 description WAN-ke-R2
 ip address 192.168.50.225 255.255.255.252
 no shutdown
\`\`\`

Penerapan pada Debian (\`/etc/network/interfaces\`):

\`\`\`text
auto ens33
iface ens33 inet static
    address 192.168.50.130/26
    gateway 192.168.50.129
\`\`\`

## Output yang Diharapkan

\`\`\`text
$ ipcalc 192.168.10.77/26
Address:   192.168.10.77
Netmask:   255.255.255.192 = 26
Network:   192.168.10.64/26
HostMin:   192.168.10.65
HostMax:   192.168.10.126
Broadcast: 192.168.10.127
Hosts/Net: 62
\`\`\`

\`\`\`text
R1#show ip interface brief
Interface              IP-Address      OK? Method Status                Protocol
GigabitEthernet0/0     192.168.50.1    YES manual up                    up
GigabitEthernet0/1     192.168.50.129  YES manual up                    up
\`\`\`

> [!TIP]
> Saat ujian, buat tabel alokasi di kertas lebih dulu (network, host usable, broadcast, gateway). Kesalahan hitung di awal akan merambat ke seluruh konfigurasi.

## Kesalahan Umum

- **Lupa mengurangi 2 host:** Subnet /26 hanya 62 host, bukan 64.
- **Mengalokasikan dari yang terkecil lebih dulu pada VLSM:** Menyebabkan blok besar tidak muat atau subnet tumpang tindih.
- **Memberi alamat network atau broadcast ke host:** Contoh \`192.168.50.127/25\` adalah broadcast, tidak dapat dipakai.
- **Salah mask antar perangkat:** Host \`/26\` dan gateway \`/24\` pada segmen yang sama menyebabkan routing tidak konsisten.
- **Memakai gateway di luar subnet:** Gateway harus berada dalam rentang host subnet yang sama.

## Troubleshooting

Jika dua perangkat yang seharusnya satu subnet tidak bisa saling ping:

1. Hitung ulang network address kedua IP dengan mask masing-masing. Keduanya harus sama.
2. Pastikan mask kedua perangkat identik.
3. Pastikan IP tidak sama dengan network atau broadcast address.
4. Cek \`ip -br address\` atau \`show ip interface brief\` untuk memastikan IP yang terpasang sesuai rencana.
5. Cek tabel ARP: \`ip neigh\` atau \`show arp\`.

## Latihan Praktik

1. Bagi \`172.16.0.0/24\` menjadi 8 subnet. Tuliskan prefix, jumlah host, serta network dan broadcast tiap subnet.
2. Tentukan network, broadcast, dan rentang host untuk \`10.10.10.200/28\` dan \`192.168.1.150/27\`.
3. Rancang VLSM dari \`192.168.100.0/24\` dengan kebutuhan: 60, 28, 12, dan dua link WAN (masing-masing 2 host).
4. Terapkan hasil nomor 3 pada router Cisco dan satu server Debian, lalu uji dengan ping.

## Checklist Pengetahuan

- [ ] Saya hafal tabel prefix /24 sampai /30 beserta block size dan jumlah host
- [ ] Saya dapat menentukan network, broadcast, dan rentang host dari IP/prefix
- [ ] Saya dapat membagi satu blok menjadi subnet sama besar
- [ ] Saya dapat merancang VLSM dengan mengurutkan kebutuhan dari terbesar
`,"../content/network/ipv6-dasar-dan-static-route.md":`---
title: Pengenalan IPv6 dan Static Routing IPv6
month: 2027-02
order: 4
difficulty: Menengah
duration: 50 menit
prerequisites: Pengalamatan IPv4, static routing IPv4, dasar Cisco IOS CLI
summary: Memahami format dan jenis alamat IPv6, mengonfigurasi alamat global unicast dan link-local pada router Cisco dan Debian, mengaktifkan ipv6 unicast-routing, serta membuat static route IPv6.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menulis dan menyingkat alamat IPv6 dengan aturan yang benar.
- Membedakan alamat global unicast, link-local, unique local, dan multicast.
- Mengonfigurasi IPv6 pada interface router Cisco dan server Debian.
- Membuat static route dan default route IPv6, lalu memverifikasinya.

## Prasyarat

- Materi Static Route dan Default Route (IPv4).
- Topologi dua atau tiga router dengan satu server Debian.

## Penjelasan Konsep

Alamat **IPv6** berukuran **128 bit**, ditulis dalam 8 kelompok heksadesimal 16 bit dipisah titik dua. Prefix ditulis seperti IPv4 (misalnya \`/64\`).

Aturan penyingkatan:

1. Nol di depan setiap kelompok boleh dihilangkan (\`0db8\` menjadi \`db8\`).
2. Satu urutan kelompok nol berturut-turut boleh diganti \`::\` (**hanya sekali** per alamat).

| Bentuk penuh | Bentuk singkat |
|---|---|
| \`2001:0db8:0000:0000:0000:0000:0000:0001\` | \`2001:db8::1\` |
| \`2001:0db8:0010:0000:0000:0000:0000:0001\` | \`2001:db8:10::1\` |
| \`fe80:0000:0000:0000:0202:b3ff:fe1e:8329\` | \`fe80::202:b3ff:fe1e:8329\` |

| Jenis | Prefix | Keterangan |
|---|---|---|
| Global unicast | \`2000::/3\` | Dapat dirutekan di internet |
| Link-local | \`fe80::/10\` | Hanya pada satu link, dibuat otomatis, dipakai next-hop |
| Unique local | \`fc00::/7\` (praktiknya \`fd00::/8\`) | Setara alamat privat IPv4 |
| Multicast | \`ff00::/8\` | Pengganti broadcast (\`ff02::1\` semua node, \`ff02::2\` semua router) |
| Loopback | \`::1/128\` | Setara \`127.0.0.1\` |

Pada IPv6 **tidak ada broadcast** dan **tidak ada ARP**; fungsi serupa dijalankan oleh **NDP** (*Neighbor Discovery Protocol*) lewat ICMPv6. Subnet LAN standar memakai \`/64\`.

Cara client mendapat alamat: **SLAAC** (otomatis dari Router Advertisement), **DHCPv6**, atau statis. Pada lomba, alamat statis paling sering diminta.

> [!NOTE]
> Router Cisco tidak merutekan IPv6 sebelum perintah \`ipv6 unicast-routing\` diaktifkan, walaupun interface sudah memiliki alamat IPv6.

## Contoh Praktis

Tiga router \`R1 - R2 - R3\` memakai rencana berikut:

\`\`\`topology
title: Topologi Static Routing IPv6 (/64)
subtitle: Tiga router terhubung berurutan menggunakan alamat Global Unicast IPv6
node r1 [router] "R1" ip: IPv6 Routing On @ 0,0
node r2 [router] "R2" ip: IPv6 Routing On @ 1,0
node r3 [router] "R3" ip: IPv6 Routing On @ 2,0
node pc1 [pc] "Host LAN R1" ip: Prefix /64 @ 0,1
node pc3 [pc] "Host LAN R3" ip: Prefix /64 @ 2,1
link r1 -- r2 "P2P IPv6 /64"
link r2 -- r3 "P2P IPv6 /64"
link r1 -- pc1 "LAN R1"
link r3 -- pc3 "LAN R3"
note: Wajib mengaktifkan ipv6 unicast-routing di setiap router sebelum rute statis IPv6 dapat meneruskan paket.
\`\`\`

| Segmen | Prefix | Alamat |
|---|---|---|
| LAN-A | \`2001:db8:10:a::/64\` | R1 \`::1\`, server \`::10\` |
| Link R1-R2 | \`2001:db8:10:12::/64\` | R1 \`::1\`, R2 \`::2\` |
| Link R2-R3 | \`2001:db8:10:23::/64\` | R2 \`::1\`, R3 \`::2\` |
| LAN-B | \`2001:db8:10:b::/64\` | R3 \`::1\` |

Tujuan: server di LAN-A dapat \`ping\` ke alamat \`R3\` di LAN-B.

## Perintah dan Konfigurasi

### 1. Alamat IPv6 pada router

Pada \`R1\`:

\`\`\`text
configure terminal
ipv6 unicast-routing
interface GigabitEthernet0/0
 description LAN-A
 ipv6 address 2001:db8:10:a::1/64
 no shutdown
interface GigabitEthernet0/1
 description KE-R2
 ipv6 address 2001:db8:10:12::1/64
 no shutdown
 end
\`\`\`

Pada \`R2\`:

\`\`\`text
configure terminal
ipv6 unicast-routing
interface GigabitEthernet0/0
 ipv6 address 2001:db8:10:12::2/64
 no shutdown
interface GigabitEthernet0/1
 ipv6 address 2001:db8:10:23::1/64
 no shutdown
 end
\`\`\`

Pada \`R3\`:

\`\`\`text
configure terminal
ipv6 unicast-routing
interface GigabitEthernet0/0
 ipv6 address 2001:db8:10:23::2/64
 no shutdown
interface GigabitEthernet0/1
 ipv6 address 2001:db8:10:b::1/64
 no shutdown
 end
\`\`\`

Untuk menetapkan link-local manual agar mudah dibaca:

\`\`\`text
interface GigabitEthernet0/1
 ipv6 address fe80::1 link-local
\`\`\`

### 2. Static route IPv6

Pada \`R1\`:

\`\`\`text
configure terminal
ipv6 route 2001:db8:10:b::/64 2001:db8:10:12::2
ipv6 route 2001:db8:10:23::/64 2001:db8:10:12::2
end
\`\`\`

Pada \`R2\`:

\`\`\`text
configure terminal
ipv6 route 2001:db8:10:a::/64 2001:db8:10:12::1
ipv6 route 2001:db8:10:b::/64 2001:db8:10:23::2
end
\`\`\`

Pada \`R3\`:

\`\`\`text
configure terminal
ipv6 route 2001:db8:10:a::/64 2001:db8:10:23::1
ipv6 route 2001:db8:10:12::/64 2001:db8:10:23::1
end
\`\`\`

Default route IPv6 (misalnya \`R3\` menuju \`R2\`):

\`\`\`text
configure terminal
ipv6 route ::/0 2001:db8:10:23::1
end
\`\`\`

> [!TIP]
> Bila next-hop berupa alamat link-local, wajib sertakan interface keluar: \`ipv6 route 2001:db8:10:b::/64 GigabitEthernet0/1 fe80::2\`.

### 3. Alamat IPv6 pada Debian

Edit \`/etc/network/interfaces\`, tambahkan stanza IPv6 pada interface yang sama dengan IPv4:

\`\`\`text
iface ens33 inet6 static
    address 2001:db8:10:a::10/64
    gateway 2001:db8:10:a::1
\`\`\`

Terapkan dari konsol VM, lalu verifikasi:

\`\`\`bash
systemctl restart networking
ip -6 address show ens33
ip -6 route
ping -6 -c 3 2001:db8:10:a::1
ping -6 -c 3 2001:db8:10:b::1
\`\`\`

Percobaan sementara tanpa mengubah file:

\`\`\`bash
ip -6 address add 2001:db8:10:a::10/64 dev ens33
ip -6 route add default via 2001:db8:10:a::1
\`\`\`

### 4. Menyimpan dan verifikasi

\`\`\`text
copy running-config startup-config
show ipv6 interface brief
show ipv6 route
show ipv6 route static
show ipv6 neighbors
ping 2001:db8:10:b::1
traceroute 2001:db8:10:b::1
\`\`\`

## Output yang Diharapkan

\`\`\`text
R1#show ipv6 interface brief
GigabitEthernet0/0     [up/up]
    FE80::C801:1FF:FE2C:8
    2001:DB8:10:A::1
GigabitEthernet0/1     [up/up]
    FE80::C801:1FF:FE2C:1C
    2001:DB8:10:12::1
\`\`\`

\`\`\`text
R1#show ipv6 route static
S   2001:DB8:10:B::/64 [1/0]
     via 2001:DB8:10:12::2
S   2001:DB8:10:23::/64 [1/0]
     via 2001:DB8:10:12::2
\`\`\`

\`\`\`text
$ ping -6 -c 3 2001:db8:10:b::1
3 packets transmitted, 3 received, 0% packet loss
\`\`\`

Setiap interface memiliki dua alamat: satu **link-local** (\`FE80::\`) dan satu **global**.

## Kesalahan Umum

- **Lupa \`ipv6 unicast-routing\`:** Router tidak merutekan IPv6; ping antar LAN gagal.
- **Memakai \`::\` dua kali dalam satu alamat:** Alamat tidak valid.
- **Salah panjang prefix:** LAN selain \`/64\` merusak SLAAC dan NDP.
- **Rute berhenti di satu arah:** Sama seperti IPv4, router tujuan harus punya rute kembali.
- **Next-hop link-local tanpa interface keluar:** Perintah ditolak.
- **Menulis \`ping\` tanpa \`-6\` di Linux untuk nama atau alamat IPv6:** Perintah salah atau memakai IPv4.
- **Lupa menambahkan gateway IPv6 pada server:** Server hanya dapat berkomunikasi di segmennya.
- **Firewall menutup ICMPv6:** NDP gagal sehingga komunikasi putus.

## Troubleshooting

Jika ping IPv6 gagal:

1. \`show ipv6 interface brief\` untuk memeriksa interface \`up/up\` dan alamat benar.
2. Ping gateway terdekat, lalu next-hop, lalu tujuan.
3. \`show ipv6 route\` pada setiap router di jalur, pastikan ada rute dua arah.
4. \`show ipv6 neighbors\` (Cisco) atau \`ip -6 neigh\` (Linux) untuk memeriksa NDP.
5. Pastikan \`ipv6 unicast-routing\` aktif di semua router.
6. Di Linux, \`ip -6 route\` untuk memeriksa default gateway dan \`sysctl net.ipv6.conf.all.disable_ipv6\` bernilai \`0\`.

## Latihan Praktik

1. Singkatkan dan perluas lima alamat IPv6 yang diberikan, lalu jelaskan jenis tiap alamat.
2. Konfigurasikan IPv6 pada topologi tiga router dengan prefix \`2001:db8:10::/48\` dan buktikan ping antar LAN.
3. Tambahkan server Debian dengan alamat IPv6 statis dan buktikan server dapat dijangkau dari LAN-B.
4. Ganti seluruh static route pada \`R3\` dengan satu default route IPv6 dan buktikan konektivitas tetap berjalan.

## Checklist Pengetahuan

- [ ] Saya dapat menyingkat dan memperluas alamat IPv6 dengan benar
- [ ] Saya dapat membedakan global unicast, link-local, unique local, dan multicast
- [ ] Saya dapat mengonfigurasi IPv6 pada router Cisco dan server Debian
- [ ] Saya dapat membuat static route IPv6 dan memverifikasinya
`,"../content/network/konfigurasi-dasar-seluruh-perangkat.md":`---
title: Konfigurasi Dasar Seluruh Perangkat (Hostname, Domain Name, Enable Secret, dan User Terenkripsi)
month: 2026-12
order: 5
difficulty: Pemula
duration: 35 menit
prerequisites: Dasar Cisco IOS CLI dan akses SSH
summary: Menyeragamkan konfigurasi dasar pada semua router dan switch sesuai soal lomba: hostname, domain name, enable secret, user admin privilege 15 dengan password terenkripsi (hash), service password-encryption, serta verifikasi bahwa tidak ada password teks biasa di konfigurasi.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Mengatur hostname dan domain name pada seluruh perangkat jaringan sesuai topologi.
- Membedakan \`enable password\`, \`enable secret\`, \`username ... password\`, dan \`username ... secret\`.
- Membuat user \`admin\` dengan privilege maksimum dan password yang hanya tersimpan sebagai hash.
- Memverifikasi tidak ada password teks biasa pada \`running-config\`.
- Mengerjakan konfigurasi dasar pada banyak perangkat secara cepat dan konsisten.

## Prasyarat

- Materi Dasar Cisco IOS: Mode CLI, Hostname, Banner, Password.
- Materi Dasar IP, Subnetting, dan SSH pada Cisco.

## Penjelasan Konsep

Pada soal lomba, konfigurasi dasar hampir selalu muncul sebagai bagian pertama dan berlaku untuk **semua** perangkat. Kehilangan poin di sini mudah terjadi karena satu perangkat terlewat.

| Perintah | Hasil di running-config | Keamanan |
|---|---|---|
| \`enable password X\` | Teks biasa (kecuali ada \`service password-encryption\`) | Lemah (type 7 mudah dibalik) |
| \`enable secret X\` | Hash (type 5 atau type 9) | Kuat, dipakai bila soal meminta hash |
| \`username U password X\` | Teks biasa atau type 7 | Lemah |
| \`username U secret X\` | Hash | Kuat |
| \`service password-encryption\` | Mengaburkan password type 0 menjadi type 7 | Hanya penyamaran ringan |

Bila \`enable password\` dan \`enable secret\` sama-sama ada, yang dipakai adalah \`enable secret\`.

Privilege level \`15\` adalah hak maksimum. User dengan privilege 15 langsung masuk ke mode privileged EXEC setelah login.

**Domain name** (\`ip domain-name\`) wajib ada sebelum kunci RSA untuk SSH dibuat, dan soal sering meminta nama domain yang sama di semua perangkat.

> [!NOTE]
> Pada Cisco ASA, perintah \`enable secret\` tidak ada. Gunakan \`enable password\`, yang pada ASA otomatis tersimpan terenkripsi.

## Contoh Praktis

Semua router dan switch pada topologi harus memiliki hostname sesuai gambar, domain name \`lksn2022.id\`, \`enable secret Skills39\`, dan user \`admin\` privilege 15 dengan password \`Skills39\` yang hanya tersimpan sebagai hash.

\`\`\`topology
title: Konfigurasi Dasar pada Seluruh Perangkat
subtitle: Hostname, domain name, enable secret, dan user admin diseragamkan
node isp [router] "ISP" ip: lksn2022.id @ 1,0
node r1 [router] "R1" ip: lksn2022.id @ 0,1
node r2 [router] "R2" ip: lksn2022.id @ 1,1
node r3 [router] "R3" ip: lksn2022.id @ 2,1
node sw1 [switch] "SW1" ip: lksn2022.id @ 1,2
node sw2 [switch] "SW2" ip: lksn2022.id @ 2,2
link isp -- r1 "WAN"
link isp -- r2 "WAN"
link isp -- r3 "WAN"
link r2 -- sw1 "LAN"
link r3 -- sw2 "LAN"
note: Ulangi konfigurasi yang sama pada setiap perangkat dengan hostname masing-masing.
\`\`\`

| Elemen | Nilai |
|---|---|
| Domain name | \`lksn2022.id\` |
| Enable secret | \`Skills39\` |
| User | \`admin\` |
| Password user | \`Skills39\` (hash) |
| Privilege | 15 |

## Perintah dan Konfigurasi

### 1. Konfigurasi dasar (ulangi di setiap perangkat)

\`\`\`text
enable
configure terminal
hostname R1
ip domain-name lksn2022.id
enable secret Skills39
username admin privilege 15 secret Skills39
service password-encryption
no ip domain-lookup
end
copy running-config startup-config
\`\`\`

Ganti \`R1\` dengan hostname yang tertera pada topologi untuk tiap perangkat.

> [!TIP]
> Siapkan satu blok teks dengan baris yang sama, ubah hanya baris \`hostname\`, lalu tempel ke setiap perangkat. Cara ini menghemat waktu dan mencegah satu perangkat terlewat.

### 2. Opsi hash yang lebih kuat (opsional)

\`\`\`text
configure terminal
username admin privilege 15 algorithm-type scrypt secret Skills39
end
\`\`\`

Pada Packet Tracer, opsi \`algorithm-type\` mungkin tidak tersedia. Bila ditolak, \`secret\` biasa sudah menghasilkan hash type 5.

### 3. Verifikasi

\`\`\`text
show running-config | include hostname|domain|enable|username
show running-config | include password
show version | include uptime
\`\`\`

Baris \`enable secret\` dan \`username admin\` harus menampilkan angka \`5\` (atau \`9\`) lalu string hash, bukan \`Skills39\`.

### 4. Uji login

\`\`\`text
ssh -l admin 10.0.12.1
\`\`\`

Pengguna langsung berada pada prompt \`R1#\` karena privilege 15.

## Output yang Diharapkan

\`\`\`text
R1#show running-config | include hostname|domain|enable|username
hostname R1
ip domain-name lksn2022.id
enable secret 5 $1$mERr$hx5rVt7rPNoS4wqbXKX7m0
username admin privilege 15 secret 5 $1$HkWc$zGlNEcAcqZVhVNYdK0hOG.
\`\`\`

Tidak ada baris yang menampilkan password dalam bentuk teks biasa.

## Kesalahan Umum

- **Memakai \`password\` alih-alih \`secret\`:** Password tidak berupa hash sehingga melanggar syarat soal.
- **Ada perangkat yang terlewat:** Switch sering terlupa karena tidak tampak sebagai router.
- **Hostname tidak sama persis dengan topologi:** Huruf besar-kecil dan tanda hubung ikut dinilai.
- **Domain name salah ketik:** Berpengaruh pada pembuatan kunci SSH dan penilaian.
- **Lupa \`privilege 15\`:** User masuk pada mode user EXEC.
- **Mengira \`service password-encryption\` setara hash:** Type 7 dapat dibalik dengan mudah.
- **Lupa menyimpan konfigurasi:** Seluruh konfigurasi hilang saat \`reload\`.

## Troubleshooting

Jika login atau pengecekan tidak sesuai:

1. \`show running-config | include username\` untuk memastikan tipe hash dan privilege.
2. \`show running-config | include enable\` untuk memastikan memakai \`secret\`.
3. \`show running-config | include domain\` untuk memastikan domain name sama di semua perangkat.
4. Bandingkan hostname di setiap perangkat dengan gambar topologi.
5. Bila login ditolak, masuk lewat konsol dan buat ulang user dengan \`username ... secret\`.

## Latihan Praktik

1. Konfigurasikan hostname, domain name, \`enable secret\`, dan user \`admin\` privilege 15 pada tiga router dan tiga switch.
2. Buktikan melalui \`show running-config\` bahwa tidak ada password teks biasa.
3. Login dengan SSH sebagai \`admin\` dan buktikan langsung masuk ke mode privileged EXEC.
4. Ubah \`enable secret\` pada satu perangkat dan buktikan hash berubah.
5. Ukur waktu yang dibutuhkan untuk menyeragamkan enam perangkat dan cari cara mempercepatnya.

## Checklist Pengetahuan

- [ ] Saya dapat membedakan \`password\` dan \`secret\` serta hasilnya di running-config
- [ ] Saya dapat membuat user privilege 15 dengan password ter-hash
- [ ] Saya dapat menyeragamkan hostname dan domain name di banyak perangkat
- [ ] Saya dapat memverifikasi tidak ada password teks biasa
`,"../content/network/link-wan-serial-dan-loopback.md":`---
title: Link WAN Serial Point-to-Point dan Interface Loopback
month: 2027-02
order: 5
difficulty: Menengah
duration: 45 menit
prerequisites: Pengalamatan IPv4 dan subnetting /30, dasar Cisco IOS, static route, dan OSPF single-area
summary: Mengonfigurasi link serial antar router (DCE/DTE, clock rate, enkapsulasi HDLC dan PPP, alamat /30), membuat interface loopback sebagai alamat uji dan router ID, serta memverifikasi dan memperbaiki masalah link serial.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan perbedaan sisi DCE dan DTE pada link serial dan fungsi \`clock rate\`.
- Mengonfigurasi alamat IP \`/30\` pada interface serial dan memilih enkapsulasi HDLC atau PPP.
- Membuat interface loopback untuk alamat uji, router ID, dan simulasi jaringan.
- Memverifikasi status link serial dan memperbaiki penyebab \`down\` atau \`up/down\`.

## Prasyarat

- Materi IPv4, Subnetting, dan VLSM (subnet \`/30\` untuk link antar router).
- Materi Static dan Default Route serta OSPF Single-Area.

## Penjelasan Konsep

Link **serial** menghubungkan dua router pada koneksi WAN point-to-point. Pada simulator, kabel serial memiliki dua ujung dengan peran berbeda:

| Sisi | Peran | Kewajiban konfigurasi |
|---|---|---|
| DCE | Penyedia sinyal clock | Wajib \`clock rate\` |
| DTE | Mengikuti clock dari DCE | Tidak perlu \`clock rate\` |

Sisi DCE dapat dikenali dengan \`show controllers serial 0/0/0\`, yang menampilkan \`DCE cable\` atau \`DTE cable\`. Pada simulator, ikon jam kecil pada kabel menandai ujung DCE.

Enkapsulasi serial:

| Enkapsulasi | Keterangan |
|---|---|
| HDLC | Bawaan Cisco, hanya antar perangkat Cisco |
| PPP | Standar terbuka, mendukung autentikasi PAP dan CHAP |

Kedua ujung link harus memakai enkapsulasi yang sama. Jika berbeda, interface berstatus \`up/down\`.

Link antar router hanya membutuhkan dua alamat host, sehingga memakai subnet \`/30\` (mask \`255.255.255.252\`).

**Interface loopback** adalah interface virtual yang selalu \`up/up\` selama router hidup. Kegunaannya:

- Alamat uji yang tidak ikut mati bila satu link fisik putus.
- Sumber router ID OSPF (loopback tertinggi dipilih jika \`router-id\` tidak diatur).
- Mensimulasikan jaringan lain, misalnya alamat internet \`8.8.8.8/32\` pada router ISP.

> [!NOTE]
> Loopback memakai mask \`/32\` agar hanya mewakili satu alamat host.

## Contoh Praktis

Tiga router terhubung dengan dua link serial. Setiap router memiliki satu loopback.

\`\`\`topology
title: Topologi Link Serial dan Loopback
subtitle: R1 sisi DCE ke R2, R2 sisi DCE ke R3
node r1 [router] "R1" ip: Lo0 1.1.1.1/32 @ 0,0
node r2 [router] "R2" ip: Lo0 2.2.2.2/32 @ 1,0
node r3 [router] "R3" ip: Lo0 3.3.3.3/32 @ 2,0
link r1 -- r2 "Se0/0/0 â†” Se0/0/1 Â· 10.0.12.0/30"
link r2 -- r3 "Se0/0/0 â†” Se0/0/1 Â· 10.0.23.0/30"
note: Sisi DCE pada setiap link wajib diberi clock rate.
\`\`\`

| Link | Router | Interface | Alamat | Peran |
|---|---|---|---|---|
| R1-R2 | \`R1\` | \`Se0/0/0\` | \`10.0.12.1/30\` | DCE |
| R1-R2 | \`R2\` | \`Se0/0/1\` | \`10.0.12.2/30\` | DTE |
| R2-R3 | \`R2\` | \`Se0/0/0\` | \`10.0.23.1/30\` | DCE |
| R2-R3 | \`R3\` | \`Se0/0/1\` | \`10.0.23.2/30\` | DTE |

## Perintah dan Konfigurasi

### 1. Memeriksa sisi DCE

\`\`\`text
show controllers serial 0/0/0
\`\`\`

### 2. Konfigurasi serial pada \`R1\` (DCE)

\`\`\`text
configure terminal
interface Serial0/0/0
 description Link ke R2
 ip address 10.0.12.1 255.255.255.252
 clock rate 128000
 no shutdown
 end
\`\`\`

### 3. Konfigurasi serial pada \`R2\`

Sisi DTE ke \`R1\`:

\`\`\`text
configure terminal
interface Serial0/0/1
 description Link ke R1
 ip address 10.0.12.2 255.255.255.252
 no shutdown
 exit
interface Serial0/0/0
 description Link ke R3
 ip address 10.0.23.1 255.255.255.252
 clock rate 128000
 no shutdown
 end
\`\`\`

### 4. Konfigurasi serial pada \`R3\` (DTE)

\`\`\`text
configure terminal
interface Serial0/0/1
 description Link ke R2
 ip address 10.0.23.2 255.255.255.252
 no shutdown
 end
\`\`\`

### 5. Mengubah enkapsulasi menjadi PPP (opsional)

Lakukan di **kedua** ujung link:

\`\`\`text
configure terminal
interface Serial0/0/0
 encapsulation ppp
 end
\`\`\`

### 6. Membuat interface loopback

\`\`\`text
configure terminal
interface Loopback0
 description Alamat uji dan router ID
 ip address 1.1.1.1 255.255.255.255
 end
\`\`\`

Ulangi pada \`R2\` (\`2.2.2.2\`) dan \`R3\` (\`3.3.3.3\`). Bila memakai OSPF, umumkan loopback agar dapat diping dari router lain:

\`\`\`text
configure terminal
router ospf 5
 network 1.1.1.1 0.0.0.0 area 0
 end
\`\`\`

### 7. Verifikasi

\`\`\`text
show ip interface brief
show interfaces Serial0/0/0
show controllers serial 0/0/0
show running-config interface Serial0/0/0
ping 10.0.12.2
ping 3.3.3.3 source 1.1.1.1
\`\`\`

> [!TIP]
> \`ping <tujuan> source <loopback>\` menguji bahwa rute balik ke loopback sudah ada, bukan hanya rute menuju tujuan.

## Output yang Diharapkan

\`\`\`text
R1#show ip interface brief
Interface              IP-Address      OK? Method Status                Protocol
Serial0/0/0            10.0.12.1       YES manual up                    up
Loopback0              1.1.1.1         YES manual up                    up
\`\`\`

\`\`\`text
R1#show interfaces Serial0/0/0
Serial0/0/0 is up, line protocol is up
  Hardware is HD64570
  Internet address is 10.0.12.1/30
  Encapsulation HDLC, loopback not set
\`\`\`

\`\`\`text
R1#show controllers serial 0/0/0
Interface Serial0/0/0
Hardware is PowerQUICC MPC860
DCE V.35, clock rate 128000
\`\`\`

## Kesalahan Umum

- **Lupa \`clock rate\` di sisi DCE:** Interface \`up/down\` atau \`down/down\`.
- **\`clock rate\` dipasang di sisi DTE:** Perintah ditolak atau tidak berpengaruh.
- **Enkapsulasi berbeda di kedua ujung:** Status \`up/down\`.
- **Lupa \`no shutdown\`:** Interface tetap \`administratively down\`.
- **Alamat kedua ujung tidak satu subnet \`/30\`:** Ping antar ujung link gagal.
- **Loopback memakai mask bukan \`/32\`:** Router mengumumkan jaringan yang lebih besar dari yang dimaksud.
- **Loopback tidak diumumkan di routing:** Router lain tidak dapat menjangkau alamat tersebut.
- **Salah menukar nomor interface serial pada dua ujung:** Konfigurasi terpasang pada interface yang tidak terhubung.

## Troubleshooting

Jika link serial tidak naik:

1. \`show ip interface brief\`: periksa apakah status \`administratively down\`, \`down/down\`, atau \`up/down\`.
2. \`down/down\`: periksa kabel dan nomor interface pada topologi.
3. \`up/down\`: bandingkan enkapsulasi dengan \`show interfaces\` di kedua router, lalu periksa \`clock rate\` di sisi DCE.
4. \`show controllers serial\` untuk memastikan sisi DCE benar-benar memiliki \`clock rate\`.
5. \`ping\` alamat ujung seberang untuk memastikan satu subnet \`/30\`.
6. Jika link naik tetapi rute tidak ada, periksa \`show ip route\` dan pernyataan \`network\` pada routing.

## Latihan Praktik

1. Hubungkan tiga router dengan dua link serial \`/30\`, atur \`clock rate\` di sisi DCE, dan buktikan status \`up/up\`.
2. Ubah enkapsulasi satu ujung menjadi PPP, amati status \`up/down\`, lalu samakan kedua ujung.
3. Buat loopback pada setiap router, umumkan lewat OSPF process ID \`5\`, dan buktikan ping antar loopback.
4. Hapus \`clock rate\` di sisi DCE, amati perubahan status, lalu pulihkan.
5. Gunakan \`ping ... source Loopback0\` untuk membuktikan rute balik ke loopback.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan perbedaan sisi DCE dan DTE
- [ ] Saya dapat mengonfigurasi serial dengan \`clock rate\` dan alamat \`/30\`
- [ ] Saya dapat mengubah dan menyamakan enkapsulasi HDLC atau PPP
- [ ] Saya dapat membuat loopback dan mengumumkannya di routing
- [ ] Saya dapat memperbaiki link serial yang \`down\` atau \`up/down\`
`,"../content/network/model-osi-tcpip-dan-media.md":`---
title: Model OSI, TCP/IP, dan Media Jaringan
month: 2026-12
order: 1
difficulty: Pemula
duration: 40 menit
prerequisites: Tidak ada, ini materi pembuka jalur Network
summary: Memahami 7 lapisan OSI, 4 lapisan TCP/IP, proses enkapsulasi, protokol dan port penting, jenis kabel UTP, serta alat bantu diagnosis dasar.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menyebutkan 7 lapisan OSI beserta fungsi, PDU, dan perangkat yang bekerja di tiap lapisan.
- Memetakan model OSI ke model TCP/IP dan menjelaskan proses enkapsulasi.
- Mengenali protokol dan nomor port yang sering muncul pada soal ITNSA.
- Memilih jenis kabel dan media yang tepat, serta menggunakan perintah diagnosis dasar.

## Prasyarat

- Tidak ada prasyarat khusus.
- Disarankan sudah menyiapkan lab (Packet Tracer/GNS3/EVE-NG) agar bisa mencoba perintah.

## Penjelasan Konsep

**Model OSI** membagi proses komunikasi data menjadi 7 lapisan agar masalah mudah dilokalisasi. Saat troubleshooting, Anda bergerak dari lapisan bawah ke atas: kabel dan link dulu, baru IP, lalu layanan.

| No | Lapisan | PDU | Fungsi singkat | Contoh |
|---|---|---|---|---|
| 7 | Application | Data | Antarmuka layanan ke pengguna | HTTP, DNS, SSH, DHCP |
| 6 | Presentation | Data | Format, enkripsi, kompresi | TLS, JPEG |
| 5 | Session | Data | Membuka dan menutup sesi | NetBIOS, RPC |
| 4 | Transport | Segment / Datagram | Pengiriman andal atau cepat antar proses | TCP, UDP |
| 3 | Network | Packet | Pengalamatan logis dan routing | IP, ICMP, router |
| 2 | Data Link | Frame | Pengalamatan fisik (MAC), switching | Ethernet, switch |
| 1 | Physical | Bit | Sinyal dan media | Kabel, konektor, hub |

**Model TCP/IP** lebih ringkas dan dipakai di praktik:

| TCP/IP | Setara OSI |
|---|---|
| Application | 5-7 |
| Transport | 4 |
| Internet | 3 |
| Network Access | 1-2 |

**Enkapsulasi**: data dari aplikasi dibungkus header demi header saat turun ke bawah (Data â†’ Segment â†’ Packet â†’ Frame â†’ Bit). Penerima melakukan **dekapsulasi** dari bawah ke atas.

**TCP vs UDP**

| Aspek | TCP | UDP |
|---|---|---|
| Koneksi | Connection-oriented (three-way handshake) | Connectionless |
| Keandalan | Ada ACK dan retransmisi | Tanpa jaminan |
| Kecepatan | Lebih lambat | Lebih cepat |
| Contoh | HTTP, HTTPS, SSH | DNS (query), DHCP, TFTP |

### Port dan protokol penting

| Layanan | Protokol | Port |
|---|---|---|
| SSH | TCP | 22 |
| Telnet | TCP | 23 |
| SMTP | TCP | 25 |
| DNS | UDP/TCP | 53 |
| DHCP | UDP | 67 (server), 68 (client) |
| TFTP | UDP | 69 |
| HTTP | TCP | 80 |
| NTP | UDP | 123 |
| SNMP | UDP | 161 |
| HTTPS | TCP | 443 |
| Syslog | UDP | 514 |

### Media jaringan

| Media | Kecepatan umum | Jarak maksimum | Catatan |
|---|---|---|---|
| UTP Cat5e | 1 Gbps | 100 m | Paling umum di lab |
| UTP Cat6 | 1-10 Gbps | 100 m (1G), 55 m (10G) | Lebih tahan crosstalk |
| Fiber multimode | 1-10 Gbps | hingga ratusan meter | Antar gedung dekat |
| Fiber singlemode | 10 Gbps atau lebih | puluhan km | Jarak jauh |

**Susunan kabel UTP (T568B)**: putih-oranye, oranye, putih-hijau, biru, putih-biru, hijau, putih-coklat, coklat.

- **Straight-through**: T568B di kedua ujung. Dipakai untuk perangkat berbeda jenis (PC-switch, router-switch).
- **Crossover**: T568B di satu ujung, T568A di ujung lain. Dipakai untuk perangkat sejenis (switch-switch, PC-PC, router-router). Perangkat modern umumnya mendukung **Auto-MDIX** sehingga kabel straight biasanya cukup.
- **Rollover (console)**: untuk koneksi konsol ke router/switch Cisco.

## Contoh Praktis

Ketika PC mengakses \`http://192.168.10.10\`, prosesnya: aplikasi membuat permintaan HTTP (L7) â†’ TCP menambah port tujuan 80 (L4) â†’ IP menambah alamat sumber/tujuan (L3) â†’ Ethernet menambah MAC sumber/tujuan (L2) â†’ dikirim sebagai bit (L1). Jika tujuan berada di subnet lain, MAC tujuan adalah MAC **gateway**, bukan MAC server.

## Perintah dan Konfigurasi

### Diagnosis di Linux

\`\`\`bash
ip -br address
ip route
ping -c 4 192.168.10.1
traceroute 192.168.20.10
ss -tulpn
ip neigh
\`\`\`

### Diagnosis di Windows

\`\`\`text
ipconfig /all
ping 192.168.10.1
tracert 192.168.20.10
arp -a
netstat -an
\`\`\`

### Diagnosis di Cisco IOS

\`\`\`text
show ip interface brief
show interfaces GigabitEthernet0/0
show arp
show mac address-table
ping 192.168.10.10
traceroute 192.168.20.10
\`\`\`

| Gejala | Lapisan yang dicurigai | Pemeriksaan |
|---|---|---|
| Interface \`down/down\` | 1 | Kabel, port, \`no shutdown\` |
| \`up/up\` tetapi tidak ping | 2-3 | IP, mask, VLAN, gateway |
| Ping IP berhasil, nama gagal | 7 | DNS |
| Ping berhasil, layanan gagal | 4-7 | Port, firewall, service aktif |

## Output yang Diharapkan

\`\`\`text
$ ping -c 4 192.168.10.1
PING 192.168.10.1 (192.168.10.1) 56(84) bytes of data.
64 bytes from 192.168.10.1: icmp_seq=1 ttl=255 time=1.12 ms
...
4 packets transmitted, 4 received, 0% packet loss
\`\`\`

\`\`\`text
R1#show ip interface brief
Interface              IP-Address      OK? Method Status                Protocol
GigabitEthernet0/0     192.168.10.1    YES manual up                    up
\`\`\`

> [!TIP]
> Hafalkan urutan troubleshooting: **fisik â†’ link â†’ IP â†’ routing â†’ layanan**. Urutan ini mencegah Anda membuang waktu memeriksa konfigurasi layanan saat kabelnya belum terhubung.

## Kesalahan Umum

- **Mengira switch bekerja di Layer 3:** Switch biasa memakai MAC (L2); routing butuh router atau switch Layer 3.
- **Salah memilih kabel:** Memakai kabel yang tidak sesuai tanpa Auto-MDIX membuat link tidak naik.
- **Menganggap ping berhasil berarti layanan berjalan:** Ping hanya menguji ICMP.
- **Tertukar port TCP/UDP:** DNS memakai UDP dan TCP 53; SSH hanya TCP 22.
- **Mengabaikan status \`up/down\`:** Biasanya masalah di sisi lawan (shutdown, encapsulation, atau kabel).

## Troubleshooting

Jika dua perangkat tidak dapat berkomunikasi:

1. Cek status link dan lampu port (\`show ip interface brief\` atau \`ip link\`).
2. Cek IP, mask, dan gateway pada kedua sisi.
3. Ping gateway, lalu ping tujuan, lalu uji nama domain.
4. Cek tabel ARP/MAC untuk memastikan perangkat saling terlihat.
5. Uji port layanan dengan \`ss -tulpn\` pada server.

## Latihan Praktik

1. Tuliskan tabel enkapsulasi lengkap untuk permintaan SSH dari PC ke server (PDU dan header di tiap lapisan).
2. Tentukan jenis kabel (straight/crossover) untuk: PC-switch, switch-switch, router-PC, router-router.
3. Di Packet Tracer, hubungkan PC, switch, dan router, lalu buktikan setiap lapisan dengan perintah yang sesuai.
4. Sebutkan 3 gejala masalah di L1, L2, dan L3 beserta perintah pemeriksaannya.

## Checklist Pengetahuan

- [ ] Saya hafal 7 lapisan OSI beserta PDU-nya
- [ ] Saya dapat menjelaskan enkapsulasi dan dekapsulasi
- [ ] Saya hafal port layanan penting (22, 53, 67/68, 80, 443)
- [ ] Saya dapat memilih kabel yang tepat dan melakukan troubleshooting berlapis
`,"../content/network/nat-statis-dinamis-dan-pat.md":`---
title: NAT Statis, NAT Dinamis, dan PAT (NAT Overload)
month: 2027-03
order: 2
difficulty: Menengah
duration: 60 menit
prerequisites: Static/default route, ACL standard, dan dasar Cisco IOS CLI
summary: Menerjemahkan alamat privat ke alamat publik pada router Cisco dengan NAT statis, NAT dinamis (pool), dan PAT overload, termasuk port forwarding statis, verifikasi tabel translasi, dan troubleshooting.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan fungsi NAT dan istilah inside local, inside global, outside local, dan outside global.
- Membedakan NAT statis, NAT dinamis, dan PAT (overload).
- Mengonfigurasi ketiga jenis NAT pada router Cisco sesuai kebutuhan soal.
- Membuat port forwarding statis agar server internal dapat diakses dari luar.
- Memverifikasi tabel translasi dan memperbaiki kesalahan umum.

## Prasyarat

- Materi Static dan Default Route.
- Materi ACL Standard dan Extended (ACL dipakai untuk memilih alamat yang di-NAT).

## Penjelasan Konsep

Alamat IPv4 privat (\`10.0.0.0/8\`, \`172.16.0.0/12\`, \`192.168.0.0/16\`) tidak dapat dirutekan di internet. **NAT (Network Address Translation)** mengubah alamat privat menjadi alamat publik saat paket keluar dari jaringan internal, dan mengembalikannya saat balasan masuk.

Istilah alamat pada NAT Cisco:

| Istilah | Arti | Contoh |
|---|---|---|
| Inside local | Alamat host internal sebelum translasi | \`192.168.10.10\` |
| Inside global | Alamat host internal setelah translasi (terlihat dari luar) | \`203.0.113.10\` |
| Outside local | Alamat host eksternal sebagaimana terlihat dari dalam | \`198.51.100.10\` |
| Outside global | Alamat host eksternal sebenarnya | \`198.51.100.10\` |

Jenis NAT:

| Jenis | Pemetaan | Kegunaan |
|---|---|---|
| NAT statis | Satu alamat privat ke satu alamat publik, tetap | Server internal yang harus dapat diakses dari luar |
| NAT dinamis | Alamat privat ke alamat publik yang diambil dari pool | Jumlah alamat publik cukup banyak |
| PAT / overload | Banyak alamat privat ke satu alamat publik, dibedakan oleh nomor port | Kasus paling umum: seluruh jaringan memakai satu IP publik |

Router perlu mengetahui sisi mana yang **inside** dan mana yang **outside**:

- \`ip nat inside\` dipasang pada interface yang menghadap jaringan internal.
- \`ip nat outside\` dipasang pada interface yang menghadap ISP.

> [!WARNING]
> NAT hanya berjalan jika ada interface inside dan outside, serta router memiliki rute ke tujuan. Tanpa default route ke ISP, paket tidak akan pernah sampai ke proses NAT.

## Contoh Praktis

Router \`R1\` melanjutkan topologi materi ACL dan kini terhubung ke ISP:

\`\`\`topology
title: Skema NAT / PAT pada Router Tepi
subtitle: Pemisahan zona Inside (jaringan lokal) dan Outside (ISP/Internet)
zone "Inside (Privat)" 0,0 0,1
zone "Outside (Publik)" 2,0 2,0
node r1 [router] "R1-Edge (NAT)" ip: Inside ↔ Outside @ 1,0
node isp [cloud] "ISP / Internet" ip: IP Publik @ 2,0
node lan [switch] "SW-LAN" ip: ip nat inside @ 0,0
node srv [linux] "Server Internal" ip: NAT Statis @ 0,1
link lan -- r1 "ip nat inside"
link r1 -- isp "ip nat outside"
link lan -- srv "Server LAN"
note: PAT (NAT Overload) dipakai agar banyak client privat dapat berbagi satu IP publik ke arah ISP.
\`\`\`

| Segmen | Interface | Jaringan / IP | Peran NAT |
|---|---|---|---|
| GURU (VLAN 10) | \`Gi0/0.10\` | \`192.168.10.0/26\` | inside |
| SISWA (VLAN 20) | \`Gi0/0.20\` | \`192.168.10.64/26\` | inside |
| SERVER | \`Gi0/1\` | \`192.168.30.0/24\` | inside |
| ISP | \`Gi0/2\` | \`203.0.113.2/29\` (gateway ISP \`203.0.113.1\`) | outside |

Kebutuhan:

- \`srv1\` (\`192.168.30.10\`) selalu dikenal sebagai \`203.0.113.3\` dari luar (NAT statis).
- Seluruh segmen GURU dan SISWA keluar ke internet memakai IP interface \`Gi0/2\` (PAT).
- Port \`8080\` pada \`203.0.113.2\` diteruskan ke web server internal \`192.168.30.10:80\`.

## Perintah dan Konfigurasi

### 1. Menandai interface inside dan outside serta default route

\`\`\`text
configure terminal
interface range GigabitEthernet0/0.10, GigabitEthernet0/0.20, GigabitEthernet0/1
 ip nat inside
 exit
interface GigabitEthernet0/2
 ip address 203.0.113.2 255.255.255.248
 ip nat outside
 no shutdown
 exit
ip route 0.0.0.0 0.0.0.0 203.0.113.1
end
\`\`\`

### 2. NAT statis

\`\`\`text
configure terminal
ip nat inside source static 192.168.30.10 203.0.113.3
end
\`\`\`

### 3. PAT (overload) memakai IP interface

Buat ACL standard untuk memilih jaringan yang boleh di-NAT:

\`\`\`text
configure terminal
access-list 1 permit 192.168.10.0 0.0.0.63
access-list 1 permit 192.168.10.64 0.0.0.63
ip nat inside source list 1 interface GigabitEthernet0/2 overload
end
\`\`\`

### 4. NAT dinamis dengan pool (bentuk lain)

\`\`\`text
configure terminal
ip nat pool PUBLIK 203.0.113.4 203.0.113.6 netmask 255.255.255.248
ip nat inside source list 1 pool PUBLIK
end
\`\`\`

Jika alamat di pool habis, host berikutnya tidak mendapat translasi. Tambahkan kata \`overload\` di akhir perintah agar pool dipakai bersama dengan PAT.

> [!NOTE]
> Jangan mengaktifkan NAT dinamis dan PAT dengan ACL yang sama secara bersamaan. Pilih salah satu agar aturan tidak saling bertabrakan.

### 5. Port forwarding statis

\`\`\`text
configure terminal
ip nat inside source static tcp 192.168.30.10 80 203.0.113.2 8080
end
\`\`\`

Perintah ini meneruskan koneksi ke \`203.0.113.2:8080\` menuju \`192.168.30.10:80\`. Port forwarding memakai alamat dan port yang berbeda dari NAT statis satu-ke-satu, sehingga keduanya dapat hidup berdampingan.

### 6. Verifikasi

\`\`\`text
show ip nat translations
show ip nat statistics
show ip interface brief
show access-lists 1
clear ip nat translation *
debug ip nat
\`\`\`

> [!TIP]
> Jalankan \`debug ip nat\` hanya sebentar, lalu matikan dengan \`undebug all\`. Debug menghasilkan banyak keluaran dan membebani router.

## Output yang Diharapkan

\`\`\`text
R1#show ip nat translations
Pro Inside global         Inside local          Outside local         Outside global
--- 203.0.113.3           192.168.30.10         ---                   ---
tcp 203.0.113.2:8080      192.168.30.10:80      ---                   ---
icmp 203.0.113.2:1        192.168.10.20:1       198.51.100.10:1       198.51.100.10:1
tcp 203.0.113.2:1025      192.168.10.66:49512   198.51.100.10:443     198.51.100.10:443
\`\`\`

\`\`\`text
R1#show ip nat statistics
Total active translations: 4 (2 static, 2 dynamic; 2 extended)
Outside interfaces:
  GigabitEthernet0/2
Inside interfaces:
  GigabitEthernet0/0.10, GigabitEthernet0/0.20, GigabitEthernet0/1
Hits: 36  Misses: 4
\`\`\`

Ping dari client GURU atau SISWA ke host internet berhasil dan tampak sebagai alamat \`203.0.113.2\` di sisi luar. Akses dari luar ke \`203.0.113.3\` dan \`203.0.113.2:8080\` mencapai \`srv1\`.

## Kesalahan Umum

- **Lupa \`ip nat inside\` atau \`ip nat outside\`:** Tabel translasi kosong.
- **Peran inside dan outside tertukar:** Paket diproses di arah yang salah.
- **ACL NAT tidak mencakup jaringan:** Host tertentu tidak di-NAT. Periksa wildcard mask dan \`show access-lists\`.
- **Lupa kata \`overload\`:** Hanya satu host yang dapat keluar pada satu waktu.
- **Tidak ada default route ke ISP:** Paket dibuang sebelum diterjemahkan.
- **Menerapkan ACL (bagian materi sebelumnya) yang memblokir lalu lintas sebelum NAT:** Paket dibuang sebelum sampai ke proses translasi. Periksa ACL inbound pada interface inside.
- **Alamat NAT statis bertabrakan dengan alamat interface atau pool:** Translasi tidak stabil.
- **Tabel translasi lama:** Setelah mengubah aturan, jalankan \`clear ip nat translation *\`.

## Troubleshooting

Jika host internal tidak dapat keluar atau server tidak dapat diakses dari luar:

1. \`show ip interface brief\` untuk memastikan interface inside dan outside \`up/up\`.
2. \`show running-config | include ip nat\` untuk memastikan peran inside dan outside sudah benar.
3. \`show ip route\` untuk memastikan ada default route ke ISP.
4. \`show access-lists\` dan lihat counter \`matches\` untuk memastikan ACL NAT cocok dengan sumber paket.
5. \`show ip nat translations\` setelah mengirim ping, lalu periksa apakah entri baru muncul.
6. \`debug ip nat\` sebentar untuk melihat paket yang diterjemahkan atau gagal diterjemahkan.
7. Untuk akses dari luar, pastikan firewall atau ACL pada sisi ISP tidak memblokir port yang diteruskan.

## Latihan Praktik

1. Konfigurasikan PAT agar seluruh jaringan GURU dan SISWA keluar memakai IP interface \`Gi0/2\`, lalu buktikan lewat \`show ip nat translations\`.
2. Konfigurasikan NAT statis untuk \`srv1\` ke \`203.0.113.3\` dan buktikan dapat diping dari host ISP.
3. Konfigurasikan port forwarding \`8080\` ke web server \`srv1\` dan buktikan dengan \`curl\` dari host luar.
4. Ubah PAT menjadi NAT dinamis dengan pool, lalu amati perilakunya saat pool habis.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan perbedaan NAT statis, dinamis, dan PAT
- [ ] Saya dapat menandai interface inside dan outside dengan benar
- [ ] Saya dapat mengonfigurasi PAT memakai ACL dan interface overload
- [ ] Saya dapat membuat port forwarding statis
- [ ] Saya dapat membaca tabel translasi dan memperbaiki kesalahan NAT
`,"../content/network/ospf-single-area.md":`---
title: Dynamic Routing OSPF Single-Area
month: 2027-02
order: 2
difficulty: Menengah
duration: 55 menit
prerequisites: Static route dan default route, pengalamatan IPv4 dan VLSM
summary: Memahami cara kerja OSPFv2, membentuk adjacency, mengonfigurasi OSPF single-area 0 dengan router-id, passive-interface, default route propagation, serta memverifikasi dan memecahkan masalah neighbor.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan cara kerja OSPF: neighbor, LSA, LSDB, dan algoritma SPF.
- Mengonfigurasi OSPF single-area dengan perintah \`network\` dan wildcard mask.
- Mengatur router-id, passive-interface, cost, dan propagasi default route.
- Memverifikasi neighbor dan tabel routing, serta memecahkan masalah adjacency.

## Prasyarat

- Materi Static Route dan Default Route.
- Topologi tiga router \`R1 - R2 - R3\` dengan LAN di \`R1\` dan \`R3\`.

## Penjelasan Konsep

**OSPF** (*Open Shortest Path First*) adalah protokol routing **link-state** berstandar terbuka. Setiap router menyebarkan informasi link (LSA), membangun database topologi yang sama (**LSDB**), lalu menghitung jalur terpendek dengan algoritma **SPF (Dijkstra)**.

| Istilah | Keterangan |
|---|---|
| Area 0 | Backbone, semua area lain terhubung ke sini |
| Router ID | Identitas 32-bit router (tampil seperti IPv4) |
| Neighbor | Router di link yang sama dengan parameter cocok |
| Adjacency | Hubungan penuh untuk bertukar LSA (state \`FULL\`) |
| DR/BDR | Router terpilih pada jaringan multi-access (Ethernet) |
| Cost | Metric OSPF, berdasarkan bandwidth: \`100 Mbps / bandwidth\` |
| AD | 110 |

Router ID dipilih dengan urutan: (1) perintah \`router-id\`, (2) IP loopback tertinggi, (3) IP interface aktif tertinggi.

Syarat dua router menjadi neighbor: satu subnet, area ID sama, hello dan dead interval sama (bawaan 10 dan 40 detik pada Ethernet), serta autentikasi yang cocok.

| State | Arti |
|---|---|
| Down / Init | Belum ada atau baru menerima Hello |
| 2-Way | Saling melihat; pada multi-access, non-DR/BDR berhenti di sini |
| ExStart / Exchange / Loading | Pertukaran database |
| Full | Database sinkron |

> [!NOTE]
> Pada link Ethernet, OSPF memilih DR/BDR kecuali interface diatur \`ip ospf network point-to-point\`. Untuk link antar router berdua, mode point-to-point mempercepat konvergensi.

**Wildcard mask** adalah kebalikan subnet mask: \`/26\` (255.255.255.192) menjadi \`0.0.0.63\`, \`/30\` menjadi \`0.0.0.3\`.

## Contoh Praktis

Topologi dari materi sebelumnya, semua dalam area 0:

\`\`\`topology
title: Topologi OSPF Single-Area (Area 0)
subtitle: Seluruh router bertukar rute secara dinamis dalam satu area backbone
zone "OSPF Area 0" 0,0 2,0
node r1 [router] "R1" ip: Area 0 @ 0,0
node r2 [router] "R2" ip: Area 0 @ 1,0
node r3 [router] "R3" ip: Area 0 @ 2,0
node lan1 [switch] "LAN-R1" ip: Segmen 1 @ 0,1
node lan2 [switch] "LAN-R2" ip: Segmen 2 @ 1,1
node lan3 [switch] "LAN-R3" ip: Segmen 3 @ 2,1
link r1 -- r2 "P2P OSPF"
link r2 -- r3 "P2P OSPF"
link r1 -- lan1 "Passive-int"
link r2 -- lan2 "Passive-int"
link r3 -- lan3 "Passive-int"
note: Gunakan passive-interface pada link ke LAN agar paket Hello OSPF tidak dikirim ke client.
\`\`\`

| Router | Router ID | Jaringan |
|---|---|---|
| R1 | 1.1.1.1 | 192.168.10.0/26, 10.0.12.0/30 |
| R2 | 2.2.2.2 | 10.0.12.0/30, 10.0.23.0/30 |
| R3 | 3.3.3.3 | 10.0.23.0/30, 192.168.20.0/26 |

Static route lama dihapus dan diganti OSPF.

## Perintah dan Konfigurasi

### 1. Menghapus static route (bila ada)

\`\`\`text
configure terminal
no ip route 192.168.20.0 255.255.255.192 10.0.12.2
no ip route 10.0.23.0 255.255.255.252 10.0.12.2
end
\`\`\`

### 2. Konfigurasi OSPF

\`R1\`:

\`\`\`text
configure terminal
router ospf 1
 router-id 1.1.1.1
 network 192.168.10.0 0.0.0.63 area 0
 network 10.0.12.0 0.0.0.3 area 0
 passive-interface GigabitEthernet0/0
 end
\`\`\`

\`R2\`:

\`\`\`text
configure terminal
router ospf 1
 router-id 2.2.2.2
 network 10.0.12.0 0.0.0.3 area 0
 network 10.0.23.0 0.0.0.3 area 0
 end
\`\`\`

\`R3\`:

\`\`\`text
configure terminal
router ospf 1
 router-id 3.3.3.3
 network 10.0.23.0 0.0.0.3 area 0
 network 192.168.20.0 0.0.0.63 area 0
 passive-interface GigabitEthernet0/0
 end
\`\`\`

> [!TIP]
> \`passive-interface\` pada interface LAN menghentikan pengiriman Hello ke arah PC, tetapi jaringan LAN tetap diumumkan. Ini praktik baik untuk keamanan dan efisiensi.

Ubah ID setelah proses berjalan dengan \`clear ip ospf process\` (konfirmasi \`yes\`) agar router-id baru dipakai.

### 3. Link point-to-point dan cost (opsional)

\`\`\`text
configure terminal
interface GigabitEthernet0/1
 ip ospf network point-to-point
 ip ospf cost 10
 end
\`\`\`

Atur referensi bandwidth agar link Gigabit tidak bernilai cost sama dengan FastEthernet (lakukan konsisten di semua router):

\`\`\`text
configure terminal
router ospf 1
 auto-cost reference-bandwidth 1000
 end
\`\`\`

### 4. Menyebarkan default route

Pada router tepi yang memiliki default route statis:

\`\`\`text
configure terminal
ip route 0.0.0.0 0.0.0.0 10.0.99.2
router ospf 1
 default-information originate
 end
\`\`\`

### 5. Menyimpan dan verifikasi

\`\`\`text
copy running-config startup-config
show ip ospf neighbor
show ip route ospf
show ip protocols
show ip ospf interface brief
show ip ospf database
ping 192.168.20.10
\`\`\`

## Output yang Diharapkan

\`\`\`text
R1#show ip ospf neighbor
Neighbor ID     Pri   State           Dead Time   Address         Interface
2.2.2.2           1   FULL/BDR        00:00:33    10.0.12.2       GigabitEthernet0/1
\`\`\`

\`\`\`text
R1#show ip route ospf
      10.0.0.0/8 is variably subnetted, 3 subnets, 2 masks
O        10.0.23.0/30 [110/2] via 10.0.12.2, 00:02:10, GigabitEthernet0/1
O     192.168.20.0/26 [110/3] via 10.0.12.2, 00:01:45, GigabitEthernet0/1
\`\`\`

Kode \`O\` menandakan rute dipelajari dari OSPF, dengan AD 110 dan metric berupa cost total.

## Kesalahan Umum

- **Wildcard mask salah:** Memakai subnet mask pada perintah \`network\`, sehingga interface tidak ikut OSPF.
- **Area berbeda di kedua sisi link:** Neighbor tidak terbentuk.
- **Hello atau dead interval tidak cocok:** Neighbor tidak terbentuk atau putus-putus.
- **Router ID kembar:** Database kacau; periksa dengan \`show ip ospf\`.
- **Lupa passive-interface:** Hello dikirim ke LAN pengguna.
- **Interface \`shutdown\` atau subnet tidak sama:** Adjacency gagal.
- **Reference bandwidth berbeda antar router:** Pemilihan jalur tidak konsisten.
- **Static route lama tetap ada:** AD 1 mengalahkan OSPF (AD 110) sehingga OSPF seolah tidak bekerja.

## Troubleshooting

Jika neighbor tidak terbentuk:

1. \`show ip ospf interface brief\`: pastikan interface ikut OSPF, area benar, dan state tidak \`DOWN\`.
2. \`show ip ospf neighbor\`: jika kosong, periksa konektivitas link dengan \`ping\`.
3. \`show ip ospf interface GigabitEthernet0/1\`: bandingkan Hello/Dead interval dan area kedua sisi.
4. \`show ip protocols\`: periksa router-id dan jaringan yang diumumkan.
5. Jika state macet di \`2-Way\`, itu normal untuk non-DR/BDR pada jaringan multi-access; jika macet di \`ExStart\`, curigai MTU tidak sama.
6. \`debug ip ospf adj\` hanya untuk keadaan darurat; matikan dengan \`undebug all\`.

Jika neighbor \`FULL\` tetapi rute tidak muncul, periksa perintah \`network\` pada router asal dan cek \`show ip ospf database\`.

## Latihan Praktik

1. Ganti seluruh static route pada topologi tiga router dengan OSPF area 0 dan buktikan ping antar LAN.
2. Atur router-id manual dan passive-interface pada LAN, lalu buktikan dengan \`show ip protocols\`.
3. Tambahkan jalur kedua dan ubah \`ip ospf cost\` untuk memaksa lalu lintas lewat jalur tertentu.
4. Sebarkan default route dari \`R1\` dengan \`default-information originate\` dan periksa kode \`O*E2\` di router lain.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan syarat dua router menjadi OSPF neighbor
- [ ] Saya dapat menulis perintah network dengan wildcard mask yang benar
- [ ] Saya dapat mengatur router-id, passive-interface, dan cost
- [ ] Saya dapat memecahkan masalah neighbor yang tidak mencapai state FULL
`,"../content/network/pat-acl-bernama-dan-ssh-v2-isp.md":`---
title: PAT dengan ACL Bernama dan SSH Versi 2 pada Router ISP
month: 2027-03
order: 5
difficulty: Menengah
duration: 50 menit
prerequisites: NAT statis/dinamis/PAT, ACL standard dan extended, link WAN serial, dan dasar Cisco IOS
summary: Mengonfigurasi PAT overload pada beberapa router tepi dengan ACL bernama (INTERNET-ACCESS) pada interface serial maupun Ethernet, serta mengaktifkan SSH versi 2 dengan akun lokal privilege 15 yang langsung masuk ke mode privileged EXEC.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Membuat ACL standard bernama untuk memilih jaringan yang akan di-PAT.
- Mengonfigurasi PAT overload pada interface outside bertipe serial atau Ethernet.
- Menerapkan PAT yang konsisten pada beberapa router tepi (R1, R2, R3).
- Mengaktifkan SSH versi 2 dengan akun lokal yang langsung masuk ke mode privileged EXEC.
- Memverifikasi translasi NAT dan sesi SSH.

## Prasyarat

- Materi NAT Statis, Dinamis, dan PAT serta ACL Standard dan Extended.
- Materi Link WAN Serial Point-to-Point dan Loopback.
- Materi Dasar Cisco IOS dan SSH.

## Penjelasan Konsep

Pada materi NAT sebelumnya, ACL yang memilih jaringan memakai nomor (\`access-list 1\`). ACL **bernama** lebih mudah dibaca dan dapat diedit per baris, sehingga soal sering menetapkan nama tertentu, misalnya \`INTERNET-ACCESS\`. Perintah PAT merujuk ACL itu dengan kata kunci \`list\`:

\`\`\`text
ip nat inside source list INTERNET-ACCESS interface <outside> overload
\`\`\`

Interface outside boleh bertipe apa pun, termasuk \`Serial0/0/0\`. Aturan perannya sama: interface yang menghadap jaringan internal diberi \`ip nat inside\`, dan yang menghadap ISP diberi \`ip nat outside\`. Pada router dengan dua link ke ISP (misalnya R3 dan R2), **kedua** interface outside diberi \`ip nat outside\`.

> [!WARNING]
> Satu perintah \`ip nat inside source list ... interface ... overload\` hanya terikat pada satu interface outside. Jika router memiliki dua jalur keluar, buat satu perintah PAT per interface outside. Penambahan \`route-map\` diperlukan bila ingin pemilihan jalur otomatis, tetapi itu di luar cakupan materi ini.

**SSH versi 2** membutuhkan: hostname selain \`Router\`, \`ip domain-name\`, kunci RSA minimal 768 bit (disarankan 2048), akun lokal, dan konfigurasi \`line vty\`. Agar pengguna \`admin\` langsung masuk ke mode privileged EXEC (prompt \`#\`) setelah login, akun diberi \`privilege 15\`.

| Kebutuhan soal | Konfigurasi |
|---|---|
| Memakai akun lokal | \`login local\` pada \`line vty\` |
| Hanya SSH | \`transport input ssh\` |
| Langsung mode exec berhak penuh | \`username admin privilege 15 secret ...\` |
| Versi 2 saja | \`ip ssh version 2\` |

## Contoh Praktis

Tiga router tepi terhubung ke \`ISP\`. R3 dan R2 masing-masing punya dua link serial ke \`ISP\` dan satu sama lain. R1 terhubung ke \`ISP\` lewat Ethernet. Seluruh LAN internal harus keluar internet memakai PAT.

\`\`\`topology
title: Topologi PAT Multi-Router dan SSH pada ISP
subtitle: R1, R2, dan R3 menerjemahkan alamat privat sebelum keluar ke ISP
zone "Jaringan Internal" 0,0 2,0
node br [pc] "BR-CLI" ip: DHCP @ 0,0
node hq [pc] "HQ-CLI" ip: DHCP @ 2,0
node r1 [router] "R1" ip: 172.16.10.254/24 @ 0,1
node r3 [router] "R3" ip: 192.168.20.253/24 @ 2,1
node r2 [router] "R2" ip: 192.168.20.252/24 @ 3,1
node isp [router] "ISP" ip: lo0 8.8.8.8/32 @ 1,2
link br -- r1 "Gi0/1"
link hq -- r3 "Gi0/1"
link r1 -- isp "Gi0/0 â†” Gi0/0 Â· 210.103.5.12/30"
link r3 -- isp "Se0/0/0 â†” Se0/0/0 Â· 210.103.5.0/30"
link r2 -- isp "Se0/0/1 â†” Se0/0/1 Â· 210.103.5.4/30"
link r3 -. r2 "Se0/0/1 â†” Se0/0/0 Â· 210.103.6.0/30"
note: Interface yang menghadap ISP diberi ip nat outside; interface LAN diberi ip nat inside.
\`\`\`

| Router | Interface inside | Interface outside | Jaringan yang di-PAT |
|---|---|---|---|
| \`R1\` | \`Gi0/1\` | \`Gi0/0\` | \`172.16.10.0/24\` |
| \`R3\` | \`Gi0/1.10\`, \`Gi0/1.20\` | \`Se0/0/0\` | \`192.168.10.0/24\`, \`192.168.20.0/24\` |
| \`R2\` | \`Gi0/1.10\`, \`Gi0/1.20\` | \`Se0/0/1\` | \`192.168.10.0/24\`, \`192.168.20.0/24\` |

## Perintah dan Konfigurasi

### 1. ACL bernama dan PAT pada \`R1\`

\`\`\`text
configure terminal
ip access-list standard INTERNET-ACCESS
 permit 172.16.10.0 0.0.0.255
 exit
interface GigabitEthernet0/1
 ip nat inside
 exit
interface GigabitEthernet0/0
 ip nat outside
 exit
ip nat inside source list INTERNET-ACCESS interface GigabitEthernet0/0 overload
end
\`\`\`

### 2. ACL bernama dan PAT pada \`R3\`

\`\`\`text
configure terminal
ip access-list standard INTERNET-ACCESS
 permit 192.168.10.0 0.0.0.255
 permit 192.168.20.0 0.0.0.255
 exit
interface range GigabitEthernet0/1.10, GigabitEthernet0/1.20
 ip nat inside
 exit
interface Serial0/0/0
 ip nat outside
 exit
ip nat inside source list INTERNET-ACCESS interface Serial0/0/0 overload
end
\`\`\`

### 3. ACL bernama dan PAT pada \`R2\`

\`\`\`text
configure terminal
ip access-list standard INTERNET-ACCESS
 permit 192.168.10.0 0.0.0.255
 permit 192.168.20.0 0.0.0.255
 exit
interface range GigabitEthernet0/1.10, GigabitEthernet0/1.20
 ip nat inside
 exit
interface Serial0/0/1
 ip nat outside
 exit
ip nat inside source list INTERNET-ACCESS interface Serial0/0/1 overload
end
\`\`\`

### 4. Default route menuju ISP

Tanpa default route, paket tidak pernah sampai ke proses NAT:

\`\`\`text
configure terminal
ip route 0.0.0.0 0.0.0.0 210.103.5.2
end
\`\`\`

Sesuaikan *next-hop* dengan alamat ISP pada masing-masing link, atau sebarkan default route lewat OSPF seperti pada materi OSPF.

### 5. SSH versi 2 pada \`ISP\`

\`\`\`text
configure terminal
hostname ISP
ip domain-name lksn2022.id
crypto key generate rsa modulus 2048
ip ssh version 2
username admin privilege 15 secret Skills39
line vty 0 4
 login local
 transport input ssh
 end
copy running-config startup-config
\`\`\`

Perintah \`crypto key generate rsa\` meminta jumlah bit bila \`modulus\` tidak ditulis. Atribut \`privilege 15\` membuat pengguna \`admin\` langsung berada pada mode privileged EXEC tanpa mengetik \`enable\`.

### 6. Verifikasi NAT dan SSH

\`\`\`text
show ip nat translations
show ip nat statistics
show access-lists INTERNET-ACCESS
show ip ssh
show ssh
show running-config | section line vty
\`\`\`

Uji SSH dari klien:

\`\`\`text
ssh -l admin 210.103.5.254
\`\`\`

## Output yang Diharapkan

\`\`\`text
R3#show ip nat translations
Pro Inside global         Inside local          Outside local         Outside global
icmp 210.103.5.1:1        192.168.20.10:1       8.8.8.8:1             8.8.8.8:1
\`\`\`

\`\`\`text
R3#show access-lists INTERNET-ACCESS
Standard IP access list INTERNET-ACCESS
    10 permit 192.168.10.0 0.0.0.255 (4 matches)
    20 permit 192.168.20.0 0.0.0.255 (8 matches)
\`\`\`

\`\`\`text
ISP#show ip ssh
SSH Enabled - version 2.0
Authentication timeout: 120 secs; Authentication retries: 3
\`\`\`

Setelah login SSH sebagai \`admin\`, prompt langsung berakhiran \`#\` (privileged EXEC), bukan \`>\`.

## Kesalahan Umum

- **Nama ACL berbeda antara definisi dan perintah PAT:** Tabel translasi kosong. Nama ACL peka huruf besar-kecil.
- **ACL tidak mencakup seluruh subnet inside:** Sebagian host tidak dapat keluar. Periksa counter \`matches\`.
- **Lupa \`ip nat outside\` pada salah satu link ke ISP:** Translasi gagal pada jalur tersebut.
- **Peran inside dan outside tertukar:** Paket dilewatkan tanpa diterjemahkan.
- **Tidak ada default route:** Paket dibuang sebelum diterjemahkan.
- **Tidak ada \`ip domain-name\` saat membuat kunci RSA:** Perintah ditolak.
- **Hostname masih \`Router\`:** Pembuatan kunci RSA gagal atau menghasilkan nama kunci yang salah.
- **Lupa \`login local\`:** Login SSH meminta password VTY yang tidak ada.
- **Akun tanpa \`privilege 15\`:** Pengguna masuk pada mode user EXEC (\`>\`), bukan privileged EXEC.
- **Memakai \`transport input all\`:** Telnet ikut terbuka padahal soal meminta SSH.

## Troubleshooting

Jika host internal tidak dapat keluar atau SSH gagal:

1. \`show ip interface brief\` untuk memastikan interface inside dan outside \`up/up\`.
2. \`show running-config | include ip nat\` untuk memastikan peran inside dan outside serta perintah PAT.
3. \`show ip route\` untuk memastikan default route atau rute menuju internet ada.
4. \`show access-lists INTERNET-ACCESS\` dan perhatikan counter setelah ping.
5. \`show ip nat translations\` setelah mengirim ping, dan \`debug ip nat\` sebentar bila perlu.
6. Untuk SSH, \`show ip ssh\` memastikan versi 2 aktif, dan \`show running-config | section line vty\` memastikan \`login local\` serta \`transport input ssh\`.
7. Pastikan klien dapat melakukan ping ke alamat ISP sebelum menguji SSH.

## Latihan Praktik

1. Buat ACL bernama \`INTERNET-ACCESS\` pada R1, R2, dan R3, lalu konfigurasikan PAT overload pada interface outside masing-masing.
2. Buktikan klien dapat melakukan ping ke \`8.8.8.8\` dan lihat tabel translasi pada router yang dilewati.
3. Tambahkan satu baris ke ACL tanpa menghapusnya, lalu buktikan lewat \`show access-lists\`.
4. Aktifkan SSH versi 2 pada \`ISP\` dengan akun lokal \`admin\` dan buktikan prompt setelah login berakhiran \`#\`.
5. Hapus \`ip nat outside\` pada satu link, amati dampaknya, lalu pulihkan.

## Checklist Pengetahuan

- [ ] Saya dapat membuat ACL standard bernama untuk PAT
- [ ] Saya dapat mengonfigurasi PAT overload pada interface serial dan Ethernet
- [ ] Saya dapat menerapkan PAT pada beberapa router tepi
- [ ] Saya dapat mengaktifkan SSH versi 2 dengan akun lokal privilege 15
- [ ] Saya dapat memverifikasi translasi NAT dan sesi SSH
`,"../content/network/port-security-switch.md":`---
title: Keamanan Port Switch dengan Port Security
month: 2027-01
order: 4
difficulty: Menengah
duration: 40 menit
prerequisites: VLAN, trunking, STP, dan dasar Cisco IOS CLI
summary: Membatasi perangkat yang boleh terhubung ke port switch dengan port security (maximum, sticky MAC, violation mode), serta mengamankan port tidak terpakai dan memulihkan port err-disabled.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan ancaman Layer 2 yang dicegah oleh port security.
- Mengonfigurasi port security dengan maximum MAC, sticky, dan violation mode.
- Memulihkan port yang \`err-disabled\` dan mengatur auto-recovery.
- Menerapkan langkah pengamanan dasar pada port switch yang tidak terpakai.

## Prasyarat

- Materi VLAN, Access Port, dan Trunking 802.1Q.
- Materi STP/RSTP (PortFast dan BPDU Guard).

## Penjelasan Konsep

Secara bawaan, port switch menerima perangkat apa pun. Ini membuka celah seperti **MAC flooding** (tabel MAC dibanjiri hingga switch bertindak seperti hub), pemasangan perangkat liar, dan akses fisik oleh orang tidak berwenang.

**Port security** membatasi alamat MAC yang boleh memakai sebuah port. Fitur ini hanya berlaku pada port **access** (atau trunk statis), bukan pada port dynamic.

| Parameter | Fungsi |
|---|---|
| \`maximum N\` | Jumlah MAC yang diizinkan (bawaan 1) |
| \`mac-address <MAC>\` | Mendaftarkan MAC secara manual (statis) |
| \`mac-address sticky\` | Mempelajari MAC pertama lalu menyimpannya di running-config |
| \`violation\` | Tindakan saat terjadi pelanggaran |

| Mode violation | Frame pelanggar | Log/SNMP | Port dimatikan | Counter |
|---|---|---|---|---|
| \`protect\` | Dibuang | Tidak | Tidak | Tidak |
| \`restrict\` | Dibuang | Ya | Tidak | Ya |
| \`shutdown\` (bawaan) | Dibuang | Ya | Ya (\`err-disabled\`) | Ya |

## Contoh Praktis

Port \`Fa0/1\` sampai \`Fa0/5\` di VLAN GURU hanya boleh dipakai satu PC tetap per port. Jika ada laptop lain dicolok, port harus mati dan tercatat di log. Port \`Fa0/13\` sampai \`Fa0/24\` tidak dipakai dan harus dinonaktifkan.

\`\`\`topology
title: Pengamanan Access Port dengan Port Security
subtitle: Pembatasan alamat MAC pada port aktif dan penonaktifan port cadangan
node sw1 [switch] "SW1" ip: Port Security On @ 1,0
node pc [pc] "PC-Resmi" ip: Fa0/1 · Sticky MAC @ 0,1
node rogue [laptop] "Perangkat Liar" ip: Ditolak / Shutdown @ 2,1
link sw1 -- pc "Diizinkan (1 MAC)"
link sw1 -. rogue "Violation: Shutdown"
note: Port Fa0/13–24 yang tidak dipakai harus di-shutdown dan dipindahkan ke VLAN parkir yang tidak dirutekan.
\`\`\`

## Perintah dan Konfigurasi

### 1. Port security dengan sticky MAC

\`\`\`text
configure terminal
interface range FastEthernet0/1 - 5
 switchport mode access
 switchport access vlan 10
 switchport port-security
 switchport port-security maximum 1
 switchport port-security mac-address sticky
 switchport port-security violation shutdown
 end
copy running-config startup-config
\`\`\`

Untuk port yang memakai IP phone dan PC, atur \`maximum 2\`.

> [!NOTE]
> MAC sticky hanya permanen setelah \`copy running-config startup-config\`. Tanpa itu, MAC yang dipelajari hilang saat reload.

### 2. MAC statis (opsional)

\`\`\`text
configure terminal
interface FastEthernet0/6
 switchport mode access
 switchport port-security
 switchport port-security mac-address 0050.7966.6801
 switchport port-security violation restrict
 end
\`\`\`

### 3. Mengamankan port tidak terpakai

\`\`\`text
configure terminal
interface range FastEthernet0/13 - 24
 switchport mode access
 switchport access vlan 999
 shutdown
 end
\`\`\`

### 4. Memulihkan port err-disabled

Perbaiki penyebabnya (cabut perangkat liar), lalu:

\`\`\`text
configure terminal
interface FastEthernet0/1
 shutdown
 no shutdown
 end
\`\`\`

Auto-recovery (opsional):

\`\`\`text
configure terminal
errdisable recovery cause psecure-violation
errdisable recovery interval 300
end
\`\`\`

### 5. Verifikasi

\`\`\`text
show port-security
show port-security interface FastEthernet0/1
show port-security address
show interfaces status err-disabled
show running-config interface FastEthernet0/1
\`\`\`

> [!TIP]
> Untuk mengosongkan MAC sticky yang tersimpan: \`clear port-security sticky interface FastEthernet0/1\`, lalu simpan konfigurasi bila perlu.

## Output yang Diharapkan

\`\`\`text
SW1#show port-security interface FastEthernet0/1
Port Security              : Enabled
Port Status                : Secure-up
Violation Mode             : Shutdown
Maximum MAC Addresses      : 1
Total MAC Addresses        : 1
Sticky MAC Addresses       : 1
Last Source Address:Vlan   : 0050.7966.6801:10
Security Violation Count   : 0
\`\`\`

Setelah ada pelanggaran dengan mode \`shutdown\`:

\`\`\`text
Port Status                : Secure-shutdown
%PM-4-ERR_DISABLE: psecure-violation error detected on Fa0/1, putting Fa0/1 in err-disable state
\`\`\`

## Kesalahan Umum

- **Port masih mode dynamic:** Perintah port security ditolak. Tetapkan \`switchport mode access\`.
- **Lupa menyimpan konfigurasi dengan sticky:** MAC hilang setelah reload.
- **\`maximum\` terlalu kecil:** Perangkat sah ikut terblokir.
- **Memulihkan port tanpa mencabut perangkat penyebab:** Port kembali \`err-disabled\`.
- **Mengaktifkan di port trunk tanpa perencanaan:** Terjadi pelanggaran karena banyak MAC.
- **Lupa \`no shutdown\` setelah \`shutdown\`:** Port tetap mati.

## Troubleshooting

Jika perangkat sah tidak bisa terhubung:

1. \`show interfaces status\` untuk melihat apakah port \`err-disabled\`.
2. \`show port-security interface <port>\` untuk membaca status dan MAC terakhir.
3. \`show port-security address\` untuk memastikan MAC yang terdaftar.
4. Bandingkan MAC perangkat dengan MAC terdaftar. Bersihkan sticky bila perangkat diganti.
5. Pulihkan port dengan \`shutdown\` lalu \`no shutdown\`.

## Latihan Praktik

1. Aktifkan port security sticky dengan \`maximum 1\` pada \`Fa0/1\` sampai \`Fa0/5\`, buktikan dengan \`show port-security address\`.
2. Ganti PC dengan perangkat lain pada \`Fa0/1\`, amati \`err-disabled\`, lalu pulihkan.
3. Ubah mode violation menjadi \`restrict\` dan bandingkan perilakunya.
4. Nonaktifkan semua port tidak terpakai dan pindahkan ke VLAN 999.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan ancaman yang dicegah port security
- [ ] Saya dapat mengonfigurasi maximum, sticky, dan violation mode
- [ ] Saya dapat memulihkan port err-disabled
- [ ] Saya dapat mengamankan port yang tidak terpakai
`,"../content/network/review-command-cisco-dan-checklist-cepat.md":"---\ntitle: Review Command Cisco IOS dan Checklist Verifikasi Cepat\nmonth: 2027-05\norder: 1\ndifficulty: Lanjutan\nduration: 60 menit\nprerequisites: Seluruh materi Network Desember sampai April\nsummary: Ringkasan cepat perintah konfigurasi dan verifikasi Cisco IOS per topik (dasar, VLAN, trunk, STP, EtherChannel, routing, DHCP, ACL, NAT, HSRP, VPN, keamanan), daftar kesalahan yang paling sering menghilangkan poin, dan checklist akhir sebelum waktu habis.\n---\n\n## Tujuan Belajar\n\nSetelah mempelajari sub bab ini, peserta diharapkan mampu:\n\n- Menyebutkan kerangka perintah konfigurasi untuk setiap topik tanpa membuka catatan.\n- Memilih perintah `show` yang tepat untuk membuktikan setiap konfigurasi.\n- Mengenali topik yang masih lambat atau rawan keliru dan menjadwalkan remedial.\n- Menjalankan checklist akhir sebelum waktu pengerjaan habis.\n\n## Prasyarat\n\n- Seluruh materi Network Desember sampai April, termasuk Integrasi Topologi dan Troubleshooting.\n\n## Penjelasan Konsep\n\nPada tahap akhir, kecepatan dan akurasi lebih menentukan daripada pemahaman baru. Peserta yang hafal kerangka perintah dan perintah verifikasi dapat memakai waktu untuk menguji, bukan mengingat.\n\nPrinsip kerja cepat:\n\n- Setiap konfigurasi dipasangkan dengan **satu perintah `show` pembuktinya**.\n- Simpan konfigurasi setelah tiap tahap stabil.\n- Gunakan `?` dan `Tab` untuk melengkapi perintah, serta `show running-config | section <kata>` untuk memeriksa satu bagian saja.\n- Salin nama, VLAN, dan IP persis seperti pada dokumen soal.\n\n## Contoh Praktis\n\nSoal meminta VLAN, trunk, EtherChannel, HSRP, OSPF, ACL, dan NAT pada satu topologi. Peserta yang hafal pasangan konfigurasi dan verifikasi mengerjakan tiap tahap, membuktikannya dengan satu perintah, lalu melanjutkan tanpa kembali mencari kesalahan di akhir.\n\n## Perintah dan Konfigurasi\n\n### 1. Pasangan konfigurasi dan verifikasi per topik\n\n| Topik | Kerangka konfigurasi | Verifikasi |\n|---|---|---|\n| Dasar perangkat | `hostname`, `enable secret`, `banner motd`, `service password-encryption`, `copy running-config startup-config` | `show running-config` |\n| SSH | `ip domain-name`, `crypto key generate rsa`, `username ... secret`, `ip ssh version 2`, `line vty 0 4` dengan `login local` dan `transport input ssh` | `show ip ssh` |\n| IP interface | `ip address`, `no shutdown` | `show ip interface brief` |\n| VLAN | `vlan <id>`, `name`, `switchport mode access`, `switchport access vlan` | `show vlan brief` |\n| Trunk | `switchport mode trunk`, `switchport trunk allowed vlan`, `switchport trunk native vlan` | `show interfaces trunk` |\n| EtherChannel | `channel-group <n> mode active` (LACP) | `show etherchannel summary` |\n| STP | `spanning-tree mode rapid-pvst`, `spanning-tree vlan <id> root primary`, `portfast`, `bpduguard` | `show spanning-tree` |\n| Router-on-a-stick | `interface Gi0/0.<vlan>`, `encapsulation dot1Q <vlan>`, `ip address` | `show ip interface brief` |\n| HSRP | `standby version 2`, `standby <grup> ip`, `priority`, `preempt` | `show standby brief` |\n| Static dan default route | `ip route <jaringan> <mask> <next-hop>` | `show ip route` |\n| OSPF | `router ospf 1`, `router-id`, `network ... area 0`, `passive-interface` | `show ip ospf neighbor` |\n| DHCP relay | `ip helper-address <server>` pada interface gateway | `show running-config \\| include helper` |\n| ACL | `ip access-list extended <nama>`, aturan, `ip access-group <nama> in` | `show access-lists` |\n| NAT dan PAT | `ip nat inside`, `ip nat outside`, `ip nat inside source list <n> interface <int> overload` | `show ip nat translations` |\n| Port security | `switchport port-security`, `maximum`, `mac-address sticky`, `violation` | `show port-security` |\n| VPN GRE over IPsec | `interface Tunnel0`, `crypto isakmp policy`, `crypto ipsec profile`, `tunnel protection` | `show crypto isakmp sa` |\n| IPv6 | `ipv6 unicast-routing`, `ipv6 address`, `ipv6 route` | `show ipv6 interface brief` |\n\n> [!TIP]\n> Hafalkan **pasangan**-nya. Jika Anda menulis konfigurasi tanpa langsung mengingat perintah pembuktinya, topik itu belum siap untuk lomba.\n\n### 2. Perintah bantu yang menghemat waktu\n\n```text\nshow running-config | section ospf\nshow running-config | include ip route\nshow running-config interface GigabitEthernet0/0\nshow ip interface brief | exclude unassigned\nshow interfaces status\nshow ip route | begin Gateway\nterminal length 0\n```\n\n### 3. Daftar kesalahan yang paling sering menghilangkan poin\n\n| Kesalahan | Cara menghindari |\n|---|---|\n| Lupa `no shutdown` | Cek `show ip interface brief` setelah mengatur interface |\n| Lupa menyimpan konfigurasi | `copy running-config startup-config` setelah tiap tahap |\n| VLAN belum dibuat sebelum dipakai | Buat VLAN dulu, lalu assign port |\n| VLAN tidak diizinkan pada trunk | Cek `show interfaces trunk` |\n| Native VLAN berbeda di dua ujung | Samakan nilainya di kedua sisi |\n| Mask atau wildcard keliru | Hitung ulang dan cek dengan tabel rencana |\n| Lupa `passive-interface` pada LAN client | Tambahkan pada semua interface ke client |\n| `ip helper-address` terlupa | Periksa di setiap gateway segmen client |\n| ACL salah arah atau urutan | Cek `show ip interface` dan counter |\n| Lupa `permit ip any any` di akhir ACL | Periksa akhir daftar |\n| NAT tanpa peran inside/outside | `show ip nat statistics` |\n| Salah nama atau typo pada dokumen | Salin persis dari soal |\n\n### 4. Remedial topik yang lambat atau rawan keliru\n\nSetelah satu putaran latihan, catat waktu per topik, lalu atur prioritas:\n\n| Topik | Waktu target | Waktu saya | Tindakan |\n|---|---|---|---|\n| VLAN dan trunk | 10 menit | | |\n| EtherChannel dan STP | 10 menit | | |\n| HSRP | 10 menit | | |\n| OSPF | 10 menit | | |\n| DHCP relay | 5 menit | | |\n| ACL | 15 menit | | |\n| NAT dan PAT | 10 menit | | |\n| VPN site-to-site | 20 menit | | |\n\nTopik dengan waktu melampaui target atau kesalahan berulang diulang dari awal tanpa melihat materi sampai lulus dua kali berturut-turut.\n\n### 5. Checklist akhir sebelum waktu habis\n\n```text\n[ ] Hostname, password, banner, dan SSH sesuai dokumen\n[ ] Semua interface up/up dan IP sesuai tabel\n[ ] VLAN, trunk, EtherChannel, dan STP terbukti dengan show\n[ ] Gateway dan HSRP: peran Active/Standby benar\n[ ] Routing: semua jaringan ada di tabel routing\n[ ] DHCP: client memperoleh IP dan gateway yang benar\n[ ] ACL: kebijakan diuji dari tiap sisi, counter bertambah\n[ ] NAT: tabel translasi terisi, server dipublikasikan sesuai soal\n[ ] Port security dan port tidak terpakai sesuai soal\n[ ] Konfigurasi disimpan pada semua perangkat\n[ ] Uji akhir setelah reload (jika waktu memungkinkan)\n```\n\n## Output yang Diharapkan\n\n```text\nR1#show ip interface brief | exclude unassigned\nInterface              IP-Address      OK? Method Status                Protocol\nGigabitEthernet0/0.10  192.168.10.2    YES manual up                    up\nGigabitEthernet0/0.20  192.168.10.66   YES manual up                    up\nGigabitEthernet0/1     192.168.30.1    YES manual up                    up\nGigabitEthernet0/2     203.0.113.2     YES manual up                    up\n```\n\nSeluruh baris pada checklist akhir dapat dicentang, dan konfigurasi tetap ada setelah `reload`.\n\n## Kesalahan Umum\n\n- **Menghafal perintah tanpa pasangan verifikasinya:** Konfigurasi tidak terbukti benar.\n- **Mengabaikan topik yang lambat:** Waktu habis di topik yang sama saat lomba.\n- **Tidak menyimpan konfigurasi:** Seluruh pekerjaan hilang saat `reload`.\n- **Tidak melakukan uji akhir:** Kesalahan kecil terbawa sampai penilaian.\n\n## Troubleshooting\n\nJika hasil `show` tidak sesuai harapan:\n\n1. Periksa status interface lebih dulu.\n2. Bandingkan nilai dengan tabel rencana.\n3. Lihat bagian terkait dengan `show running-config | section <kata>`.\n4. Ubah satu hal pada satu waktu dan uji ulang.\n\n## Latihan Praktik\n\n1. Tulis dari ingatan kerangka perintah untuk lima topik, lalu cocokkan dengan tabel.\n2. Isi tabel remedial dengan waktu nyata Anda dan tentukan tiga topik prioritas.\n3. Ulangi tiga topik tersebut hingga lulus dua kali berturut-turut tanpa membuka catatan.\n4. Kerjakan satu topologi lengkap, simpan, `reload`, lalu lengkapi checklist akhir.\n\n## Checklist Pengetahuan\n\n- [ ] Saya hafal pasangan konfigurasi dan perintah verifikasi untuk setiap topik\n- [ ] Saya tahu topik mana yang masih lambat dan sudah menjadwalkan remedial\n- [ ] Saya dapat menjalankan checklist akhir dengan cepat\n- [ ] Saya selalu menyimpan konfigurasi dan menguji ulang setelah reload\n","../content/network/static-dan-default-route.md":`---
title: Static Route dan Default Route
month: 2027-02
order: 1
difficulty: Menengah
duration: 45 menit
prerequisites: Pengalamatan IPv4 dan VLSM, dasar Cisco IOS CLI, Inter-VLAN routing
summary: Memahami tabel routing, membuat static route, default route, dan floating static route pada router Cisco, serta menghubungkan server Debian ke jaringan multi-router.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Membaca tabel routing dan menjelaskan kode rute (C, L, S, O).
- Mengonfigurasi static route dengan next-hop atau exit interface.
- Mengonfigurasi default route dan floating static route sebagai jalur cadangan.
- Memverifikasi dan memecahkan masalah routing statis.

## Prasyarat

- Materi Pengalamatan IPv4, Subnetting, dan VLSM.
- Materi Inter-VLAN Routing.
- Topologi dengan minimal 3 router yang dihubungkan link point-to-point.

## Penjelasan Konsep

Router meneruskan paket berdasarkan **tabel routing**. Router otomatis mengenal jaringan yang terhubung langsung (kode \`C\` dan \`L\`). Jaringan lain harus dipelajari lewat **static route** (ditulis manual) atau **dynamic routing** (misalnya OSPF).

| Jenis rute | Kode | Keterangan |
|---|---|---|
| Connected | \`C\` | Jaringan pada interface yang aktif |
| Local | \`L\` | IP interface router sendiri (/32) |
| Static | \`S\` | Ditulis administrator |
| Default static | \`S*\` | Rute ke \`0.0.0.0/0\` |
| OSPF | \`O\` | Dipelajari dari OSPF |

Router memilih rute berdasarkan urutan: **prefix terpanjang** (longest match), lalu **administrative distance (AD)** terkecil, lalu metric.

| Sumber rute | AD |
|---|---|
| Connected | 0 |
| Static | 1 |
| EIGRP | 90 |
| OSPF | 110 |
| RIP | 120 |

**Floating static route** adalah static route dengan AD lebih besar (misalnya 200) sehingga hanya dipakai saat rute utama hilang.

## Contoh Praktis

Tiga router berurutan \`R1 - R2 - R3\`:

\`\`\`topology
title: Static Route & Default Route Antar Tiga Router
subtitle: R1 dan R3 memakai default route ke arah R2, sedangkan R2 menyimpan rute spesifik ke tiap LAN
node r1 [router] "R1" ip: Default → R2 @ 0,0
node r2 [router] "R2 (Core)" ip: Static ke R1 & R3 @ 1,0
node r3 [router] "R3" ip: Default → R2 @ 2,0
node lan1 [switch] "LAN-R1" @ 0,1
node lan3 [switch] "LAN-R3" @ 2,1
link r1 -- r2 "P2P Link 1"
link r2 -- r3 "P2P Link 2"
link r1 -- lan1 "Jaringan Lokal"
link r3 -- lan3 "Jaringan Lokal"
note: Ingat bahwa routing bersifat dua arah: paket balik dari tujuan ke sumber juga harus memiliki rute di tabel routing.
\`\`\`

| Link | Subnet | Sisi kiri | Sisi kanan |
|---|---|---|---|
| R1-R2 | 10.0.12.0/30 | R1 \`.1\` | R2 \`.2\` |
| R2-R3 | 10.0.23.0/30 | R2 \`.1\` | R3 \`.2\` |

| LAN | Subnet | Gateway |
|---|---|---|
| LAN-A (di R1) | 192.168.10.0/26 | 192.168.10.1 |
| LAN-B (di R3) | 192.168.20.0/26 | 192.168.20.1 |

Tujuan: host di LAN-A dan LAN-B saling ping. R2 tidak memiliki LAN sendiri.

## Perintah dan Konfigurasi

### 1. Static route

Pada \`R1\` (menuju LAN-B dan link R2-R3 lewat R2):

\`\`\`text
configure terminal
ip route 192.168.20.0 255.255.255.192 10.0.12.2
ip route 10.0.23.0 255.255.255.252 10.0.12.2
end
\`\`\`

Pada \`R2\` (menuju kedua LAN):

\`\`\`text
configure terminal
ip route 192.168.10.0 255.255.255.192 10.0.12.1
ip route 192.168.20.0 255.255.255.192 10.0.23.2
end
\`\`\`

Pada \`R3\`:

\`\`\`text
configure terminal
ip route 192.168.10.0 255.255.255.192 10.0.23.1
ip route 10.0.12.0 255.255.255.252 10.0.23.1
end
\`\`\`

> [!NOTE]
> Pada link Ethernet, gunakan **next-hop IP** (atau next-hop bersama exit interface). Static route yang hanya memakai exit interface pada Ethernet memicu ARP untuk setiap tujuan dan tidak disarankan.

### 2. Default route

Untuk router tepi yang hanya punya satu jalan keluar (misalnya \`R1\` mengarah ke \`R2\`):

\`\`\`text
configure terminal
ip route 0.0.0.0 0.0.0.0 10.0.12.2
end
\`\`\`

### 3. Floating static route

Contoh \`R1\` memiliki jalur cadangan lewat link lain \`10.0.13.2\`:

\`\`\`text
configure terminal
ip route 192.168.20.0 255.255.255.192 10.0.12.2
ip route 192.168.20.0 255.255.255.192 10.0.13.2 200
end
\`\`\`

Rute dengan AD 200 baru masuk tabel routing saat rute AD 1 hilang.

### 4. Menyimpan dan verifikasi

\`\`\`text
copy running-config startup-config
show ip route
show ip route static
show ip route 192.168.20.0
show running-config | include ip route
ping 192.168.20.10
traceroute 192.168.20.10
\`\`\`

### 5. Server Debian pada jaringan routing

Server di LAN-A memakai gateway router:

\`\`\`text
auto ens33
iface ens33 inet static
    address 192.168.10.10/26
    gateway 192.168.10.1
\`\`\`

Rute tambahan di Linux (sementara dan permanen):

\`\`\`bash
ip route add 192.168.20.0/26 via 192.168.10.1
ip route
\`\`\`

Baris permanen di \`/etc/network/interfaces\` di bawah interface terkait:

\`\`\`text
    up ip route add 192.168.20.0/26 via 192.168.10.1
\`\`\`

## Output yang Diharapkan

\`\`\`text
R1#show ip route
Gateway of last resort is not set

      10.0.0.0/8 is variably subnetted, 3 subnets, 2 masks
C        10.0.12.0/30 is directly connected, GigabitEthernet0/1
L        10.0.12.1/32 is directly connected, GigabitEthernet0/1
S        10.0.23.0/30 [1/0] via 10.0.12.2
      192.168.10.0/26 is subnetted, 1 subnets
C        192.168.10.0 is directly connected, GigabitEthernet0/0
S     192.168.20.0/26 [1/0] via 10.0.12.2
\`\`\`

\`\`\`text
$ traceroute 192.168.20.10
 1  192.168.10.1
 2  10.0.12.2
 3  10.0.23.2
 4  192.168.20.10
\`\`\`

## Kesalahan Umum

- **Rute hanya satu arah:** Ping terkirim tetapi balasan tidak kembali karena router tujuan tidak punya rute kembali.
- **Salah next-hop atau mask:** Rute muncul tetapi paket tidak sampai.
- **Next-hop tidak terjangkau:** Rute tidak masuk tabel routing.
- **Lupa rute ke link point-to-point jauh:** Ping ke interface router jauh gagal.
- **Default route di tempat yang salah:** Terjadi routing loop.
- **Lupa menyimpan konfigurasi:** Rute hilang setelah reload.
- **Server tidak memiliki gateway atau gateway salah:** Server hanya dapat berkomunikasi di segmennya.

## Troubleshooting

Jika dua LAN tidak dapat saling ping:

1. Ping gateway lokal, lalu next-hop, lalu tujuan secara bertahap.
2. \`show ip route\` pada tiap router di jalur, pastikan ada rute ke kedua arah.
3. \`traceroute\` untuk melihat hop terakhir yang merespons.
4. \`show ip interface brief\` untuk memastikan interface \`up/up\`.
5. Periksa gateway default pada host.
6. Ingat: setiap router di jalur harus tahu cara menuju tujuan **dan** cara kembali ke sumber.

## Latihan Praktik

1. Bangun topologi tiga router dan konfigurasikan static route agar LAN-A dan LAN-B saling ping.
2. Ganti seluruh rute di \`R1\` dengan satu default route menuju \`R2\` dan buktikan konektivitas tetap berjalan.
3. Tambahkan jalur cadangan dengan floating static route, putuskan link utama, dan amati perubahan tabel routing.
4. Tambahkan server Debian di LAN-A dan buktikan server dapat diakses dari LAN-B.

## Checklist Pengetahuan

- [ ] Saya dapat membaca tabel routing dan arti kode rute
- [ ] Saya dapat membuat static route dan default route dengan next-hop
- [ ] Saya dapat membuat floating static route dengan AD lebih besar
- [ ] Saya dapat memecahkan masalah routing satu arah
`,"../content/network/stp-rstp-dan-etherchannel.md":`---
title: Spanning Tree Protocol (STP/RSTP) dan EtherChannel
month: 2027-01
order: 3
difficulty: Menengah
duration: 60 menit
prerequisites: VLAN, trunking 802.1Q, dan Inter-VLAN routing
summary: Memahami pencegahan loop Layer 2 dengan STP/RSTP (root bridge, port role, PortFast, BPDU Guard) dan menggabungkan link fisik dengan EtherChannel LACP/PAgP.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan mengapa loop Layer 2 berbahaya dan bagaimana STP mencegahnya.
- Menentukan root bridge, port role, dan port state, serta mengatur prioritas bridge.
- Mengaktifkan Rapid PVST+, PortFast, dan BPDU Guard.
- Mengonfigurasi EtherChannel dengan LACP dan memverifikasinya.

## Prasyarat

- Materi VLAN dan Trunking 802.1Q.
- Topologi dengan minimal 3 switch yang saling terhubung membentuk segitiga.

## Penjelasan Konsep

Pada jaringan switch dengan link redundan, frame broadcast dapat berputar tanpa henti (**broadcast storm**) dan tabel MAC menjadi tidak stabil. **STP** (IEEE 802.1D) memblokir sebagian link secara logis sehingga topologi menjadi pohon tanpa loop, tetapi link cadangan siap dipakai saat link utama gagal.

### Proses STP

1. Pilih satu **root bridge**: switch dengan **Bridge ID** terkecil (prioritas lalu MAC address). Prioritas bawaan \`32768\` ditambah VLAN ID.
2. Setiap switch non-root memilih satu **root port** (jalur dengan biaya terkecil ke root).
3. Setiap segmen memilih satu **designated port**.
4. Sisanya menjadi **alternate/blocked port**.

| Kecepatan link | Biaya STP (klasik) |
|---|---|
| 10 Mbps | 100 |
| 100 Mbps | 19 |
| 1 Gbps | 4 |
| 10 Gbps | 2 |

### Varian STP

| Mode | Standar | Konvergensi | Keterangan |
|---|---|---|---|
| PVST+ | 802.1D | 30-50 detik | Bawaan Cisco, satu instance per VLAN |
| Rapid PVST+ | 802.1w | Beberapa detik | Disarankan untuk lomba |
| MST | 802.1s | Cepat | Menggabungkan VLAN ke beberapa instance |

Port role pada RSTP: root, designated, alternate, backup. Port state: discarding, learning, forwarding.

### EtherChannel

**EtherChannel** menggabungkan beberapa link fisik menjadi satu link logis (\`Port-channel\`). Bandwidth bertambah, redundan, dan STP memperlakukannya sebagai satu link sehingga tidak ada port yang diblokir.

| Protokol | Standar | Mode |
|---|---|---|
| LACP | IEEE 802.3ad | \`active\`, \`passive\` |
| PAgP | Cisco | \`desirable\`, \`auto\` |
| Statis | - | \`on\` |

Kombinasi yang membentuk channel: \`active-active\`, \`active-passive\`, \`desirable-desirable\`, \`desirable-auto\`, dan \`on-on\`. Kombinasi \`passive-passive\` atau \`auto-auto\` tidak akan membentuk channel.

## Contoh Praktis

Tiga switch \`SW1\`, \`SW2\`, \`SW3\` membentuk segitiga. \`SW1\` harus menjadi root bridge VLAN 10, 20, 30, dan \`SW2\` menjadi root cadangan. Link \`SW1\`-\`SW2\` memakai dua kabel (\`Gi0/1\` dan \`Gi0/2\`) yang digabung menjadi \`Port-channel1\`. Port PC harus langsung forwarding dan terlindung dari switch liar.

\`\`\`topology
title: STP/RSTP dan EtherChannel (LACP)
subtitle: SW1 sebagai Root Bridge, SW2 sebagai cadangan, dan bundle Po1 antar SW1–SW2
node sw1 [switch] "SW1 (Root)" ip: Priority Primary @ 1,0
node sw2 [switch] "SW2 (Backup)" ip: Priority Secondary @ 0,1
node sw3 [switch] "SW3 (Access)" ip: Edge PortFast @ 2,1
node pc [pc] "PC-Client" ip: BPDU Guard @ 2,2
link sw1 == sw2 "Po1 (Gi0/1-2 LACP)"
link sw1 -- sw3 "Forwarding"
link sw2 -. sw3 "Blocked (Alt)"
link sw3 -- pc "PortFast"
note: STP memblokir satu jalur logis agar tidak terjadi broadcast storm pada topologi segitiga.
\`\`\`

## Perintah dan Konfigurasi

### 1. Mengaktifkan Rapid PVST+

Lakukan di semua switch:

\`\`\`text
configure terminal
spanning-tree mode rapid-pvst
end
\`\`\`

### 2. Menentukan root bridge

Cara otomatis (prioritas diatur ke 24576 atau lebih rendah):

\`\`\`text
configure terminal
spanning-tree vlan 10,20,30 root primary
end
\`\`\`

Pada root cadangan:

\`\`\`text
configure terminal
spanning-tree vlan 10,20,30 root secondary
end
\`\`\`

Cara manual:

\`\`\`text
configure terminal
spanning-tree vlan 10 priority 4096
end
\`\`\`

Prioritas harus kelipatan 4096.

### 3. PortFast dan BPDU Guard

Hanya untuk port yang terhubung ke PC atau server:

\`\`\`text
configure terminal
interface range FastEthernet0/1 - 12
 spanning-tree portfast
 spanning-tree bpduguard enable
 end
\`\`\`

Atau aktifkan global untuk semua port access:

\`\`\`text
configure terminal
spanning-tree portfast default
spanning-tree portfast bpduguard default
end
\`\`\`

> [!WARNING]
> Jangan aktifkan PortFast pada port yang terhubung ke switch lain. BPDU Guard akan mematikan port (\`err-disabled\`) jika menerima BPDU. Pulihkan dengan \`shutdown\` lalu \`no shutdown\`.

### 4. EtherChannel dengan LACP

Lakukan di kedua sisi (contoh \`SW1\`, lalu samakan di \`SW2\`):

\`\`\`text
configure terminal
interface range GigabitEthernet0/1 - 2
 channel-group 1 mode active
exit
interface Port-channel1
 switchport mode trunk
 switchport trunk native vlan 99
 switchport trunk allowed vlan 10,20,30,99
 end
\`\`\`

Sisi lawan memakai \`mode active\` atau \`mode passive\`.

Untuk PAgP, ganti dengan \`channel-protocol pagp\` dan mode \`desirable\` atau \`auto\`.

> [!IMPORTANT]
> Semua anggota channel harus memiliki konfigurasi identik: kecepatan, duplex, mode switchport, native VLAN, dan allowed VLAN. Konfigurasi yang berbeda membuat port ditangguhkan (\`s\`).

### 5. Verifikasi

\`\`\`text
show spanning-tree
show spanning-tree vlan 10
show spanning-tree summary
show spanning-tree root
show etherchannel summary
show interfaces port-channel 1
show interfaces status err-disabled
\`\`\`

## Output yang Diharapkan

\`\`\`text
SW1#show spanning-tree vlan 10
VLAN0010
  Spanning tree enabled protocol rstp
  Root ID    Priority    24586
             This bridge is the root

Interface        Role Sts Cost      Prio.Nbr Type
Gi0/1            Desg FWD 4         128.25   P2p
Gi0/2            Desg FWD 4         128.26   P2p
\`\`\`

\`\`\`text
SW1#show etherchannel summary
Group  Port-channel  Protocol    Ports
------+-------------+-----------+----------------------------------------------
1      Po1(SU)         LACP      Gi0/1(P)    Gi0/2(P)
\`\`\`

\`SU\` berarti Layer 2 dan in use. \`P\` berarti anggota bundled di port-channel. Huruf \`D\` (down) atau \`s\` (suspended) menandakan masalah.

## Kesalahan Umum

- **Root bridge tidak direncanakan:** Switch tua atau berkinerja rendah terpilih sebagai root karena MAC terkecil.
- **Prioritas bukan kelipatan 4096:** Perintah ditolak.
- **Mode tidak kompatibel (\`auto-auto\`, \`passive-passive\`):** Channel tidak terbentuk.
- **Konfigurasi anggota channel berbeda:** Port suspended.
- **Mengonfigurasi \`Port-channel\` tetapi lupa memasukkan interface ke \`channel-group\`:** Tidak ada bundling.
- **PortFast pada link antar switch:** Risiko loop sementara.
- **Mencampur protokol LACP dan PAgP di dua sisi:** Channel gagal.

## Troubleshooting

Jika terjadi loop atau jaringan lambat:

1. Cari lampu port berkedip cepat dan CPU switch tinggi (\`show processes cpu\`).
2. \`show spanning-tree\` untuk memeriksa root bridge dan port yang diblokir.
3. \`show mac address-table\` jika alamat MAC berpindah-pindah port.

Jika EtherChannel tidak naik:

1. \`show etherchannel summary\` dan lihat flag port.
2. \`show running-config interface Gi0/1\` pada kedua sisi dan bandingkan.
3. Pastikan mode kompatibel dan protokol sama.
4. Pastikan kecepatan dan duplex sama.
5. Matikan dan nyalakan kembali anggota dengan \`shutdown\` lalu \`no shutdown\` setelah memperbaiki.

## Latihan Praktik

1. Bangun tiga switch segitiga dengan Rapid PVST+. Jadikan \`SW1\` root primary dan \`SW2\` root secondary, lalu buktikan dengan \`show spanning-tree root\`.
2. Putuskan link utama dan amati perpindahan port role.
3. Aktifkan PortFast dan BPDU Guard di port PC, lalu sambungkan switch liar untuk mengamati \`err-disabled\`.
4. Gabungkan dua link \`SW1\`-\`SW2\` dengan LACP sebagai trunk dan buktikan dengan \`show etherchannel summary\`.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan bagaimana STP memilih root bridge dan port role
- [ ] Saya dapat mengatur root primary dan secondary dengan Rapid PVST+
- [ ] Saya dapat mengaktifkan PortFast dan BPDU Guard dengan aman
- [ ] Saya dapat membentuk EtherChannel LACP dan memverifikasinya
`,"../content/network/studi-kasus-modul-a-provinsi-2024.md":`---
title: Studi Kasus Integrasi Modul A Provinsi 2024 (Cisco Packet Tracer)
month: 2027-06
order: 1
difficulty: Lanjutan
duration: 120 menit
prerequisites: Seluruh materi Network, termasuk VTPv2, link serial dan loopback, HSRP v1/v2, PAT ACL bernama, dan konfigurasi dasar seluruh perangkat
summary: Membedah soal Modul A LKS Provinsi 2024 (Network Systems - Cisco Packet Tracer) menjadi rencana kerja berurutan: dasar perangkat, L2 (EtherChannel LACP, trunk, VTPv2, STP per VLAN, PortFast/BPDU Guard), L3 (IPv4/IPv6, OSPF process 5, HSRP), layanan (DHCP, PAT, SSH), dan matriks verifikasi.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Mengubah dokumen soal Modul A menjadi tabel pengalamatan, rencana urutan kerja, dan matriks uji.
- Menerapkan seluruh fitur soal secara berurutan dari dasar perangkat sampai layanan.
- Mengenali persyaratan yang sering terlewat pada soal sejenis.
- Memverifikasi setiap lapisan sebelum berpindah ke lapisan berikutnya.

## Prasyarat

- Materi: Konfigurasi Dasar Seluruh Perangkat, VTP Versi 2, STP/RSTP dan EtherChannel, Link WAN Serial dan Loopback, OSPF, HSRP v1/v2, DHCP Router, PAT dengan ACL Bernama, dan SSH.

## Penjelasan Konsep

Soal Modul A 2024 memuat lima kelompok pekerjaan. Setiap kelompok dipetakan ke materi yang sudah tersedia di modul ini.

| Kelompok soal | Isi yang diminta | Materi rujukan |
|---|---|---|
| Basic | Hostname, domain \`lksn2022.id\`, enable secret, user \`admin\` ter-hash privilege 15 | Konfigurasi Dasar Seluruh Perangkat |
| L2 | EtherChannel LACP SW1-SW2 (SW1 inisiator, SW2 pasif), trunk, VTPv2, VLAN 10 dan 20, STP root per VLAN, BPDU Guard dan PortFast di SW3 | STP/RSTP dan EtherChannel, VTP Versi 2 |
| L3 | IPv4 dan IPv6, OSPF process 5, passive interface, HSRP VLAN 10 (v1, grup 104) dan VLAN 20 (v2, grup 20) | Link WAN Serial dan Loopback, OSPF, HSRP v1/v2 |
| Service | DHCP di R3 (VLAN 20) dan R1, PAT ACL \`INTERNET-ACCESS\` di R3, R2, R1, SSH v2 di ISP | DHCP Router, PAT ACL Bernama dan SSH v2 |
| Tabel alamat | Alamat setiap interface dan loopback | IPv4/IPv6 serta Link Serial |

### Peta persyaratan yang mudah terlewat

| Persyaratan soal | Detail yang dinilai |
|---|---|
| User \`admin\` hanya hash | Gunakan \`secret\`, bukan \`password\` |
| LACP: SW1 inisiator | SW1 \`mode active\`, SW2 \`mode passive\` |
| VTP primary di SW3 | Domain \`wsc2022.id\`, password \`Skills39\`, versi 2 |
| Nama VLAN | VLAN 10 \`HQ10\`, VLAN 20 \`HQ20\` pada semua switch |
| STP root silang | SW1 root VLAN 10 dan cadangan VLAN 20; SW2 sebaliknya |
| Port PC di SW3 | PortFast aktif dan BPDU Guard aktif |
| OSPF process ID | Harus \`5\`, bukan \`1\` |
| Passive interface | Pada interface yang menghadap ISP |
| HSRP VLAN 10 | Versi 1, grup \`104\`, VIP \`192.168.10.254\`, preempt |
| HSRP VLAN 20 | Versi 2, grup \`20\`, VIP \`192.168.20.254\`, preempt |
| DHCP excluded | \`192.168.20.1-10\` di R3 dan \`172.16.10.1-10\` di R1 |
| Nama ACL PAT | Persis \`INTERNET-ACCESS\` |
| SSH ISP | Versi 2, akun lokal, langsung masuk mode exec |

> [!WARNING]
> Pada soal terdapat aturan bahwa HSRP VLAN 10 dikonfigurasi di R3 dan R2 dengan R3 Active. Bila \`Gi0/1\` R3 gagal, R2 harus Active. Pastikan hal ini dibuktikan dengan menonaktifkan interface, bukan hanya dibaca dari konfigurasi.

## Contoh Praktis

Topologi soal terdiri atas empat router tepi, satu router ISP, tiga switch, dan beberapa host.

\`\`\`topology
title: Topologi Modul A Provinsi 2024
subtitle: R3 dan R2 sebagai gateway HQ, R1 dan R4 sebagai cabang, ISP di tengah
zone "HQ" 3,0 5,2
node remote [laptop] "Remote" ip: 210.103.7.1/24 @ 0,0
node r4 [router] "R4" ip: lo0 4.4.4.4/32 @ 1,0
node br [laptop] "BR-CLI" ip: DHCP @ 0,2
node r1 [router] "R1" ip: 172.16.10.254/24 @ 1,2
node isp [router] "ISP" ip: lo0 8.8.8.8/32 @ 2,1
node r3 [router] "R3" ip: lo0 3.3.3.3/32 @ 3,0
node r2 [router] "R2" ip: lo0 2.2.2.2/32 @ 3,2
node sw1 [switch] "SW1" @ 4,0
node sw2 [switch] "SW2" @ 4,2
node sw3 [switch] "SW3" @ 5,1
node cli [pc] "HQ-CLI" ip: DHCP @ 6,0
node srv [server] "HQ-SRV" ip: 192.168.10.1/24 @ 6,2
link remote -- r4 "Gi0/1"
link br -- r1 "Gi0/1"
link r4 -- isp "Gi0/0 â†” Gi0/1"
link r1 -- isp "Gi0/0 â†” Gi0/0"
link isp -- r3 "Se0/0/0 â†” Se0/0/0"
link isp -- r2 "Se0/0/1 â†” Se0/0/1"
link r3 -- r2 "Se0/0/1 â†” Se0/0/0"
link r3 -- sw1 "Gi0/1 â†” Fa0/4"
link r2 -- sw2 "Gi0/1 â†” Fa0/4"
link sw1 == sw2 "Po1 Â· LACP Â· Fa0/23-24"
link sw1 -- sw3 "Fa0/22 Â· Trunk"
link sw2 -- sw3 "Fa0/21 Â· Trunk"
link sw3 -- cli "Fa0/2 Â· VLAN 20"
link sw3 -- srv "Fa0/1 Â· VLAN 10"
note: Alamat lengkap setiap interface mengikuti tabel pada dokumen soal.
\`\`\`

### Urutan pengerjaan yang disarankan

| Tahap | Pekerjaan | Verifikasi |
|---|---|---|
| 1 | Hostname, domain, enable secret, user \`admin\` di semua perangkat | \`show running-config \\| include hostname\\|domain\\|enable\\|username\` |
| 2 | Alamat IPv4/IPv6, serial \`clock rate\`, dan loopback | \`show ip interface brief\` |
| 3 | EtherChannel LACP SW1-SW2, trunk antar switch | \`show etherchannel summary\`, \`show interfaces trunk\` |
| 4 | VTPv2 dan VLAN (nama) dari SW3, penempatan port | \`show vtp status\`, \`show vlan brief\` |
| 5 | STP root per VLAN, PortFast dan BPDU Guard di SW3 | \`show spanning-tree vlan 10\`, \`vlan 20\` |
| 6 | Subinterface router HQ, lalu HSRP v1 dan v2 | \`show standby brief\` |
| 7 | OSPF process 5 dan passive interface | \`show ip ospf neighbor\`, \`show ip route\` |
| 8 | DHCP R3 dan R1 | Klien memperoleh alamat dan gateway VIP |
| 9 | PAT \`INTERNET-ACCESS\` di R3, R2, R1 | \`show ip nat translations\` |
| 10 | SSH v2 di ISP dan uji login | \`show ip ssh\`, login \`admin\` |
| 11 | Simpan konfigurasi, uji failover, dan uji akhir | Matriks uji di bawah |

## Perintah dan Konfigurasi

### 1. Fragmen L2 yang paling sering salah

\`SW1\` (inisiator LACP):

\`\`\`text
configure terminal
interface range FastEthernet0/23 - 24
 switchport mode trunk
 channel-group 1 mode active
 exit
interface Port-channel1
 switchport mode trunk
 end
\`\`\`

\`SW2\` (pendengar):

\`\`\`text
configure terminal
interface range FastEthernet0/23 - 24
 switchport mode trunk
 channel-group 1 mode passive
 exit
interface Port-channel1
 switchport mode trunk
 end
\`\`\`

STP root silang pada \`SW1\` dan \`SW2\`:

\`\`\`text
! SW1
spanning-tree vlan 10 root primary
spanning-tree vlan 20 root secondary

! SW2
spanning-tree vlan 20 root primary
spanning-tree vlan 10 root secondary
\`\`\`

Perlindungan port PC pada \`SW3\`:

\`\`\`text
interface range FastEthernet0/1 - 2
 spanning-tree portfast
 spanning-tree bpduguard enable
\`\`\`

### 2. Fragmen L3 dan layanan

OSPF memakai process ID \`5\`, loopback diumumkan, dan interface menuju ISP dibuat pasif:

\`\`\`text
router ospf 5
 network 3.3.3.3 0.0.0.0 area 0
 network 192.168.10.0 0.0.0.255 area 0
 network 192.168.20.0 0.0.0.255 area 0
 passive-interface Serial0/0/0
\`\`\`

DHCP pada \`R3\` untuk VLAN 20:

\`\`\`text
ip dhcp excluded-address 192.168.20.1 192.168.20.10
ip dhcp pool VLAN20
 network 192.168.20.0 255.255.255.0
 default-router 192.168.20.254
\`\`\`

Sesuaikan seluruh fragmen dengan tabel alamat pada dokumen soal. Detail HSRP, PAT, VTP, SSH, dan link serial mengikuti materi masing-masing.

### 3. Matriks uji akhir

| Dari | Ke | Hasil yang benar |
|---|---|---|
| HQ-SRV | VIP \`192.168.10.254\` | Berhasil |
| HQ-CLI | Alamat DHCP dan VIP \`192.168.20.254\` | Berhasil |
| HQ-SRV dan HQ-CLI | \`8.8.8.8\` | Berhasil lewat PAT |
| BR-CLI | \`8.8.8.8\` | Berhasil lewat PAT di R1 |
| Remote | ISP | Berhasil |
| Klien | ISP lewat SSH sebagai \`admin\` | Prompt \`#\` |
| R3 \`Gi0/1\` dimatikan | HQ-CLI ke \`8.8.8.8\` | Tetap berhasil lewat R2 |
| Salah satu kabel EtherChannel dicabut | Antar VLAN | Tetap berjalan |

## Output yang Diharapkan

\`\`\`text
SW1#show etherchannel summary
Group  Port-channel  Protocol    Ports
------+-------------+-----------+----------------------------------------
1      Po1(SU)         LACP      Fa0/23(P)   Fa0/24(P)
\`\`\`

\`\`\`text
R3#show standby brief
Interface   Grp  Pri P State   Active          Standby         Virtual IP
Gi0/1.10    104  110 P Active  local           192.168.10.252  192.168.10.254
Gi0/1.20    20   110 P Active  local           192.168.20.252  192.168.20.254
\`\`\`

Seluruh baris pada matriks uji sesuai hasil yang benar.

## Kesalahan Umum

- **Memakai OSPF process ID bawaan:** Soal meminta \`5\` secara eksplisit.
- **Kedua sisi LACP memakai \`active\`:** Peran inisiator dan pendengar tidak sesuai soal.
- **Nama VLAN tidak sesuai:** \`HQ10\` dan \`HQ20\` ikut dinilai.
- **VLAN dibuat di switch client VTP:** Perintah ditolak. Buat VLAN dari server.
- **Versi HSRP tertukar antar VLAN:** Grup tidak terbentuk dengan lawannya.
- **Passive interface terlewat:** OSPF mengirim hello ke arah ISP.
- **ACL PAT salah nama:** \`INTERNET-ACCESS\` peka huruf besar-kecil.
- **Hanya satu router yang di-PAT:** Jalur lain tidak bisa keluar saat failover.
- **Lupa menyimpan konfigurasi:** Seluruh pekerjaan hilang saat perangkat dimuat ulang.

## Troubleshooting

Jika hasil tidak sesuai soal:

1. Telusuri berurutan: interface, trunk, VLAN, HSRP, routing, layanan.
2. Bandingkan setiap nilai dengan dokumen soal, terutama nama, nomor grup, dan process ID.
3. Pada kegagalan failover, periksa \`show standby\` serta status interface yang dipantau.
4. Pada PAT, periksa peran inside dan outside serta counter ACL.
5. Ubah satu hal pada satu waktu dan uji ulang.

## Latihan Praktik

1. Susun tabel pengalamatan dari dokumen soal dan tandai setiap persyaratan dengan kata *harus* atau *hanya*.
2. Bangun topologi tanpa melihat materi dan catat waktu setiap tahap.
3. Lengkapi matriks uji, termasuk uji failover dan pencabutan satu kabel EtherChannel.
4. Ulangi dengan batas waktu 2 jam sampai seluruh matriks lulus dua kali berturut-turut.

## Checklist Pengetahuan

- [ ] Saya dapat memetakan setiap butir soal ke materi yang relevan
- [ ] Saya dapat mengerjakan seluruh topologi sesuai urutan yang disarankan
- [ ] Saya hafal persyaratan yang sering terlewat
- [ ] Saya dapat membuktikan failover HSRP dan EtherChannel
`,"../content/network/troubleshooting-konektivitas-dan-routing.md":`---
title: Troubleshooting Konektivitas dan Routing Cisco Secara Terstruktur
month: 2027-04
order: 2
difficulty: Lanjutan
duration: 90 menit
prerequisites: VLAN, trunk, STP, EtherChannel, OSPF, DHCP relay, ACL, NAT/PAT, HSRP, dan integrasi topologi
summary: Metode diagnosis berlapis pada jaringan Cisco (link, VLAN, trunk, gateway, routing, DHCP, ACL, NAT, HSRP), katalog gejala dan penyebab umum, alat verifikasi, serta strategi membagi waktu pada soal troubleshooting berbatas waktu.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menerapkan alur diagnosis berlapis dari lapisan fisik sampai kebijakan akses.
- Memilih perintah \`show\` yang tepat untuk setiap lapisan.
- Mengenali gejala dan penyebab umum pada VLAN, trunk, routing, DHCP, ACL, NAT, dan HSRP.
- Memperbaiki kesalahan dengan perubahan sekecil mungkin lalu memverifikasinya.
- Membagi waktu dan mendokumentasikan temuan pada soal berbatas waktu.

## Prasyarat

- Seluruh materi Network Desember sampai Maret.
- Materi Membangun Topologi Terintegrasi dari Dokumen Requirement.

## Penjelasan Konsep

Pada soal troubleshooting, topologi sudah dikonfigurasi tetapi sejumlah kesalahan sengaja ditanam. Gejala biasanya berupa "PC tidak dapat mengakses X". Tugas peserta adalah menemukan lapisan yang bermasalah, bukan menebak perintah.

### Alur diagnosis

| Langkah | Pertanyaan | Contoh tindakan |
|---|---|---|
| 1. Gejala | Siapa tidak dapat mengakses apa? | Ulangi masalah, catat sumber dan tujuan |
| 2. Lokalisasi | Di lapisan atau hop mana terputus? | Ping bertahap, \`traceroute\` |
| 3. Penyebab | Konfigurasi mana yang menyimpang dari rencana? | Bandingkan \`show\` dengan tabel rencana |
| 4. Perbaikan | Perubahan terkecil apa yang memperbaiki? | Ubah satu hal |
| 5. Verifikasi | Apakah gejala hilang tanpa efek samping? | Uji ulang dan simpan konfigurasi |

### Ping bertahap dari sumber ke tujuan

Uji dengan urutan yang menyempitkan lokasi masalah:

| Urutan | Ping ke | Jika gagal, curigai |
|---|---|---|
| 1 | Alamat sendiri | IP atau interface PC |
| 2 | Gateway | VLAN, port access, trunk, HSRP |
| 3 | Interface router sisi seberang | Routing atau ACL |
| 4 | Host tujuan | Rute balik, ACL, atau firewall host |
| 5 | Nama host | DNS |

> [!TIP]
> Ping berhasil ke satu hop tetapi gagal ke hop berikutnya berarti masalah ada di antara keduanya. Gunakan \`traceroute\` untuk menemukan hop terakhir yang menjawab.

### Alat per lapisan

| Lapisan | Perintah |
|---|---|
| Interface | \`show ip interface brief\`, \`show interfaces status\`, \`show interfaces <int>\` |
| VLAN dan trunk | \`show vlan brief\`, \`show interfaces trunk\`, \`show interfaces <int> switchport\` |
| EtherChannel dan STP | \`show etherchannel summary\`, \`show spanning-tree\`, \`show spanning-tree summary\` |
| Gateway dan HSRP | \`show standby brief\`, \`show ip interface <int>\` |
| Routing | \`show ip route\`, \`show ip protocols\`, \`show ip ospf neighbor\`, \`show ip ospf interface brief\` |
| DHCP | \`show ip dhcp binding\`, \`show running-config \\| include helper\` |
| ACL | \`show access-lists\`, \`show ip interface <int> \\| include access list\` |
| NAT | \`show ip nat translations\`, \`show ip nat statistics\` |
| Keamanan switch | \`show port-security\`, \`show interfaces status err-disabled\` |
| Perubahan konfigurasi | \`show running-config\`, \`show running-config \\| section <kata>\` |

### Disiplin waktu

- Batasi waktu per gejala, tandai yang belum ketemu, lalu lanjut.
- Kerjakan gejala yang mudah lebih dulu untuk mengamankan poin.
- Ubah satu hal pada satu waktu dan uji sebelum berpindah.
- Sisakan waktu untuk menyimpan konfigurasi dan uji akhir.

## Contoh Praktis

Gejala: \`PC-SISWA\` (\`192.168.10.100\`) tidak dapat mengakses \`srv1\` (\`192.168.30.10\`), padahal \`PC-GURU\` bisa.

\`\`\`topology
title: Studi Kasus Troubleshooting Konektivitas
subtitle: Bandingkan jalur PC-GURU (normal) dengan PC-SISWA (gagal) untuk melokalisasi gangguan
node r1 [router] "R1 (Gateway/ACL)" @ 1,0
node sw1 [switch] "SW1" @ 1,1
node siswa [pc] "PC-SISWA" ip: 192.168.10.100 (X) @ 0,2
node guru [pc] "PC-GURU" ip: Bisa Akses (OK) @ 1,2
node srv [linux] "srv1" ip: 192.168.30.10 @ 2,2
link r1 == sw1 "Trunk"
link sw1 -. siswa "Cek IP/GW/ACL"
link sw1 -- guru "OK"
link sw1 -- srv "Tujuan"
note: Jika PC-GURU bisa namun PC-SISWA gagal, fokuskan pemeriksaan pada IP/gateway PC-SISWA, port VLAN, atau aturan ACL.
\`\`\`

1. Ping dari \`PC-SISWA\` ke gateway \`192.168.10.65\` berhasil, jadi VLAN dan gateway beres.
2. Ping ke \`192.168.30.10\` gagal, sedangkan dari \`PC-GURU\` berhasil. Masalah spesifik pada SISWA.
3. \`show ip interface Gi0/0.20\` menunjukkan ACL terpasang pada arah masuk.
4. \`show access-lists\` memperlihatkan aturan \`permit\` layanan berada di bawah \`deny\` ke seluruh jaringan SERVER, dan counter aturan \`permit\` tidak bertambah.
5. Perbaiki urutan dengan memberi nomor urut yang tepat sehingga \`permit\` berada di atas \`deny\`.
6. Verifikasi: ping berhasil, counter bertambah.

## Perintah dan Konfigurasi

### 1. Pemeriksaan cepat awal

\`\`\`text
show ip interface brief
show vlan brief
show interfaces trunk
show ip route
show running-config | include hostname
\`\`\`

### 2. Katalog gejala dan penyebab umum

| Gejala | Penyebab yang sering ditanam | Pemeriksaan |
|---|---|---|
| Interface \`down/down\` | Kabel atau port salah; interface \`shutdown\` | \`show ip interface brief\`, \`show interfaces status\` |
| Interface \`up/down\` | Salah \`encapsulation\` atau mode | \`show interfaces\`, \`show running-config interface\` |
| Port status \`err-disabled\` | Port security atau BPDU guard | \`show interfaces status err-disabled\` |
| PC tidak dapat ping gateway | Port pada VLAN salah; VLAN belum dibuat; mask atau gateway PC salah | \`show vlan brief\`, \`show interfaces <int> switchport\` |
| VLAN sama beda switch tidak terhubung | VLAN tidak diizinkan pada trunk; native VLAN berbeda; mode trunk tidak sepakat | \`show interfaces trunk\` |
| Bundel EtherChannel tidak aktif | Mode LACP/PAgP tidak cocok; parameter port berbeda | \`show etherchannel summary\` |
| Loop atau jaringan lambat | STP tidak berjalan; mode STP berbeda | \`show spanning-tree\` |
| Ping antar VLAN gagal | Subinterface salah VLAN ID; \`no shutdown\` terlupa; gateway PC salah | \`show ip interface brief\`, \`show running-config interface\` |
| Dua router sama-sama \`Active\` | Versi HSRP, grup, atau virtual IP berbeda | \`show standby brief\` |
| Neighbor OSPF tidak terbentuk | Network statement salah; area atau timer berbeda; interface pasif | \`show ip ospf neighbor\`, \`show ip protocols\` |
| Neighbor OSPF \`EXSTART\` atau \`2WAY\` | MTU berbeda atau prioritas DR | \`show ip ospf interface\` |
| Rute tidak muncul di tabel | Jaringan belum diumumkan; rute statis salah next-hop | \`show ip route\`, \`show ip protocols\` |
| Ping terkirim tetapi tidak ada balasan | Rute balik tidak ada | \`show ip route\` pada router seberang |
| Client tidak mendapat IP | Tidak ada \`ip helper-address\`; server DHCP salah rentang | \`show running-config \\| include helper\`, log server |
| Layanan tertentu ditolak | ACL salah arah atau urutan; wildcard mask salah | \`show access-lists\`, \`show ip interface\` |
| Internet tidak dapat diakses | Tidak ada default route; peran NAT inside/outside salah; ACL NAT tidak mencakup jaringan | \`show ip nat statistics\`, \`show ip route\` |
| SSH ke perangkat gagal | Tidak ada domain name atau kunci RSA; \`transport input\` salah; akun tidak ada | \`show ip ssh\`, \`show running-config \\| section line vty\` |
| Konfigurasi hilang setelah \`reload\` | Lupa menyimpan | \`show startup-config\` |

### 3. Memeriksa trunk dan native VLAN

\`\`\`text
show interfaces trunk
show interfaces GigabitEthernet0/1 switchport
\`\`\`

Perhatikan kolom *Native vlan* dan *Vlans allowed and active in management domain*. VLAN yang tidak muncul pada kolom terakhir tidak melewati trunk.

### 4. Menelusuri jalur dengan traceroute

\`\`\`text
traceroute 192.168.30.10
\`\`\`

Hop terakhir yang menjawab menunjukkan batas jalur yang sehat. Masalah berada pada hop berikutnya atau pada rute balik.

### 5. Memperbaiki satu baris ACL tanpa menghapus seluruhnya

\`\`\`text
show access-lists SISWA-IN
configure terminal
ip access-list extended SISWA-IN
 no 60
 55 permit tcp 192.168.10.64 0.0.0.63 host 192.168.30.10 eq 80
 end
\`\`\`

### 6. Menyimpan dan menguji ulang

\`\`\`text
copy running-config startup-config
show startup-config | include hostname
\`\`\`

Setelah semua gejala selesai, ulangi matriks uji dan lakukan \`reload\` bila waktu memungkinkan.

### 7. Catatan temuan

\`\`\`text
[1] Gejala    : PC-SISWA tidak dapat mengakses srv1
    Penyebab  : aturan permit berada di bawah deny pada ACL SISWA-IN
    Perbaikan : sisipkan aturan permit di nomor urut lebih kecil
    Verifikasi: ping dan akses web ke srv1 berhasil, counter bertambah
\`\`\`

## Output yang Diharapkan

Sebelum perbaikan:

\`\`\`text
R1#show access-lists SISWA-IN
Extended IP access list SISWA-IN
    10 deny ip 192.168.10.64 0.0.0.63 192.168.30.0 0.0.0.255 (12 matches)
    20 permit tcp 192.168.10.64 0.0.0.63 host 192.168.30.10 eq www
    30 permit ip any any (40 matches)
\`\`\`

Setelah perbaikan:

\`\`\`text
R1#show access-lists SISWA-IN
Extended IP access list SISWA-IN
    5 permit tcp 192.168.10.64 0.0.0.63 host 192.168.30.10 eq www (6 matches)
    10 deny ip 192.168.10.64 0.0.0.63 192.168.30.0 0.0.0.255 (12 matches)
    30 permit ip any any (44 matches)
\`\`\`

Ping dari \`PC-SISWA\` ke \`srv1\` berhasil dan counter aturan \`permit\` bertambah setiap pengujian.

## Kesalahan Umum

- **Mengubah banyak konfigurasi sekaligus:** Penyebab sebenarnya tidak diketahui.
- **Tidak menguji bertahap dari gateway:** Waktu habis di lapisan yang salah.
- **Hanya memeriksa satu arah:** Rute balik yang hilang terlewat.
- **Mengabaikan status interface:** Mencari kesalahan routing padahal interface mati.
- **Menghapus seluruh ACL numbered untuk memperbaiki satu baris:** Seluruh kebijakan hilang.
- **Tidak membandingkan dengan tabel rencana:** Kesalahan IP atau mask tidak terlihat.
- **Lupa menyimpan konfigurasi setelah perbaikan:** Hilang setelah \`reload\`.
- **Berlama-lama pada satu gejala:** Gejala lain tidak tersentuh.

## Troubleshooting

Jika penyebab belum ditemukan:

1. Ulangi dari lapisan paling bawah: status interface, VLAN, trunk, lalu IP.
2. Bandingkan dengan perangkat serupa yang berfungsi.
3. Periksa kedua arah jalur, termasuk tabel routing perangkat seberang.
4. Lihat bagian yang berubah dengan \`show running-config | section <kata>\`.
5. Aktifkan \`debug\` seperlunya dan matikan dengan \`undebug all\`.
6. Tandai gejala tersebut dan lanjutkan ke gejala lain, lalu kembali bila waktu tersisa.

## Latihan Praktik

1. Minta rekan menanam lima kesalahan pada topologi integrasi, lalu temukan dan perbaiki dengan alur diagnosis.
2. Kerjakan lima kesalahan tersebut dengan batas waktu 40 menit dan catat waktu per gejala.
3. Untuk setiap kesalahan, tulis catatan temuan: gejala, penyebab, perbaikan, verifikasi.
4. Buat kesalahan khusus pada trunk (VLAN tidak diizinkan) dan HSRP (versi berbeda), lalu temukan dengan perintah \`show\` yang tepat.
5. Bandingkan waktu pengerjaan sebelum dan sesudah memakai alur terstruktur.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan alur diagnosis lima langkah
- [ ] Saya dapat melokalisasi masalah dengan ping bertahap dan traceroute
- [ ] Saya dapat memilih perintah \`show\` yang tepat untuk setiap lapisan
- [ ] Saya dapat mengenali gejala dan penyebab umum pada jaringan Cisco
- [ ] Saya dapat membagi waktu dan mendokumentasikan temuan
`,"../content/network/vlan-access-port-dan-trunking.md":`---
title: VLAN, Access Port, dan Trunking 802.1Q
month: 2027-01
order: 1
difficulty: Menengah
duration: 50 menit
prerequisites: Dasar Cisco IOS CLI, subnetting dan VLSM, cara kerja switch Layer 2
summary: Memahami konsep VLAN, membuat VLAN dan access port, mengatur trunk 802.1Q antar switch dengan native VLAN, serta memverifikasi dan memecahkan masalah VLAN.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan fungsi VLAN dan manfaat segmentasi Layer 2.
- Membuat VLAN, memberi nama, dan menetapkan access port.
- Mengonfigurasi trunk 802.1Q antar switch dan mengatur allowed VLAN serta native VLAN.
- Memverifikasi dan memecahkan masalah VLAN dan trunk.

## Prasyarat

- Materi Dasar Cisco IOS CLI dan Pengalamatan IPv4 serta VLSM.
- Simulator dengan minimal 2 switch dan 4 PC.

## Penjelasan Konsep

**VLAN** (*Virtual LAN*) membagi satu switch fisik menjadi beberapa domain broadcast logis. Perangkat di VLAN berbeda tidak dapat berkomunikasi langsung di Layer 2; diperlukan perangkat Layer 3 (lihat materi Inter-VLAN Routing).

Manfaat VLAN: mengurangi broadcast, meningkatkan keamanan, dan memudahkan pengelolaan berdasarkan fungsi (bukan lokasi fisik).

| Jenis port | Fungsi | Tag VLAN |
|---|---|---|
| Access | Terhubung ke PC atau server, satu VLAN | Tanpa tag |
| Trunk | Terhubung antar switch atau ke router, membawa banyak VLAN | Tag 802.1Q |

**802.1Q** menyisipkan 4 byte tag ke frame Ethernet yang berisi VLAN ID (1-4094). Frame dari **native VLAN** dikirim tanpa tag (bawaan VLAN 1).

| Rentang VLAN | Keterangan |
|---|---|
| 1 | Default, tidak dapat dihapus |
| 2-1001 | Normal range |
| 1002-1005 | Cadangan (FDDI/Token Ring) |
| 1006-4094 | Extended range |

> [!NOTE]
> Praktik baik: pindahkan semua port yang tidak dipakai ke VLAN khusus dan matikan (\`shutdown\`), serta ubah native VLAN ke VLAN yang tidak dipakai pengguna.

## Contoh Praktis

Dua switch \`SW1\` dan \`SW2\` terhubung lewat port trunk \`Gi0/1\`. Rencana VLAN:

\`\`\`topology
title: Topologi Multi-VLAN dan Trunk 802.1Q
subtitle: Dua switch terhubung melalui satu link trunk untuk membawa trafik semua VLAN
node sw1 [switch] "SW1" ip: Mgmt VLAN 99 @ 0,0
node sw2 [switch] "SW2" ip: Mgmt VLAN 99 @ 2,0
node g1 [pc] "PC-GURU1" ip: VLAN 10 @ 0,1
node s1 [pc] "PC-SISWA1" ip: VLAN 20 @ 1,1
node srv [linux] "Server" ip: VLAN 30 @ 2,1
link sw1 == sw2 "Gi0/1 ↔ Gi0/1 (802.1Q Trunk)"
link sw1 -- g1 "Access VLAN 10"
link sw1 -- s1 "Access VLAN 20"
link sw2 -- srv "Access VLAN 30"
note: Link trunk (garis ganda) membawa seluruh tag VLAN yang diizinkan antar switch.
\`\`\`

| VLAN | Nama | Subnet | Port |
|---|---|---|---|
| 10 | GURU | 192.168.10.0/26 | Fa0/1 - Fa0/5 |
| 20 | SISWA | 192.168.10.64/26 | Fa0/6 - Fa0/10 |
| 30 | SERVER | 192.168.10.128/26 | Fa0/11 - Fa0/12 |
| 99 | NATIVE | - | Native VLAN trunk |

PC di VLAN yang sama pada switch berbeda harus saling ping, sedangkan antar VLAN belum bisa sebelum ada routing.

## Perintah dan Konfigurasi

### 1. Membuat VLAN

\`\`\`text
enable
configure terminal
vlan 10
 name GURU
vlan 20
 name SISWA
vlan 30
 name SERVER
vlan 99
 name NATIVE
 exit
\`\`\`

### 2. Access port

\`\`\`text
interface range FastEthernet0/1 - 5
 switchport mode access
 switchport access vlan 10
interface range FastEthernet0/6 - 10
 switchport mode access
 switchport access vlan 20
interface range FastEthernet0/11 - 12
 switchport mode access
 switchport access vlan 30
 end
\`\`\`

### 3. Trunk 802.1Q

Lakukan di kedua switch:

\`\`\`text
configure terminal
interface GigabitEthernet0/1
 switchport mode trunk
 switchport trunk native vlan 99
 switchport trunk allowed vlan 10,20,30,99
 end
\`\`\`

Pada switch Layer 3 atau model yang mendukung beberapa enkapsulasi, tambahkan \`switchport trunk encapsulation dot1q\` sebelum \`switchport mode trunk\`.

### 4. Menonaktifkan DTP dan mengamankan port kosong

\`\`\`text
configure terminal
interface GigabitEthernet0/1
 switchport nonegotiate
interface range FastEthernet0/13 - 24
 switchport mode access
 switchport access vlan 999
 shutdown
 end
\`\`\`

> [!WARNING]
> Kedua ujung trunk harus memakai native VLAN yang sama. Jika berbeda, muncul pesan \`CDP native VLAN mismatch\` dan trafik dapat bocor antar VLAN.

### 5. Menyimpan dan verifikasi

\`\`\`text
copy running-config startup-config
show vlan brief
show interfaces trunk
show interfaces GigabitEthernet0/1 switchport
show mac address-table
\`\`\`

### 6. Mengatur IP manajemen switch

\`\`\`text
configure terminal
interface vlan 30
 ip address 192.168.10.130 255.255.255.192
 no shutdown
exit
ip default-gateway 192.168.10.129
end
\`\`\`

## Output yang Diharapkan

\`\`\`text
SW1#show vlan brief
VLAN Name                             Status    Ports
---- -------------------------------- --------- -------------------------------
1    default                          active    Fa0/13, Fa0/14, Fa0/15 ...
10   GURU                             active    Fa0/1, Fa0/2, Fa0/3, Fa0/4, Fa0/5
20   SISWA                            active    Fa0/6, Fa0/7, Fa0/8, Fa0/9, Fa0/10
30   SERVER                           active    Fa0/11, Fa0/12
99   NATIVE                           active
\`\`\`

\`\`\`text
SW1#show interfaces trunk
Port        Mode         Encapsulation  Status        Native vlan
Gi0/1       on           802.1q         trunking      99

Port        Vlans allowed on trunk
Gi0/1       10,20,30,99
\`\`\`

## Kesalahan Umum

- **VLAN belum dibuat sebelum dipasang ke port:** Pada beberapa perangkat, VLAN dibuat otomatis tetapi tanpa nama; periksa dengan \`show vlan brief\`.
- **Mengatur trunk hanya di satu sisi:** Link tidak membawa VLAN, PC antar switch tidak bisa saling ping.
- **Allowed VLAN tidak mencakup VLAN yang dipakai:** Trafik VLAN tersebut tidak melewati trunk.
- **Native VLAN berbeda di dua ujung:** Peringatan mismatch dan kebocoran VLAN.
- **Lupa \`copy running-config startup-config\`:** Konfigurasi hilang setelah reload.
- **Port PC dibiarkan mode dynamic:** Berisiko menjadi trunk tak sengaja. Tetapkan \`switchport mode access\`.
- **Menambah VLAN ke allowed list dengan \`allowed vlan 40\`:** Perintah ini **mengganti** daftar. Gunakan \`allowed vlan add 40\`.

## Troubleshooting

Jika PC di VLAN yang sama tidak dapat saling ping:

1. \`show vlan brief\` pada kedua switch: pastikan port berada di VLAN yang benar.
2. \`show interfaces trunk\`: pastikan trunk aktif dan VLAN termasuk allowed dan tidak ter-prune.
3. Pastikan IP dan mask PC satu subnet.
4. \`show mac address-table vlan 10\` untuk melihat apakah MAC PC terpelajari.
5. \`show interfaces status\` untuk mencari port \`err-disabled\` atau \`notconnect\`.
6. Cek native VLAN dan \`show cdp neighbors\` bila ada pesan mismatch.

## Latihan Praktik

1. Bangun topologi 2 switch dengan VLAN 10, 20, dan 30, lalu pasang PC pada masing-masing VLAN di kedua switch.
2. Konfigurasikan trunk dengan native VLAN 99 dan allowed VLAN terbatas, buktikan dengan \`show interfaces trunk\`.
3. Buktikan PC satu VLAN beda switch saling ping, sedangkan antar VLAN gagal.
4. Pindahkan semua port tidak terpakai ke VLAN 999 dan matikan, lalu tunjukkan hasilnya di \`show interfaces status\`.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan fungsi VLAN dan perbedaan access serta trunk
- [ ] Saya dapat membuat VLAN dan menetapkan access port
- [ ] Saya dapat mengonfigurasi trunk 802.1Q dengan native dan allowed VLAN
- [ ] Saya dapat memverifikasi dan memecahkan masalah VLAN
`,"../content/network/vpn-site-to-site-gre-ipsec.md":`---
title: VPN Site-to-Site dengan GRE dan IPsec
month: 2027-03
order: 4
difficulty: Menengah
duration: 70 menit
prerequisites: Static/default route, OSPF single-area, NAT/PAT, dan ACL
summary: Menghubungkan dua situs lewat jaringan publik dengan tunnel GRE yang diamankan IPsec (ISAKMP policy, transform set, crypto map atau tunnel protection), routing melalui tunnel, serta verifikasi dan troubleshooting.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan fungsi VPN site-to-site dan perbedaan GRE, IPsec, dan GRE over IPsec.
- Mengonfigurasi tunnel GRE antara dua router.
- Mengamankan tunnel GRE dengan IPsec (IKEv1, transform set, dan IPsec profile).
- Merutekan jaringan kedua situs melalui tunnel dengan routing statis atau OSPF.
- Memverifikasi tunnel dan memperbaiki kesalahan umum.

## Prasyarat

- Materi Static dan Default Route serta OSPF Single-Area.
- Materi NAT, Statis, Dinamis, dan PAT.
- Router Cisco dengan image yang mendukung fitur keamanan (\`securityk9\`) pada simulator.

## Penjelasan Konsep

**VPN site-to-site** menghubungkan dua jaringan internal yang berjauhan lewat jaringan publik seolah-olah berada pada satu jaringan privat. Dua teknologi yang sering digabung:

| Teknologi | Kelebihan | Keterbatasan |
|---|---|---|
| GRE | Dapat membawa multicast sehingga mendukung routing dinamis (OSPF) | Tidak terenkripsi |
| IPsec | Enkripsi, autentikasi, dan integritas data | Pada mode dasar hanya membawa unicast IP |
| GRE over IPsec | Routing dinamis dan data terenkripsi | Konfigurasi lebih panjang dan overhead lebih besar |

IPsec dengan IKEv1 bekerja dua fase:

| Fase | Tujuan | Komponen konfigurasi |
|---|---|---|
| Fase 1 (ISAKMP) | Membangun kanal aman antar router dan autentikasi | \`crypto isakmp policy\`, pre-shared key |
| Fase 2 (IPsec) | Mengamankan data yang melewati tunnel | \`crypto ipsec transform-set\`, \`crypto ipsec profile\` |

Parameter fase 1 harus **identik** di kedua router: enkripsi, hash, autentikasi, grup Diffie-Hellman, dan pre-shared key.

> [!WARNING]
> Jika router dipasangi ACL atau NAT di interface sisi ISP, izinkan protokol GRE (IP protocol 47), ISAKMP (UDP 500), dan ESP (IP protocol 50). Tanpa izin ini, tunnel tidak akan terbentuk.

## Contoh Praktis

Kantor pusat (\`R1\`) dan kantor cabang (\`R3\`) terhubung melalui router ISP (\`ISP\`).

\`\`\`topology
title: VPN Site-to-Site (GRE over IPsec)
subtitle: Tunnel terenkripsi menghubungkan LAN Kantor Pusat dan Kantor Cabang melewati jaringan publik
node isp [cloud] "ISP / Internet" @ 1,0
node r1 [router] "R1 (Pusat)" ip: Tunnel0 + IPsec @ 0,1
node r3 [router] "R3 (Cabang)" ip: Tunnel0 + IPsec @ 2,1
node lan1 [switch] "LAN Pusat" @ 0,2
node lan3 [switch] "LAN Cabang" @ 2,2
link r1 -- isp "WAN Pusat"
link r3 -- isp "WAN Cabang"
link r1 -. r3 "GRE / IPsec Tunnel"
link r1 -- lan1 "Privat Pusat"
link r3 -- lan3 "Privat Cabang"
note: Garis putus-putus menggambarkan tunnel logis terenkripsi yang berjalan di atas jaringan ISP publik.
\`\`\`

| Perangkat | Interface | IP Address | Keterangan |
|---|---|---|---|
| \`R1\` | \`Gi0/2\` | \`203.0.113.2/30\` | Sisi ISP pusat |
| \`R1\` | \`Gi0/1\` | \`192.168.30.1/24\` | LAN pusat (server) |
| \`R3\` | \`Gi0/2\` | \`198.51.100.2/30\` | Sisi ISP cabang |
| \`R3\` | \`Gi0/1\` | \`192.168.50.1/24\` | LAN cabang |
| \`R1\` | \`Tunnel0\` | \`10.255.255.1/30\` | Ujung tunnel pusat |
| \`R3\` | \`Tunnel0\` | \`10.255.255.2/30\` | Ujung tunnel cabang |

Router \`ISP\` sudah merutekan antara \`203.0.113.0/30\` dan \`198.51.100.0/30\`, sehingga \`203.0.113.2\` dan \`198.51.100.2\` dapat saling diping. Kebutuhan: PC cabang (\`192.168.50.10\`) dapat mengakses \`srv1\` (\`192.168.30.10\`) lewat tunnel terenkripsi, tanpa melewati NAT.

## Perintah dan Konfigurasi

### 1. Memastikan konektivitas sisi publik

\`\`\`text
R1#ping 198.51.100.2 source 203.0.113.2
R3#ping 203.0.113.2 source 198.51.100.2
\`\`\`

Jangan lanjut sebelum kedua ping berhasil. GRE dan IPsec bergantung pada konektivitas ini.

### 2. Tunnel GRE pada \`R1\`

\`\`\`text
configure terminal
interface Tunnel0
 ip address 10.255.255.1 255.255.255.252
 tunnel source GigabitEthernet0/2
 tunnel destination 198.51.100.2
 tunnel mode gre ip
 no shutdown
 end
\`\`\`

### 3. Tunnel GRE pada \`R3\`

\`\`\`text
configure terminal
interface Tunnel0
 ip address 10.255.255.2 255.255.255.252
 tunnel source GigabitEthernet0/2
 tunnel destination 203.0.113.2
 tunnel mode gre ip
 no shutdown
 end
\`\`\`

Uji sebelum IPsec:

\`\`\`text
R1#ping 10.255.255.2
\`\`\`

### 4. Routing melalui tunnel

Dengan routing statis, di \`R1\`:

\`\`\`text
configure terminal
ip route 192.168.50.0 255.255.255.0 10.255.255.2
end
\`\`\`

Di \`R3\`:

\`\`\`text
configure terminal
ip route 192.168.30.0 255.255.255.0 10.255.255.1
end
\`\`\`

Jika ingin memakai OSPF, umumkan jaringan LAN dan tunnel pada area yang sama:

\`\`\`text
configure terminal
router ospf 1
 network 10.255.255.0 0.0.0.3 area 0
 network 192.168.30.0 0.0.0.255 area 0
 passive-interface GigabitEthernet0/1
 end
\`\`\`

Di \`R3\`, ganti dengan \`network 192.168.50.0 0.0.0.255 area 0\`.

> [!NOTE]
> Jangan merutekan alamat tujuan tunnel (\`198.51.100.2\` atau \`203.0.113.2\`) melalui tunnel itu sendiri. Rute tersebut harus tetap lewat jaringan ISP, jika tidak tunnel akan saling bergantung dan terus naik turun (*recursive routing*).

### 5. Mengamankan dengan IPsec pada kedua router

Parameter berikut dipasang **sama** pada \`R1\` dan \`R3\`, kecuali alamat peer:

\`\`\`text
configure terminal
crypto isakmp policy 10
 encryption aes 256
 hash sha256
 authentication pre-share
 group 14
 lifetime 86400
 exit
\`\`\`

Pada \`R1\`:

\`\`\`text
crypto isakmp key RahasiaVPN123 address 198.51.100.2
\`\`\`

Pada \`R3\`:

\`\`\`text
crypto isakmp key RahasiaVPN123 address 203.0.113.2
\`\`\`

Lalu pada **kedua** router:

\`\`\`text
crypto ipsec transform-set TS-VPN esp-aes 256 esp-sha256-hmac
 mode transport
 exit
crypto ipsec profile PROFIL-VPN
 set transform-set TS-VPN
 exit
interface Tunnel0
 tunnel protection ipsec profile PROFIL-VPN
 end
copy running-config startup-config
\`\`\`

\`mode transport\` cukup karena GRE sudah menambahkan header IP baru, sehingga enkapsulasi IPsec tidak perlu menambah header lagi.

> [!TIP]
> Jika image simulator tidak mendukung algoritma tertentu (misalnya \`sha256\` atau \`group 14\`), turunkan ke \`sha\` dan \`group 2\`. Nilai ini harus sama di kedua router.

### 6. Verifikasi

\`\`\`text
show interfaces Tunnel0
show crypto isakmp sa
show crypto ipsec sa
show ip route
show ip ospf neighbor
\`\`\`

Dari PC cabang:

\`\`\`bash
ping 192.168.30.10
tracert 192.168.30.10
\`\`\`

Pada \`tracert\`, hop pertama setelah gateway cabang adalah \`10.255.255.1\`, tanda lalu lintas melewati tunnel.

## Output yang Diharapkan

\`\`\`text
R1#show crypto isakmp sa
IPv4 Crypto ISAKMP SA
dst             src             state          conn-id status
198.51.100.2    203.0.113.2     QM_IDLE           1001 ACTIVE
\`\`\`

\`\`\`text
R1#show crypto ipsec sa | include pkts
    #pkts encaps: 28, #pkts encrypt: 28, #pkts digest: 28
    #pkts decaps: 28, #pkts decrypt: 28, #pkts digest: 28
\`\`\`

\`\`\`text
R1#show interfaces Tunnel0 | include Tunnel0|protocol
Tunnel0 is up, line protocol is up
\`\`\`

Status \`QM_IDLE\` menandakan fase 1 berhasil. Angka \`encaps\` dan \`decaps\` bertambah setiap kali PC cabang mengakses \`srv1\`. Jika angka tidak naik, lalu lintas tidak melewati tunnel.

## Kesalahan Umum

- **Konektivitas publik belum berfungsi:** Tunnel tidak terbentuk. Uji ping antar alamat sumber dan tujuan tunnel terlebih dahulu.
- **Tujuan dan sumber tunnel tertukar:** Tunnel \`up\` di satu sisi, tetapi tidak ada balasan.
- **Parameter ISAKMP tidak sama:** \`show crypto isakmp sa\` kosong atau berstatus \`MM_NO_STATE\`.
- **Pre-shared key berbeda:** Fase 1 gagal. Periksa ejaan dan alamat peer.
- **Transform set berbeda:** Fase 2 gagal walaupun fase 1 berhasil.
- **Rute menuju alamat tujuan tunnel lewat tunnel:** Tunnel naik turun dan muncul pesan \`recursive routing\`.
- **Tidak ada rute ke LAN seberang:** Tunnel \`up\` tetapi ping antar LAN gagal.
- **ACL atau NAT memblokir GRE, ESP, atau UDP 500:** Tunnel tidak mau terbentuk.
- **Lalu lintas tunnel ikut terkena NAT:** Tambahkan pengecualian pada ACL NAT agar jaringan seberang tidak di-NAT.

## Troubleshooting

Jika PC cabang tidak dapat mengakses server pusat:

1. \`ping\` antar alamat publik (\`203.0.113.2\` dan \`198.51.100.2\`). Jika gagal, perbaiki routing ISP.
2. \`show interfaces Tunnel0\` pada kedua router dan pastikan \`up/up\`.
3. \`ping 10.255.255.2\` dari \`R1\`. Jika gagal, periksa tunnel source/destination serta ACL.
4. \`show crypto isakmp sa\` untuk memastikan status \`QM_IDLE\`.
5. \`show crypto ipsec sa\` dan perhatikan counter \`encaps\` dan \`decaps\`.
6. \`show ip route\` untuk memastikan rute ke LAN seberang mengarah ke alamat tunnel.
7. \`debug crypto isakmp\` sebentar untuk melihat alasan kegagalan fase 1, lalu \`undebug all\`.

## Latihan Praktik

1. Bangun tunnel GRE antara \`R1\` dan \`R3\`, lalu buktikan kedua ujung tunnel saling ping.
2. Rutekan LAN pusat dan LAN cabang melalui tunnel, lalu buktikan PC cabang dapat mengakses server pusat.
3. Aktifkan IPsec dan buktikan \`show crypto isakmp sa\` berstatus \`QM_IDLE\` serta counter \`encaps\` bertambah.
4. Ubah pre-shared key di salah satu router, amati kegagalannya, lalu pulihkan.
5. Ganti routing statis dengan OSPF melalui tunnel dan buktikan lewat \`show ip ospf neighbor\`.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan perbedaan GRE, IPsec, dan GRE over IPsec
- [ ] Saya dapat mengonfigurasi tunnel GRE antara dua router
- [ ] Saya dapat mengamankan tunnel dengan ISAKMP, transform set, dan IPsec profile
- [ ] Saya dapat merutekan LAN kedua situs melalui tunnel
- [ ] Saya dapat membaca status SA dan memperbaiki kegagalan tunnel
`,"../content/network/vtp-v2-sinkronisasi-vlan.md":`---
title: VTP Versi 2 untuk Sinkronisasi VLAN Antar Switch
month: 2027-01
order: 5
difficulty: Menengah
duration: 45 menit
prerequisites: VLAN, access port, trunking 802.1Q, dan EtherChannel
summary: Menyinkronkan database VLAN antar switch Cisco dengan VTPv2 (domain, password, mode server/client/transparent, primary server), membuat VLAN bernama dari satu switch, serta memverifikasi dan memperbaiki masalah revision number.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan fungsi VTP dan perbedaan mode server, client, dan transparent.
- Mengonfigurasi VTP versi 2 dengan domain dan password.
- Menetapkan satu switch sebagai VTP primary server dan membuat VLAN dari switch tersebut.
- Memverifikasi sinkronisasi dan memahami risiko configuration revision number.

## Prasyarat

- Materi VLAN, Access Port, dan Trunking 802.1Q.
- Materi STP/RSTP dan EtherChannel (link antar switch sudah berupa trunk).

## Penjelasan Konsep

**VTP (VLAN Trunking Protocol)** adalah protokol milik Cisco yang menyebarkan database VLAN lewat link trunk, sehingga VLAN cukup dibuat di satu switch lalu disalin otomatis ke switch lain dalam domain yang sama.

| Mode | Boleh membuat/ubah VLAN | Menyimpan database | Meneruskan advertisement |
|---|---|---|---|
| Server (bawaan) | Ya | Ya | Ya |
| Client | Tidak | Tidak (ikut server) | Ya |
| Transparent | Ya (lokal saja) | Ya (lokal) | Ya (hanya meneruskan) |
| Off | Ya (lokal saja) | Ya | Tidak |

Syarat dua switch bertukar informasi VTP:

1. Link di antaranya berupa **trunk**.
2. **Nama domain** sama (peka huruf besar-kecil).
3. **Password** sama (bila dipakai).
4. Versi VTP kompatibel.

Setiap perubahan VLAN menaikkan **configuration revision number**. Switch dengan revision lebih tinggi menimpa database switch lain dalam domain yang sama.

> [!WARNING]
> Menyambungkan switch lama dengan revision number tinggi dan domain yang sama dapat menghapus seluruh VLAN di jaringan. Sebelum menyambungkan switch bekas, ubah modenya ke \`transparent\` atau ganti nama domain agar revision kembali 0.

**VTP primary server** adalah switch yang diizinkan mengirim advertisement yang diterima semua perangkat. Pada VTPv2 statusnya ditetapkan lewat perintah privileged EXEC \`vtp primary\`.

VTP versi 2 menambah dukungan Token Ring, konsistensi pemeriksaan, dan meneruskan advertisement meski versi/domain tidak dikenali pada mode transparent. VTP hanya menyebarkan VLAN **normal-range** (1-1005).

## Contoh Praktis

Tiga switch terhubung segitiga. \`SW3\` menjadi VTP primary server dan switch lain menjadi client. Port \`Fa0/1\` dan \`Fa0/2\` pada \`SW3\` diakses oleh server dan client.

\`\`\`topology
title: Topologi VTP Versi 2
subtitle: SW3 sebagai primary server, SW1 dan SW2 sebagai client
zone "VTP Domain wsc2022.id" 0,0 2,1
node sw1 [switch] "SW1" ip: VTP Client @ 0,0
node sw2 [switch] "SW2" ip: VTP Client @ 2,0
node sw3 [switch] "SW3" ip: VTP Primary Server @ 1,1
node srv [server] "HQ-SRV" ip: VLAN 10 @ 0,2
node cli [pc] "HQ-CLI" ip: VLAN 20 @ 2,2
link sw1 == sw2 "EtherChannel Po1 (Trunk)"
link sw1 -- sw3 "Fa0/22 (Trunk)"
link sw2 -- sw3 "Fa0/21 (Trunk)"
link sw3 -- srv "Fa0/1 Â· VLAN 10"
link sw3 -- cli "Fa0/2 Â· VLAN 20"
note: Seluruh link antar switch harus trunk agar advertisement VTP dapat lewat.
\`\`\`

| Parameter | Nilai |
|---|---|
| Versi | 2 |
| Nama domain | \`wsc2022.id\` |
| Password | \`Skills39\` |
| Primary server | \`SW3\` |
| VLAN 10 | \`HQ10\` |
| VLAN 20 | \`HQ20\` |

## Perintah dan Konfigurasi

### 1. Memastikan semua link antar switch berupa trunk

\`\`\`text
show interfaces trunk
\`\`\`

### 2. Konfigurasi pada \`SW3\` (server)

\`\`\`text
configure terminal
vtp domain wsc2022.id
vtp password Skills39
vtp version 2
vtp mode server
end
\`\`\`

### 3. Konfigurasi pada \`SW1\` dan \`SW2\` (client)

\`\`\`text
configure terminal
vtp domain wsc2022.id
vtp password Skills39
vtp version 2
vtp mode client
end
\`\`\`

### 4. Menetapkan primary server

Pada \`SW3\` dari mode privileged EXEC (bukan mode konfigurasi):

\`\`\`text
vtp primary vlan force
\`\`\`

Konfirmasi bila diminta. Perintah \`vtp primary\` tanpa kata kunci \`vlan\` memakai konteks yang sama; pada Packet Tracer perintah ini mungkin tidak tersedia, dan switch dengan mode \`server\` tetap berfungsi sebagai sumber advertisement.

### 5. Membuat VLAN dari server

Pada \`SW3\` saja:

\`\`\`text
configure terminal
vlan 10
 name HQ10
vlan 20
 name HQ20
 exit
interface FastEthernet0/1
 switchport mode access
 switchport access vlan 10
interface FastEthernet0/2
 switchport mode access
 switchport access vlan 20
 end
copy running-config startup-config
\`\`\`

Switch client menerima VLAN beserta namanya, tetapi **penempatan port access tetap dikonfigurasi manual** di masing-masing switch.

### 6. Verifikasi

\`\`\`text
show vtp status
show vtp password
show vlan brief
show interfaces trunk
\`\`\`

## Output yang Diharapkan

\`\`\`text
SW1#show vtp status
VTP Version capable             : 1 to 3
VTP version running             : 2
VTP Domain Name                 : wsc2022.id
VTP Pruning Mode                : Disabled
VTP Traps Generation            : Disabled
Configuration Revision          : 4
Number of existing VLANs        : 7
VTP Operating Mode              : Client
\`\`\`

\`\`\`text
SW1#show vlan brief
VLAN Name                             Status    Ports
---- -------------------------------- --------- -------------------------------
10   HQ10                             active
20   HQ20                             active
\`\`\`

VLAN \`HQ10\` dan \`HQ20\` muncul di \`SW1\` dan \`SW2\` tanpa dibuat secara manual, dan nilai *Configuration Revision* sama di semua switch.

## Kesalahan Umum

- **Domain atau password berbeda satu huruf:** VLAN tidak tersinkron tanpa pesan galat.
- **Link antar switch bukan trunk:** Advertisement VTP tidak lewat.
- **Mencoba membuat VLAN di switch client:** Perintah ditolak.
- **Menyambungkan switch bekas dengan revision tinggi:** Database VLAN seluruh jaringan tertimpa.
- **Versi VTP berbeda:** Switch versi 1 dan versi 2 tidak bertukar dengan benar.
- **Mengira port access ikut tersinkron:** VTP hanya menyalin VLAN, bukan penempatan port.
- **Lupa mengatur domain sebelum mode client:** Switch client tidak menerima apa pun karena domain masih kosong.

## Troubleshooting

Jika VLAN tidak muncul di switch client:

1. \`show interfaces trunk\` untuk memastikan link berupa trunk dan VLAN diizinkan.
2. \`show vtp status\` pada server dan client, lalu bandingkan domain, versi, dan revision.
3. Samakan password dengan \`vtp password\`, lalu periksa \`show vtp password\`.
4. Pastikan switch client tidak berada pada mode \`transparent\` atau \`off\`.
5. Buat atau ubah satu VLAN di server agar revision naik, lalu periksa ulang client.

## Latihan Praktik

1. Konfigurasikan VTPv2 dengan domain \`wsc2022.id\` dan password \`Skills39\`, \`SW3\` sebagai server dan lainnya client.
2. Buat VLAN 10 (\`HQ10\`) dan VLAN 20 (\`HQ20\`) hanya di \`SW3\`, lalu buktikan muncul di switch lain.
3. Tempatkan \`Fa0/1\` dan \`Fa0/2\` pada VLAN yang benar dan buktikan lewat \`show vlan brief\`.
4. Ubah password salah satu client, amati VLAN baru tidak lagi tersinkron, lalu pulihkan.
5. Ubah mode salah satu switch menjadi transparent dan amati perilaku \`show vtp status\`.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan perbedaan mode server, client, dan transparent
- [ ] Saya dapat mengonfigurasi domain, password, dan versi VTP
- [ ] Saya dapat membuat VLAN dari server dan melihatnya di client
- [ ] Saya memahami risiko configuration revision number
`,"../content/troubleshooting/_modul.md":`---\r
title: Network Troubleshooting - Packet Tracer\r
shortTitle: Troubleshooting\r
difficulty: Pemula\r
summary: Pengantar pendekatan terstruktur untuk mengumpulkan gejala, melokalisasi gangguan, memeriksa bukti, dan memverifikasi pemulihan jaringan pada Cisco Packet Tracer.\r
---\r
\r
- Pengantar metodologi troubleshooting sistem dan jaringan\r
`,"../content/troubleshooting/pengantar-troubleshooting-sistem-jaringan.md":`---\r
title: Pengantar Troubleshooting Sistem dan Jaringan\r
month: 2027-06\r
order: 1\r
difficulty: Pemula\r
duration: 40 menit\r
prerequisites: Memahami perintah dasar Debian, alamat IP, dan konsep jaringan dasar\r
summary: Mengenal alur troubleshooting yang sistematis, pemeriksaan berlapis, penggunaan bukti baca-saja, dan pencatatan hasil sebelum mengubah konfigurasi.\r
---\r
\r
## Tujuan Belajar\r
\r
Setelah mempelajari sub bab ini, peserta mampu:\r
\r
- Menjelaskan tahapan troubleshooting dari gejala hingga verifikasi pemulihan.\r
- Mengelompokkan gangguan berdasarkan lapisan jaringan atau komponen sistem.\r
- Memilih pemeriksaan baca-saja yang sesuai sebelum mengubah konfigurasi.\r
- Mencatat temuan, hipotesis, tindakan, dan hasil secara ringkas.\r
\r
## Prasyarat\r
\r
- Mengenal perintah CLI dasar Debian dan status layanan \`systemd\`.\r
- Memahami alamat IP, gateway, DNS, interface, dan konsep dasar OSI/TCP-IP.\r
- Mengetahui perintah verifikasi dasar Cisco IOS.\r
\r
## Penjelasan Konsep\r
\r
Troubleshooting adalah proses mencari penyebab gangguan berdasarkan bukti, bukan menebak konfigurasi lalu mengubah banyak hal sekaligus. Mulailah dengan mendefinisikan masalah yang dapat diamati: layanan apa yang gagal, siapa yang terdampak, kapan masalah dimulai, dan apakah gangguan terjadi terus-menerus atau sesekali.\r
\r
Alur dasar yang dapat digunakan:\r
\r
1. **Tentukan dampak dan ruang lingkup:** satu client, satu VLAN, satu server, atau seluruh jaringan.\r
2. **Kumpulkan gejala dan kondisi awal:** catat pesan error, waktu kejadian, perubahan terakhir, dan perangkat yang masih berfungsi.\r
3. **Periksa dari lapisan terendah yang relevan:** koneksi fisik/link, interface dan IP, routing, DNS, lalu layanan/aplikasi.\r
4. **Buat hipotesis yang bisa diuji:** pilih pemeriksaan yang dapat membuktikan atau menolak satu kemungkinan.\r
5. **Ubah satu hal pada satu waktu:** minta persetujuan bila perubahan berdampak, catat nilai awal, dan siapkan cara mengembalikan perubahan.\r
6. **Verifikasi dari sisi yang terdampak:** pastikan layanan pulih, uji ulang alur yang gagal, dan dokumentasikan hasilnya.\r
\r
> [!IMPORTANT]\r
> Pada tahap pengumpulan bukti, utamakan perintah baca-saja. Jangan menjalankan perintah yang mengubah konfigurasi atau menghapus data sebelum dampak dan rencana pemulihannya dipahami.\r
\r
## Contoh Praktis\r
\r
Client tidak dapat mengakses situs internal melalui nama \`portal.lab\`. Server terlihat hidup, tetapi penyebabnya belum diketahui. Jangan langsung mengganti DNS atau me-restart semua perangkat. Catat client yang terdampak, alamat server yang diharapkan, hasil resolusi nama, konektivitas IP, status web server, dan perubahan terakhir.\r
\r
## Perintah dan Konfigurasi\r
\r
### Pemeriksaan awal Debian\r
\r
Perintah berikut mengumpulkan informasi tanpa mengubah konfigurasi:\r
\r
\`\`\`bash\r
ip -br link\r
ip -br address\r
ip route\r
getent hosts portal.lab\r
ss -tulpn\r
systemctl status nginx --no-pager\r
journalctl -u nginx -n 30 --no-pager\r
\`\`\`\r
\r
Pilih pemeriksaan sesuai gejala. Contohnya, \`ip route\` membantu memeriksa gateway, \`getent hosts\` menunjukkan hasil resolusi nama yang digunakan sistem, dan \`journalctl\` menampilkan log layanan.\r
\r
### Pemeriksaan awal Cisco IOS\r
\r
\`\`\`text\r
show ip interface brief\r
show ip route\r
show interfaces status\r
show vlan brief\r
\`\`\`\r
\r
Hasil perintah perlu dibaca dalam konteks topologi dan kondisi normal yang diharapkan. Satu keluaran saja biasanya belum cukup untuk memastikan akar masalah.\r
\r
### Catatan investigasi\r
\r
| Waktu | Gejala dan dampak | Pemeriksaan/bukti | Hipotesis | Tindakan dan verifikasi |\r
|---|---|---|---|---|\r
| Catat waktu | Apa yang gagal dan siapa yang terdampak | Perintah atau pesan yang diamati | Kemungkinan yang akan diuji | Isi setelah tindakan disetujui |\r
\r
## Output yang Diharapkan\r
\r
- Peserta memiliki urutan pemeriksaan yang dimulai dari gejala dan bukti.\r
- Gangguan dapat dikelompokkan sebagai masalah link, IP/routing, DNS, layanan, atau aplikasi.\r
- Catatan investigasi memisahkan fakta yang diamati dari hipotesis.\r
- Sebelum perubahan dilakukan, kondisi awal dan rencana verifikasi/pemulihan sudah diketahui.\r
\r
## Kesalahan Umum\r
\r
- **Mengubah banyak konfigurasi sekaligus:** penyebab sebenarnya menjadi sulit ditemukan dan perubahan yang membantu tidak dapat diidentifikasi.\r
- **Menganggap ping gagal selalu berarti server mati:** ICMP dapat dibatasi, sementara layanan tertentu tetap berjalan.\r
- **Langsung me-restart layanan:** bukti awal bisa hilang dan gangguan sementara dapat tertutup tanpa akar masalah diketahui.\r
- **Tidak mencatat kondisi awal:** perubahan tidak dapat dibandingkan atau dikembalikan dengan yakin.\r
- **Mengambil kesimpulan dari satu perintah:** pemeriksaan perlu saling mendukung dan sesuai dengan ruang lingkup gangguan.\r
\r
## Troubleshooting\r
\r
Jika hasil pemeriksaan belum cukup untuk menentukan penyebab:\r
\r
1. Persempit ruang lingkup dengan membandingkan satu client/perangkat yang gagal dan satu yang berfungsi.\r
2. Catat output, waktu, alamat sumber/tujuan, dan pesan error yang tepat.\r
3. Lanjutkan ke lapisan berikutnya hanya setelah lapisan yang lebih rendah menunjukkan kondisi yang diharapkan.\r
4. Minta bantuan atau hentikan perubahan jika tindakan berisiko memutus akses atau menghilangkan data.\r
\r
## Latihan Praktik\r
\r
1. Gunakan skenario: satu client tidak dapat membuka \`portal.lab\`, sedangkan client lain berhasil.\r
2. Susun daftar pemeriksaan baca-saja untuk client, jalur IP, DNS, dan status layanan web.\r
3. Isi tabel investigasi dengan minimal tiga fakta yang perlu dikumpulkan dan dua hipotesis yang dapat diuji.\r
4. Jelaskan cara memverifikasi pemulihan tanpa mengubah lebih dari satu hal pada satu waktu.\r
\r
## Checklist Pengetahuan\r
\r
- [ ] Saya dapat memisahkan gejala, fakta, dan hipotesis.\r
- [ ] Saya dapat memilih pemeriksaan awal Debian atau Cisco IOS yang bersifat baca-saja.\r
- [ ] Saya memahami urutan pemeriksaan dari link/IP hingga layanan.\r
- [ ] Saya selalu menyiapkan verifikasi dan rencana pemulihan sebelum mengubah konfigurasi.\r
`}),m=Object.assign({"../content/labs/_template.md":`---
title: Lab XX: Judul Praktikum
track: linux
month: 2027-01
order: 1
difficulty: Pemula
duration: 45 menit
tools: VirtualBox/VMware, ISO Debian 12, Terminal SSH
summary: Ringkasan singkat tujuan praktikum yang akan dikerjakan di lab.
---

## Tujuan Lab

- Peserta mampu menyiapkan lingkungan dan menyelesaikan konfigurasi sesuai requirement.
- Peserta mampu memverifikasi hasil kerja menggunakan perintah diagnostik.

## Alat yang Dibutuhkan

- Perangkat 1
- Perangkat 2

## Topologi dan Lingkungan

Jelaskan detail IP, hostname, dan hubungan antar perangkat pada lab ini.

## Soal Praktik

Tuliskan tugas yang harus diselesaikan peserta secara mandiri. Jangan menuliskan urutan konfigurasi atau perintah.

- Tugas konfigurasi 1.
- Tugas konfigurasi 2.
- Tugas verifikasi 1.

## Hasil yang Diharapkan

Jelaskan kondisi akhir yang menandakan lab berhasil.

## Kriteria Penilaian

- [ ] Kriteria 1
- [ ] Kriteria 2
`,"../content/labs/lab-01-setup-dasar-debian-ssh.md":'---\ntitle: Lab 01: Setup Dasar Debian Server, IP Statis, dan SSH\ntrack: linux\nmonth: 2026-12\norder: 1\ndifficulty: Pemula\nduration: 45 menit\ntools: VirtualBox / VMware, Debian 12 Server, Terminal Client (SSH)\nsummary: Praktik membangun server Debian awal dengan hostname sesuai ketentuan, IP statis /26, user non-root, dan akses SSH yang terverifikasi.\n---\n\n## Tujuan Lab\n\nPada akhir praktikum ini, peserta harus menyelesaikan konfigurasi dasar server Debian tanpa akses desktop GUI sehingga siap dikelola secara remote menggunakan SSH.\n\n## Alat yang Dibutuhkan\n\n- 1 unit Virtual Machine **Debian 12 Server** (mode network Bridge atau Host-Only/Internal Network yang terhubung ke PC client/simulator)\n- 1 unit **PC Client / Host** dengan aplikasi terminal (`ssh`)\n- Akses repositori Debian (ISO DVD atau mirror internet) untuk instalasi paket `openssh-server`\n\n## Topologi dan Lingkungan\n\n```topology\ntitle: Lab 01 — Setup Dasar Debian Server & SSH\nsubtitle: Gateway simulasi terhubung ke Debian Server dalam subnet /26\nnode r1 [router] "R1 (Gateway)" ip: 192.168.10.1/26 @ 0,0\nnode srv [linux] "Debian Server" ip: IP Statis /26 @ 1,0\nnode pc [pc] "PC-Admin" ip: SSH Client @ 2,0\nlink r1 -- srv "LAN /26"\nlink srv -. pc "SSH :22"\nnote: Pastikan akun non-root dapat login SSH dan gateway dapat di-ping dari Debian Server.\n```\n\n| Perangkat | Interface | IP Address | Prefix / Mask | Gateway |\n|---|---|---|---|---|\n| `R1` (Simulasi Gateway) | `Gi0/0` | `192.168.10.1` | `/26` (`255.255.255.192`) | — |\n| `srv1` (Debian Server) | `ens33` | `192.168.10.10` | `/26` (`255.255.255.192`) | `192.168.10.1` |\n| `PC-Client` | `eth0` | `192.168.10.20` | `/26` (`255.255.255.192`) | `192.168.10.1` |\n\n## Soal Praktik\n\nKerjakan konfigurasi server Debian sesuai data pada tabel topologi secara mandiri. Peserta bebas menentukan cara dan urutan kerja yang digunakan.\n\n- Ubah identitas server menjadi `srv1`.\n- Buat akun administrasi non-root dengan nama `peserta`.\n- Konfigurasikan alamat IP statis `192.168.10.10/26` pada interface VM, dengan gateway `192.168.10.1`.\n- Pastikan alamat IP dan konfigurasi jaringan tetap aktif setelah server reboot.\n- Pasang dan aktifkan layanan SSH server agar dapat digunakan untuk administrasi remote.\n- Pastikan SSH dapat menerima koneksi pada port TCP `22`.\n- Verifikasi konektivitas dan akses login jarak jauh dari PC Client.\n\n## Hasil yang Diharapkan\n\n- Perintah `hostname` menghasilkan `srv1`.\n- Interface `ens33` berstatus `UP` dan memiliki alamat `192.168.10.10/26` dengan `brd 192.168.10.63`.\n- Default route mengarah ke `192.168.10.1`.\n- Layanan `ssh` berstatus `active` pada port TCP `22`.\n- `PC-Client` berhasil melakukan ping dan masuk ke shell Debian menggunakan `ssh peserta@192.168.10.10`.\n\n## Kriteria Penilaian\n\n- [ ] Hostname server terbaca tepat `srv1` secara permanen setelah reboot\n- [ ] Alamat IP statis `192.168.10.10/26` dan gateway `192.168.10.1` aktif dan bertahan setelah reboot\n- [ ] Akun `peserta` berhasil login jarak jauh melalui SSH dari PC Client\n- [ ] Layanan `ssh` aktif (`enabled` dan `active`) serta terverifikasi pada port `22`\n',"../content/labs/lab-02-subnetting-dan-ssh-cisco.md":"---\ntitle: Lab 02: Subnetting /26 dan Konfigurasi SSH Router Cisco\ntrack: network\nmonth: 2026-12\norder: 2\ndifficulty: Pemula\nduration: 45 menit\ntools: Cisco Packet Tracer / GNS3 / EVE-NG, Router Cisco IOS, Switch Layer 2\nsummary: Praktik merancang alokasi subnet /26 dari blok 192.168.10.0/24, mengonfigurasi interface router Cisco, dan mengamankan akses remote lewat SSHv2.\n---\n\n## Tujuan Lab\n\nPeserta mampu menerjemahkan tabel rencana subnetting menjadi konfigurasi nyata pada router Cisco IOS, menguji konektivitas antar host dalam segmen, dan mengelola router melalui SSH versi 2.\n\n## Alat yang Dibutuhkan\n\n- Simulator jaringan **Cisco Packet Tracer** atau **GNS3 / EVE-NG**\n- 1 unit Router Cisco (`R1`), 1 unit Switch (`SW1`), 1 server/PC (`srv1`), 1 PC Client (`PC-Client`)\n- Kabel straight-through UTP (virtual)\n\n## Topologi dan Lingkungan\n\n![Topologi lab dasar](images/topologi-dasar.svg)\n\nBlok jaringan awal `192.168.10.0/24` dipecah menjadi 4 subnet `/26`. Lab ini menggunakan **Subnet 1 (`192.168.10.0/26`)**:\n\n| Perangkat | Port | IP Address | Subnet Mask | Default Gateway |\n|---|---|---|---|---|\n| `R1` | `Gi0/0` | `192.168.10.1` | `255.255.255.192` | — |\n| `SW1` | Port akses default | (Layer 2 pass-through) | — | — |\n| `srv1` | `NIC` | `192.168.10.10` | `255.255.255.192` | `192.168.10.1` |\n| `PC-Client` | `NIC` | `192.168.10.20` | `255.255.255.192` | `192.168.10.1` |\n\n## Soal Praktik\n\nKerjakan seluruh konfigurasi pada topologi secara mandiri. Peserta bebas menentukan cara dan urutan kerja yang digunakan.\n\n- Terapkan pembagian subnet `/26` secara konsisten pada router, server, dan PC client sesuai tabel topologi.\n- Konfigurasikan identitas dan interface gateway router `R1` sebagai `192.168.10.1/26`.\n- Aktifkan akses administrasi remote router melalui SSH versi 2.\n- Buat proteksi akses privileged EXEC dan akun lokal administrator.\n- Konfigurasikan alamat IP statis pada `srv1` dan `PC-Client`.\n- Pastikan konfigurasi tetap tersimpan dan aktif setelah router di-`reload`.\n- Verifikasi konektivitas antar seluruh perangkat dan akses SSH ke router.\n\n## Hasil yang Diharapkan\n\n- Interface `GigabitEthernet0/0` pada `R1` berstatus `up/up` dengan IP `192.168.10.1/26`.\n- Router melaporkan bahwa remote login hanya tersedia melalui SSH versi 2.\n- `PC-Client` dapat melakukan ping ke `srv1` (`192.168.10.10`) dan ke gateway `R1` (`192.168.10.1`).\n- Login jarak jauh menggunakan akun lokal `admin` berhasil dan masuk ke mode administrasi sesuai password yang ditetapkan peserta.\n- Konfigurasi tersimpan di NVRAM (`startup-config`) sehingga tetap ada saat `reload`.\n\n## Kriteria Penilaian\n\n- [ ] Pembagian subnet `/26` diterapkan konsisten pada `R1`, `srv1`, dan `PC-Client`\n- [ ] Interface `R1` aktif (`up/up`) dan ping antar seluruh perangkat berhasil 100%\n- [ ] Router hanya menerima remote login lewat SSHv2 (bukan Telnet) menggunakan user `admin`\n- [ ] Konfigurasi tersimpan di `startup-config` dan tetap aktif setelah `reload`\n","../content/labs/lab-03-multi-vlan-trunk-dan-inter-vlan.md":'---\ntitle: Lab 03: Multi-VLAN, Trunk, dan Inter-VLAN Routing\ntrack: network\nmonth: 2027-01\norder: 3\ndifficulty: Menengah\nduration: 90 menit\ntools: Cisco Packet Tracer / GNS3 / EVE-NG, Router Cisco IOS, 2 Switch Layer 2 Cisco\nsummary: Membangun jaringan tiga VLAN dengan trunk antar switch, routing antar VLAN melalui router-on-a-stick, STP/RSTP yang terkendali, EtherChannel, dan pengamanan port switch.\n---\n\n## Tujuan Lab\n\n- Peserta mampu mensegmentasi jaringan menjadi beberapa VLAN dan menghubungkannya dengan trunk 802.1Q.\n- Peserta mampu menyediakan routing antar VLAN dan memastikan topologi Layer 2 bebas loop.\n- Peserta mampu mengamankan port switch dan membuktikan seluruh konfigurasi lewat verifikasi.\n\n## Alat yang Dibutuhkan\n\n- Simulator jaringan **Cisco Packet Tracer** atau **GNS3 / EVE-NG**\n- 1 Router Cisco (`R1`), 2 Switch Layer 2 (`SW1`, `SW2`)\n- 6 PC (`PC-GURU1`, `PC-GURU2`, `PC-SISWA1`, `PC-SISWA2`, `PC-ADMIN1`, `PC-ADMIN2`)\n- Kabel straight-through dan crossover (virtual)\n\n## Topologi dan Lingkungan\n\n`R1` terhubung ke `SW1` melalui `Gi0/0`. `SW1` dan `SW2` terhubung oleh dua kabel paralel (`Fa0/23` dan `Fa0/24` pada kedua switch). `SW1` melayani `PC-GURU1`, `PC-SISWA1`, dan `PC-ADMIN1` pada `Fa0/1`-`Fa0/3`. `SW2` melayani `PC-GURU2`, `PC-SISWA2`, dan `PC-ADMIN2` pada `Fa0/1`-`Fa0/3`.\n\n```topology\ntitle: Lab 03 — Multi-VLAN, EtherChannel & Inter-VLAN\nsubtitle: Dua switch terhubung lewat bundle trunk LACP dan dirutekan oleh R1\nnode r1 [router] "R1 (ROAS)" ip: Gi0/0 Subint @ 1,0\nnode sw1 [switch] "SW1" ip: Fa0/23-24 @ 0,1\nnode sw2 [switch] "SW2" ip: Fa0/23-24 @ 2,1\nnode c1 [pc] "PC SW1" ip: VLAN 10/20/30 @ 0,2\nnode c2 [pc] "PC SW2" ip: VLAN 10/20/30 @ 2,2\nlink r1 == sw1 "Gi0/0 Trunk"\nlink sw1 == sw2 "LACP (Fa0/23-24)"\nlink sw1 -- c1 "Fa0/1-3"\nlink sw2 -- c2 "Fa0/1-3"\nnote: Bundle dua kabel fisik Fa0/23-24 dengan LACP agar bebas loop dan memiliki redundansi link.\n```\n\nRencana VLAN dan pengalamatan:\n\n| VLAN | Nama | Jaringan | Gateway (`R1`) | Rentang host |\n|---|---|---|---|---|\n| 10 | GURU | `192.168.10.0/26` | `192.168.10.1` | `.2` - `.62` |\n| 20 | SISWA | `192.168.10.64/26` | `192.168.10.65` | `.66` - `.126` |\n| 30 | ADMIN | `192.168.10.128/27` | `192.168.10.129` | `.130` - `.158` |\n| 99 | NATIVE | tidak dirutekan | â€” | â€” |\n\nPC memakai alamat statis: host pertama pada rentang untuk PC di `SW1` dan host kedua untuk PC di `SW2`. Port yang tidak terpakai harus dikarantina pada VLAN 99.\n\n## Soal Praktik\n\nKerjakan seluruh konfigurasi secara mandiri. Peserta bebas menentukan cara dan urutan kerja.\n\n- Buat VLAN 10, 20, 30, dan 99 dengan nama sesuai tabel pada kedua switch.\n- Tempatkan setiap PC pada VLAN yang sesuai dan konfigurasikan alamat IP statisnya.\n- Hubungkan `SW1` dan `SW2` dengan dua kabel yang digabung sebagai satu jalur logis memakai LACP. Jalur ini harus berupa trunk yang hanya meneruskan VLAN 10, 20, 30, dan 99 dengan VLAN 99 sebagai native.\n- Hubungkan `SW1` ke `R1` dengan trunk, lalu sediakan gateway ketiga VLAN sesuai tabel.\n- Pastikan `SW1` menjadi root bridge untuk seluruh VLAN dan gunakan mode spanning tree yang konvergen cepat. Port PC harus langsung aktif dan terlindungi dari BPDU yang tidak sah.\n- Batasi setiap port PC agar hanya menerima satu perangkat, dan MAC pertama yang terdeteksi harus tersimpan otomatis. Pelanggaran harus mematikan port.\n- Nonaktifkan port yang tidak terpakai dan pindahkan ke VLAN 99.\n- Aktifkan akses SSH versi 2 pada `SW1` dari jaringan VLAN 30 saja.\n- Simpan seluruh konfigurasi pada semua perangkat.\n- Verifikasi konektivitas lintas VLAN dan lintas switch, serta ketahanan terhadap putusnya salah satu kabel antar switch.\n\n## Hasil yang Diharapkan\n\n- Semua PC dengan VLAN yang sama dapat saling ping walaupun berada di switch berbeda.\n- Semua PC dapat melakukan ping ke gateway masing-masing dan ke PC pada VLAN lain.\n- Kedua kabel antar switch tampil sebagai satu bundel yang aktif, dan bundel tersebut berstatus trunk dengan VLAN native 99.\n- `SW1` terlihat sebagai root bridge untuk VLAN 10, 20, 30, dan 99.\n- Saat salah satu kabel antar switch diputus, konektivitas tetap berjalan tanpa putus yang berkepanjangan.\n- Menyambungkan perangkat lain pada port PC membuat port berstatus `err-disabled`.\n- SSH ke `SW1` berhasil dari VLAN 30 dan gagal dari VLAN 10 atau VLAN 20.\n- Konfigurasi tetap ada setelah perangkat di-`reload`.\n\n## Kriteria Penilaian\n\n- [ ] VLAN 10, 20, 30, dan 99 ada dengan nama benar pada kedua switch dan port PC berada pada VLAN yang tepat\n- [ ] Bundel LACP antar switch aktif, berstatus trunk, hanya meneruskan VLAN yang diminta, dan native VLAN 99\n- [ ] Routing antar VLAN berhasil untuk seluruh pasangan PC lintas VLAN dan lintas switch\n- [ ] `SW1` menjadi root bridge untuk semua VLAN dan port PC terlindungi dari loop serta BPDU liar\n- [ ] Port security satu MAC dengan pembelajaran otomatis aktif pada seluruh port PC dengan tindakan shutdown\n- [ ] Port tidak terpakai nonaktif dan berada pada VLAN 99\n- [ ] SSH versi 2 ke `SW1` hanya dapat dilakukan dari VLAN 30\n- [ ] Konfigurasi tersimpan dan tetap aktif setelah `reload`\n',"../content/labs/lab-04-storage-lvm-dan-backup-terjadwal.md":`---
title: Lab 04: Storage LVM, Mount Permanen, dan Backup Terjadwal
track: linux
month: 2027-01
order: 4
difficulty: Menengah
duration: 90 menit
tools: VMware Workstation / ESXi, ISO Debian 12, Terminal SSH
summary: Menambah beberapa disk virtual pada server Debian, membangun volume LVM, memasangnya secara permanen, mengelola layanan dengan systemd, dan mengotomasi backup dengan skrip Bash yang dijadwalkan.
---

## Tujuan Lab

- Peserta mampu menyediakan penyimpanan fleksibel menggunakan LVM dan memasangnya secara permanen.
- Peserta mampu mengotomasi tugas berulang dengan skrip Bash dan penjadwalan.
- Peserta mampu memverifikasi kondisi storage, layanan, dan log secara mandiri.

## Alat yang Dibutuhkan

- 1 VM Debian 12 Server (\`srv1\`) dengan akses SSH
- 3 disk virtual tambahan berukuran 2 GB (\`sdb\`, \`sdc\`, \`sdd\`)
- Terminal SSH pada komputer peserta

## Topologi dan Lingkungan

Server \`srv1\` memakai IP \`192.168.10.10/26\` dan sudah dapat diakses lewat SSH. Selain disk sistem, tersedia tiga disk kosong yang belum dipartisi. Tidak ada data penting pada ketiga disk tersebut.

\`\`\`topology
title: Lab 04 — Storage LVM & Backup Terjadwal
subtitle: Server Debian dengan tiga disk tambahan untuk LVM dan penjadwalan backup otomatis
node admin [pc] "Admin SSH" ip: Remote CLI @ 0,0
node srv [linux] "srv1" ip: 192.168.10.10/26 @ 1,0
node d1 [server] "Disk 1-3" ip: PV → VG → LV @ 2,0
link admin -. srv "SSH :22"
link srv -- d1 "LVM / fstab"
note: Pastikan seluruh mount point LVM tetap terpasang otomatis setelah server di-reboot.
\`\`\`

| Elemen | Nilai |
|---|---|
| Volume group | \`vg_data\` |
| Logical volume data | \`lv_data\` (3 GB, ext4) |
| Logical volume backup | \`lv_backup\` (2 GB, ext4) |
| Titik mount data | \`/data\` |
| Titik mount backup | \`/backup\` |
| Direktori sumber backup | \`/data\` dan \`/etc\` |
| Jadwal backup | Setiap hari pukul 02.00 |
| Retensi backup | 5 hari terakhir |

## Soal Praktik

Kerjakan seluruh konfigurasi secara mandiri. Peserta bebas menentukan cara dan urutan kerja.

- Gabungkan ketiga disk tambahan menjadi satu volume group bernama \`vg_data\`.
- Buat dua logical volume sesuai tabel, lalu beri filesystem ext4.
- Pasang kedua volume pada \`/data\` dan \`/backup\` sehingga tetap terpasang setelah reboot.
- Pastikan boot tetap berhasil walaupun salah satu disk tidak tersedia pada volume yang bukan sistem.
- Buat direktori \`/data/dokumen\` dan isi dengan beberapa berkas contoh.
- Buat skrip backup yang mengarsipkan \`/data\` dan \`/etc\` ke \`/backup\` dengan nama berkas memuat tanggal pembuatan.
- Skrip harus menghapus arsip yang lebih lama dari 5 hari dan mencatat hasil proses pada log sistem.
- Pasang skrip pada lokasi yang dapat dijalankan administrator dan jadwalkan sesuai tabel.
- Tambahkan kapasitas \`lv_data\` sebesar 500 MB tanpa kehilangan data yang sudah ada.
- Pastikan layanan penjadwalan aktif dan otomatis berjalan saat boot.
- Verifikasi isi arsip dengan memulihkan satu berkas ke lokasi sementara.

## Hasil yang Diharapkan

- Ketiga disk tergabung dalam \`vg_data\`, dan kedua logical volume tampil pada daftar volume.
- \`/data\` dan \`/backup\` terpasang dan tetap terpasang setelah \`reboot\`.
- Ukuran \`lv_data\` bertambah 500 MB, dan berkas pada \`/data/dokumen\` tetap utuh.
- Menjalankan skrip secara manual menghasilkan arsip bertanggal pada \`/backup\`, dan arsip lebih dari 5 hari tidak ada.
- Pencatatan hasil backup dapat ditemukan pada log sistem.
- Layanan penjadwalan berstatus aktif, dan entri jadwal tercantum untuk pukul 02.00.
- Satu berkas contoh dapat dipulihkan dari arsip dengan isi identik dengan aslinya.

## Kriteria Penilaian

- [ ] Volume group \`vg_data\` dibangun dari tiga disk dan kedua logical volume sesuai ukuran awal
- [ ] \`/data\` dan \`/backup\` terpasang permanen dan sistem tetap boot normal
- [ ] Pembesaran \`lv_data\` berhasil tanpa kehilangan data
- [ ] Skrip backup membuat arsip bertanggal, menerapkan retensi 5 hari, dan mencatat ke log sistem
- [ ] Jadwal harian pukul 02.00 terpasang dan layanan penjadwalan aktif saat boot
- [ ] Restore satu berkas dari arsip berhasil dan isinya identik
`,"../content/labs/lab-05-ospf-dhcp-relay-dan-ipv6.md":'---\ntitle: Lab 05: OSPF Multi-Router, DHCP Relay, dan IPv6 Static Route\ntrack: network\nmonth: 2027-02\norder: 5\ndifficulty: Menengah\nduration: 90 menit\ntools: Cisco Packet Tracer / GNS3 / EVE-NG, 3 Router Cisco IOS, 2 Switch Layer 2, Server Debian\nsummary: Menghubungkan tiga router dengan OSPF single-area, mendistribusikan alamat IP client lintas segmen lewat DHCP relay ke server pusat, serta menambahkan konektivitas IPv6 dengan static route.\n---\n\n## Tujuan Lab\n\n- Peserta mampu membangun routing dinamis OSPF single-area pada beberapa router dan memastikan seluruh jaringan saling terjangkau.\n- Peserta mampu menyediakan layanan alamat otomatis untuk segmen yang tidak berada satu jaringan dengan server DHCP.\n- Peserta mampu mengonfigurasi pengalamatan dan routing IPv6 sederhana serta memverifikasinya.\n\n## Alat yang Dibutuhkan\n\n- Simulator jaringan **Cisco Packet Tracer** atau **GNS3 / EVE-NG**\n- 3 Router Cisco (`R1`, `R2`, `R3`), 2 Switch Layer 2 (`SW1`, `SW2`)\n- 1 Server Debian (`srv1`) sebagai server DHCP, 2 PC Client (`PC-A`, `PC-B`)\n\n## Topologi dan Lingkungan\n\n`R1` terhubung ke `R2` dan `R2` terhubung ke `R3` melalui link point-to-point. `srv1` berada pada LAN `R1` melalui `SW1`. `PC-A` berada pada LAN `R2` dan `PC-B` berada pada LAN `R3`, masing-masing melalui `SW2` dan switch segmennya.\n\n```topology\ntitle: Lab 05 — OSPF Multi-Router, DHCP Relay & IPv6\nsubtitle: Tiga router menjalankan OSPF dengan server DHCP terpusat di segmen R1\nzone "OSPF Area 0" 0,0 2,0\nnode r1 [router] "R1" ip: Area 0 @ 0,0\nnode r2 [router] "R2" ip: Relay Helper @ 1,0\nnode r3 [router] "R3" ip: Relay Helper @ 2,0\nnode srv [linux] "srv1 (DHCP)" ip: LAN R1 @ 0,1\nnode pca [pc] "PC-A" ip: LAN R2 @ 1,1\nnode pcb [pc] "PC-B" ip: LAN R3 @ 2,1\nlink r1 -- r2 "P2P"\nlink r2 -- r3 "P2P"\nlink r1 -- srv "SW1"\nlink r2 -- pca "SW2"\nlink r3 -- pcb "SW3"\nnote: R2 dan R3 meneruskan broadcast permintaan DHCP dari client ke srv1 melalui DHCP relay.\n```\n\nPengalamatan IPv4:\n\n| Segmen | Jaringan | Alamat perangkat |\n|---|---|---|\n| LAN `R1` (server) | `192.168.30.0/24` | `R1` `.1`, `srv1` `.10` |\n| Link `R1`-`R2` | `10.0.12.0/30` | `R1` `.1`, `R2` `.2` |\n| Link `R2`-`R3` | `10.0.23.0/30` | `R2` `.1`, `R3` `.2` |\n| LAN `R2` (client A) | `192.168.40.0/24` | `R2` `.1` |\n| LAN `R3` (client B) | `192.168.50.0/24` | `R3` `.1` |\n\nPengalamatan IPv6:\n\n| Segmen | Prefix | Alamat perangkat |\n|---|---|---|\n| LAN `R1` | `2001:db8:30::/64` | `R1` `::1`, `srv1` `::10` |\n| Link `R1`-`R2` | `2001:db8:12::/64` | `R1` `::1`, `R2` `::2` |\n| Link `R2`-`R3` | `2001:db8:23::/64` | `R2` `::1`, `R3` `::2` |\n| LAN `R3` (client B) | `2001:db8:50::/64` | `R3` `::1`, `PC-B` `::10` |\n\nServer `srv1` harus melayani pembagian alamat untuk LAN `R2` dan LAN `R3`:\n\n| Jaringan | Rentang alamat dibagikan | Gateway | DNS |\n|---|---|---|---|\n| `192.168.40.0/24` | `.100` - `.150` | `192.168.40.1` | `192.168.30.10` |\n| `192.168.50.0/24` | `.100` - `.150` | `192.168.50.1` | `192.168.30.10` |\n\n## Soal Praktik\n\nKerjakan seluruh konfigurasi secara mandiri. Peserta bebas menentukan cara dan urutan kerja.\n\n- Konfigurasikan seluruh alamat IPv4 sesuai tabel pada router dan `srv1`.\n- Aktifkan routing dinamis OSPF single-area pada ketiga router. Setiap router harus memiliki router ID yang tetap dan mengumumkan jaringan yang terhubung langsung.\n- Pastikan interface yang menghadap LAN client tidak mengirim pesan routing ke segmennya.\n- Pasang dan konfigurasikan layanan DHCP pada `srv1` untuk kedua jaringan client sesuai tabel.\n- Buat agar permintaan DHCP dari LAN `R2` dan LAN `R3` dapat sampai ke `srv1` dan dijawab dengan rentang yang benar.\n- Atur `PC-A` dan `PC-B` agar memperoleh alamat secara otomatis.\n- Konfigurasikan alamat IPv6 sesuai tabel pada interface router dan pada `srv1` serta `PC-B`.\n- Sediakan routing IPv6 statis sehingga `srv1` dan `PC-B` dapat saling terhubung melalui ketiga router.\n- Simpan seluruh konfigurasi pada semua router dan pastikan layanan DHCP aktif otomatis saat server boot.\n- Verifikasi konektivitas IPv4 dan IPv6 antar seluruh LAN, serta pastikan routing tetap menemukan jalur setelah satu link diputus dan dipulihkan.\n\n## Hasil yang Diharapkan\n\n- Setiap router menampilkan hubungan neighbor OSPF dengan status penuh, dan tabel routing memuat semua jaringan IPv4 lewat OSPF.\n- `PC-A` dan `PC-B` memperoleh alamat dalam rentang `.100` - `.150`, lengkap dengan gateway dan DNS yang benar.\n- Server DHCP mencatat lease untuk kedua client pada log atau berkas lease.\n- `PC-A` dapat melakukan ping ke `srv1`, ke `PC-B`, dan ke seluruh gateway.\n- Ping IPv6 dari `srv1` ke `PC-B` berhasil, dan sebaliknya.\n- Tidak ada pesan routing OSPF yang keluar ke segmen LAN client.\n- Setelah link `R1`-`R2` diputus, tabel routing menampilkan perubahan dan setelah dipulihkan jaringan kembali terjangkau.\n- Konfigurasi router tetap ada setelah `reload`, dan layanan DHCP aktif otomatis saat server dihidupkan ulang.\n\n## Kriteria Penilaian\n\n- [ ] Seluruh alamat IPv4 dan IPv6 sesuai tabel pada router, server, dan client\n- [ ] Ketiga router membentuk hubungan OSPF penuh dengan router ID tetap, dan interface LAN client bersifat pasif\n- [ ] DHCP server membagikan rentang, gateway, dan DNS yang benar untuk kedua jaringan client\n- [ ] Permintaan DHCP lintas segmen berhasil sampai ke server pusat\n- [ ] Konektivitas IPv4 menyeluruh antar semua LAN\n- [ ] Konektivitas IPv6 dua arah antara `srv1` dan `PC-B` melalui routing statis\n- [ ] Tabel routing beradaptasi saat link diputus dan dipulihkan\n- [ ] Konfigurasi tersimpan dan layanan DHCP otomatis aktif setelah boot\n',"../content/labs/lab-06-dns-web-virtualhost-dan-https.md":'---\ntitle: Lab 06: DNS BIND9, Web Virtual Host, dan HTTPS CA Internal\ntrack: linux\nmonth: 2027-02\norder: 6\ndifficulty: Menengah\nduration: 120 menit\ntools: VMware Workstation / ESXi, ISO Debian 12, Terminal SSH, Browser dan klien DNS pada PC client\nsummary: Membangun layanan infrastruktur inti pada satu server Debian, yaitu DNS dengan forward dan reverse zone, web server dengan dua virtual host, dan HTTPS memakai sertifikat dari CA internal.\n---\n\n## Tujuan Lab\n\n- Peserta mampu menyediakan layanan resolusi nama internal untuk domain lokal.\n- Peserta mampu menyajikan lebih dari satu situs pada satu web server.\n- Peserta mampu mengamankan situs dengan sertifikat yang diterbitkan CA internal dan dipercaya client.\n\n## Alat yang Dibutuhkan\n\n- 1 VM Debian 12 Server (`srv1`) dengan akses SSH\n- 1 PC Client (Linux atau Windows) pada jaringan yang sama\n- Terminal SSH dan browser pada komputer client\n\n## Topologi dan Lingkungan\n\nServer `srv1` memakai IP `192.168.30.10/24` dengan gateway `192.168.30.1`. `PC-Client` berada pada jaringan `192.168.30.0/24` dengan alamat `192.168.30.20/24` dan memakai `srv1` sebagai DNS.\n\n```topology\ntitle: Lab 06 — DNS BIND9, Virtual Host & HTTPS CA\nsubtitle: Satu server layanan melayani resolusi domain internal dan akses web aman\nnode gw [router] "Gateway" ip: 192.168.30.1/24 @ 1,0\nnode srv [linux] "srv1" ip: 192.168.30.10/24 @ 0,1\nnode pc [pc] "PC-Client" ip: 192.168.30.20/24 @ 2,1\nlink gw -- srv "192.168.30.0/24"\nlink gw -- pc "192.168.30.0/24"\nlink pc -. srv "DNS :53 / HTTPS :443"\nnote: Pasang sertifikat Root CA internal pada PC-Client agar browser mempercayai HTTPS tanpa peringatan.\n```\n\nRencana domain dan layanan:\n\n| Elemen | Nilai |\n|---|---|\n| Domain | `lks.local` |\n| Nama server DNS | `ns1.lks.local` (`192.168.30.10`) |\n| Situs 1 | `www.lks.local` (`192.168.30.10`) |\n| Situs 2 | `intranet.lks.local` (`192.168.30.10`) |\n| Alias | `web.lks.local` menuju `www.lks.local` |\n| Host tambahan | `pc1.lks.local` (`192.168.30.20`) |\n| Reverse zone | `30.168.192.in-addr.arpa` |\n| Nama CA internal | `LKS-CA` |\n\nIsi situs:\n\n| Situs | Direktori | Isi halaman |\n|---|---|---|\n| `www.lks.local` | direktori khusus situs | Teks `Selamat Datang di WWW LKS` |\n| `intranet.lks.local` | direktori khusus situs | Teks `Portal Intranet LKS` |\n\n## Soal Praktik\n\nKerjakan seluruh konfigurasi secara mandiri. Peserta bebas menentukan cara dan urutan kerja.\n\n- Pasang layanan DNS pada `srv1` dan buat zona `lks.local` beserta reverse zone sesuai tabel.\n- Daftarkan seluruh nama dan alias pada tabel, termasuk catatan NS untuk `ns1`.\n- Batasi layanan DNS agar hanya melayani query dari jaringan `192.168.30.0/24` dan meneruskan query domain lain ke DNS luar yang tersedia.\n- Pasang web server dan buat dua virtual host berbasis nama dengan direktori dan halaman terpisah sesuai tabel.\n- Pastikan masing-masing situs memiliki berkas log akses dan log kesalahan sendiri.\n- Bangun CA internal bernama `LKS-CA`, lalu terbitkan sertifikat untuk kedua situs dengan nama yang sesuai.\n- Aktifkan HTTPS pada kedua virtual host menggunakan sertifikat tersebut.\n- Arahkan seluruh akses HTTP agar otomatis dialihkan ke HTTPS.\n- Atur `PC-Client` agar memakai `srv1` sebagai DNS dan mempercayai `LKS-CA`.\n- Pastikan seluruh layanan aktif otomatis setiap kali server dihidupkan.\n- Verifikasi seluruh hasil dari `PC-Client`, termasuk resolusi nama maju dan balik, serta akses kedua situs lewat browser.\n\n## Hasil yang Diharapkan\n\n- Query nama untuk `www`, `intranet`, `web`, `ns1`, dan `pc1` mengembalikan alamat yang sesuai tabel.\n- Query balik untuk `192.168.30.10` dan `192.168.30.20` mengembalikan nama yang tepat.\n- `web.lks.local` terselesaikan sebagai alias dari `www.lks.local`.\n- Query dari luar jaringan `192.168.30.0/24` ditolak oleh server DNS.\n- Mengakses `www.lks.local` dan `intranet.lks.local` menampilkan halaman berbeda sesuai tabel.\n- Akses `http://` ke kedua situs dialihkan ke `https://`.\n- Browser pada `PC-Client` menampilkan koneksi aman tanpa peringatan sertifikat untuk kedua situs.\n- Setiap situs menulis catatan akses pada log miliknya sendiri.\n- Seluruh layanan kembali aktif setelah `srv1` di-reboot.\n\n## Kriteria Penilaian\n\n- [ ] Forward zone memuat semua catatan A, NS, dan CNAME sesuai tabel, dan reverse zone mengembalikan nama dengan benar\n- [ ] Layanan DNS hanya melayani jaringan `192.168.30.0/24` dan meneruskan query domain lain\n- [ ] Dua virtual host berbasis nama menyajikan halaman yang benar dan memiliki log terpisah\n- [ ] CA internal `LKS-CA` menerbitkan sertifikat yang cocok dengan nama kedua situs\n- [ ] HTTPS aktif pada kedua situs dan akses HTTP dialihkan ke HTTPS\n- [ ] `PC-Client` mempercayai CA dan tidak menampilkan peringatan sertifikat\n- [ ] Seluruh layanan aktif otomatis setelah reboot\n',"../content/labs/lab-07-acl-nat-dan-hsrp.md":'---\ntitle: Lab 07: ACL, NAT/PAT, dan Redundansi Gateway HSRP\ntrack: network\nmonth: 2027-03\norder: 7\ndifficulty: Menengah\nduration: 120 menit\ntools: Cisco Packet Tracer / GNS3 / EVE-NG, 3 Router Cisco IOS, 2 Switch Layer 2, Server Debian\nsummary: Menerapkan kebijakan akses dengan ACL, menerjemahkan alamat privat ke publik dengan NAT statis dan PAT, serta menyediakan gateway cadangan dengan HSRP pada jaringan dua router tepi.\n---\n\n## Tujuan Lab\n\n- Peserta mampu menerapkan kebijakan akses lalu lintas antar segmen menggunakan ACL.\n- Peserta mampu menyediakan akses internet bagi jaringan privat dan publikasi server internal lewat NAT.\n- Peserta mampu menyediakan gateway yang tetap tersedia saat salah satu router mati.\n\n## Alat yang Dibutuhkan\n\n- Simulator jaringan **Cisco Packet Tracer** atau **GNS3 / EVE-NG**\n- 2 Router tepi (`R1`, `R2`), 1 Router ISP (`ISP`), 2 Switch Layer 2 (`SW1`, `SW2`)\n- 1 Server (`srv1`), 1 Host Internet (`NET-HOST`), 2 PC (`PC-GURU`, `PC-SISWA`)\n\n## Topologi dan Lingkungan\n\n`R1` dan `R2` terhubung ke `SW1` pada sisi LAN dan masing-masing terhubung ke `ISP` pada sisi luar. `SW1` melayani `PC-GURU` (VLAN 10) dan `PC-SISWA` (VLAN 20), dan `SW2` melayani `srv1`. `NET-HOST` berada di belakang `ISP` untuk menguji akses dari luar.\n\n```topology\ntitle: Lab 07 — ACL, NAT/PAT & HSRP\nsubtitle: Gateway ganda menuju ISP dengan pemisahan akses VLAN dan NAT Overload\nnode ext [pc] "NET-HOST" ip: Penguji Luar @ 1,0\nnode isp [cloud] "ISP" @ 1,1\nnode r1 [router] "R1 (Active)" ip: NAT + HSRP @ 0,2\nnode r2 [router] "R2 (Standby)" ip: NAT + HSRP @ 2,2\nnode sw1 [switch] "SW1" ip: VLAN 10 / 20 @ 1,3\nnode srv [linux] "srv1" ip: via SW2 @ 2,3\nlink ext -- isp "WAN"\nlink isp -- r1 "Outside"\nlink isp -- r2 "Outside"\nlink r1 == sw1 "Trunk"\nlink r2 == sw1 "Trunk"\nlink sw1 -- srv "SW2"\nnote: Uji failover dengan mematikan interface LAN/WAN R1 dan pastikan trafik tetap lewat R2.\n```\n\nPengalamatan:\n\n| Segmen | Jaringan | Alamat perangkat |\n|---|---|---|\n| GURU (VLAN 10) | `192.168.10.0/26` | `R1` `.2`, `R2` `.3`, `PC-GURU` `.20`, gateway virtual `.1` |\n| SISWA (VLAN 20) | `192.168.10.64/26` | `R1` `.66`, `R2` `.67`, `PC-SISWA` `.100`, gateway virtual `.65` |\n| SERVER | `192.168.30.0/24` | `R1` `.1`, `R2` `.2`, `srv1` `.10` |\n| `R1` ke `ISP` | `203.0.113.0/29` | `R1` `.2`, `ISP` `.1` |\n| `R2` ke `ISP` | `198.51.100.0/29` | `R2` `.2`, `ISP` `.1` |\n| Jaringan internet | `8.8.8.0/24` | `NET-HOST` `.8` |\n\nKebijakan yang harus dipenuhi:\n\n| Asal | Tujuan | Kebijakan |\n|---|---|---|\n| GURU | Semua | Diizinkan |\n| SISWA | `srv1` | Hanya DNS (53), HTTP (80), HTTPS (443), dan ping |\n| SISWA | Sisa jaringan SERVER | Ditolak |\n| SISWA | Internet | Diizinkan |\n| Remote login ke router | Semua jaringan | Hanya dari GURU |\n| Internet | `srv1` | Hanya web port 80 |\n\n## Soal Praktik\n\nKerjakan seluruh konfigurasi secara mandiri. Peserta bebas menentukan cara dan urutan kerja.\n\n- Konfigurasikan seluruh alamat sesuai tabel dan sediakan rute agar seluruh jaringan dalam dan ISP saling terjangkau.\n- Sediakan gateway cadangan untuk VLAN 10 dan VLAN 20 sehingga `R1` menjadi gateway utama VLAN 10 dan `R2` menjadi gateway utama VLAN 20.\n- Pastikan peran gateway utama kembali ke router semula saat router tersebut pulih.\n- Buat agar router menurunkan prioritas gateway saat jalur ke ISP-nya terputus.\n- Konfigurasikan `PC-GURU` dan `PC-SISWA` untuk memakai gateway virtual masing-masing.\n- Terapkan kebijakan pada tabel menggunakan daftar kontrol akses dengan penempatan yang efisien.\n- Batasi remote login pada kedua router agar hanya dapat dilakukan dari jaringan GURU melalui SSH versi 2.\n- Konfigurasikan penerjemahan alamat sehingga seluruh jaringan GURU dan SISWA dapat mengakses `NET-HOST` memakai satu alamat publik per router.\n- Publikasikan `srv1` ke internet sehingga web server dapat diakses dari `NET-HOST` hanya pada port 80.\n- Pastikan lalu lintas internal tidak ikut diterjemahkan.\n- Simpan seluruh konfigurasi pada semua router.\n- Verifikasi seluruh kebijakan dari `PC-GURU`, `PC-SISWA`, dan `NET-HOST`, serta uji ketahanan gateway dengan mematikan `R1`.\n\n## Hasil yang Diharapkan\n\n- `PC-GURU` dapat mengakses semua tujuan, termasuk `srv1`, jaringan SISWA, dan `NET-HOST`.\n- `PC-SISWA` dapat membuka layanan web dan melakukan ping ke `srv1`, tetapi tidak dapat mengakses layanan atau host lain di jaringan SERVER.\n- `PC-SISWA` dapat mengakses `NET-HOST`.\n- Remote login ke router berhasil dari GURU dan gagal dari SISWA.\n- Tabel penerjemahan alamat pada router menampilkan entri dinamis saat host internal mengakses `NET-HOST`, dan entri statis untuk `srv1`.\n- `NET-HOST` dapat membuka halaman web `srv1`, tetapi gagal mengakses layanan lain di `srv1`.\n- Status gateway menampilkan `R1` sebagai aktif untuk VLAN 10 dan `R2` untuk VLAN 20.\n- Saat `R1` dimatikan, `PC-GURU` tetap dapat mengakses jaringan lain setelah jeda singkat, lalu `R1` kembali aktif setelah dihidupkan.\n- Penghitung kecocokan pada daftar kontrol akses bertambah saat kebijakan diuji.\n- Konfigurasi tetap ada setelah `reload`.\n\n## Kriteria Penilaian\n\n- [ ] Seluruh alamat sesuai tabel dan semua jaringan saling terjangkau\n- [ ] Gateway cadangan berjalan dengan pembagian peran per VLAN, perebutan kembali peran, dan penurunan prioritas saat ISP terputus\n- [ ] Kebijakan SISWA ke `srv1` dan ke sisa jaringan SERVER sesuai tabel\n- [ ] Remote login SSH versi 2 hanya dapat dilakukan dari jaringan GURU\n- [ ] Akses internet bagi jaringan GURU dan SISWA berjalan lewat penerjemahan alamat\n- [ ] `srv1` dapat diakses dari internet hanya pada port 80\n- [ ] Lalu lintas antar jaringan internal tidak diterjemahkan\n- [ ] Ketahanan gateway terbukti saat `R1` dimatikan dan dipulihkan\n- [ ] Konfigurasi tersimpan dan tetap aktif setelah `reload`\n',"../content/labs/lab-08-keamanan-server-samba-dan-openvpn.md":'---\ntitle: Lab 08: Keamanan Server, File Sharing Samba, dan VPN OpenVPN\ntrack: linux\nmonth: 2027-03\norder: 8\ndifficulty: Menengah\nduration: 120 menit\ntools: VMware Workstation / ESXi, ISO Debian 12, Terminal SSH, PC Client Linux dan Windows\nsummary: Mengamankan server Debian dengan firewall nftables dan hardening SSH, menyediakan file sharing Samba berbasis grup, membangun VPN remote access OpenVPN, serta menyiapkan backup dan pemulihan.\n---\n\n## Tujuan Lab\n\n- Peserta mampu menerapkan kebijakan keamanan jaringan pada server menggunakan firewall dan hardening SSH.\n- Peserta mampu menyediakan layanan berbagi berkas dengan hak akses berbeda per grup.\n- Peserta mampu menyediakan akses jarak jauh yang aman ke jaringan internal melalui VPN.\n- Peserta mampu membuktikan kesiapan backup dan pemulihan.\n\n## Alat yang Dibutuhkan\n\n- 1 VM Debian 12 Server (`srv1`) dengan akses konsol VM dan SSH\n- 1 VM Debian 12 sebagai host internal (`srv2`)\n- 1 PC Client Linux atau Windows (`PC-Client`) sebagai pengguna VPN dan Samba\n- Terminal SSH dan klien OpenVPN pada `PC-Client`\n\n## Topologi dan Lingkungan\n\n`srv1` dan `srv2` berada pada jaringan `192.168.30.0/24`. `PC-Client` berada di luar jaringan tersebut dan hanya dapat menjangkau `srv1` lewat alamat `192.168.30.10`.\n\n```topology\ntitle: Lab 08 — Keamanan Server, Samba & OpenVPN\nsubtitle: Client jarak jauh mengakses jaringan internal dan file share melalui tunnel VPN\nnode cli [pc] "PC-Client" ip: Jaringan Luar @ 0,0\nnode fw [firewall] "srv1 (VPN + FW)" ip: 192.168.30.10 @ 1,0\nnode srv2 [linux] "srv2 (Internal)" ip: 192.168.30.0/24 @ 2,0\nlink cli -. fw "OpenVPN Tunnel"\nlink fw -- srv2 "LAN 192.168.30.0/24"\nnote: Firewall host di srv1 wajib hanya membuka layanan yang dibutuhkan sesuai kebijakan soal.\n```\n\n| Perangkat | Interface | IP Address | Keterangan |\n|---|---|---|---|\n| `srv1` | `ens33` | `192.168.30.10/24` | Server utama (gateway `192.168.30.1`) |\n| `srv2` | `ens33` | `192.168.30.20/24` | Host internal untuk pengujian VPN |\n| `PC-Client` | NIC | `192.168.60.20/24` | Pengguna eksternal |\n\nKebutuhan layanan dan kebijakan:\n\n| Elemen | Nilai |\n|---|---|\n| Subnet tunnel VPN | `10.8.0.0/24` |\n| Port VPN | UDP `1194` |\n| Nama CA VPN | `LKS-VPN-CA` |\n| Akun VPN | `client1` |\n| User administrator | `admin` dan `peserta` |\n| Grup Samba | `guru` (user `guru1`), `siswa` (user `siswa1`) |\n| Share | `publik`, `guru`, `siswa` |\n| Direktori backup | `/backup` |\n\nKebijakan akses pada `srv1`:\n\n| Layanan | Siapa yang boleh mengakses |\n|---|---|\n| SSH | Hanya dari jaringan `192.168.30.0/24` dan jaringan tunnel `10.8.0.0/24` |\n| Samba | Hanya dari jaringan `192.168.30.0/24` dan jaringan tunnel `10.8.0.0/24` |\n| VPN | Dari mana saja |\n| Layanan lain yang tidak disebut | Ditolak |\n\n## Soal Praktik\n\nKerjakan seluruh konfigurasi secara mandiri. Peserta bebas menentukan cara dan urutan kerja. Pastikan akses konsol VM tersedia sebelum mengubah aturan keamanan.\n\n- Konfigurasikan firewall pada `srv1` sehingga seluruh lalu lintas masuk ditolak kecuali yang diizinkan oleh tabel kebijakan, dengan tetap mengizinkan balasan koneksi yang sah dan ping.\n- Pastikan aturan firewall bersifat permanen dan tetap aktif setelah reboot.\n- Amankan SSH sehingga login memakai kunci, login `root` ditolak, dan hanya user `admin` serta `peserta` yang dapat masuk.\n- Batasi jumlah percobaan autentikasi dan waktu tunggu login pada SSH.\n- Buat grup dan user Samba sesuai tabel serta tiga share dengan aturan berikut: `publik` dapat dibaca tanpa login tetapi tidak dapat ditulis, `guru` hanya untuk grup `guru`, dan `siswa` dapat dibaca grup `guru` tetapi hanya dapat ditulis grup `siswa`.\n- Pastikan berkas baru pada setiap share mewarisi kepemilikan grup share tersebut.\n- Bangun CA internal bernama `LKS-VPN-CA` dan terbitkan sertifikat untuk server VPN dan `client1`.\n- Konfigurasikan server VPN sehingga `client1` menerima alamat dari subnet tunnel dan memperoleh rute ke jaringan `192.168.30.0/24`.\n- Siapkan penerusan lalu lintas dan aturan firewall agar `client1` dapat menjangkau `srv1` dan `srv2` lewat VPN.\n- Buat profil client untuk `client1` dan sambungkan dari `PC-Client`.\n- Buat skrip backup yang mengarsipkan `/etc` dan direktori share Samba ke `/backup` dengan nama berkas memuat tanggal, menghapus arsip yang lebih lama dari 7 hari, dan mencatat hasilnya pada log sistem. Jadwalkan skrip tersebut setiap hari pukul 01.00.\n- Cabut hak akses `client1` pada VPN dan pastikan koneksi berikutnya ditolak.\n- Verifikasi seluruh kebijakan dari `PC-Client`, dari host di dalam jaringan, dan dari server.\n\n## Hasil yang Diharapkan\n\n- Pemindaian port dari host di luar kebijakan hanya menunjukkan port yang diizinkan.\n- SSH ke `srv1` berhasil memakai kunci oleh `admin` dan `peserta` dari jaringan yang diizinkan, dan gagal untuk `root`, untuk user lain, serta untuk login berbasis password.\n- SSH dari jaringan di luar kebijakan gagal.\n- Daftar share pada `srv1` menampilkan `publik`, `guru`, dan `siswa`.\n- Pengguna tanpa login dapat membaca `publik` tetapi gagal menulis, `guru1` dapat menulis di `guru` dan `siswa1` ditolak di sana, dan `guru1` dapat membaca `siswa` tetapi gagal menulis di sana.\n- Berkas yang dibuat pada share memiliki grup pemilik sesuai share masing-masing.\n- `PC-Client` yang tersambung ke VPN memperoleh alamat dari subnet tunnel dan memiliki rute ke `192.168.30.0/24`.\n- Dari VPN, `PC-Client` dapat melakukan ping ke `srv1` dan `srv2` serta mengakses share Samba pada `srv1`.\n- Arsip backup bertanggal muncul pada `/backup` setelah skrip dijalankan, dan arsip lebih dari 7 hari tidak ada.\n- Pencatatan hasil backup ada pada log sistem, dan entri jadwal harian pukul 01.00 terpasang.\n- Setelah akses `client1` dicabut, koneksi VPN berikutnya gagal.\n- Seluruh layanan dan aturan keamanan aktif kembali setelah `srv1` di-reboot.\n\n## Kriteria Penilaian\n\n- [ ] Firewall menolak semua lalu lintas masuk kecuali yang diizinkan, permanen, dan tetap mengizinkan balasan koneksi serta ping\n- [ ] SSH hanya dapat diakses dengan kunci oleh `admin` dan `peserta` dari jaringan yang diizinkan, dengan batas percobaan login\n- [ ] Tiga share Samba berfungsi sesuai hak akses per grup dan berkas baru mewarisi grup share\n- [ ] CA, sertifikat server, dan sertifikat `client1` dibuat dan dipakai oleh VPN\n- [ ] Client VPN menerima alamat tunnel dan rute, serta dapat menjangkau `srv1` dan `srv2`\n- [ ] Akses Samba dari VPN dan dari jaringan internal berjalan, tetapi ditolak dari luar kebijakan\n- [ ] Skrip backup membuat arsip bertanggal, menerapkan retensi 7 hari, mencatat ke log sistem, dan dijadwalkan pukul 01.00\n- [ ] Pencabutan akses `client1` membuat koneksi VPN berikutnya gagal\n- [ ] Seluruh layanan dan aturan keamanan aktif setelah reboot\n',"../content/labs/lab-09-simulasi-integrasi-penuh.md":`---
title: Lab 09: Simulasi Integrasi Penuh Network dan Server
track: network
month: 2027-04
order: 9
difficulty: Lanjutan
duration: 240 menit
tools: Cisco Packet Tracer / GNS3 / EVE-NG, 2 Router tepi, 1 Router ISP, 2 Switch Layer 2, VM Debian 12 Server, PC Client
summary: Simulasi soal integrasi penuh berdurasi 3-4 jam. Peserta membangun jaringan kantor lengkap dari dokumen requirement, mulai dari VLAN, gateway cadangan, routing, NAT, dan ACL sampai layanan DNS, DHCP, web HTTPS, Samba, firewall, dan backup pada server Debian.
---

## Tujuan Lab

- Peserta mampu mengerjakan proyek integrasi end-to-end dari dokumen requirement tanpa panduan langkah demi langkah.
- Peserta mampu mengatur urutan kerja, membagi waktu, dan memverifikasi setiap lapisan secara mandiri.
- Peserta mampu membuktikan seluruh hasil kerja dengan checklist penilaian mandiri.

## Alat yang Dibutuhkan

- Simulator jaringan **Cisco Packet Tracer** atau **GNS3 / EVE-NG**
- 2 Router tepi (\`R1\`, \`R2\`), 1 Router ISP (\`ISP\`), 2 Switch Layer 2 (\`SW1\`, \`SW2\`)
- 1 VM Debian 12 Server (\`srv1\`), 1 Host Internet (\`NET-HOST\`)
- PC Client untuk segmen GURU, SISWA, dan ADMIN
- Stopwatch untuk mencatat waktu pengerjaan

## Topologi dan Lingkungan

\`\`\`topology
title: Lab 09 — Simulasi Integrasi Penuh (PT Cahaya Nusantara)
subtitle: Dual router edge, EtherChannel antar switch, server pusat, dan koneksi ISP
node ext [pc] "NET-HOST" ip: Penguji Luar @ 1,0
node isp [cloud] "ISP" @ 1,1
node r1 [router] "R1" ip: Edge 1 @ 0,2
node r2 [router] "R2" ip: Edge 2 @ 2,2
node sw1 [switch] "SW1" ip: Distribusi @ 1,3
node sw2 [switch] "SW2" ip: Akses / Server @ 2,3
node srv [linux] "srv1" ip: Layanan Pusat @ 2,4
link ext -- isp "WAN"
link isp -- r1 "Uplink 1"
link isp -- r2 "Uplink 2"
link r1 == sw1 "Trunk"
link r2 == sw1 "Trunk"
link sw1 == sw2 "Bundle 2 Kabel"
link sw2 -- srv "LAN Server"
note: Kerjakan end-to-end sesuai requirement soal tanpa panduan langkah konfigurasi.
\`\`\`

Perusahaan fiktif **PT Cahaya Nusantara** membutuhkan jaringan kantor dengan dua router tepi, dua switch, satu server, dan satu koneksi ke ISP. \`SW1\` dan \`SW2\` terhubung dengan dua kabel paralel. \`R1\` dan \`R2\` terhubung ke \`SW1\`, serta masing-masing ke \`ISP\`. \`srv1\` terhubung ke \`SW2\`. \`NET-HOST\` berada di belakang \`ISP\`.

Blok jaringan internal: \`172.16.0.0/22\`. Peserta wajib membaginya dengan VLSM sesuai kebutuhan host.

| Segmen | VLAN | Kebutuhan host | Catatan |
|---|---|---|---|
| GURU | 10 | 100 | Gateway cadangan wajib |
| SISWA | 20 | 200 | Gateway cadangan wajib |
| ADMIN | 30 | 30 | Gateway cadangan wajib |
| SERVER | 40 | 10 | Menjadi lokasi \`srv1\` |
| Link antar router | - | 2 per link | \`/30\` |
| Native VLAN | 99 | - | Tidak dirutekan |

Pengalamatan lain:

| Elemen | Nilai |
|---|---|
| Link \`R1\` ke \`ISP\` | \`203.0.113.0/29\` (\`R1\` \`.2\`, \`ISP\` \`.1\`) |
| Link \`R2\` ke \`ISP\` | \`198.51.100.0/29\` (\`R2\` \`.2\`, \`ISP\` \`.1\`) |
| \`NET-HOST\` | \`8.8.8.8/24\` |
| Domain internal | \`cahaya.local\` |
| Server | \`srv1\`, alamat sesuai hasil VLSM pada VLAN 40 |

Kebijakan akses:

| Asal | Tujuan | Kebijakan |
|---|---|---|
| ADMIN | Semua | Diizinkan |
| GURU | Server | Hanya DNS, HTTPS, dan Samba share \`guru\` |
| SISWA | Server | Hanya DNS dan HTTPS |
| SISWA | Jaringan GURU dan ADMIN | Ditolak |
| Semua segmen | Internet | Diizinkan |
| Internet | Server | Hanya HTTPS |
| Manajemen router dan switch | Semua | Hanya dari ADMIN lewat SSH versi 2 |

Kebutuhan layanan pada \`srv1\`:

| Layanan | Kebutuhan |
|---|---|
| DNS | Zona \`cahaya.local\` dengan forward dan reverse; nama \`www\`, \`portal\`, dan \`ns1\`; alias \`web\` ke \`www\`; hanya melayani jaringan internal |
| DHCP | Membagikan alamat untuk VLAN 10, 20, dan 30 dengan gateway dan DNS yang benar; rentang tidak mencakup alamat tetap |
| Web | Dua situs \`www.cahaya.local\` dan \`portal.cahaya.local\` dengan HTTPS dari CA internal \`CN-CA\`; HTTP dialihkan ke HTTPS |
| Samba | Share \`umum\` (baca saja tanpa login), \`guru\` (grup \`guru\`), dan \`arsip\` (grup \`admin\`) |
| Backup | Arsip \`/etc\` dan direktori web dan share harian pukul 02.00 dengan retensi 7 hari |
| Firewall | Policy tolak, hanya layanan yang disebut kebijakan yang terbuka |
| SSH | Autentikasi kunci, login \`root\` ditolak, hanya user \`admin1\` dan \`admin2\` |

## Soal Praktik

Kerjakan seluruh konfigurasi secara mandiri dalam waktu 3-4 jam. Jangan membuka tutorial eksternal. Peserta menentukan sendiri urutan pengerjaan dan rencana pengalamatan.

- Buat rencana pengalamatan VLSM dari blok \`172.16.0.0/22\` yang memenuhi kebutuhan host tanpa tumpang tindih.
- Konfigurasikan identitas perangkat, proteksi akses, dan SSH versi 2 pada seluruh router dan switch sesuai kebijakan manajemen.
- Bangun segmentasi VLAN, trunk, dan bundel LACP antar switch dengan STP yang dapat diprediksi. Amankan port pengguna dan port tidak terpakai.
- Sediakan gateway cadangan untuk VLAN 10, 20, dan 30 dengan pembagian peran antar router dan penurunan prioritas saat jalur ISP terputus.
- Hubungkan semua jaringan internal dan ISP dengan routing yang tetap berjalan saat salah satu router tepi mati.
- Sediakan akses internet untuk seluruh segmen dan publikasi layanan HTTPS pada \`srv1\`. Lalu lintas internal tidak boleh ikut diterjemahkan.
- Terapkan seluruh kebijakan akses pada tabel secara efisien.
- Pasang dan konfigurasikan seluruh layanan pada \`srv1\` sesuai tabel layanan, termasuk penyediaan DHCP lintas segmen.
- Terapkan firewall, hardening SSH, dan backup terjadwal pada \`srv1\`.
- Pastikan seluruh layanan dan konfigurasi tetap aktif setelah perangkat di-\`reload\` atau di-reboot.
- Buat dokumentasi ringkas berupa tabel pengalamatan, tabel VLAN, dan ringkasan kebijakan akses.
- Verifikasi seluruh hasil dan catat waktu penyelesaian tiap bagian.

## Hasil yang Diharapkan

- Rencana VLSM memenuhi seluruh kebutuhan host dan tidak ada rentang yang tumpang tindih.
- Setiap perangkat dapat dikelola lewat SSH versi 2 hanya dari ADMIN.
- VLAN yang sama saling terhubung lintas switch, dan bundel antar switch tetap berjalan saat satu kabel diputus.
- Setiap segmen memiliki gateway aktif, dan peran berpindah ke router lain saat router utamanya dimatikan.
- Client pada VLAN 10, 20, dan 30 memperoleh alamat, gateway, dan DNS yang benar secara otomatis.
- Nama \`www\`, \`portal\`, \`ns1\`, dan alias \`web\` terselesaikan dengan benar, serta query balik mengembalikan nama server.
- Kedua situs terbuka lewat HTTPS tanpa peringatan sertifikat pada client yang mempercayai CA, dan HTTP dialihkan ke HTTPS.
- Seluruh baris kebijakan akses terbukti dari masing-masing sisi.
- Seluruh segmen dapat mengakses \`NET-HOST\`, dan \`NET-HOST\` hanya dapat mengakses HTTPS pada server.
- Lalu lintas antar jaringan internal tidak diterjemahkan.
- Share Samba bekerja sesuai hak akses grup.
- Arsip backup bertanggal muncul dengan retensi 7 hari dan jadwal harian terpasang.
- Firewall hanya membuka layanan yang diperlukan.
- Seluruh konfigurasi dan layanan bertahan setelah reload dan reboot.
- Dokumentasi tersedia dan sesuai dengan kondisi sebenarnya.

## Kriteria Penilaian

- [ ] Rencana VLSM benar, efisien, dan tidak tumpang tindih
- [ ] Dasar perangkat dan SSH versi 2 sesuai kebijakan manajemen
- [ ] VLAN, trunk, LACP, STP, dan keamanan port berfungsi
- [ ] Gateway cadangan berjalan dengan pembagian peran dan penurunan prioritas
- [ ] Routing menyeluruh dan tetap berjalan saat satu router tepi mati
- [ ] Akses internet dan publikasi HTTPS berfungsi tanpa menerjemahkan lalu lintas internal
- [ ] Seluruh kebijakan akses sesuai tabel pada kedua arah
- [ ] DHCP lintas segmen membagikan parameter yang benar
- [ ] DNS forward dan reverse benar serta hanya melayani jaringan internal
- [ ] Dua situs HTTPS dari CA internal berfungsi dan HTTP dialihkan
- [ ] Samba sesuai hak akses grup
- [ ] Backup terjadwal dengan retensi 7 hari
- [ ] Firewall dan hardening SSH sesuai kebijakan
- [ ] Semua tetap aktif setelah reload dan reboot
- [ ] Dokumentasi lengkap dan akurat
`,"../content/labs/lab-10-troubleshooting-berbatas-waktu.md":`---
title: Lab 10: Troubleshooting Jaringan dan Server Berbatas Waktu
track: network
month: 2027-04
order: 10
difficulty: Lanjutan
duration: 120 menit
tools: Cisco Packet Tracer / GNS3 / EVE-NG, Router dan Switch Cisco IOS, VM Debian 12 Server, PC Client
summary: Latihan troubleshooting terstruktur pada topologi kantor yang sudah dikonfigurasi tetapi mengandung gangguan pada sisi jaringan dan sisi server. Peserta menemukan dan memperbaiki gangguan berdasarkan laporan gejala dalam batas waktu.
---

## Tujuan Lab

- Peserta mampu melokalisasi gangguan dari laporan gejala menggunakan alur diagnosis berlapis.
- Peserta mampu memperbaiki gangguan dengan perubahan sekecil mungkin tanpa merusak konfigurasi lain.
- Peserta mampu membagi waktu dan mendokumentasikan temuan secara singkat.

## Alat yang Dibutuhkan

- Topologi kantor hasil Lab 09 atau topologi serupa yang sudah berjalan normal sebagai kondisi awal
- Rekan atau pengajar yang menanam gangguan tanpa memberi tahu peserta
- Stopwatch untuk mencatat waktu per gejala

## Topologi dan Lingkungan

Topologi yang dipakai sama dengan Lab 09: dua router tepi, dua switch, satu router ISP, satu server Debian \`srv1\`, dan client pada segmen GURU, SISWA, dan ADMIN. Seluruh perangkat pernah berfungsi sesuai dokumen requirement Lab 09. Setelah itu penanam gangguan mengubah konfigurasi tanpa mencatatnya di dokumen peserta.

\`\`\`topology
title: Lab 10 — Troubleshooting Berbatas Waktu (8 Gangguan)
subtitle: Acuan topologi normal untuk melacak dan memulihkan konfigurasi yang rusak
node isp [cloud] "ISP" @ 1,0
node r1 [router] "R1" ip: Edge / HSRP @ 0,1
node r2 [router] "R2" ip: Edge / HSRP @ 2,1
node sw1 [switch] "SW1" ip: VLAN GURU/SISWA/ADMIN @ 1,2
node sw2 [switch] "SW2" ip: Server Switch @ 2,2
node srv [linux] "srv1" ip: Layanan Debian @ 2,3
link isp -- r1 "Cek NAT/Route"
link isp -- r2 "Cek NAT/Route"
link r1 == sw1 "Cek Trunk/HSRP"
link r2 == sw1 "Cek Trunk/HSRP"
link sw1 == sw2 "Cek EtherChannel"
link sw2 -- srv "Cek DNS/Web/FW"
note: Catat setiap gejala dan akar masalah secara sistematis sebelum melakukan perbaikan.
\`\`\`

Penanam gangguan menyiapkan **delapan gangguan**: lima pada sisi jaringan dan tiga pada sisi server. Gangguan harus independen satu sama lain, dapat diperbaiki dengan perubahan kecil, dan tidak menghapus data. Jenis gangguan tidak diberitahukan kepada peserta.

Laporan gejala yang diterima peserta:

| No | Laporan pengguna |
|---|---|
| 1 | Beberapa PC pada satu segmen tidak dapat berkomunikasi dengan PC segmen yang sama di switch lain |
| 2 | Client pada satu segmen tidak memperoleh alamat otomatis |
| 3 | Dua router sama-sama menganggap dirinya gateway utama untuk satu segmen |
| 4 | Seluruh client tidak dapat mengakses internet, padahal jalur ke ISP sehat |
| 5 | Satu segmen dapat membuka layanan yang seharusnya ditolak |
| 6 | Nama \`www.cahaya.local\` tidak terselesaikan dari client |
| 7 | Situs dapat dibuka, tetapi browser menampilkan peringatan sertifikat |
| 8 | Share Samba ditolak untuk pengguna yang seharusnya berhak |

Peserta tidak diberi akses ke dokumen yang menjelaskan penyebab. Dokumen requirement Lab 09 tetap menjadi acuan kondisi yang benar.

## Soal Praktik

Kerjakan secara mandiri dalam waktu 2 jam. Jangan membuka tutorial eksternal.

- Telusuri setiap laporan gejala, tentukan lapisan yang bermasalah, dan temukan penyebabnya.
- Perbaiki setiap gangguan dengan perubahan sekecil mungkin dan jangan mengubah bagian yang sudah benar.
- Buktikan setiap perbaikan dari sisi pengguna yang melaporkan, bukan hanya dari perangkat yang diubah.
- Catat untuk setiap gangguan: gejala, lokasi dan penyebab, perbaikan, dan bukti verifikasi.
- Catat waktu yang dihabiskan untuk setiap gangguan dan tandai gangguan yang dilewati.
- Simpan konfigurasi pada seluruh perangkat jaringan dan pastikan perbaikan pada server bertahan setelah reboot.
- Setelah seluruh gejala selesai, lakukan uji ulang menyeluruh terhadap semua kebijakan pada dokumen requirement Lab 09 untuk memastikan tidak ada efek samping.

## Hasil yang Diharapkan

- Kedelapan gejala pada laporan tidak lagi muncul bila diuji dari sisi pengguna.
- Seluruh kondisi pada dokumen requirement Lab 09 tetap terpenuhi setelah perbaikan.
- Setiap gangguan memiliki catatan temuan yang lengkap dan konsisten dengan kondisi sebenarnya.
- Konfigurasi perangkat jaringan tersimpan, dan perbaikan pada server tetap ada setelah reboot.
- Tidak ada perubahan pada bagian yang tidak terkait gangguan.

## Kriteria Penilaian

- [ ] Delapan gangguan teridentifikasi dengan penyebab yang benar
- [ ] Setiap perbaikan dilakukan dengan perubahan minimal tanpa efek samping
- [ ] Setiap perbaikan dibuktikan dari sisi pengguna yang melaporkan
- [ ] Catatan temuan lengkap: gejala, penyebab, perbaikan, verifikasi
- [ ] Waktu per gangguan tercatat dan gangguan yang dilewati ditandai
- [ ] Konfigurasi tersimpan dan perbaikan server bertahan setelah reboot
- [ ] Uji ulang menyeluruh terhadap dokumen requirement lulus
`,"../content/labs/lab-11-tryout-final-standar-lomba.md":`---
title: Lab 11: Tryout Final Berstandar Waktu Lomba dan Audit Hasil
track: network
month: 2027-05
order: 11
difficulty: Lanjutan
duration: 240 menit
tools: Cisco Packet Tracer / GNS3 / EVE-NG, Router dan Switch Cisco IOS, 2 VM Debian 12 Server, PC Client, Stopwatch
summary: Tryout final berstandar waktu lomba yang menggabungkan modul Network Infrastructure dan Linux Environment, ditutup dengan audit hasil konfigurasi memakai checklist penilaian dan evaluasi kesalahan.
---

## Tujuan Lab

- Peserta mampu menyelesaikan soal gabungan Network dan Linux dalam batas waktu lomba tanpa membuka tutorial eksternal.
- Peserta mampu mengaudit hasil kerjanya sendiri memakai checklist penilaian sebelum waktu habis.
- Peserta mampu mengevaluasi kesalahan dan menentukan topik remedial berdasarkan hasil tryout.

## Alat yang Dibutuhkan

- Simulator jaringan **Cisco Packet Tracer** atau **GNS3 / EVE-NG**
- 2 Router tepi (\`R1\`, \`R2\`), 1 Router ISP (\`ISP\`), 2 Switch Layer 2 (\`SW1\`, \`SW2\`)
- 2 VM Debian 12 Server (\`srv1\`, \`srv2\`), 1 Host Internet (\`NET-HOST\`), PC Client
- Stopwatch dan lembar catatan waktu
- Pengawas atau rekan yang memeriksa kepatuhan aturan pelaksanaan

## Aturan Pelaksanaan

| Aturan | Ketentuan |
|---|---|
| Durasi total | 4 jam, terdiri dari 3 jam 30 menit pengerjaan dan 30 menit audit akhir |
| Bahan rujukan | Hanya dokumen soal; tidak boleh membuka materi, catatan, atau tutorial eksternal |
| Pembagian modul | Peserta bebas membagi waktu antara modul Network dan modul Linux |
| Urutan | Bebas, tetapi dicatat pada lembar waktu |
| Penyimpanan | Konfigurasi perangkat jaringan wajib disimpan sebelum audit |
| Reboot | Seluruh server dan perangkat jaringan di-reboot sekali pada awal audit |

## Topologi dan Lingkungan

Perusahaan fiktif **CV Samudra Teknologi** membangun jaringan kantor pusat dengan dua router tepi, dua switch, dua server, dan koneksi ke ISP. \`srv1\` berperan sebagai server infrastruktur utama dan \`srv2\` sebagai server aplikasi dan penyimpanan.

\`\`\`topology
title: Lab 11 — Tryout Final Standar Lomba (CV Samudra Teknologi)
subtitle: Topologi penuh dua router, dua switch, dan dua server untuk simulasi akhir Kabupaten
node isp [cloud] "ISP" @ 1,0
node r1 [router] "R1" ip: Edge 1 @ 0,1
node r2 [router] "R2" ip: Edge 2 @ 2,1
node sw1 [switch] "SW1" ip: Core/LAN @ 0,2
node sw2 [switch] "SW2" ip: Server Farm @ 2,2
node srv1 [linux] "srv1" ip: Infrastruktur Utama @ 1,3
node srv2 [linux] "srv2" ip: Aplikasi & Storage @ 2,3
link isp -- r1 "Uplink 1"
link isp -- r2 "Uplink 2"
link r1 == sw1 "Trunk"
link r2 == sw2 "Trunk"
link sw1 == sw2 "EtherChannel"
link sw2 -- srv1 "VLAN Server"
link sw2 -- srv2 "VLAN Server"
note: Alokasikan waktu untuk audit dan verifikasi seluruh kriteria penilaian sebelum waktu ujian habis.
\`\`\`

Blok jaringan internal: \`10.20.0.0/23\`. Peserta menentukan sendiri pembagian VLSM sesuai kebutuhan.

| Segmen | VLAN | Kebutuhan host | Catatan |
|---|---|---|---|
| OPERASIONAL | 10 | 120 | Gateway cadangan wajib |
| KEUANGAN | 20 | 40 | Gateway cadangan wajib |
| TAMU | 30 | 60 | Hanya akses internet |
| MANAJEMEN | 40 | 14 | Satu-satunya segmen pengelola perangkat |
| SERVER | 50 | 10 | Lokasi \`srv1\` dan \`srv2\` |
| Native VLAN | 99 | - | Tidak dirutekan |

Pengalamatan lain:

| Elemen | Nilai |
|---|---|
| Link \`R1\` ke \`ISP\` | \`203.0.113.0/29\` (\`R1\` \`.2\`, \`ISP\` \`.1\`) |
| Link \`R2\` ke \`ISP\` | \`198.51.100.0/29\` (\`R2\` \`.2\`, \`ISP\` \`.1\`) |
| Link \`R1\` ke \`R2\` | \`/30\` dari blok internal |
| \`NET-HOST\` | \`8.8.4.4/24\` |
| Domain internal | \`samudra.local\` |

Kebijakan akses:

| Asal | Tujuan | Kebijakan |
|---|---|---|
| MANAJEMEN | Semua perangkat | SSH versi 2 diizinkan |
| Selain MANAJEMEN | Router dan switch | Ditolak |
| OPERASIONAL | Server | DNS, HTTPS, dan share \`operasional\` |
| KEUANGAN | Server | DNS, HTTPS, dan share \`keuangan\` |
| KEUANGAN | OPERASIONAL | Ditolak |
| TAMU | Seluruh jaringan internal | Ditolak |
| TAMU | Internet | Diizinkan |
| Internet | Server | Hanya HTTPS pada \`srv1\` |

Kebutuhan layanan:

| Server | Layanan | Kebutuhan |
|---|---|---|
| \`srv1\` | DNS | Zona \`samudra.local\` dengan forward dan reverse; nama \`www\`, \`app\`, \`ns1\`; alias \`portal\` ke \`www\`; hanya melayani jaringan internal |
| \`srv1\` | DHCP | Rentang untuk VLAN 10, 20, dan 30 dengan gateway dan DNS yang benar; alamat tetap tidak ikut dibagikan |
| \`srv1\` | Web | Situs \`www.samudra.local\` dan \`app.samudra.local\` dengan HTTPS dari CA internal \`SAMUDRA-CA\`; HTTP dialihkan ke HTTPS |
| \`srv2\` | Samba | Share \`operasional\` (grup \`operasional\`), \`keuangan\` (grup \`keuangan\`), dan \`umum\` (baca saja tanpa login) |
| \`srv2\` | Storage | Volume logis berukuran 4 GB untuk data share, terpasang permanen pada \`/data\` |
| \`srv2\` | OpenVPN | Akses jarak jauh bagi satu akun, dapat menjangkau segmen SERVER |
| \`srv1\` dan \`srv2\` | Firewall | Policy tolak; hanya layanan yang dibutuhkan kebijakan yang terbuka |
| \`srv1\` dan \`srv2\` | SSH | Kunci saja, \`root\` ditolak, hanya user pengelola dari MANAJEMEN |
| \`srv2\` | Backup | Arsip harian \`/etc\` dan \`/data\` pukul 01.30 dengan retensi 7 hari, dicatat pada log sistem |

## Soal Praktik

Kerjakan seluruh konfigurasi secara mandiri dalam batas waktu. Peserta menentukan sendiri rencana, urutan, dan pembagian waktu.

- Susun rencana pengalamatan VLSM dari blok \`10.20.0.0/23\` yang efisien dan tidak tumpang tindih.
- Konfigurasikan dasar perangkat dan SSH versi 2 pada seluruh router dan switch sesuai kebijakan manajemen.
- Bangun VLAN, trunk, bundel antar switch, dan STP yang dapat diprediksi, serta amankan port pengguna dan port tidak terpakai.
- Sediakan gateway cadangan untuk VLAN 10 dan VLAN 20 dengan pembagian peran dan penurunan prioritas saat jalur ISP terputus.
- Hubungkan seluruh jaringan dengan routing yang tetap berjalan saat satu router tepi mati.
- Sediakan akses internet, publikasi HTTPS pada \`srv1\`, dan pastikan lalu lintas internal tidak diterjemahkan.
- Terapkan seluruh kebijakan akses secara efisien.
- Pasang seluruh layanan pada \`srv1\` dan \`srv2\` sesuai tabel kebutuhan, termasuk DHCP lintas segmen.
- Terapkan firewall, hardening SSH, dan backup terjadwal pada kedua server.
- Simpan seluruh konfigurasi dan pastikan semuanya bertahan setelah reboot.
- Lakukan audit akhir memakai kriteria penilaian di bawah, perbaiki temuan, dan catat butir yang belum terpenuhi.

## Hasil yang Diharapkan

- Rencana VLSM memenuhi seluruh kebutuhan host tanpa rentang yang tumpang tindih.
- Seluruh perangkat hanya dapat dikelola lewat SSH versi 2 dari segmen MANAJEMEN.
- Setiap segmen memiliki gateway aktif, dan peran berpindah saat router utamanya dimatikan.
- Client memperoleh alamat, gateway, dan DNS yang benar secara otomatis.
- Seluruh nama terselesaikan dengan benar, termasuk alias dan query balik.
- Kedua situs dapat dibuka lewat HTTPS tanpa peringatan sertifikat pada client yang mempercayai CA.
- Setiap baris pada tabel kebijakan terbukti dari sisi asal dan tujuan.
- Share Samba bekerja sesuai hak akses grup, dan data tersimpan pada volume yang terpasang permanen.
- Akun VPN dapat menyambung dan menjangkau segmen SERVER.
- Arsip backup bertanggal terbentuk dengan retensi 7 hari.
- Seluruh konfigurasi dan layanan bertahan setelah reboot.
- Lembar evaluasi berisi waktu per bagian, daftar butir gagal, dan tiga topik remedial.

## Kriteria Penilaian

- [ ] Rencana VLSM benar dan efisien
- [ ] Dasar perangkat dan SSH versi 2 sesuai kebijakan manajemen
- [ ] VLAN, trunk, bundel antar switch, STP, dan keamanan port berfungsi
- [ ] Gateway cadangan berjalan dengan pembagian peran dan penurunan prioritas
- [ ] Routing menyeluruh dan tahan terhadap matinya satu router tepi
- [ ] Akses internet dan publikasi HTTPS berfungsi tanpa menerjemahkan lalu lintas internal
- [ ] Seluruh kebijakan akses terbukti pada kedua arah
- [ ] DHCP lintas segmen benar
- [ ] DNS forward dan reverse benar dan hanya melayani jaringan internal
- [ ] Dua situs HTTPS dari CA internal berfungsi dan HTTP dialihkan
- [ ] Samba, volume logis, dan mount permanen sesuai kebutuhan
- [ ] OpenVPN berfungsi untuk satu akun menuju segmen SERVER
- [ ] Firewall dan hardening SSH sesuai kebijakan pada kedua server
- [ ] Backup terjadwal dengan retensi 7 hari dan pencatatan log
- [ ] Seluruh konfigurasi tersimpan dan bertahan setelah reboot
- [ ] Lembar evaluasi lengkap: waktu per bagian, butir gagal, dan tiga topik remedial
`,"../content/labs/lab-12-integrasi-client-server-linux.md":`---
title: Lab 12: Integrasi Penuh Layanan Client Server Linux
track: linux
month: 2027-04
order: 12
difficulty: Lanjutan
duration: 120 menit
tools: VMware/VirtualBox, Debian 12 Server (minimal 2 VM), Client Linux/Windows
summary: Simulasi integrasi layanan Client Server Linux dari nol mencakup DNS, DHCP, Web HTTPS, firewall, file sharing, dan backup otomatis terjadwal.
---

## Tujuan Lab

- Peserta mampu merancang dan mengintegrasikan seluruh layanan inti server Linux dalam satu topologi terpadu.
- Peserta mampu menerapkan kebijakan keamanan host dan mekanisme backup otomatis yang dapat diverifikasi.
- Peserta mampu melakukan pengujian end-to-end dari sisi client tanpa panduan langkah demi langkah.

## Alat yang Dibutuhkan

- 1 VM Debian 12 Server (\`SRV-CORE\`) dengan dua interface (atau satu interface LAN dan satu interface NAT/manajemen).
- 1 VM atau host Client untuk pengujian otomatis DHCP, DNS, HTTPS, dan file sharing.
- Terminal SSH untuk administrasi jarak jauh.

## Topologi dan Lingkungan

\`\`\`topology
title: Lab 12 — Integrasi Layanan Client Server Linux
subtitle: Seluruh layanan inti berjalan pada segmen server dan melayani segmen client
zone "Segmen Server (192.168.40.0/24)" 0,1 1,2
zone "Segmen Client" 2,1 2,2
node r1 [router] "GW-LAN" ip: 192.168.40.1/24 @ 1,0
node srv [linux] "SRV-CORE" ip: 192.168.40.10/24 @ 0,1
node bk [server] "Storage / Backup" ip: /backup (LVM) @ 0,2
node cli1 [pc] "Client-A" ip: DHCP Pool @ 2,1
node cli2 [laptop] "Client-B" ip: DHCP Pool @ 2,2
link r1 -- srv "LAN Server"
link srv -- bk "Disk Kedua"
link r1 -- cli1 "Jaringan Client"
link r1 -- cli2 "Jaringan Client"
note: SRV-CORE menyediakan DNS, DHCP, Web HTTPS, Samba, Firewall, dan penjadwalan backup otomatis.
\`\`\`

| Perangkat | Alamat IP | Peran |
|---|---|---|
| \`GW-LAN\` | \`192.168.40.1/24\` | Gateway jaringan lokal |
| \`SRV-CORE\` | \`192.168.40.10/24\` | DNS, DHCP, Web HTTPS, Samba, Firewall |
| \`Client-A\` / \`Client-B\` | Otomatis (DHCP) | Host penguji layanan |

## Soal Praktik

Selesaikan seluruh kebutuhan berikut secara mandiri pada \`SRV-CORE\` dan verifikasi dari sisi client:

- Konfigurasikan pengalamatan IP statis, hostname \`srv-core\`, dan akses administrasi SSH yang aman menggunakan akun non-root.
- Siapkan penyimpanan tambahan berbasis LVM yang terpasang permanen di \`/srv/data\` dan direktori arsip di \`/srv/backup\`.
- Aktifkan layanan DHCP Server untuk membagikan alamat IP pada rentang khusus client lengkap dengan gateway dan alamat DNS internal.
- Bangun zona DNS internal \`lks.local\` (forward dan reverse lookup) untuk minimal hostname \`srv-core\`, \`portal\`, dan \`files\`.
- Sediakan situs Web pada domain \`portal.lks.local\` yang dapat diakses melalui HTTPS menggunakan sertifikat dari Certificate Authority internal, dengan pengalihan otomatis dari HTTP.
- Konfigurasikan berbagi berkas Samba yang hanya dapat diakses oleh akun staf terautentikasi untuk menyimpan dokumen di dalam \`/srv/data\`.
- Terapkan kebijakan firewall host yang hanya membuka port layanan yang dibutuhkan dan menolak trafik masuk lain yang tidak diizinkan.
- Buat skrip dan jadwal otomatis harian untuk mengarsipkan konfigurasi layanan inti serta isi \`/srv/data\` ke \`/srv/backup\`.

## Hasil yang Diharapkan

- Client menerima IP, gateway, dan DNS otomatis sesuai rentang yang ditentukan.
- Resolusi DNS forward dan reverse untuk seluruh record internal berhasil.
- Situs \`https://portal.lks.local\` terbuka dengan validasi sertifikat internal yang tepercaya di client.
- Berkas pada Samba dapat dibaca/ditulis oleh akun berwenang dan ditolak untuk akses anonim.
- Arsip backup terbentuk di \`/srv/backup\` dan dapat diekstrak kembali tanpa error.

## Kriteria Penilaian

- [ ] Akses SSH aman berjalan pada akun non-root dan konfigurasi jaringan persisten setelah reboot
- [ ] LVM terpasang otomatis di \`/srv/data\` setelah server dinyalakan ulang
- [ ] DHCP membagikan IP, gateway, dan DNS secara benar kepada client
- [ ] DNS forward dan reverse zone mengembalikan alamat dan nama host yang tepat
- [ ] Web HTTPS \`portal.lks.local\` aktif dan mengalihkan akses HTTP ke HTTPS
- [ ] Layanan Samba membatasi akses hanya bagi user yang diizinkan
- [ ] Firewall host memblokir port yang tidak digunakan tanpa memutus layanan inti
- [ ] Jadwal backup otomatis menghasilkan file arsip yang valid di \`/srv/backup\`
`,"../content/labs/lab-13-pengenalan-topologi-windows-server.md":`---
title: Lab 13: Pengenalan Topologi & Kesiapan Windows Server
track: linux
month: 2026-12
order: 13
difficulty: Pemula
duration: 60 menit
tools: VMware/VirtualBox, ISO Windows Server Evaluation (opsional), 1 Client Windows/Linux
summary: Latihan pengenalan lingkungan Client Server berbasis Windows Server sebagai bekal jaga-jaga tingkat Kabupaten dan persiapan menuju Provinsi.
---

## Tujuan Lab

- Peserta mampu merancang dan memverifikasi kesiapan dasar sebuah server Windows pada topologi client-server.
- Peserta mampu membandingkan konfigurasi layanan inti Windows Server dengan padanan di Debian Linux.

## Alat yang Dibutuhkan

- 1 VM Windows Server (\`WIN-DC01\`) atau lembar kerja rancangan apabila perangkat belum mencukupi RAM.
- 1 VM Client Windows untuk pengujian resolusi DNS dan keanggotaan domain.

## Topologi dan Lingkungan

\`\`\`topology
title: Lab 13 — Kesiapan Dasar Windows Server
subtitle: Domain Controller tunggal melayani client pada satu segmen LAN
node r1 [router] "GW-Kantor" ip: 192.168.50.1/24 @ 1,0
node sw1 [switch] "SW-LAN" @ 1,1
node ws [winserver] "WIN-DC01" ip: 192.168.50.10/24 @ 0,2
node pc1 [pc] "PC-STAFF01" ip: 192.168.50.25/24 @ 2,2
link r1 -- sw1 "G0/0"
link sw1 -- ws "Fa0/1 · DNS/AD"
link sw1 -- pc1 "Fa0/2 · Client"
note: Pastikan alamat DNS pada PC-STAFF01 mengarah ke 192.168.50.10 sebelum bergabung ke domain.
\`\`\`

| Perangkat | Alamat IP | Gateway | DNS Server |
|---|---|---|---|
| \`GW-Kantor\` | \`192.168.50.1/24\` | — | — |
| \`WIN-DC01\` | \`192.168.50.10/24\` | \`192.168.50.1\` | \`192.168.50.10\` |
| \`PC-STAFF01\` | \`192.168.50.25/24\` | \`192.168.50.1\` | \`192.168.50.10\` |

## Soal Praktik

Selesaikan tugas berikut secara mandiri:

- Tetapkan hostname \`WIN-DC01\`, alamat IP statis, gateway, dan DNS lokal pada server sesuai tabel lingkungan.
- Pasang peran layanan direktori dan DNS untuk sebuah domain internal bernama \`kantor.local\`.
- Buat minimal satu unit organisasi (OU) bernama \`Staff\` serta dua akun pengguna uji di dalamnya.
- Siapkan alamat IP dan DNS pada \`PC-STAFF01\` sehingga mampu mengenali domain \`kantor.local\`, lalu gabungkan client tersebut ke dalam domain.
- Susun catatan singkat yang memetakan tiga peran yang digunakan pada lab ini ke padanannya di sistem Debian Linux.

## Hasil yang Diharapkan

- \`WIN-DC01\` berjalan dengan hostname dan alamat IP statis yang persisten setelah restart.
- Resolusi nama domain \`kantor.local\` dan host \`WIN-DC01.kantor.local\` berhasil dari sisi client.
- \`PC-STAFF01\` berhasil bergabung ke domain \`kantor.local\` dan dapat melakukan login menggunakan salah satu akun di OU \`Staff\`.
- Catatan perbandingan layanan Windows Server dan Debian Linux lengkap serta mudah dibaca.

## Kriteria Penilaian

- [ ] Hostname dan pengalamatan IP statis \`WIN-DC01\` sesuai tabel lingkungan
- [ ] Layanan direktori dan DNS untuk domain \`kantor.local\` aktif tanpa galat kritis
- [ ] OU \`Staff\` dan minimal dua akun pengguna uji tersedia
- [ ] \`PC-STAFF01\` berhasil melakukan resolusi DNS internal dan bergabung ke domain
- [ ] Tabel perbandingan peran Windows Server vs Debian Linux telah dibuat
`,"../content/labs/lab-14-windows-server-adds-dhcp-gpo.md":'---\ntitle: Lab 14: Integrasi Windows Server (AD DS, DNS, DHCP, GPO, IIS & SMB)\ntrack: linux\nmonth: 2027-06\norder: 14\ndifficulty: Menengah\nduration: 120 menit\ntools: VMware/VirtualBox, ISO Windows Server 2019/2022, 1 Client Windows 10/11\nsummary: Soal praktik tingkat Provinsi untuk membangun lingkungan Client Server berbasis Windows Server secara menyeluruh dan teruji dari sisi client domain.\n---\n\n## Tujuan Lab\n\n- Peserta mampu membangun Domain Controller Windows Server beserta layanan infrastruktur inti (DNS, DHCP, GPO, IIS, SMB) sesuai skenario lomba Provinsi.\n- Peserta mampu memverifikasi autentikasi domain, pembagian IP otomatis, kebijakan GPO, dan pembatasan hak akses dari sisi client.\n\n## Alat yang Dibutuhkan\n\n- 1 VM Windows Server (`WIN-DC01`).\n- 1 VM Client Windows 10/11 (`WIN-CLI01`) pada jaringan lokal terisolasi yang sama.\n\n## Topologi dan Lingkungan\n\n```topology\ntitle: Lab 14 — Windows Server Domain Environment (Provinsi)\nsubtitle: WIN-DC01 melayani AD DS, DNS, DHCP, GPO, IIS, dan SMB bagi client domain\nzone "Segmen Server" 0,1 0,1\nzone "Segmen Client" 2,1 2,1\nnode gw [router] "GW-LAN" ip: 10.10.10.1/24 @ 1,0\nnode dc [winserver] "WIN-DC01" ip: 10.10.10.10/24 @ 0,1\nnode cli [pc] "WIN-CLI01" ip: DHCP Pool @ 2,1\nlink gw -- dc "Gateway"\nlink gw -- cli "Gateway"\nlink dc -. cli "AD/DNS/DHCP/GPO/SMB"\nnote: Nonaktifkan DHCP bawaan hypervisor agar WIN-CLI01 memperoleh alamat IP dari WIN-DC01.\n```\n\n| Perangkat | Alamat IP | Peran |\n|---|---|---|\n| `GW-LAN` | `10.10.10.1/24` | Gateway jaringan lokal |\n| `WIN-DC01` | `10.10.10.10/24` | AD DS, DNS, DHCP, GPO, IIS, SMB |\n| `WIN-CLI01` | Otomatis (DHCP) | Client domain uji |\n\n## Soal Praktik\n\nSelesaikan seluruh kebutuhan berikut secara mandiri pada `WIN-DC01` dan verifikasi dari `WIN-CLI01`:\n\n- Tetapkan hostname `WIN-DC01`, IP statis, gateway, dan DNS lokal sesuai tabel lingkungan.\n- Bangun forest dan domain Active Directory baru bernama `provinsi.local` lengkap dengan zona DNS forward dan reverse lookup untuk subnet `10.10.10.0/24`.\n- Buat dua Organizational Unit (`Staff` dan `IT`), masing-masing memiliki satu grup keamanan (`GG-Staff` dan `GG-IT`) serta minimal dua akun pengguna aktif di tiap OU.\n- Konfigurasikan layanan DHCP terotorisasi untuk membagikan alamat IP pada rentang `10.10.10.100–10.10.10.150/24` beserta option gateway, DNS internal, dan nama domain.\n- Terapkan satu Group Policy Object pada OU `Staff` yang membatasi akses Control Panel bagi user di dalamnya, serta atur kebijakan password domain minimal 10 karakter.\n- Sediakan satu situs web internal di IIS yang dapat diakses melalui nama `intranet.provinsi.local`.\n- Buat satu folder berbagi SMB bernama `DokumenStaff` yang hanya mengizinkan baca/tulis bagi anggota `GG-Staff` dan menolak akses bagi user di luar grup tersebut.\n- Hubungkan `WIN-CLI01` ke jaringan, pastikan memperoleh IP dari DHCP `WIN-DC01`, lalu gabungkan ke dalam domain `provinsi.local`.\n\n## Hasil yang Diharapkan\n\n- `WIN-CLI01` mendapatkan IP, gateway, dan DNS otomatis dari `WIN-DC01`.\n- Resolusi DNS forward dan reverse untuk `WIN-DC01.provinsi.local` dan `intranet.provinsi.local` berhasil dari client.\n- Login akun anggota `GG-Staff` di `WIN-CLI01` berhasil, kebijakan pembatasan Control Panel aktif, situs `http://intranet.provinsi.local` terbuka, dan folder `\\\\WIN-DC01\\DokumenStaff` dapat dibaca/ditulis.\n- Login akun anggota `GG-IT` (di luar `GG-Staff`) tidak dapat membuka atau menulis pada folder `DokumenStaff`.\n\n## Kriteria Penilaian\n\n- [ ] Hostname, IP statis, AD DS, serta DNS forward/reverse `provinsi.local` aktif\n- [ ] Struktur OU (`Staff`, `IT`), grup keamanan, dan akun pengguna uji lengkap\n- [ ] DHCP Server terotorisasi dan berhasil memberikan lease ke `WIN-CLI01`\n- [ ] GPO pembatasan Control Panel aktif pada user di OU `Staff`\n- [ ] Situs IIS `intranet.provinsi.local` dapat diakses dari client melalui nama domain\n- [ ] Hak akses SMB + NTFS pada `DokumenStaff` sesuai aturan grup\n- [ ] `WIN-CLI01` berhasil bergabung ke domain dan terverifikasi dengan akun non-Administrator\n',"../content/labs/lab-15-otomasi-ansible-linux-dan-windows.md":'---\ntitle: Lab 15: Otomasi Infrastruktur Linux & Windows dengan Ansible (Simulasi Modul B Provinsi)\ntrack: devops\nmonth: 2027-07\norder: 15\ndifficulty: Lanjutan\nduration: 150 menit\ntools: VM Bastion (Debian 12, Ansible, Python 3, Jinja2), LIN1 & LIN2 (Debian 12), WIN (Windows Server 2022)\nsummary: Proyek simulasi Modul B Infrastructure Programmable & Automation tingkat Provinsi untuk mengotomatiskan hostname, DNS, Web Server, impor user CSV, dan hardening layanan menggunakan Ansible secara idempoten.\n---\n\n## Tujuan Lab\n\n- Peserta mampu membangun otomasi Infrastructure as Code (IaC) lintas sistem operasi (Debian Linux dan Windows Server) dari satu Control Node (`BASTION`).\n- Peserta mampu menerapkan variabel dinamis dari file inventory dan file CSV tanpa hardcode.\n- Peserta mampu menghasilkan playbook yang lulus uji **idempotensi** (`ok` atau `skipped` pada eksekusi kedua).\n\n## Alat yang Dibutuhkan\n\n- `BASTION` (`10.0.10.1/24`, Debian 12 GUI dengan Ansible, Python 3, Jinja2).\n- `LIN1` (`10.0.10.11/24`, Debian 12 CLI) dan `LIN2` (`10.0.10.12/24`, Debian 12 CLI).\n- `WIN` (`10.0.10.20/24`, Windows Server 2022 dengan WinRM aktif).\n- File bawaan di `/home/user/workfolder/`: `hosts` (tidak boleh diubah) dan `users.csv`.\n\n## Topologi dan Lingkungan\n\n```topology\ntitle: Lab 15 — Topologi Modul B Infrastructure Programmable & Automation\nsubtitle: Jaringan manajemen 10.0.10.0/24 dikelola sepenuhnya dari BASTION\nzone "Linux Group (SSH)" 0,1 1,1\nzone "Windows Group (WinRM)" 2,1 2,1\nnode bastion [linux] "BASTION" ip: 10.0.10.1/24 @ 1,0\nnode lin1 [linux] "LIN1" ip: 10.0.10.11/24 @ 0,1\nnode lin2 [linux] "LIN2" ip: 10.0.10.12/24 @ 1,1\nnode win [winserver] "WIN" ip: 10.0.10.20/24 @ 2,1\nlink bastion -. lin1 "SSH :22"\nlink bastion -. lin2 "SSH :22"\nlink bastion -. win "WinRM :5985"\nnote: File hosts asli tidak boleh diubah; variabel hostname, webport, dan webcolor dapat berubah saat penilaian.\n```\n\n| ID | IP | Sistem Operasi | Peran |\n|---|---|---|---|\n| `BASTION` | `10.0.10.1/24` | Debian 12 (GUI) | Control Node Ansible (Python 3, Jinja2) |\n| `LIN1` | `10.0.10.11/24` | Debian 12 (CLI) | Managed Node (Linux / DNS / Web) |\n| `LIN2` | `10.0.10.12/24` | Debian 12 (CLI) | Managed Node (Linux / Web) |\n| `WIN` | `10.0.10.20/24` | Windows Server 2022 | Managed Node (Windows / DNS / IIS) |\n\n## Soal Praktik\n\nSeluruh playbook harus dieksekusi dari direktori `/home/user/workfolder` menggunakan pola `ansible-playbook -i hosts <folder>/<nama-playbook>.yml`. File `/home/user/workfolder/hosts` **tidak boleh diubah**. Saat dijalankan untuk kedua kalinya, seluruh task wajib berstatus **`ok`** atau **`skipped`**.\n\n**Bagian 1 — Otomasi Host Linux (`/home/user/workfolder/linux/`):**\n\n- `1-hostname.yml`: Atur hostname setiap host Linux berdasarkan variabel `hostname` pada file inventory `hosts`.\n- `2-dns-server.yml`: Pasang layanan DNS (BIND9) pada seluruh host di grup `dns`, buat zona `linux.com` dengan record `A` untuk `linux.com` ke `10.0.10.11`, serta pastikan setiap host pada grup `linux` memiliki record `A` untuk `<hostname>.linux.com`.\n- `3-dns-client.yml`: Atur DNS nameserver seluruh host pada grup `linux` menjadi `10.0.10.11` dan `10.0.10.20`.\n- `4-web-server.yml`: Pasang layanan web (Nginx) pada seluruh host di grup `web` yang melayani situs `<hostname>.linux.com` pada port sesuai variabel `webport`, dengan teks **`Hello from <hostname> !`** berwarna sesuai variabel `webcolor`.\n- `5-users.yml`: Impor seluruh akun pengguna dari `/home/user/workfolder/users.csv` ke semua host Linux, dan pastikan password akun **tidak berubah** apabila user dengan username dan UID yang sama sudah ada.\n\n**Bagian 2 — Otomasi Host Windows (`/home/user/workfolder/windows/`):**\n\n- `1-hostname.yml`: Atur hostname seluruh host Windows berdasarkan variabel `hostname` pada file inventory `hosts`.\n- `2-sec-log.yml`: Hentikan dan nonaktifkan layanan Remote Desktop pada seluruh host Windows.\n- `3-dns-server.yml`: Pasang peran DNS Server pada `WIN`, buat primary zone `windows.com` dengan record `A` untuk `windows.com` (`10.0.10.20`), `www.windows.com` (`10.0.10.20`), dan `<hostname>.windows.com`.\n- `3-dns-client.yml`: Atur DNS nameserver seluruh host pada grup `windows` menjadi `10.0.10.20` dan `10.0.10.11`.\n- `4-web-server.yml`: Pasang fitur IIS Web Server pada grup `windows` dan sajikan situs HTTP khusus untuk `www.windows.com` yang menampilkan teks **`Hello from <hostname> !`**.\n\n## Hasil yang Diharapkan\n\n- Seluruh playbook Linux (`1`–`5`) dan Windows (`1`–`4`) berhasil dieksekusi dari `/home/user/workfolder` tanpa error.\n- Perubahan nilai variabel `hostname`, `webport`, atau `webcolor` di inventory langsung tercermin pada konfigurasi dan konten saat playbook dijalankan ulang.\n- Seluruh layanan DNS, Nginx, IIS, penonaktifan RDP, dan impor user CSV berfungsi sesuai spesifikasi.\n- Password akun lama yang username & UID-nya sama tidak berubah ketika `5-users.yml` dijalankan ulang.\n- Eksekusi kedua kali seluruh playbook hanya menampilkan status `ok` atau `skipped` (`changed=0`, `failed=0`).\n\n## Kriteria Penilaian\n\n- [ ] Struktur direktori `/home/user/workfolder/linux/` dan `/home/user/workfolder/windows/` sesuai spesifikasi dan file `hosts` asli tidak diubah\n- [ ] Hostname Linux dan Windows mengikuti variabel `hostname` dari inventory\n- [ ] DNS server Linux (`linux.com`) dan Windows (`windows.com`) memuat seluruh record `A` wajib secara dinamis\n- [ ] Konfigurasi DNS client pada grup `linux` dan `windows` sesuai urutan nameserver soal\n- [ ] Situs web Nginx pada grup `web` menggunakan port (`webport`), warna (`webcolor`), dan pesan yang tepat\n- [ ] Impor user dari `users.csv` berhasil tanpa menimpa password user lama dengan username & UID sama\n- [ ] Layanan Remote Desktop pada `WIN` dalam kondisi berhenti dan disabled\n- [ ] Situs IIS `www.windows.com` merespons HTTP dengan konten `Hello from <hostname> !`\n- [ ] Eksekusi kedua kali seluruh playbook menghasilkan status idempoten (`changed=0`, `failed=0`)\n',"../content/labs/lab-16-simulasi-modul-a-provinsi-2024.md":'---\ntitle: Lab 16: Simulasi Modul A Provinsi 2024 (Network Systems - Cisco Packet Tracer)\ntrack: network\nmonth: 2027-06\norder: 16\ndifficulty: Lanjutan\nduration: 180 menit\ntools: Cisco Packet Tracer, 4 Router (R1-R4), 1 Router ISP, 3 Switch (SW1-SW3), HQ-SRV, HQ-CLI, BR-CLI, Remote\nsummary: Simulasi soal Modul A LKS Provinsi 2024 yang mencakup konfigurasi dasar, Layer 2 (EtherChannel, VTPv2, VLAN, STP), Layer 3 (IPv4/IPv6, OSPF, HSRP), serta layanan DHCP, PAT, dan SSH.\n---\n\n## Tujuan Lab\n\n- Peserta mampu mengerjakan proyek jaringan lengkap pada Cisco Packet Tracer dari dokumen requirement tanpa panduan langkah.\n- Peserta mampu membuktikan seluruh persyaratan dengan perintah verifikasi dan uji failover.\n\n## Alat yang Dibutuhkan\n\n- Cisco Packet Tracer dengan perangkat: 4 router (`R1`-`R4`), 1 router `ISP`, 3 switch (`SW1`-`SW3`), `HQ-SRV`, `HQ-CLI`, `BR-CLI`, `Remote`.\n- Kabel serial dan Ethernet sesuai topologi.\n\n## Topologi dan Lingkungan\n\n```topology\ntitle: Topologi Lab 16 (Modul A Provinsi 2024)\nsubtitle: HQ dengan R3 dan R2, cabang R1 dan R4, ISP di tengah\nzone "HQ" 3,0 5,2\nnode remote [laptop] "Remote" ip: 210.103.7.1/24 @ 0,0\nnode r4 [router] "R4" ip: lo0 4.4.4.4/32 @ 1,0\nnode br [laptop] "BR-CLI" ip: DHCP @ 0,2\nnode r1 [router] "R1" ip: 172.16.10.254/24 @ 1,2\nnode isp [router] "ISP" ip: lo0 8.8.8.8/32 @ 2,1\nnode r3 [router] "R3" ip: lo0 3.3.3.3/32 @ 3,0\nnode r2 [router] "R2" ip: lo0 2.2.2.2/32 @ 3,2\nnode sw1 [switch] "SW1" @ 4,0\nnode sw2 [switch] "SW2" @ 4,2\nnode sw3 [switch] "SW3" @ 5,1\nnode cli [pc] "HQ-CLI" ip: DHCP @ 6,0\nnode srv [server] "HQ-SRV" ip: 192.168.10.1/24 @ 6,2\nlink remote -- r4 "Gi0/1"\nlink br -- r1 "Gi0/1"\nlink r4 -- isp "Gi0/0 â†” Gi0/1"\nlink r1 -- isp "Gi0/0 â†” Gi0/0"\nlink isp -- r3 "Se0/0/0"\nlink isp -- r2 "Se0/0/1"\nlink r3 -- r2 "Se0/0/1 â†” Se0/0/0"\nlink r3 -- sw1 "Gi0/1 â†” Fa0/4"\nlink r2 -- sw2 "Gi0/1 â†” Fa0/4"\nlink sw1 == sw2 "Fa0/23-24"\nlink sw1 -- sw3 "Fa0/22"\nlink sw2 -- sw3 "Fa0/21"\nlink sw3 -- cli "Fa0/2"\nlink sw3 -- srv "Fa0/1"\n```\n\nTabel alamat:\n\n| Perangkat | Interface | Alamat |\n|---|---|---|\n| `HQ-SRV` | Fe0 | `192.168.10.1/24`, `2001:1010::1/64` |\n| `HQ-CLI`, `BR-CLI` | Ethernet0 | DHCP |\n| `SW1` | Vlan10 / Vlan20 | `192.168.10.10/24`, `2001:1010::10/64` / `192.168.20.10/24` |\n| `SW2` | Vlan10 / Vlan20 | `192.168.10.20/24`, `2001:1010::20/64` / `192.168.20.20/24` |\n| `SW3` | Vlan10 / Vlan20 | `192.168.10.30/24`, `2001:1010::30/64` / `192.168.20.30/24` |\n| `R3` | Gi0/1.10 / Gi0/1.20 | `192.168.10.253/24`, `2001:1010::253/64` / `192.168.20.253/24` |\n| `R3` | Se0/0/0, Se0/0/1, Lo0 | `210.103.5.1/30`, `210.103.6.2/30`, `3.3.3.3/32` |\n| `R2` | Gi0/1.10 / Gi0/1.20 | `192.168.10.252/24`, `2001:1010::252/64` / `192.168.20.252/24` |\n| `R2` | Se0/0/1, Se0/0/0, Lo0 | `210.103.5.5/30`, `210.103.6.1/30`, `2.2.2.2/32` |\n| `R1` | Gi0/0, Gi0/1, Lo0 | `210.103.5.13/30`, `172.16.10.254/24`, `1.1.1.1/32` |\n| `ISP` | Se0/0/0, Se0/0/1, Gi0/1, Gi0/2, Gi0/0, Lo0 | `210.103.5.2/30`, `210.103.5.6/30`, `210.103.5.10/30`, `210.103.5.254/25`, `210.103.5.14/30`, `8.8.8.8/32` |\n| `R4` | Gi0/0, Gi0/1, Lo0 | `210.103.5.9/30`, `210.103.7.254/24`, `4.4.4.4/32` |\n| `Remote` | Ethernet0 | `210.103.7.1/24` |\n\nKetentuan umum: gunakan pengaturan bawaan bila detail tidak diberikan, dan gunakan `Skills39` sebagai password bawaan.\n\n## Soal Praktik\n\nKerjakan seluruh konfigurasi secara mandiri. Peserta menentukan urutan pengerjaan.\n\n**Basic**\n\n- Atur hostname seluruh perangkat sesuai topologi dan domain name `lksn2022.id`.\n- Atur enable secret `Skills39` pada seluruh perangkat.\n- Buat user `admin` dengan password `Skills39` pada seluruh perangkat. Password hanya boleh tersimpan sebagai hash dan user memiliki hak akses maksimum.\n\n**Layer 2**\n\n- Bangun EtherChannel antara `SW1` dan `SW2` dengan grup `1` memakai LACP. `SW1` yang memulai negosiasi, `SW2` hanya mendengarkan.\n- Jadikan seluruh link antar switch, termasuk EtherChannel, sebagai trunk.\n- Sinkronkan VLAN dengan VTP versi 2, domain `wsc2022.id`, password `Skills39`, dengan `SW3` sebagai primary server.\n- Buat VLAN 10 (`HQ10`) dan VLAN 20 (`HQ20`) pada seluruh switch. `Fa0/1` `SW3` berada di VLAN 10 dan `Fa0/2` `SW3` di VLAN 20.\n- Atur STP: `SW1` root VLAN 10 dengan `SW2` sebagai cadangan, dan `SW2` root VLAN 20 dengan `SW1` sebagai cadangan.\n- Port `SW3` yang terhubung ke PC harus langsung forwarding dan ditutup bila menerima BPDU.\n\n**Layer 3**\n\n- Konfigurasikan alamat IPv4 dan IPv6 seluruh interface sesuai tabel.\n- Aktifkan OSPF dengan process ID `5`, dan atur interface menuju ISP sebagai pasif.\n- HSRP VLAN 10 pada `R3` dan `R2`: `R3` Active, `R2` mengambil alih bila `Gi0/1` `R3` gagal, grup `104`, VIP `192.168.10.254`, preempt aktif, dan `HQ-SRV` memakai VIP sebagai gateway.\n- HSRP VLAN 20 pada `R3` dan `R2`: `R3` Active, `R2` mengambil alih bila `Gi0/1` `R3` gagal, versi 2, grup `20`, VIP `192.168.20.254`, preempt aktif, dan `HQ-CLI` memakai VIP sebagai gateway.\n\n**Layanan**\n\n- DHCP server pada `R3` untuk VLAN 20 dengan alamat `192.168.20.1`-`.10` dikecualikan dan gateway `192.168.20.254`.\n- DHCP server pada `R1` dengan alamat `172.16.10.1`-`.10` dikecualikan dan gateway `172.16.10.254`.\n- Konfigurasikan PAT pada `R3`, `R2`, dan `R1` memakai ACL bernama `INTERNET-ACCESS`.\n- Aktifkan SSH versi 2 pada `ISP` dengan akun lokal, dan pengguna `admin` langsung berada di mode exec setelah autentikasi.\n- Simpan seluruh konfigurasi dan verifikasi hasilnya, termasuk uji failover.\n\n## Hasil yang Diharapkan\n\n- Seluruh perangkat memiliki hostname, domain, enable secret, dan user `admin` ter-hash sesuai soal.\n- Bundel LACP antar switch aktif dengan peran inisiator dan pendengar yang benar, dan seluruh link switch berstatus trunk.\n- Seluruh switch memiliki VLAN `HQ10` dan `HQ20` tanpa dibuat manual di semua switch, serta VTP berjalan versi 2.\n- `SW1` menjadi root VLAN 10 dan `SW2` root VLAN 20, dengan cadangan silang.\n- Port PC di `SW3` langsung forwarding dan menjadi `err-disabled` bila menerima BPDU.\n- Tetangga OSPF terbentuk dan seluruh loopback dapat dijangkau.\n- `R3` Active untuk kedua VLAN, dan `R2` menjadi Active saat `Gi0/1` `R3` dimatikan.\n- `HQ-CLI` dan `BR-CLI` memperoleh alamat otomatis, dan keduanya dapat mengakses `8.8.8.8` lewat PAT.\n- Login SSH ke `ISP` sebagai `admin` langsung berada di mode privileged EXEC.\n- Konfigurasi tetap ada setelah perangkat dimuat ulang.\n\n## Kriteria Penilaian\n\n- [ ] Hostname, domain, enable secret, dan user `admin` ter-hash pada seluruh perangkat\n- [ ] EtherChannel LACP dengan peran inisiator dan pendengar sesuai soal, serta trunk antar switch\n- [ ] VTPv2 dengan domain, password, dan primary server sesuai soal, serta nama VLAN benar\n- [ ] STP root dan cadangan silang untuk VLAN 10 dan VLAN 20\n- [ ] Port PC `SW3` dengan fast forwarding dan perlindungan BPDU\n- [ ] Alamat IPv4 dan IPv6 seluruh perangkat sesuai tabel\n- [ ] OSPF process ID `5` dengan interface pasif menuju ISP\n- [ ] HSRP VLAN 10 dan VLAN 20 sesuai versi, grup, VIP, preempt, dan failover\n- [ ] DHCP pada `R3` dan `R1` dengan pengecualian dan gateway yang benar\n- [ ] PAT `INTERNET-ACCESS` pada `R3`, `R2`, dan `R1` berfungsi\n- [ ] SSH versi 2 pada `ISP` dengan akun lokal yang langsung masuk mode exec\n- [ ] Konfigurasi tersimpan dan tetap aktif setelah reload\n',"../content/labs/lab-17-simulasi-modul-c-provinsi-2024.md":'---\ntitle: Lab 17: Simulasi Modul C Provinsi 2024 (Client Server Environment)\ntrack: linux\nmonth: 2027-07\norder: 17\ndifficulty: Lanjutan\nduration: 240 menit\ntools: VMware Workstation / ESXi, 5 VM Debian 12 (LINCLT GUI, LINSRV1, LINSRV2, FW-UTARA, FW-SELATAN), 1 VM Windows Server 2022 (WINSRV)\nsummary: Simulasi soal Modul C LKS Provinsi 2024 yang mencakup dua site, yaitu Utara (DHCP, DNS master-slave, CA, web, mail, SSH, HAProxy, firewall) dan Selatan (Active Directory, DNS, IIS, Windows Backup, reverse proxy Nginx, firewall).\n---\n\n## Tujuan Lab\n\n- Peserta mampu membangun lingkungan client server hybrid Linux dan Windows Server dari dokumen requirement tanpa panduan langkah.\n- Peserta mampu menghubungkan dua site lewat firewall dan membuktikan layanan lintas site.\n- Peserta mampu memverifikasi seluruh layanan dari client tanpa peringatan sertifikat.\n\n## Alat yang Dibutuhkan\n\n- Hypervisor (VMware Workstation atau ESXi) dengan jaringan virtual terpisah untuk site Utara, site Selatan, dan jaringan penghubung.\n- VM Debian 12: `LINCLT` (GUI), `LINSRV1`, `LINSRV2`, `FW-UTARA`, `FW-SELATAN` (CLI).\n- VM Windows Server 2022 Desktop: `WINSRV`.\n- Kredensial awal Linux `root`/`user` dan Windows `Administrator`, password `P@ssw0rd`.\n\n## Topologi dan Lingkungan\n\n```topology\ntitle: Topologi Lab 17 (Modul C Provinsi 2024)\nsubtitle: Site Utara dan Site Selatan dihubungkan lewat jaringan 103.10.70.0/23\nzone "Utara Site 192.168.10.0/24 Â· Asia/Makassar" 0,0 2,2\nzone "Selatan Site 172.16.20.0/24 Â· Asia/Jakarta" 4,0 5,2\nnode srv1 [linux] "LINSRV1" ip: 192.168.10.11/24 @ 0,0\nnode srv2 [linux] "LINSRV2" ip: 192.168.10.12/24 (DHCP static) @ 1,0\nnode clt [pc] "LINCLT" ip: DHCP @ 2,0\nnode fwu [firewall] "FW-UTARA" ip: 192.168.10.1/24 Â· 103.10.70.110/23 @ 1,2\nnode fws [firewall] "FW-SELATAN" ip: 172.16.20.1/24 Â· 103.10.70.120/23 @ 4,2\nnode win [winserver] "WINSRV" ip: 172.16.20.11/24 @ 5,1\nlink srv1 -- fwu "LAN Utara"\nlink srv2 -- fwu "LAN Utara"\nlink clt -- fwu "LAN Utara"\nlink fwu == fws "103.10.70.0/23"\nlink fws -- win "LAN Selatan"\nnote: Alamat dan zona waktu mengikuti tabel sistem pada dokumen soal.\n```\n\n| Perangkat | Alamat | Sistem operasi |\n|---|---|---|\n| `LINCLT` | DHCP | Debian 12 GUI |\n| `LINSRV1` | `192.168.10.11/24` | Debian 12 CLI |\n| `LINSRV2` | `192.168.10.12/24` (reservasi DHCP) | Debian 12 CLI |\n| `FW-UTARA` | `192.168.10.1/24`, `103.10.70.110/23` | Debian 12 CLI |\n| `FW-SELATAN` | `172.16.20.1/24`, `103.10.70.120/23` | Debian 12 CLI |\n| `WINSRV` | `172.16.20.11/24` | Windows Server 2022 |\n\nZona waktu: site `utara.site` memakai `Asia/Makassar`, site `selatan.site` memakai `Asia/Jakarta`.\n\n## Soal Praktik\n\nKerjakan seluruh konfigurasi secara mandiri. Peserta menentukan urutan dan pembagian waktu.\n\n**Bagian 1: Site Utara**\n\n- Atur zona waktu, hostname, dan alamat IP seluruh perangkat Linux sesuai tabel.\n- Layani DHCP pada `FW-UTARA` untuk jaringan `/24` dengan rentang `192.168.10.100` sampai `192.168.10.200`, DNS `192.168.10.11`, domain `utara.site`, dan gateway `192.168.10.1`. Pastikan `LINSRV2` selalu memperoleh `192.168.10.12`.\n- Jadikan `LINSRV1` DNS master untuk `utara.site` dengan record NS (`ns1`, `ns2`), A (`ns1`, `ns2`, `LINSRV1`, `LINSRV2`, `www` ke `103.10.70.110`, `file` ke `192.168.10.12`), dan MX (`mail.utara.site` prioritas 10). Teruskan query `selatan.site` ke `103.10.70.120`.\n- Jadikan `LINSRV2` DNS slave dari `LINSRV1` untuk `utara.site`.\n- Bangun root CA pada `LINSRV2` di direktori `/root/ca` dengan Country `ID`, Organization `LKS Jawa Barat`, dan Common Name `Jabar 2024 CA`. Terbitkan sertifikat untuk `mail.utara.site`, `www.utara.site`, `file.utara.site`, dan `www.selatan.site`.\n- Layani `www.utara.site` lewat HTTP pada `LINSRV1` (Apache) dan `LINSRV2` (Nginx) dengan teks `Hello World from utara site` dan header `X-Served-By` berisi hostname server.\n- Sajikan `file.utara.site` pada `LINSRV2` sebagai file server direktori `/data/file/` dengan HTTPS dari CA, pengalihan semua HTTP ke HTTPS, dan basic authentication user `rahasia` password `Skills39s`.\n- Bangun mail server pada `LINSRV1` untuk domain `utara.site` dengan SMTP dan IMAP ber-TLS negotiable memakai sertifikat CA, webmail Roundcube di `mail.utara.site` dengan HTTPS, akun `admin@utara.site` dan `user@utara.site` (password `Skills39s`), serta alias `contact@utara.site` menuju `admin@utara.site`. Buktikan dengan surat uji.\n- Siapkan user `file` pada `LINSRV2` dengan password `Skills39s`, home `/data/file/`, tanpa hak sudo atau akses root, dan atur port SSH menjadi `2024`. User `user` pada `LINCLT` harus dapat masuk sebagai `file` ke `linsrv2.utara.site` tanpa password memakai kunci.\n- Bangun load balancer HTTP/HTTPS untuk `www.utara.site` ke `LINSRV1` dan `LINSRV2` dengan algoritma round-robin dan sertifikat dari CA.\n- Pastikan firewall berjalan stateful, siapkan DNAT untuk DNS lewat IP eksternal, dan izinkan ping dari `utara.site` ke `103.10.70.120`.\n\n**Bagian 2: Site Selatan**\n\n- Atur zona waktu, hostname, dan alamat IP sesuai tabel, serta pastikan `WINSRV` dapat diping.\n- Jadikan `WINSRV` domain controller pertama (forest baru) untuk `selatan.site`.\n- Konfigurasikan DNS `selatan.site` dengan reverse zone `172.16.20.0/24`, record NS `ns.selatan.site`, A (`ns`, `www` ke `103.10.70.120`, `manager`), dan forwarder untuk `utara.site` ke `103.10.70.110`.\n- Pasang IIS dengan situs `www.selatan.site` (path `C:\\inetpub\\wwwroot`, teks `Hello World from selatan site`) dan situs internal `manager.selatan.site` (path `C:\\inetpub\\manager`, teks `Hello Managers !`) dengan basic authentication untuk user `manager` password `Skills39s`.\n- Buat folder `C:\\backups` dan pekerjaan backup harian pukul 16.00 untuk `C:\\inetpub\\wwwroot`.\n- Konfigurasikan reverse proxy HTTP/HTTPS untuk `www.selatan.site` menuju `WINSRV` dengan sertifikat dari CA.\n- Pastikan firewall berjalan stateful, siapkan DNAT untuk DNS lewat IP eksternal, dan izinkan ping dari `selatan.site` ke `103.10.70.110`.\n\n## Hasil yang Diharapkan\n\n- Seluruh perangkat memiliki zona waktu, hostname, dan alamat yang benar, dan `LINCLT` memperoleh alamat dari DHCP sesuai rentang.\n- `LINSRV2` selalu memperoleh `192.168.10.12`.\n- Semua record `utara.site` terjawab oleh `LINSRV1` maupun `LINSRV2`, dan perubahan zona pada master tersalin ke slave.\n- `www.selatan.site` dapat diresolusi dari site Utara dan `www.utara.site` dari site Selatan.\n- Kedua situs `www.utara.site` menampilkan teks yang benar dengan header `X-Served-By` berbeda pada tiap server.\n- `file.utara.site` mengalihkan HTTP ke HTTPS, meminta login, dan dapat dibuka dari `LINCLT` tanpa peringatan sertifikat.\n- Surat dari `user@utara.site` ke `admin@utara.site` dan ke alias `contact@utara.site` tiba di kotak masuk `admin`, dan webmail dapat dibuka dari `LINCLT` tanpa peringatan sertifikat.\n- Login SSH `LINCLT` ke `LINSRV2` pada port `2024` sebagai `file` berhasil tanpa password, sedangkan user `file` tidak dapat memakai sudo maupun menjadi root.\n- Akses berulang ke `www.utara.site` lewat load balancer bergantian antara kedua server.\n- Query DNS ke IP eksternal masing-masing firewall dijawab server DNS internal, dan ping antar site berhasil.\n- `selatan.site` berfungsi sebagai domain Active Directory, kedua situs IIS tampil benar, situs `manager` meminta login, dan jadwal backup harian pukul 16.00 terpasang.\n- `www.selatan.site` dapat diakses lewat HTTPS dari `LINCLT` tanpa peringatan sertifikat.\n- Seluruh layanan dan konfigurasi bertahan setelah reboot.\n\n## Kriteria Penilaian\n\n- [ ] Zona waktu, hostname, dan alamat seluruh perangkat sesuai tabel\n- [ ] DHCP dengan rentang, opsi, dan reservasi `LINSRV2` yang benar\n- [ ] DNS master-slave `utara.site` dengan seluruh record dan forwarder ke `selatan.site`\n- [ ] Root CA `Jabar 2024 CA` dengan atribut yang benar dan keempat sertifikat diterbitkan\n- [ ] Dua web server `www.utara.site` dengan teks dan header `X-Served-By` yang benar\n- [ ] File server HTTPS dengan pengalihan HTTP dan basic authentication\n- [ ] Mail server SMTP dan IMAP ber-TLS negotiable, Roundcube HTTPS, akun, dan alias berfungsi\n- [ ] User `file` tanpa sudo, port SSH `2024`, dan login berbasis kunci dari `LINCLT`\n- [ ] Load balancer HTTP/HTTPS round-robin tanpa peringatan sertifikat\n- [ ] Firewall stateful, DNAT DNS, dan aturan ping pada kedua site\n- [ ] Domain controller `selatan.site` dengan DNS, reverse zone, record, dan forwarder yang benar\n- [ ] IIS dua situs, basic authentication situs `manager`, dan backup harian pukul 16.00\n- [ ] Reverse proxy Nginx HTTP/HTTPS untuk `www.selatan.site` tanpa peringatan sertifikat\n- [ ] Seluruh layanan aktif setelah reboot\n'}),h=e=>e.replace(/^\uFEFF/,``).replace(/\r\n/g,`
`),g=e=>h(e).replace(/<!--[\s\S]*?-->/g,``);function _(e){let t=h(e),n=t.match(/^---\n([\s\S]*?)\n---\n?/);if(!n)return{meta:{},body:t};let r={};for(let e of n[1].split(`
`)){let t=e.indexOf(`:`);t>0&&(r[e.slice(0,t).trim()]=e.slice(t+1).trim())}return{meta:r,body:t.slice(n[0].length)}}var v=Object.entries(p).map(([e,t])=>{let[n,r]=e.split(`/`).slice(-2);return{module:n,slug:r.replace(/\.(md|txt)$/,``),..._(t)}}),y=[`linux`,`network`,`troubleshooting`,`devops`].map(e=>{let t=v.find(t=>t.module===e&&t.slug===`_modul`),n=(t?.body||``).split(`
`).filter(e=>e.startsWith(`- `)).map(e=>e.slice(2).trim()),r=v.filter(t=>t.module===e&&!t.slug.startsWith(`_`)).map(t=>({module:e,slug:t.slug,title:t.meta.title||t.slug.replace(/-/g,` `),month:t.meta.month||``,order:Number(t.meta.order)||999,difficulty:t.meta.difficulty||`Pemula`,duration:t.meta.duration||`25 menit`,prerequisites:t.meta.prerequisites||``,summary:t.meta.summary||``,body:t.body})).sort((e,t)=>(e.month||`9999-99`).localeCompare(t.month||`9999-99`)||e.order-t.order||e.title.localeCompare(t.title));return{id:e,title:t?.meta.title||e,shortTitle:t?.meta.shortTitle||t?.meta.title||e,difficulty:t?.meta.difficulty||`Pemula → Menengah`,summary:t?.meta.summary||``,syllabus:n,lessons:r}}),b=Object.entries(m).map(([e,t])=>{let n=e.split(`/`).pop().replace(/\.(md|txt)$/,``),{meta:r,body:i}=_(t);return{slug:n,title:r.title||n.replace(/-/g,` `),track:r.track||`linux`,month:r.month||``,order:Number(r.order)||999,difficulty:r.difficulty||`Pemula`,duration:r.duration||`45 menit`,tools:r.tools||``,summary:r.summary||``,body:i}}).filter(e=>!e.slug.startsWith(`_`)).sort((e,t)=>(e.month||`9999-99`).localeCompare(t.month||`9999-99`)||e.order-t.order||e.title.localeCompare(t.title)),x=[`Januari`,`Februari`,`Maret`,`April`,`Mei`,`Juni`,`Juli`,`Agustus`,`September`,`Oktober`,`November`,`Desember`],S=e=>{if(!e)return`Tanpa jadwal`;let[t,n]=e.split(`-`);return x[Number(n)-1]?`${x[Number(n)-1]} ${t}`:`Tanpa jadwal`},C=g(Object.values(d)[0]||``).split(/^## /m).slice(1).map((e,t)=>{let[n,...r]=e.split(/^### /m),[i,a=``]=n.split(`
`)[0].split(`|`).map(e=>e.trim()),o={id:i,phase:`Bulan ${t+1}`,title:a,tingkat:``,level:``,tujuan:``,linux:[],network:[],troubleshooting:[],devops:[],praktik:[],output:``};for(let e of r){let[t,...n]=e.split(`
`),r=t.trim().toLowerCase();r===`tingkat`?o.tingkat=n.map(e=>e.trim()).filter(Boolean).join(` `):r===`level`?o.level=n.map(e=>e.trim()).filter(Boolean).join(` `):r===`output`||r===`tujuan`?o[r]=n.map(e=>e.trim()).filter(Boolean).join(` `):(r===`network`||r===`linux`||r===`troubleshooting`||r===`devops`||r===`praktik`)&&(o[r]=n.filter(e=>e.startsWith(`- `)).map(e=>e.slice(2).trim()))}return o}),w=g(Object.values(f)[0]||``).split(`
`).filter(e=>e.startsWith(`- `)).map((e,t)=>{let n=e.slice(2).trim(),r=n.indexOf(`|`);return r>0?{id:n.slice(0,r).trim(),label:n.slice(r+1).trim()}:{id:`comp-${t+1}`,label:n}});function T(e,t){let[n,r]=u.useState(()=>{try{let n=localStorage.getItem(e);return n?JSON.parse(n):t}catch{return t}});return u.useEffect(()=>{try{localStorage.setItem(e,JSON.stringify(n))}catch{}},[e,n]),[n,r,e=>r(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e])]}var E=`itnsa-recent-activity`;function D(){try{let e=localStorage.getItem(E),t=e?JSON.parse(e):[];return Array.isArray(t)?t:[]}catch{return[]}}function O(e){try{let t=D().filter(t=>t.id!==e.id||t.action!==e.action),n=[{...e,at:new Date().toISOString()},...t].slice(0,6);return localStorage.setItem(E,JSON.stringify(n)),n}catch{return[]}}function k(e){if(!e)return``;let t=Math.floor((Date.now()-new Date(e).getTime())/6e4);if(t<1)return`Baru saja`;if(t<60)return`${t} menit lalu`;let n=Math.floor(t/60);return n<24?`${n} jam lalu`:`${Math.floor(n/24)} hari lalu`}var A=r();function j({label:e,current:t=0,total:n=0,showPercent:r=!0}){let i=Math.min(100,Math.round(t/(n>0?n:1)*100)),a=n>0&&t>=n;return A.jsxs(`div`,{className:`progress-indicator`,children:[e&&A.jsxs(`div`,{className:`progress-indicator-head`,children:[A.jsx(`span`,{children:e}),A.jsxs(`span`,{className:`progress-indicator-val ${a?`is-complete`:``}`,children:[t,`/`,n,r?` (${i}%)`:``]})]}),A.jsx(`div`,{className:`progress-track`,role:`progressbar`,"aria-valuenow":i,"aria-valuemin":0,"aria-valuemax":100,"aria-label":e||`Progres belajar`,children:A.jsx(`div`,{className:`progress-fill ${a?`is-complete`:``}`,style:{transform:`scaleX(${i/100})`}})})]})}export{b as a,O as c,l as d,s as f,D as i,C as l,w as n,y as o,a as p,k as r,S as s,j as t,T as u};