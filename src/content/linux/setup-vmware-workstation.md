---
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
- File ISO Debian 12 (disarankan `netinst` atau DVD-1).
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
| NAT | VMnet8 | VM berbagi internet host lewat NAT, jaringannya terpisah | VM butuh internet untuk `apt` |
| Host-only | VMnet1 | VM hanya bisa berkomunikasi dengan host dan VM lain di VMnet yang sama | Lab tertutup tanpa internet |
| LAN Segment | per-VM | Segmen privat antar VM tanpa melibatkan host | Topologi multi-VM terisolasi |

> [!NOTE]
> Pada lomba, topologi biasanya tertutup. Biasakan memakai **Host-only atau LAN Segment** untuk jaringan lab, dan tambahkan satu adapter **NAT** hanya saat perlu mengunduh paket.

## Contoh Praktis

Skenario lab Desember:

- VM `srv1` (Debian 12) dengan dua adapter: adapter 1 NAT (untuk `apt`), adapter 2 Host-only `VMnet1` (jaringan lab `192.168.10.0/26`).
- Host Windows/Linux Anda berperan sebagai PC client yang melakukan SSH ke `srv1`.

## Perintah dan Konfigurasi

### 1. Memastikan virtualisasi aktif

Di Windows, buka **Task Manager > Performance > CPU** dan cek `Virtualization: Enabled`. Jika `Disabled`, aktifkan Intel VT-x / AMD-V (SVM Mode) di BIOS/UEFI.

Di host Linux:

```bash
grep -Ec '(vmx|svm)' /proc/cpuinfo
```

Hasil lebih dari `0` berarti CPU mendukung virtualisasi.

> [!WARNING]
> Di Windows, fitur **Hyper-V**, **Virtual Machine Platform**, dan **Windows Hypervisor Platform** dapat bentrok dengan VM nested atau menurunkan performa Workstation. Jika VM gagal menyala dengan pesan terkait Hyper-V, nonaktifkan fitur tersebut lalu reboot.

### 2. Instalasi VMware Workstation

1. Jalankan installer sebagai Administrator, lalu ikuti wizard sampai selesai.
2. Reboot jika diminta.
3. Buka Workstation dan pilih mode lisensi sesuai yang Anda miliki.

### 3. Mengatur Virtual Network Editor

Buka **Edit > Virtual Network Editor > Change Settings** (butuh hak Administrator).

1. Pilih `VMnet1` (Host-only), centang **Connect a host virtual adapter to this network**.
2. **Matikan** opsi **Use local DHCP service to distribute IP address to VMs** agar tidak bentrok dengan DHCP server lab Anda.
3. Ubah **Subnet IP** menjadi `192.168.10.0` dan **Subnet mask** `255.255.255.192` sesuai rencana subnetting.
4. Biarkan `VMnet8` (NAT) memakai DHCP bawaan untuk akses internet.

### 4. Membuat VM Debian Server

Pilih **File > New Virtual Machine > Custom (advanced)**, lalu isi:

| Pengaturan | Nilai yang disarankan |
|---|---|
| Guest OS | Linux, versi Debian 12.x 64-bit |
| vCPU | 1-2 |
| RAM | 1024-2048 MB |
| Disk | 20 GB, SCSI/NVMe, *Store as a single file* tidak wajib |
| Network Adapter 1 | NAT |
| Network Adapter 2 (tambahkan setelahnya) | Host-only (`VMnet1`) |
| CD/DVD | Use ISO image, arahkan ke ISO Debian |

Setelah VM dibuat, tambahkan adapter kedua lewat **VM > Settings > Add > Network Adapter**.

### 5. Snapshot dan Clone

- **Snapshot**: `VM > Snapshot > Take Snapshot` sebelum mengubah konfigurasi besar (misalnya firewall atau LVM). Jika konfigurasi rusak, gunakan **Revert to Snapshot**.
- **Clone**: `VM > Manage > Clone`, pilih **Create a full clone** untuk membuat server kedua (misalnya `srv2`) dari `srv1` yang sudah dasar.

> [!TIP]
> Buat snapshot bernama `bersih-setelah-instal` tepat setelah Debian selesai dipasang. Snapshot ini menghemat waktu saat Anda ingin mengulang lab dari nol.

### 6. Mengecek nama interface di dalam VM

Adapter virtual default Workstation membuat interface bernama berbeda tergantung tipe NIC:

```bash
ip link
```

Biasanya terlihat `ens33` (NIC e1000) atau `ens160` (NIC vmxnet3). Pakai nama yang muncul di VM Anda pada file `/etc/network/interfaces`.

## Output yang Diharapkan

```text
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN
2: ens33: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc fq_codel state UP
3: ens36: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc fq_codel state UP
```

Dua adapter muncul: satu untuk NAT dan satu untuk Host-only. Dari host, adapter `VMware Network Adapter VMnet1` memiliki IP dalam subnet `192.168.10.0/26`.

## Kesalahan Umum

- **DHCP bawaan VMnet1 tetap aktif:** VM lab mendapat IP dari VMware, bukan dari DHCP server yang sedang dibangun, sehingga hasil uji menyesatkan.
- **Memakai Bridged di jaringan sekolah:** IP VM bentrok atau diblokir oleh jaringan fisik. Gunakan Host-only atau NAT untuk lab.
- **Alokasi RAM berlebihan:** Total RAM semua VM melebihi RAM host membuat laptop lambat dan VM crash.
- **Mengira nama interface selalu `ens33`:** Nama berubah mengikuti tipe NIC dan urutan slot PCI. Selalu cek dengan `ip link`.
- **Tidak membuat snapshot:** Konfigurasi yang salah memaksa instal ulang VM.

## Troubleshooting

Jika VM tidak bisa berkomunikasi dengan host:

1. Pastikan adapter VM terhubung (`Connected` dan `Connect at power on` tercentang pada Settings).
2. Di Windows, cek adapter `VMware Network Adapter VMnet1` aktif dan IP-nya sesuai subnet lab.
3. Pastikan IP VM berada dalam subnet yang sama dengan adapter host VMnet1.
4. Cek firewall host; izinkan ICMP atau SSH dari jaringan VMnet1.
5. Jika VMware tidak mau menyala dengan error virtualisasi, periksa kembali BIOS dan fitur Hyper-V.

## Latihan Praktik

1. Atur `VMnet1` ke subnet `192.168.10.0/26` tanpa DHCP, lalu buktikan dengan `ipconfig` atau `ip address` di host.
2. Buat VM kosong dengan dua adapter (NAT dan Host-only) dan ambil snapshot sebelum instalasi.
3. Clone VM tersebut sebagai `srv2`, lalu jelaskan mengapa clone perlu mengganti hostname dan MAC address.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan perbedaan hypervisor Tipe 1 dan Tipe 2
- [ ] Saya dapat memilih mode jaringan VM yang tepat untuk suatu topologi
- [ ] Saya dapat mengatur Virtual Network Editor tanpa DHCP bawaan
- [ ] Saya dapat membuat snapshot dan clone VM
