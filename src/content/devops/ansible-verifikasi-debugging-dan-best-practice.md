---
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

- Memvalidasi sintaks YAML dan playbook dengan `--syntax-check` sebelum dijalankan ke target.
- Mensimulasikan perubahan secara aman menggunakan mode **`--check --diff`**.
- Membuktikan idempotensi seluruh playbook pada eksekusi kedua (`changed=0`, hanya `ok` / `skipped`).
- Mendiagnosis kegagalan umum Ansible dengan cepat menggunakan flag verbose (`-v`, `-vv`).

## Prasyarat

- Seluruh playbook Linux (`1`–`5`) dan Windows (`1`–`4`) sudah dibuat di dalam `/home/user/workfolder/`.

## Penjelasan Konsep

Saat penilaian lomba Modul B (**Infrastructure Programmable & Automation**), juri biasanya menjalankan tiga jenis pemeriksaan:

1. **Struktur file & path:** Playbook berada tepat di direktori yang diminta (`linux/` dan `windows/`) dan file `hosts` asli tidak berubah.
2. **Uji fungsional dengan variabel berubah:** Juri mengganti `hostname`, `webport`, atau `webcolor` lalu menjalankan ulang playbook.
3. **Uji idempotensi (Run #2):** Playbook dijalankan untuk kedua kalinya — seluruh task wajib berstatus **`ok`** atau **`skipped`**.

## Contoh Praktis

Skema alur verifikasi berlapis dari `BASTION` sebelum menyerahkan hasil lomba:

```topology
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
```

## Perintah dan Konfigurasi

Checklist perintah audit cepat dari `/home/user/workfolder`:

```bash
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
```

## Output yang Diharapkan

```text
playbook: linux/1-hostname.yml
playbook: linux/2-dns-server.yml
playbook: linux/3-dns-client.yml
playbook: linux/4-web-server.yml
playbook: linux/5-users.yml

PLAY RECAP *********************************************************************
LIN1 : ok=6  changed=0  unreachable=0  failed=0  skipped=0
LIN2 : ok=4  changed=0  unreachable=0  failed=0  skipped=0
WIN  : ok=5  changed=0  unreachable=0  failed=0  skipped=0
```

> [!TIP]
> Bila waktu tersisa 10 menit terakhir, jangan menambahkan fitur eksperimental. Fokus jalankan ulang seluruh playbook untuk memastikan **semua `failed=0` dan `changed=0`**, serta pastikan file `hosts` asli tidak tersentuh.

## Kesalahan Umum

- **Salah path relatif template/CSV:** Playbook berhasil jika dijalankan dari dalam folder `linux/`, tetapi gagal saat juri menjalankannya dari `/home/user/workfolder`!
- **Task `apt update_cache: true` tanpa `cache_valid_time`:** Selalu muncul `changed` di eksekusi ulang.
- **Lupa menguji dengan nilai variabel baru:** Jika suatu parameter masih ter-hardcode, masalah baru ketahuan saat penilaian juri.

## Troubleshooting

1. Gunakan `-vv` untuk melihat argumen lengkap yang dikirim ke modul dan pesan error mentah dari target.
2. Periksa hasil render variabel menggunakan task sementara `ansible.builtin.debug: var: ...`.
3. Periksa kembali apakah `users.csv` dan `hosts` memiliki izin baca serta format akhir baris Unix (`LF`, bukan `CRLF`).

## Latihan Praktik

1. Jalankan skrip loop `--syntax-check` untuk seluruh playbook Linux dan Windows.
2. Buat satu file `hosts-uji` sementara dengan nilai `hostname`, `webport`, dan `webcolor` berbeda untuk memverifikasi tidak ada hardcode yang tertinggal (lalu hapus kembali `hosts-uji` setelah selesai).
3. Jalankan dua kali berturut-turut seluruh playbook dan dokumentasikan `PLAY RECAP` eksekusi kedua.

## Checklist Pengetahuan

- [ ] Saya selalu memvalidasi sintaks dengan `--syntax-check`
- [ ] Saya bisa menggunakan `--check --diff` untuk menguji perubahan dengan aman
- [ ] Seluruh playbook saya menghasilkan `changed=0` dan `failed=0` pada eksekusi kedua
- [ ] Saya selalu menjalankan playbook dari root direktori kerja (`workfolder`), bukan dari subfolder
