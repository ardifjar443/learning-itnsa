---
title: VTP Versi 2 untuk Sinkronisasi VLAN Antar Switch
month: 2027-01
order: 5
difficulty: Menengah
duration: 45 menit
prerequisites: VLAN, access port, trunking 802.1Q, dan EtherChannel
summary: Menyinkronkan database VLAN antar switch Cisco dengan VTPv2 (domain, password, mode server/client/transparent, primary server), membuat VLAN bernama dari satu switch, serta memverifikasi dan memperbaiki masalah revision number.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan fungsi VTP dan perbedaan mode server, client, dan transparent.
- Mengonfigurasi VTP versi 2 dengan domain dan password.
- Menetapkan satu switch sebagai VTP primary server dan membuat VLAN dari switch tersebut.
- Memverifikasi sinkronisasi dan memahami risiko configuration revision number.

## Prasyarat

- Materi VLAN, Access Port, dan Trunking 802.1Q.
- Materi STP/RSTP dan EtherChannel (link antar switch sudah berupa trunk).

## Penjelasan Konsep

**VTP (VLAN Trunking Protocol)** adalah protokol milik Cisco yang menyebarkan database VLAN lewat link trunk, sehingga VLAN cukup dibuat di satu switch lalu disalin otomatis ke switch lain dalam domain yang sama.

| Mode | Boleh membuat/ubah VLAN | Menyimpan database | Meneruskan advertisement |
|---|---|---|---|
| Server (bawaan) | Ya | Ya | Ya |
| Client | Tidak | Tidak (ikut server) | Ya |
| Transparent | Ya (lokal saja) | Ya (lokal) | Ya (hanya meneruskan) |
| Off | Ya (lokal saja) | Ya | Tidak |

Syarat dua switch bertukar informasi VTP:

1. Link di antaranya berupa **trunk**.
2. **Nama domain** sama (peka huruf besar-kecil).
3. **Password** sama (bila dipakai).
4. Versi VTP kompatibel.

Setiap perubahan VLAN menaikkan **configuration revision number**. Switch dengan revision lebih tinggi menimpa database switch lain dalam domain yang sama.

> [!WARNING]
> Menyambungkan switch lama dengan revision number tinggi dan domain yang sama dapat menghapus seluruh VLAN di jaringan. Sebelum menyambungkan switch bekas, ubah modenya ke `transparent` atau ganti nama domain agar revision kembali 0.

**VTP primary server** adalah switch yang diizinkan mengirim advertisement yang diterima semua perangkat. Pada VTPv2 statusnya ditetapkan lewat perintah privileged EXEC `vtp primary`.

VTP versi 2 menambah dukungan Token Ring, konsistensi pemeriksaan, dan meneruskan advertisement meski versi/domain tidak dikenali pada mode transparent. VTP hanya menyebarkan VLAN **normal-range** (1-1005).

## Contoh Praktis

Tiga switch terhubung segitiga. `SW3` menjadi VTP primary server dan switch lain menjadi client. Port `Fa0/1` dan `Fa0/2` pada `SW3` diakses oleh server dan client.

```topology
title: Topologi VTP Versi 2
subtitle: SW3 sebagai primary server, SW1 dan SW2 sebagai client
zone "VTP Domain wsc2022.id" 0,0 2,1
node sw1 [switch] "SW1" ip: VTP Client @ 0,0
node sw2 [switch] "SW2" ip: VTP Client @ 2,0
node sw3 [switch] "SW3" ip: VTP Primary Server @ 1,1
node srv [server] "HQ-SRV" ip: VLAN 10 @ 0,2
node cli [pc] "HQ-CLI" ip: VLAN 20 @ 2,2
link sw1 == sw2 "EtherChannel Po1 (Trunk)"
link sw1 -- sw3 "Fa0/22 (Trunk)"
link sw2 -- sw3 "Fa0/21 (Trunk)"
link sw3 -- srv "Fa0/1 Â· VLAN 10"
link sw3 -- cli "Fa0/2 Â· VLAN 20"
note: Seluruh link antar switch harus trunk agar advertisement VTP dapat lewat.
```

| Parameter | Nilai |
|---|---|
| Versi | 2 |
| Nama domain | `wsc2022.id` |
| Password | `Skills39` |
| Primary server | `SW3` |
| VLAN 10 | `HQ10` |
| VLAN 20 | `HQ20` |

## Perintah dan Konfigurasi

