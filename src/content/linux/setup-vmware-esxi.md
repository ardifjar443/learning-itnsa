---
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
| **VMkernel adapter (`vmk0`)** | Antarmuka IP management ESXi |
| **Datastore** | Penyimpanan tempat file VM, ISO, dan snapshot disimpan |
| **Virtual Switch (vSwitch)** | Switch virtual yang menghubungkan VM ke NIC fisik (`vmnic`) |
| **Port Group** | Kelompok port pada vSwitch yang dapat diberi VLAN ID |
| **vSphere Host Client** | Antarmuka web untuk mengelola satu host ESXi (`https://IP-ESXi`) |

Hubungan jaringannya:

```text
VM (vNIC) --> Port Group --> vSwitch --> vmnic (NIC fisik) --> jaringan
```

> [!NOTE]
> vCenter Server dipakai untuk mengelola banyak host sekaligus. Untuk persiapan LKS cukup menguasai pengelolaan satu host lewat Host Client.

## Contoh Praktis

Skenario lab:

- ESXi berjalan sebagai VM nested di Workstation dengan hostname `esxi01`.
- Management IP: `192.168.10.5/26`, gateway `192.168.10.1`, terhubung ke `VMnet1` (Host-only).
- Di dalam ESXi dibuat VM Debian `srv1` yang memakai port group `LAN-LAB`.
- Host (laptop) membuka `https://192.168.10.5` untuk mengelola ESXi.

## Perintah dan Konfigurasi

### 1. Membuat VM ESXi di Workstation

Buat VM baru dengan **Guest OS: VMware ESXi 8.x** (kategori *Other*), lalu atur:

| Pengaturan | Nilai yang disarankan |
|---|---|
| vCPU | 2 atau lebih |
| RAM | 8 GB |
| Disk 1 (boot dan datastore) | 80 GB |
| Network Adapter | Host-only `VMnet1` (tambah NAT bila butuh internet) |
| Virtualization engine | Centang **Virtualize Intel VT-x/EPT or AMD-V/RVI** |

> [!IMPORTANT]
> Opsi **Virtualize Intel VT-x/EPT or AMD-V/RVI** wajib aktif. Tanpa opsi ini ESXi terpasang tetapi VM di dalamnya tidak dapat dinyalakan.

### 2. Instalasi ESXi

1. Boot dari ISO ESXi, pilih **ESXi-8.x Installer**.
2. Terima lisensi (`F11`), pilih disk 80 GB sebagai target instalasi.
3. Pilih layout keyboard dan isi **password root**.
4. Tekan `F11` untuk memasang, lalu keluarkan ISO dan reboot.

### 3. Mengatur management network lewat DCUI

Setelah boot, tekan `F2` dan login sebagai `root`, kemudian:

1. **Configure Management Network > IPv4 Configuration**: pilih **Set static IPv4 address**.
2. Isi `192.168.10.5`, subnet mask `255.255.255.192`, gateway `192.168.10.1`.
3. **DNS Configuration**: isi hostname `esxi01`.
4. Tekan `Esc`, konfirmasi `Y` untuk menerapkan perubahan.
5. Gunakan **Test Management Network** untuk menguji gateway.

Dari host, pastikan adapter VMnet1 berada di subnet yang sama, misalnya `192.168.10.2/26`, lalu buka di browser:

```text
https://192.168.10.5
```

Peringatan sertifikat self-signed adalah normal; lanjutkan dan login dengan `root`.

### 4. Menambah datastore

Jika disk belum menjadi datastore: **Storage > Datastores > New datastore > Create new VMFS datastore**, beri nama `datastore1`, pilih disk, gunakan seluruh ruang.

### 5. Mengunggah ISO Debian

**Storage > datastore1 > Datastore browser > Create directory** `iso`, masuk folder tersebut, klik **Upload**, pilih ISO Debian 12.

### 6. Membuat vSwitch dan Port Group

