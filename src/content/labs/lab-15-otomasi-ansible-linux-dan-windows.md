---
title: Lab 15: Otomasi Infrastruktur Linux & Windows dengan Ansible (Simulasi Modul B Provinsi)
track: devops
month: 2027-07
order: 15
difficulty: Lanjutan
duration: 150 menit
tools: VM Bastion (Debian 12, Ansible, Python 3, Jinja2), LIN1 & LIN2 (Debian 12), WIN (Windows Server 2022)
summary: Proyek simulasi Modul B Infrastructure Programmable & Automation tingkat Provinsi untuk mengotomatiskan hostname, DNS, Web Server, impor user CSV, dan hardening layanan menggunakan Ansible secara idempoten.
---

## Tujuan Lab

- Peserta mampu membangun otomasi Infrastructure as Code (IaC) lintas sistem operasi (Debian Linux dan Windows Server) dari satu Control Node (`BASTION`).
- Peserta mampu menerapkan variabel dinamis dari file inventory dan file CSV tanpa hardcode.
- Peserta mampu menghasilkan playbook yang lulus uji **idempotensi** (`ok` atau `skipped` pada eksekusi kedua).

## Alat yang Dibutuhkan

- `BASTION` (`10.0.10.1/24`, Debian 12 GUI dengan Ansible, Python 3, Jinja2).
- `LIN1` (`10.0.10.11/24`, Debian 12 CLI) dan `LIN2` (`10.0.10.12/24`, Debian 12 CLI).
- `WIN` (`10.0.10.20/24`, Windows Server 2022 dengan WinRM aktif).
- File bawaan di `/home/user/workfolder/`: `hosts` (tidak boleh diubah) dan `users.csv`.

## Topologi dan Lingkungan

```topology
title: Lab 15 — Topologi Modul B Infrastructure Programmable & Automation
subtitle: Jaringan manajemen 10.0.10.0/24 dikelola sepenuhnya dari BASTION
zone "Linux Group (SSH)" 0,1 1,1
zone "Windows Group (WinRM)" 2,1 2,1
node bastion [linux] "BASTION" ip: 10.0.10.1/24 @ 1,0
node lin1 [linux] "LIN1" ip: 10.0.10.11/24 @ 0,1
node lin2 [linux] "LIN2" ip: 10.0.10.12/24 @ 1,1
node win [winserver] "WIN" ip: 10.0.10.20/24 @ 2,1
link bastion -. lin1 "SSH :22"
link bastion -. lin2 "SSH :22"
link bastion -. win "WinRM :5985"
note: File hosts asli tidak boleh diubah; variabel hostname, webport, dan webcolor dapat berubah saat penilaian.
```

| ID | IP | Sistem Operasi | Peran |
|---|---|---|---|
| `BASTION` | `10.0.10.1/24` | Debian 12 (GUI) | Control Node Ansible (Python 3, Jinja2) |
| `LIN1` | `10.0.10.11/24` | Debian 12 (CLI) | Managed Node (Linux / DNS / Web) |
| `LIN2` | `10.0.10.12/24` | Debian 12 (CLI) | Managed Node (Linux / Web) |
| `WIN` | `10.0.10.20/24` | Windows Server 2022 | Managed Node (Windows / DNS / IIS) |

## Soal Praktik

Seluruh playbook harus dieksekusi dari direktori `/home/user/workfolder` menggunakan pola `ansible-playbook -i hosts <folder>/<nama-playbook>.yml`. File `/home/user/workfolder/hosts` **tidak boleh diubah**. Saat dijalankan untuk kedua kalinya, seluruh task wajib berstatus **`ok`** atau **`skipped`**.

**Bagian 1 — Otomasi Host Linux (`/home/user/workfolder/linux/`):**

- `1-hostname.yml`: Atur hostname setiap host Linux berdasarkan variabel `hostname` pada file inventory `hosts`.
- `2-dns-server.yml`: Pasang layanan DNS (BIND9) pada seluruh host di grup `dns`, buat zona `linux.com` dengan record `A` untuk `linux.com` ke `10.0.10.11`, serta pastikan setiap host pada grup `linux` memiliki record `A` untuk `<hostname>.linux.com`.
- `3-dns-client.yml`: Atur DNS nameserver seluruh host pada grup `linux` menjadi `10.0.10.11` dan `10.0.10.20`.
- `4-web-server.yml`: Pasang layanan web (Nginx) pada seluruh host di grup `web` yang melayani situs `<hostname>.linux.com` pada port sesuai variabel `webport`, dengan teks **`Hello from <hostname> !`** berwarna sesuai variabel `webcolor`.
- `5-users.yml`: Impor seluruh akun pengguna dari `/home/user/workfolder/users.csv` ke semua host Linux, dan pastikan password akun **tidak berubah** apabila user dengan username dan UID yang sama sudah ada.

**Bagian 2 — Otomasi Host Windows (`/home/user/workfolder/windows/`):**

- `1-hostname.yml`: Atur hostname seluruh host Windows berdasarkan variabel `hostname` pada file inventory `hosts`.
- `2-sec-log.yml`: Hentikan dan nonaktifkan layanan Remote Desktop pada seluruh host Windows.
- `3-dns-server.yml`: Pasang peran DNS Server pada `WIN`, buat primary zone `windows.com` dengan record `A` untuk `windows.com` (`10.0.10.20`), `www.windows.com` (`10.0.10.20`), dan `<hostname>.windows.com`.
- `3-dns-client.yml`: Atur DNS nameserver seluruh host pada grup `windows` menjadi `10.0.10.20` dan `10.0.10.11`.
- `4-web-server.yml`: Pasang fitur IIS Web Server pada grup `windows` dan sajikan situs HTTP khusus untuk `www.windows.com` yang menampilkan teks **`Hello from <hostname> !`**.

## Hasil yang Diharapkan

- Seluruh playbook Linux (`1`–`5`) dan Windows (`1`–`4`) berhasil dieksekusi dari `/home/user/workfolder` tanpa error.
- Perubahan nilai variabel `hostname`, `webport`, atau `webcolor` di inventory langsung tercermin pada konfigurasi dan konten saat playbook dijalankan ulang.
- Seluruh layanan DNS, Nginx, IIS, penonaktifan RDP, dan impor user CSV berfungsi sesuai spesifikasi.
- Password akun lama yang username & UID-nya sama tidak berubah ketika `5-users.yml` dijalankan ulang.
- Eksekusi kedua kali seluruh playbook hanya menampilkan status `ok` atau `skipped` (`changed=0`, `failed=0`).

## Kriteria Penilaian

- [ ] Struktur direktori `/home/user/workfolder/linux/` dan `/home/user/workfolder/windows/` sesuai spesifikasi dan file `hosts` asli tidak diubah
- [ ] Hostname Linux dan Windows mengikuti variabel `hostname` dari inventory
- [ ] DNS server Linux (`linux.com`) dan Windows (`windows.com`) memuat seluruh record `A` wajib secara dinamis
- [ ] Konfigurasi DNS client pada grup `linux` dan `windows` sesuai urutan nameserver soal
- [ ] Situs web Nginx pada grup `web` menggunakan port (`webport`), warna (`webcolor`), dan pesan yang tepat
- [ ] Impor user dari `users.csv` berhasil tanpa menimpa password user lama dengan username & UID sama
- [ ] Layanan Remote Desktop pada `WIN` dalam kondisi berhenti dan disabled
- [ ] Situs IIS `www.windows.com` merespons HTTP dengan konten `Hello from <hostname> !`
- [ ] Eksekusi kedua kali seluruh playbook menghasilkan status idempoten (`changed=0`, `failed=0`)
