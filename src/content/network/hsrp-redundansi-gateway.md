---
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

Jika priority sama, router dengan alamat IP interface tertinggi menjadi Active. Tanpa `preempt`, router yang sudah Active tidak akan digantikan walaupun router berprioritas lebih tinggi hidup kembali.

Versi HSRP:

| Versi | Alamat multicast | Format virtual MAC | Catatan |
|---|---|---|---|
| 1 | `224.0.0.2` | `0000.0C07.ACxx` | Grup 0-255 |
| 2 | `224.0.0.102` | `0000.0C9F.Fxxx` | Grup 0-4095, mendukung IPv6 |

> [!WARNING]
> Kedua router pada satu grup harus memakai versi yang sama. Versi 1 dan 2 tidak saling berkomunikasi, sehingga keduanya akan sama-sama menganggap diri sebagai Active.

## Contoh Praktis

Dua router, `R1` dan `R2`, menjadi gateway untuk VLAN GURU dan SISWA melalui subinterface pada trunk yang sama.

```topology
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
```

| Segmen | Jaringan | Virtual IP | IP `R1` | IP `R2` | Active |
|---|---|---|---|---|---|
| GURU (VLAN 10) | `192.168.10.0/26` | `192.168.10.1` | `192.168.10.2` | `192.168.10.3` | `R1` (priority 110) |
| SISWA (VLAN 20) | `192.168.10.64/26` | `192.168.10.65` | `192.168.10.66` | `192.168.10.67` | `R2` (priority 110) |

PC GURU memakai gateway `192.168.10.1`, PC SISWA memakai `192.168.10.65`. Jika `R1` mati, `R2` mengambil alih VLAN 10 tanpa mengubah pengaturan PC. Pembagian Active per VLAN membuat kedua router bekerja bersamaan.

## Perintah dan Konfigurasi

### 1. Konfigurasi pada `R1`

```text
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
```

### 2. Konfigurasi pada `R2`

```text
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
```

Nomor grup (`10` dan `20`) boleh dibuat sama dengan nomor VLAN agar mudah diingat.

> [!NOTE]
> Pada switch Layer 3 yang memakai SVI, perintahnya sama dan dipasang pada `interface vlan 10` dan `interface vlan 20`.

### 3. Interface tracking (opsional)

Jika jalur uplink ke ISP putus, router tidak perlu tetap menjadi Active. Turunkan priority otomatis dengan tracking:

```text
configure terminal
interface GigabitEthernet0/0.10
 standby 10 track GigabitEthernet0/2 30
 end
```

Saat `Gi0/2` mati, priority `R1` turun 30 (dari 110 menjadi 80) sehingga `R2` yang bernilai 90 menjadi Active. Tracking hanya efektif bila `preempt` aktif.

### 4. Menyesuaikan timer (opsional)

```text
configure terminal
interface GigabitEthernet0/0.10
 standby 10 timers 1 3
 end
```

Timer yang lebih pendek mempercepat failover tetapi menambah lalu lintas hello. Pada kedua router, timer sebaiknya diseragamkan.

### 5. Pengaturan host

| Host | IP | Mask | Gateway |
|---|---|---|---|
| PC GURU | `192.168.10.20` | `255.255.255.192` | `192.168.10.1` |
| PC SISWA | `192.168.10.100` | `255.255.255.192` | `192.168.10.65` |

### 6. Verifikasi

```text
show standby brief
show standby
show standby GigabitEthernet0/0.10
show ip interface brief
show running-config | section standby
```

Uji failover dari PC GURU:

```bash
ping -t 192.168.10.1
```

Matikan `Gi0/0.10` atau `Gi0/0` pada `R1`, lalu amati balasan ping. Sebagian kecil paket mungkin hilang selama peralihan, kemudian ping kembali normal melalui `R2`.

## Output yang Diharapkan

```text
R1#show standby brief
                     P indicates configured to preempt.
                     |
Interface   Grp  Pri P State   Active          Standby         Virtual IP
Gi0/0.10    10   110 P Active  local           192.168.10.3    192.168.10.1
Gi0/0.20    20   90  P Standby 192.168.10.67   local           192.168.10.65
```

```text
R2#show standby brief
Interface   Grp  Pri P State   Active          Standby         Virtual IP
Gi0/0.10    10   90  P Standby 192.168.10.2    local           192.168.10.1
Gi0/0.20    20   110 P Active  local           192.168.10.66   192.168.10.65
```

Setelah `R1` dimatikan, `R2` menampilkan `Active` untuk kedua grup. Setelah `R1` hidup lagi dan `preempt` aktif, `R1` kembali menjadi Active untuk VLAN 10.

## Kesalahan Umum

- **Versi HSRP berbeda antar router:** Kedua router sama-sama Active.
- **Virtual IP tidak sama di kedua router:** Grup tidak terbentuk dengan benar.
- **Nomor grup tidak sama:** Router tidak saling mengenali.
- **Lupa `preempt`:** Router berprioritas tinggi tidak merebut kembali peran Active setelah pulih.
- **Host memakai IP asli router sebagai gateway:** Failover tidak berpengaruh bagi host.
- **VLAN tidak ada di trunk antar switch:** Pesan hello tidak sampai dan terjadi dua Active.
- **Tracking dipasang tanpa selisih priority yang cukup:** Peran Active tidak berpindah.
- **Lupa `no shutdown` atau subinterface belum `up`:** Status HSRP tetap `Init`.

## Troubleshooting

Jika HSRP tidak berjalan sesuai rencana:

1. `show standby brief` pada kedua router. Dua router berstatus Active menandakan hello tidak saling sampai.
2. Pastikan versi HSRP, nomor grup, dan virtual IP identik pada kedua router.
3. `show ip interface brief` untuk memastikan interface dan subinterface `up/up`.
4. `show vlan brief` dan `show interfaces trunk` pada switch untuk memastikan VLAN diteruskan.
5. Uji `ping` dari satu router ke IP interface router lainnya.
6. `debug standby events` sebentar untuk melihat perubahan status, lalu `undebug all`.

## Latihan Praktik

1. Konfigurasikan HSRP versi 2 untuk VLAN GURU dengan `R1` Active dan `R2` Standby, lalu buktikan dengan `show standby brief`.
2. Matikan interface `R1` saat ping berjalan dan buktikan `R2` mengambil alih.
3. Hidupkan kembali `R1` dan buktikan `R1` kembali menjadi Active karena `preempt`.
4. Konfigurasikan pembagian beban: `R1` Active untuk VLAN 10 dan `R2` Active untuk VLAN 20.
5. Tambahkan interface tracking pada uplink dan buktikan priority turun saat uplink diputus.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan peran Active, Standby, virtual IP, dan priority
- [ ] Saya dapat mengonfigurasi HSRP versi 2 pada dua router
- [ ] Saya dapat mengatur preempt dan interface tracking
- [ ] Saya dapat membagi beban antar VLAN
- [ ] Saya dapat memverifikasi failover dan memperbaiki kesalahan HSRP
