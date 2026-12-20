---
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
- Membedakan `enable password`, `enable secret`, `username ... password`, dan `username ... secret`.
- Membuat user `admin` dengan privilege maksimum dan password yang hanya tersimpan sebagai hash.
- Memverifikasi tidak ada password teks biasa pada `running-config`.
- Mengerjakan konfigurasi dasar pada banyak perangkat secara cepat dan konsisten.

## Prasyarat

- Materi Dasar Cisco IOS: Mode CLI, Hostname, Banner, Password.
- Materi Dasar IP, Subnetting, dan SSH pada Cisco.

## Penjelasan Konsep

Pada soal lomba, konfigurasi dasar hampir selalu muncul sebagai bagian pertama dan berlaku untuk **semua** perangkat. Kehilangan poin di sini mudah terjadi karena satu perangkat terlewat.

| Perintah | Hasil di running-config | Keamanan |
|---|---|---|
| `enable password X` | Teks biasa (kecuali ada `service password-encryption`) | Lemah (type 7 mudah dibalik) |
| `enable secret X` | Hash (type 5 atau type 9) | Kuat, dipakai bila soal meminta hash |
| `username U password X` | Teks biasa atau type 7 | Lemah |
| `username U secret X` | Hash | Kuat |
| `service password-encryption` | Mengaburkan password type 0 menjadi type 7 | Hanya penyamaran ringan |

Bila `enable password` dan `enable secret` sama-sama ada, yang dipakai adalah `enable secret`.

Privilege level `15` adalah hak maksimum. User dengan privilege 15 langsung masuk ke mode privileged EXEC setelah login.

**Domain name** (`ip domain-name`) wajib ada sebelum kunci RSA untuk SSH dibuat, dan soal sering meminta nama domain yang sama di semua perangkat.

> [!NOTE]
> Pada Cisco ASA, perintah `enable secret` tidak ada. Gunakan `enable password`, yang pada ASA otomatis tersimpan terenkripsi.

## Contoh Praktis

Semua router dan switch pada topologi harus memiliki hostname sesuai gambar, domain name `lksn2022.id`, `enable secret Skills39`, dan user `admin` privilege 15 dengan password `Skills39` yang hanya tersimpan sebagai hash.

```topology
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
```

| Elemen | Nilai |
|---|---|
| Domain name | `lksn2022.id` |
| Enable secret | `Skills39` |
| User | `admin` |
| Password user | `Skills39` (hash) |
| Privilege | 15 |

## Perintah dan Konfigurasi

### 1. Konfigurasi dasar (ulangi di setiap perangkat)

```text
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
```

Ganti `R1` dengan hostname yang tertera pada topologi untuk tiap perangkat.

> [!TIP]
> Siapkan satu blok teks dengan baris yang sama, ubah hanya baris `hostname`, lalu tempel ke setiap perangkat. Cara ini menghemat waktu dan mencegah satu perangkat terlewat.

### 2. Opsi hash yang lebih kuat (opsional)

```text
configure terminal
username admin privilege 15 algorithm-type scrypt secret Skills39
end
```

Pada Packet Tracer, opsi `algorithm-type` mungkin tidak tersedia. Bila ditolak, `secret` biasa sudah menghasilkan hash type 5.

### 3. Verifikasi

```text
show running-config | include hostname|domain|enable|username
show running-config | include password
show version | include uptime
```

Baris `enable secret` dan `username admin` harus menampilkan angka `5` (atau `9`) lalu string hash, bukan `Skills39`.

### 4. Uji login

```text
ssh -l admin 10.0.12.1
```

Pengguna langsung berada pada prompt `R1#` karena privilege 15.

## Output yang Diharapkan

```text
R1#show running-config | include hostname|domain|enable|username
hostname R1
ip domain-name lksn2022.id
enable secret 5 $1$mERr$hx5rVt7rPNoS4wqbXKX7m0
username admin privilege 15 secret 5 $1$HkWc$zGlNEcAcqZVhVNYdK0hOG.
```

Tidak ada baris yang menampilkan password dalam bentuk teks biasa.

## Kesalahan Umum

- **Memakai `password` alih-alih `secret`:** Password tidak berupa hash sehingga melanggar syarat soal.
- **Ada perangkat yang terlewat:** Switch sering terlupa karena tidak tampak sebagai router.
- **Hostname tidak sama persis dengan topologi:** Huruf besar-kecil dan tanda hubung ikut dinilai.
- **Domain name salah ketik:** Berpengaruh pada pembuatan kunci SSH dan penilaian.
- **Lupa `privilege 15`:** User masuk pada mode user EXEC.
- **Mengira `service password-encryption` setara hash:** Type 7 dapat dibalik dengan mudah.
- **Lupa menyimpan konfigurasi:** Seluruh konfigurasi hilang saat `reload`.

## Troubleshooting

Jika login atau pengecekan tidak sesuai:

1. `show running-config | include username` untuk memastikan tipe hash dan privilege.
2. `show running-config | include enable` untuk memastikan memakai `secret`.
3. `show running-config | include domain` untuk memastikan domain name sama di semua perangkat.
4. Bandingkan hostname di setiap perangkat dengan gambar topologi.
5. Bila login ditolak, masuk lewat konsol dan buat ulang user dengan `username ... secret`.

## Latihan Praktik

1. Konfigurasikan hostname, domain name, `enable secret`, dan user `admin` privilege 15 pada tiga router dan tiga switch.
2. Buktikan melalui `show running-config` bahwa tidak ada password teks biasa.
3. Login dengan SSH sebagai `admin` dan buktikan langsung masuk ke mode privileged EXEC.
4. Ubah `enable secret` pada satu perangkat dan buktikan hash berubah.
5. Ukur waktu yang dibutuhkan untuk menyeragamkan enam perangkat dan cari cara mempercepatnya.

## Checklist Pengetahuan

- [ ] Saya dapat membedakan `password` dan `secret` serta hasilnya di running-config
- [ ] Saya dapat membuat user privilege 15 dengan password ter-hash
- [ ] Saya dapat menyeragamkan hostname dan domain name di banyak perangkat
- [ ] Saya dapat memverifikasi tidak ada password teks biasa
