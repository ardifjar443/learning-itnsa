---
title: Ansible: Arsitektur Bastion, Inventory, Variabel, dan Idempotensi
month: 2027-06
order: 2
difficulty: Menengah
duration: 35 menit
prerequisites: Pengantar DevOps dan dasar administrasi Linux (SSH)
summary: Memahami cara kerja Ansible dari node pengendali (Bastion) ke target Linux dan Windows, pembacaan inventory beserta variabel dinamis, serta konsep wajib idempotensi.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan arsitektur *agentless* Ansible (Control Node / **BASTION** mengelola target Linux lewat **SSH** dan Windows lewat **WinRM**).
- Membaca file inventory (`hosts`) beserta grup host dan variabel (`hostname`, `webport`, `webcolor`) tanpa mengubah file inventory penilaian.
- Menjelaskan arti **idempotensi** pada lomba LKS: menjalankan playbook kedua kalinya wajib menghasilkan status `ok` atau `skipped` (tanpa `changed`).
- Menjalankan perintah ad-hoc `ping` / `win_ping` untuk menguji konektivitas seluruh target.

## Prasyarat

- Memahami navigasi CLI Linux, SSH, dan sintaks dasar YAML (indentasi 2 spasi, tanpa tab).
- Tersedia VM `BASTION` dengan Ansible, Python 3, dan Jinja2 yang sudah terpasang.

## Penjelasan Konsep

Pada lomba LKS ITNSA **Modul B (Infrastructure Programmable & Automation)**, peserta berperan sebagai engineer yang mengelola seluruh server secara **Infrastructure as Code (IaC)** dari satu mesin pengendali bernama **BASTION** — bukan mengonfigurasi server satu per satu secara manual.

**Tiga Prinsip Kunci yang Wajib Dipegang:**

1. **Jangan pernah mengubah file `hosts` bawaan soal:** Saat penilaian (*marking*), juri dapat mengubah nilai variabel seperti `hostname`, `webport`, atau `webcolor` di dalam `hosts` lalu menjalankan ulang playbook Anda.
2. **Gunakan variabel, bukan hardcode:** Seluruh nama host, port, warna teks, dan daftar record DNS harus dibaca langsung dari inventory atau `users.csv`.
3. **Wajib Idempoten:** Playbook yang dieksekusi untuk **kedua kalinya** tidak boleh menghasilkan perubahan baru (`changed=0`). Gunakan modul deklaratif bawaan Ansible (`hostname`, `template`, `package`, `service`, `user`) dan hindari `shell`/`command` kecuali benar-benar tidak ada modul khusus (serta beri `creates:` atau `changed_when:`).

## Contoh Praktis

Topologi standar manajemen Ansible untuk Modul B menggunakan satu jaringan manajemen `10.0.10.0/24`:

```topology
title: Arsitektur Otomasi Ansible (Control Node → Managed Nodes)
subtitle: BASTION mengelola server Debian Linux via SSH dan Windows Server via WinRM
zone "Linux Group (SSH :22)" 0,1 1,1
zone "Windows Group (WinRM :5985)" 2,1 2,1
node bastion [linux] "BASTION (Ansible)" ip: 10.0.10.1/24 @ 1,0
node lin1 [linux] "LIN1" ip: 10.0.10.11/24 @ 0,1
node lin2 [linux] "LIN2" ip: 10.0.10.12/24 @ 1,1
node win [winserver] "WIN" ip: 10.0.10.20/24 @ 2,1
link bastion -. lin1 "SSH :22"
link bastion -. lin2 "SSH :22"
link bastion -. win "WinRM :5985"
note: Seluruh playbook dijalankan dari direktori kerja /home/user/workfolder dengan flag -i hosts.
```

## Perintah dan Konfigurasi

Contoh struktur file inventory `/home/user/workfolder/hosts` (dibaca, **tidak diubah**):

```ini
[linux]
LIN1 ansible_host=10.0.10.11 hostname=app1 webport=8080 webcolor=blue
LIN2 ansible_host=10.0.10.12 hostname=app2 webport=8081 webcolor=green

[dns]
LIN1

[web]
LIN1
LIN2

[windows]
WIN ansible_host=10.0.10.20 hostname=win-srv01
```

Uji konektivitas seluruh target dari folder `/home/user/workfolder`:

```bash
# Lihat daftar host dan grup yang terbaca dari inventory
ansible-inventory -i hosts --graph

# Uji koneksi SSH ke semua host Linux
ansible linux -i hosts -m ansible.builtin.ping

# Uji koneksi WinRM ke host Windows
ansible windows -i hosts -m ansible.windows.win_ping
```

Contoh menjalankan playbook dengan pola perintah penilaian:

```bash
ansible-playbook -i hosts linux/1-hostname.yml
```

## Output yang Diharapkan

```text
LIN1 | SUCCESS => {
    "changed": false,
    "ping": "pong"
}
LIN2 | SUCCESS => {
    "changed": false,
    "ping": "pong"
}
WIN | SUCCESS => {
    "changed": false,
    "ping": "pong"
}
```

> [!IMPORTANT]
> Saat juri menilai, seluruh playbook dijalankan ulang secara berurutan dari `/home/user/workfolder` menggunakan perintah `ansible-playbook -i hosts linux/nama-playbook.yml`. Pastikan tidak ada path relatif yang salah ketika dipanggil dari root `workfolder`.

## Kesalahan Umum

- **Salah indentasi YAML (memakai Tab atau spasi tidak rata):** Ansible menolak membaca playbook dengan error sintaks. Selalu gunakan 2 spasi per level.
- **Menulis IP atau hostname secara statis di playbook:** Saat juri mengganti variabel `hostname` atau `webport` di `hosts`, hasil pengujian langsung gagal.
- **Menggunakan `ansible.builtin.shell` tanpa `changed_when`:** Setiap kali dijalankan ulang, task selalu berstatus `changed` sehingga gagal uji idempotensi.

## Troubleshooting

1. Periksa koneksi SSH manual jika `ansible.builtin.ping` gagal: `ssh root@10.0.10.11`.
2. Periksa variabel yang benar-benar dimiliki sebuah host: `ansible-inventory -i hosts --host LIN1`.
3. Gunakan flag `-vv` saat menjalankan playbook untuk melihat detail error autentikasi atau modul.

## Latihan Praktik

1. Buat struktur folder `/home/user/workfolder/linux` dan `/home/user/workfolder/windows`.
2. Jalankan `ansible-inventory -i hosts --graph` dan catat variabel apa saja yang melekat pada `LIN1`, `LIN2`, dan `WIN`.
3. Uji `ansible.builtin.ping` pada grup `linux` hingga semuanya mengembalikan `pong`.

## Checklist Pengetahuan

- [ ] Saya memahami peran BASTION sebagai Control Node serta perbedaan jalur SSH dan WinRM
- [ ] Saya dapat membaca grup dan variabel dari file inventory `hosts` tanpa mengubahnya
- [ ] Saya memahami syarat idempotensi (`ok` / `skipped` pada eksekusi kedua)
- [ ] Saya dapat menjalankan `ansible-inventory` dan modul `ping` / `win_ping`