- **Networking > Virtual switches > Add standard virtual switch**: nama `vSwitch-LAB`, pilih uplink `vmnic1` bila ada adapter kedua.
- **Networking > Port groups > Add port group**: nama `LAN-LAB`, VLAN ID `0`, virtual switch `vSwitch-LAB`.

Secara bawaan ESXi sudah memiliki `vSwitch0` dengan port group `VM Network` dan `Management Network`, sehingga untuk lab sederhana Anda dapat memakai `VM Network`.

### 7. Membuat VM Debian

**Virtual Machines > Create / Register VM > Create a new virtual machine**:

| Pengaturan | Nilai |
|---|---|
| Guest OS family / version | Linux / Debian GNU/Linux 12 (64-bit) |
| Storage | `datastore1` |
| CPU / Memory | 1 vCPU / 1024 MB |
| Hard disk | 20 GB, Thin provisioned |
| Network adapter | `LAN-LAB` atau `VM Network` |
| CD/DVD | Datastore ISO file, pilih ISO Debian |

Nyalakan VM, buka konsol (**Console > Launch web console**), lalu lanjutkan instalasi Debian seperti pada materi instalasi Debian.

### 8. Snapshot VM

**Actions > Snapshots > Take snapshot**, isi nama `bersih-setelah-instal`. Gunakan **Manage snapshots** untuk restore atau hapus.

### 9. Perintah dasar lewat SSH ke ESXi (opsional)

Aktifkan SSH: **Host > Actions > Services > Enable Secure Shell (SSH)**. Setelah itu:

```bash
ssh root@192.168.10.5
esxcli system version get
esxcli network ip interface ipv4 get
esxcli network vswitch standard list
vim-cmd vmsvc/getallvms
```

## Output yang Diharapkan

```text
   Product: VMware ESXi
   Version: 8.0.x
```

```text
Name  IPv4 Address  IPv4 Netmask     IPv4 Broadcast  Address Type  Gateway       DHCP DNS
----  ------------  ---------------  --------------  ------------  ------------  --------
vmk0  192.168.10.5  255.255.255.192  192.168.10.63   STATIC        192.168.10.1  false
```

Di Host Client, VM `srv1` berstatus *Powered on* dan konsol menampilkan installer atau login Debian.

## Kesalahan Umum

- **Lupa mengaktifkan Virtualize VT-x/EPT:** VM di dalam ESXi gagal menyala.
- **RAM ESXi terlalu kecil:** Installer gagal atau host tidak stabil. Gunakan 8 GB untuk lab.
- **Subnet adapter host tidak sama dengan management IP:** Browser tidak bisa membuka Host Client.
- **Port group tidak terhubung ke uplink yang benar:** VM tidak punya konektivitas keluar.
- **Menghapus datastore atau file VM lewat browser tanpa memeriksa:** VM menjadi *orphaned*.

## Troubleshooting

Jika Host Client tidak bisa diakses:

1. Di DCUI, jalankan **Test Management Network** dan pastikan gateway merespons.
2. Cek IP adapter VMnet1 di host dan pastikan satu subnet dengan `192.168.10.5`.
3. Ping `192.168.10.5` dari host. Jika gagal, periksa firewall host dan koneksi adapter VM ESXi.
4. Pastikan alamat URL memakai `https://`, bukan `http://`.

Jika VM di dalam ESXi tidak mau menyala, cek ulang opsi virtualisasi pada VM ESXi di Workstation dan pastikan fitur Hyper-V di Windows tidak bentrok.

## Latihan Praktik

1. Pasang ESXi nested dengan IP management `192.168.10.5/26` dan hostname `esxi01`.
2. Buat port group `LAN-LAB` dan VM Debian `srv1` yang terhubung ke port group tersebut.
3. Ambil snapshot VM, ubah konfigurasi, lalu kembalikan snapshot dan jelaskan hasilnya.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan perbedaan ESXi dan VMware Workstation
- [ ] Saya dapat mengatur management network ESXi lewat DCUI
- [ ] Saya dapat membuat datastore, port group, dan VM Debian di Host Client
- [ ] Saya dapat mengambil dan mengembalikan snapshot VM