### 1. Memastikan semua link antar switch berupa trunk

```text
show interfaces trunk
```

### 2. Konfigurasi pada `SW3` (server)

```text
configure terminal
vtp domain wsc2022.id
vtp password Skills39
vtp version 2
vtp mode server
end
```

### 3. Konfigurasi pada `SW1` dan `SW2` (client)

```text
configure terminal
vtp domain wsc2022.id
vtp password Skills39
vtp version 2
vtp mode client
end
```

### 4. Menetapkan primary server

Pada `SW3` dari mode privileged EXEC (bukan mode konfigurasi):

```text
vtp primary vlan force
```

Konfirmasi bila diminta. Perintah `vtp primary` tanpa kata kunci `vlan` memakai konteks yang sama; pada Packet Tracer perintah ini mungkin tidak tersedia, dan switch dengan mode `server` tetap berfungsi sebagai sumber advertisement.

### 5. Membuat VLAN dari server

Pada `SW3` saja:

```text
configure terminal
vlan 10
 name HQ10
vlan 20
 name HQ20
 exit
interface FastEthernet0/1
 switchport mode access
 switchport access vlan 10
interface FastEthernet0/2
 switchport mode access
 switchport access vlan 20
 end
copy running-config startup-config
```

Switch client menerima VLAN beserta namanya, tetapi **penempatan port access tetap dikonfigurasi manual** di masing-masing switch.

### 6. Verifikasi

```text
show vtp status
show vtp password
show vlan brief
show interfaces trunk
```

## Output yang Diharapkan

```text
SW1#show vtp status
VTP Version capable             : 1 to 3
VTP version running             : 2
VTP Domain Name                 : wsc2022.id
VTP Pruning Mode                : Disabled
VTP Traps Generation            : Disabled
Configuration Revision          : 4
Number of existing VLANs        : 7
VTP Operating Mode              : Client
```

```text
SW1#show vlan brief
VLAN Name                             Status    Ports
---- -------------------------------- --------- -------------------------------
10   HQ10                             active
20   HQ20                             active
```

VLAN `HQ10` dan `HQ20` muncul di `SW1` dan `SW2` tanpa dibuat secara manual, dan nilai *Configuration Revision* sama di semua switch.

## Kesalahan Umum

- **Domain atau password berbeda satu huruf:** VLAN tidak tersinkron tanpa pesan galat.
- **Link antar switch bukan trunk:** Advertisement VTP tidak lewat.
- **Mencoba membuat VLAN di switch client:** Perintah ditolak.
- **Menyambungkan switch bekas dengan revision tinggi:** Database VLAN seluruh jaringan tertimpa.
- **Versi VTP berbeda:** Switch versi 1 dan versi 2 tidak bertukar dengan benar.
- **Mengira port access ikut tersinkron:** VTP hanya menyalin VLAN, bukan penempatan port.
- **Lupa mengatur domain sebelum mode client:** Switch client tidak menerima apa pun karena domain masih kosong.

## Troubleshooting

Jika VLAN tidak muncul di switch client:

1. `show interfaces trunk` untuk memastikan link berupa trunk dan VLAN diizinkan.
2. `show vtp status` pada server dan client, lalu bandingkan domain, versi, dan revision.
3. Samakan password dengan `vtp password`, lalu periksa `show vtp password`.
4. Pastikan switch client tidak berada pada mode `transparent` atau `off`.
5. Buat atau ubah satu VLAN di server agar revision naik, lalu periksa ulang client.

## Latihan Praktik

1. Konfigurasikan VTPv2 dengan domain `wsc2022.id` dan password `Skills39`, `SW3` sebagai server dan lainnya client.
2. Buat VLAN 10 (`HQ10`) dan VLAN 20 (`HQ20`) hanya di `SW3`, lalu buktikan muncul di switch lain.
3. Tempatkan `Fa0/1` dan `Fa0/2` pada VLAN yang benar dan buktikan lewat `show vlan brief`.
4. Ubah password salah satu client, amati VLAN baru tidak lagi tersinkron, lalu pulihkan.
5. Ubah mode salah satu switch menjadi transparent dan amati perilaku `show vtp status`.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan perbedaan mode server, client, dan transparent
- [ ] Saya dapat mengonfigurasi domain, password, dan versi VTP
- [ ] Saya dapat membuat VLAN dari server dan melihatnya di client
- [ ] Saya memahami risiko configuration revision number
