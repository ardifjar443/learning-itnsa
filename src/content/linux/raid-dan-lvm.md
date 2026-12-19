---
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
- Membuat dan memantau array RAID 1 dengan `mdadm`.
- Membuat Physical Volume, Volume Group, dan Logical Volume dengan LVM.
- Memperbesar Logical Volume beserta filesystem-nya, dan menambah disk ke Volume Group.

## Prasyarat

- Materi Manajemen Storage, Partisi, Mount, dan fstab.
- VM Debian dengan minimal 3 disk tambahan kosong masing-masing 2 GB (misalnya `sdb`, `sdc`, `sdd`), dan snapshot VM sudah diambil.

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

```text
Disk/Partisi --> PV (Physical Volume) --> VG (Volume Group) --> LV (Logical Volume) --> Filesystem
```

| Komponen | Perintah | Fungsi |
|---|---|---|
| PV | `pvcreate`, `pvs` | Menandai disk untuk dipakai LVM |
| VG | `vgcreate`, `vgs` | Kumpulan PV sebagai satu kolam ruang |
| LV | `lvcreate`, `lvs` | Volume yang diformat dan di-mount |

Keunggulan LVM: ukuran volume dapat diubah saat sistem berjalan dan disk baru dapat ditambahkan ke kolam yang sama.

## Contoh Praktis

Server `srv1` membutuhkan penyimpanan `/data` yang bisa membesar seiring pertambahan file. Dua disk dijadikan LVM (VG `vg_data`, LV `lv_web` 3 GB), lalu setelah penuh, disk ketiga ditambahkan dan LV diperbesar tanpa unmount. Sebagai pembanding, dua disk lain dibuat RAID 1 untuk data penting.

## Perintah dan Konfigurasi

### 1. Memasang alat

```bash
apt update
apt install -y mdadm lvm2
```

### 2. RAID 1 dengan mdadm

```bash
lsblk
mdadm --create /dev/md0 --level=1 --raid-devices=2 /dev/sdc /dev/sdd
cat /proc/mdstat
mdadm --detail /dev/md0
mkfs.ext4 /dev/md0
mkdir -p /raid
mount /dev/md0 /raid
```

Simpan konfigurasi agar array dikenali saat boot:

```bash
mdadm --detail --scan >> /etc/mdadm/mdadm.conf
update-initramfs -u
blkid /dev/md0
```

Tambahkan ke `/etc/fstab` memakai UUID dari `blkid`:

```text
UUID=ISI-UUID-MD0  /raid  ext4  defaults,nofail  0  2
```

Simulasi kerusakan dan penggantian disk:

```bash
mdadm /dev/md0 --fail /dev/sdd
mdadm /dev/md0 --remove /dev/sdd
mdadm /dev/md0 --add /dev/sdd
cat /proc/mdstat
```

### 3. Membuat LVM

```bash
pvcreate /dev/sdb
vgcreate vg_data /dev/sdb
lvcreate -n lv_web -L 1G vg_data
mkfs.ext4 /dev/vg_data/lv_web
mkdir -p /data
mount /dev/vg_data/lv_web /data
pvs
vgs
lvs
```

Baris fstab (path mapper atau UUID):

```text
/dev/vg_data/lv_web  /data  ext4  defaults  0  2
```

### 4. Memperbesar LV

Jika VG masih punya ruang kosong:

```bash
lvextend -L +500M /dev/vg_data/lv_web
resize2fs /dev/vg_data/lv_web
df -h /data
```

Perintah ringkas yang memperbesar LV dan filesystem sekaligus:

```bash
lvextend -r -L +500M /dev/vg_data/lv_web
```

Menambah disk baru ke VG saat ruang habis:

```bash
pvcreate /dev/sde
vgextend vg_data /dev/sde
lvextend -r -l +100%FREE /dev/vg_data/lv_web
```

> [!WARNING]
> Memperkecil LV berisiko kehilangan data dan butuh unmount serta `resize2fs`/`e2fsck` lebih dulu. Selalu backup sebelum memperkecil. Memperbesar jauh lebih aman.

### 5. Snapshot LVM (opsional)

```bash
lvcreate -s -n snap_web -L 200M /dev/vg_data/lv_web
lvs
lvremove /dev/vg_data/snap_web
```

## Output yang Diharapkan

```text
$ cat /proc/mdstat
md0 : active raid1 sdd[1] sdc[0]
      2094080 blocks super 1.2 [2/2] [UU]
```

`[UU]` berarti kedua disk sehat. `[U_]` berarti satu disk hilang atau gagal.

```text
$ lvs
  LV     VG      Attr       LSize
  lv_web vg_data -wi-ao---- 1.49g
```

## Kesalahan Umum

- **Memperbesar LV tanpa `resize2fs`:** Ukuran LV bertambah, tetapi filesystem tetap kecil. Gunakan opsi `-r`.
- **Tidak menyimpan `mdadm.conf`:** Array bisa bernama `md127` setelah reboot.
- **Membuat RAID pada disk yang berisi data:** Data hilang.
- **Menganggap RAID sebagai backup:** Penghapusan file ikut tersalin ke semua disk.
- **Lupa `nofail` pada fstab RAID:** Boot tersendat bila array tidak aktif.
- **Salah memberi nama VG/LV:** Path `/dev/vg/lv` salah ketik membuat perintah gagal.

## Troubleshooting

Jika RAID atau LVM bermasalah:

1. `cat /proc/mdstat` dan `mdadm --detail /dev/md0` untuk status array.
2. `lsblk` untuk memastikan disk terdeteksi dan tidak dipakai ganda.
3. `pvs`, `vgs`, `lvs` untuk memeriksa ketiga lapisan LVM.
4. Jika VG tidak muncul setelah reboot: `vgchange -ay`.
5. Jika `lvextend` bilang ruang tidak cukup: cek `vgs` kolom `VFree`, tambah PV bila perlu.

## Latihan Praktik

1. Buat RAID 1 dari dua disk, mount di `/raid`, simulasikan satu disk gagal, lalu pulihkan.
2. Buat VG `vg_data` dan LV `lv_web` 1 GB di `/data` dengan fstab permanen.
3. Isi `/data` dengan file besar hingga hampir penuh, tambahkan disk baru, lalu perbesar LV tanpa unmount.
4. Jelaskan kapan memilih RAID 5 dibanding RAID 10 untuk server file.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan level RAID 0, 1, 5, dan 10
- [ ] Saya dapat membuat dan memantau RAID 1 dengan mdadm
- [ ] Saya dapat membuat PV, VG, dan LV serta me-mount-nya permanen
- [ ] Saya dapat memperbesar LV dan menambah disk ke VG
