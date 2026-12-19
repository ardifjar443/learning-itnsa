---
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
| Hostname dan peran | `srv1` sebagai DNS, Web, dan File server |
| Alamat IP dan jaringan | `192.168.30.10/24`, gateway `192.168.30.1` |
| Nama domain dan record | `lks.local`, `www`, `intranet` |
| Layanan dan porta | DNS 53, HTTPS 443, Samba 445 |
| Akun dan grup | `admin`, `guru1`, `siswa1` |
| Kebijakan keamanan | SSH hanya kunci, firewall default drop |
| Syarat verifikasi | Hasil yang akan dinilai juri |

Tandai setiap kalimat yang mengandung kata kerja seperti *harus*, *hanya*, *tidak boleh*, atau *otomatis*. Kalimat itu hampir selalu menjadi butir penilaian.

### Urutan kerja berdasarkan ketergantungan

| Tahap | Pekerjaan | Alasan |
|---|---|---|
| 1 | Hostname, IP statis, `/etc/hosts`, SSH | Fondasi; tanpa jaringan layanan lain tak dapat diuji |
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
- Simpan salinan berkas konfigurasi sebelum mengubahnya (`cp berkas berkas.bak`).
- Catat hal yang belum selesai dan kembali setelah bagian lain aman.

### Skrip yang idempoten

Skrip **idempoten** menghasilkan kondisi akhir yang sama walaupun dijalankan berkali-kali. Contohnya: `mkdir -p` tidak gagal bila direktori sudah ada, sedangkan `mkdir` biasa gagal. Skrip idempoten aman dipakai ulang setelah terjadi kesalahan di tengah jalan.

## Contoh Praktis

Soal meminta tiga server dengan struktur yang sama: akun, direktori share, dan paket yang sama. Daripada mengetik ulang, dibuat satu skrip persiapan yang dijalankan di tiap server. Setelah semua layanan selesai, satu skrip health check menampilkan status `OK` atau `GAGAL` untuk setiap kriteria sehingga peserta dapat memeriksa pekerjaannya dalam hitungan detik.

```topology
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
```

## Perintah dan Konfigurasi

### 1. Kerangka skrip persiapan idempoten

Buat `/usr/local/bin/persiapan-server.sh`:

```bash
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
DEBIAN_FRONTEND=noninteractive apt-get install -y -qq "${PAKET[@]}"

info "Membuat grup"
for g in "${GRUP[@]}"; do
    getent group "$g" > /dev/null || groupadd "$g"
done

info "Membuat user"
id "$USER_GURU" &> /dev/null || useradd -m -s /usr/sbin/nologin -G guru "$USER_GURU"
id "$USER_SISWA" &> /dev/null || useradd -m -s /usr/sbin/nologin -G siswa "$USER_SISWA"

info "Membuat direktori"
for d in "${DIREKTORI[@]}"; do
    mkdir -p "$d"
done
chown root:guru /srv/samba/guru
chown root:siswa /srv/samba/siswa
chmod 2770 /srv/samba/guru /srv/samba/siswa
chmod 755 /srv/samba/publik

info "Selesai"
```

Perhatikan pola yang dipakai:

- `getent group ... || groupadd` hanya membuat grup bila belum ada.
- `id ... || useradd` hanya membuat user bila belum ada.
- `set -euo pipefail` menghentikan skrip saat terjadi kesalahan, variabel kosong, atau kegagalan dalam pipa.

Jalankan:

```bash
chmod 750 /usr/local/bin/persiapan-server.sh
/usr/local/bin/persiapan-server.sh
/usr/local/bin/persiapan-server.sh
```

Jalankan **dua kali**. Eksekusi kedua tidak boleh gagal.

> [!NOTE]
> Password Samba tidak ditulis di dalam skrip. Atur secara manual dengan `smbpasswd -a`, agar password tidak tersimpan dalam berkas.

### 2. Menyalin konfigurasi dengan cadangan otomatis

```bash
terapkan_konfigurasi() {
    local sumber="$1" tujuan="$2"
    if [ -f "$tujuan" ] && ! cmp -s "$sumber" "$tujuan"; then
        cp -a "$tujuan" "${tujuan}.bak-$(date +%Y%m%d%H%M%S)"
    fi
    install -m 644 "$sumber" "$tujuan"
}
```

Fungsi ini membuat cadangan bertanggal hanya jika isi berkas berubah.

### 3. Skrip health check

Buat `/usr/local/bin/cek-layanan.sh`:

```bash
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
echo "Lulus: ${LULUS}  Gagal: ${GAGAL}"
[ "$GAGAL" -eq 0 ]
```

Fungsi `cek` menjalankan perintah apa pun dan hanya menilai status keluarannya. Dengan pola ini daftar pemeriksaan mudah ditambah sesuai butir penilaian soal.

> [!TIP]
> Salin butir kriteria dari dokumen requirement menjadi daftar `cek` pada skrip. Dengan begitu skrip ini sekaligus menjadi checklist penilaian mandiri.

### 4. Pengayaan: Ansible

Ansible mengonfigurasi server melalui SSH tanpa agen. Konfigurasi ditulis dalam berkas YAML (*playbook*) yang bersifat deklaratif dan idempoten.

```bash
apt install -y ansible
```

Berkas `inventory.ini`:

```text
[server]
srv1 ansible_host=192.168.30.10 ansible_user=admin
```

Berkas `persiapan.yml`:

```text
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
```

Uji dan jalankan:

```bash
ansible -i inventory.ini server -m ping
ansible-playbook -i inventory.ini persiapan.yml --check
ansible-playbook -i inventory.ini persiapan.yml
```

Opsi `--check` mensimulasikan perubahan tanpa menerapkannya. Pada lomba, Bash tetap pilihan utama karena tidak membutuhkan perangkat lunak tambahan.

## Output yang Diharapkan

```text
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
```

Baris `[GAGAL]` menunjukkan layanan atau butir yang harus diperiksa kembali, dan skrip berakhir dengan status tidak nol.

## Kesalahan Umum

- **Langsung mengonfigurasi tanpa membaca seluruh dokumen:** Butir penting terlewat dan harus mengulang.
- **Mengerjakan firewall di awal:** Pengujian layanan lain terhambat dan risiko terkunci tinggi.
- **Tidak memverifikasi tiap layanan:** Kesalahan awal baru terlihat setelah banyak layanan menumpuk.
- **Skrip tidak idempoten:** Gagal saat dijalankan ulang karena user atau direktori sudah ada.
- **Menaruh password di skrip:** Berisiko bocor dan sering melanggar kebijakan soal.
- **Lupa `chmod +x` atau jalur absolut pada cron:** Skrip tidak berjalan saat dijadwalkan.
- **Tidak melakukan reboot untuk uji akhir:** Konfigurasi sementara hilang saat penilaian.
- **Skrip health check tidak mencerminkan butir soal:** Merasa lulus padahal ada butir yang belum dipenuhi.

## Troubleshooting

Jika skrip gagal atau layanan tidak berjalan:

1. Jalankan skrip dengan `bash -x skrip.sh` untuk melihat baris yang gagal.
2. Periksa status dengan `systemctl status <layanan>` dan `journalctl -u <layanan> --no-pager | tail -30`.
3. Validasi konfigurasi sebelum memuat ulang: `named-checkconf`, `named-checkzone`, `apachectl configtest`, `testparm`, `nft -c -f`, `sshd -t`.
4. Bandingkan dengan cadangan `.bak` untuk melihat perubahan terakhir.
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
