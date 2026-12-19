---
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
- Memulihkan port yang `err-disabled` dan mengatur auto-recovery.
- Menerapkan langkah pengamanan dasar pada port switch yang tidak terpakai.

## Prasyarat

- Materi VLAN, Access Port, dan Trunking 802.1Q.
- Materi STP/RSTP (PortFast dan BPDU Guard).

## Penjelasan Konsep

Secara bawaan, port switch menerima perangkat apa pun. Ini membuka celah seperti **MAC flooding** (tabel MAC dibanjiri hingga switch bertindak seperti hub), pemasangan perangkat liar, dan akses fisik oleh orang tidak berwenang.

**Port security** membatasi alamat MAC yang boleh memakai sebuah port. Fitur ini hanya berlaku pada port **access** (atau trunk statis), bukan pada port dynamic.

| Parameter | Fungsi |
|---|---|
| `maximum N` | Jumlah MAC yang diizinkan (bawaan 1) |
| `mac-address <MAC>` | Mendaftarkan MAC secara manual (statis) |
| `mac-address sticky` | Mempelajari MAC pertama lalu menyimpannya di running-config |
| `violation` | Tindakan saat terjadi pelanggaran |

| Mode violation | Frame pelanggar | Log/SNMP | Port dimatikan | Counter |
|---|---|---|---|---|
| `protect` | Dibuang | Tidak | Tidak | Tidak |
| `restrict` | Dibuang | Ya | Tidak | Ya |
| `shutdown` (bawaan) | Dibuang | Ya | Ya (`err-disabled`) | Ya |

## Contoh Praktis

Port `Fa0/1` sampai `Fa0/5` di VLAN GURU hanya boleh dipakai satu PC tetap per port. Jika ada laptop lain dicolok, port harus mati dan tercatat di log. Port `Fa0/13` sampai `Fa0/24` tidak dipakai dan harus dinonaktifkan.

```topology
title: Pengamanan Access Port dengan Port Security
subtitle: Pembatasan alamat MAC pada port aktif dan penonaktifan port cadangan
node sw1 [switch] "SW1" ip: Port Security On @ 1,0
node pc [pc] "PC-Resmi" ip: Fa0/1 · Sticky MAC @ 0,1
node rogue [laptop] "Perangkat Liar" ip: Ditolak / Shutdown @ 2,1
link sw1 -- pc "Diizinkan (1 MAC)"
link sw1 -. rogue "Violation: Shutdown"
note: Port Fa0/13–24 yang tidak dipakai harus di-shutdown dan dipindahkan ke VLAN parkir yang tidak dirutekan.
```

## Perintah dan Konfigurasi

### 1. Port security dengan sticky MAC

```text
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
```

Untuk port yang memakai IP phone dan PC, atur `maximum 2`.

> [!NOTE]
> MAC sticky hanya permanen setelah `copy running-config startup-config`. Tanpa itu, MAC yang dipelajari hilang saat reload.

### 2. MAC statis (opsional)

```text
configure terminal
interface FastEthernet0/6
 switchport mode access
 switchport port-security
 switchport port-security mac-address 0050.7966.6801
 switchport port-security violation restrict
 end
```

### 3. Mengamankan port tidak terpakai

```text
configure terminal
interface range FastEthernet0/13 - 24
 switchport mode access
 switchport access vlan 999
 shutdown
 end
```

### 4. Memulihkan port err-disabled

Perbaiki penyebabnya (cabut perangkat liar), lalu:

```text
configure terminal
interface FastEthernet0/1
 shutdown
 no shutdown
 end
```

Auto-recovery (opsional):

```text
configure terminal
errdisable recovery cause psecure-violation
errdisable recovery interval 300
end
```

### 5. Verifikasi

```text
show port-security
show port-security interface FastEthernet0/1
show port-security address
show interfaces status err-disabled
show running-config interface FastEthernet0/1
```

> [!TIP]
> Untuk mengosongkan MAC sticky yang tersimpan: `clear port-security sticky interface FastEthernet0/1`, lalu simpan konfigurasi bila perlu.

## Output yang Diharapkan

```text
SW1#show port-security interface FastEthernet0/1
Port Security              : Enabled
Port Status                : Secure-up
Violation Mode             : Shutdown
Maximum MAC Addresses      : 1
Total MAC Addresses        : 1
Sticky MAC Addresses       : 1
Last Source Address:Vlan   : 0050.7966.6801:10
Security Violation Count   : 0
```

Setelah ada pelanggaran dengan mode `shutdown`:

```text
Port Status                : Secure-shutdown
%PM-4-ERR_DISABLE: psecure-violation error detected on Fa0/1, putting Fa0/1 in err-disable state
```

## Kesalahan Umum

- **Port masih mode dynamic:** Perintah port security ditolak. Tetapkan `switchport mode access`.
- **Lupa menyimpan konfigurasi dengan sticky:** MAC hilang setelah reload.
- **`maximum` terlalu kecil:** Perangkat sah ikut terblokir.
- **Memulihkan port tanpa mencabut perangkat penyebab:** Port kembali `err-disabled`.
- **Mengaktifkan di port trunk tanpa perencanaan:** Terjadi pelanggaran karena banyak MAC.
- **Lupa `no shutdown` setelah `shutdown`:** Port tetap mati.

## Troubleshooting

Jika perangkat sah tidak bisa terhubung:

1. `show interfaces status` untuk melihat apakah port `err-disabled`.
2. `show port-security interface <port>` untuk membaca status dan MAC terakhir.
3. `show port-security address` untuk memastikan MAC yang terdaftar.
4. Bandingkan MAC perangkat dengan MAC terdaftar. Bersihkan sticky bila perangkat diganti.
5. Pulihkan port dengan `shutdown` lalu `no shutdown`.

## Latihan Praktik

1. Aktifkan port security sticky dengan `maximum 1` pada `Fa0/1` sampai `Fa0/5`, buktikan dengan `show port-security address`.
2. Ganti PC dengan perangkat lain pada `Fa0/1`, amati `err-disabled`, lalu pulihkan.
3. Ubah mode violation menjadi `restrict` dan bandingkan perilakunya.
4. Nonaktifkan semua port tidak terpakai dan pindahkan ke VLAN 999.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan ancaman yang dicegah port security
- [ ] Saya dapat mengonfigurasi maximum, sticky, dan violation mode
- [ ] Saya dapat memulihkan port err-disabled
- [ ] Saya dapat mengamankan port yang tidak terpakai
