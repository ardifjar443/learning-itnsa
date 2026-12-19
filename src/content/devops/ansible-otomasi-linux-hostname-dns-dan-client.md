---
title: Ansible Linux: Otomasi Hostname, BIND9 DNS Server, dan DNS Client
month: 2027-06
order: 3
difficulty: Menengah
duration: 45 menit
prerequisites: Arsitektur Ansible, inventory, dan dasar konfigurasi BIND9
summary: Mengotomatiskan pengaturan hostname, instalasi dan zona BIND9 dengan template Jinja2 dinamis, serta konfigurasi DNS client pada seluruh host Linux secara idempoten.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Mengatur hostname setiap server Linux secara dinamis dari variabel inventory `hostname`.
- Mengotomatiskan instalasi dan konfigurasi **BIND9 DNS Server** pada grup `dns` menggunakan template **Jinja2 (`.j2`)**.
- Menghasilkan record `A` otomatis untuk setiap host pada grup `linux` menggunakan perulangan `{% for host in groups['linux'] %}` di dalam Jinja2.
- Mengatur DNS nameserver pada seluruh host Linux secara idempoten dan me-reload layanan hanya saat terjadi perubahan (*handler*).

## Prasyarat

- Memahami penggunaan inventory, variabel host, dan konsep idempotensi.
- Mengetahui struktur dasar file konfigurasi BIND9 (`/etc/bind/named.conf.local` dan file zona).

## Penjelasan Konsep

Daripada menulis record DNS satu per satu secara manual, **Jinja2** memungkinkan satu file template (`.j2`) menghasilkan file zona BIND9 secara otomatis dari isi file `hosts`:

- Jika juri mengubah variabel `hostname` pada `LIN1` dari `app1` menjadi `web-utama`, menjalankan ulang playbook akan langsung memperbarui file zona BIND9, me-reload layanan, dan menjaga record `<hostname>.linux.com` tetap akurat!
- **Handler** (`notify: Reload bind9`) memastikan layanan BIND9 hanya di-reload ketika file konfigurasi atau zona benar-benar berubah — sehingga eksekusi kedua tetap menghasilkan `changed=0`.

## Contoh Praktis

`LIN1` (grup `dns`) menyajikan zona `linux.com` dengan record dinamis untuk semua host pada grup `linux`, sementara `LIN1` dan `LIN2` menggunakan `10.0.10.11` dan `10.0.10.20` sebagai DNS client.

```topology
title: Otomasi Hostname & DNS Linux dengan Ansible
subtitle: BASTION mendorong template zona BIND9 ke grup dns dan konfigurasi resolver ke grup linux
node bastion [linux] "BASTION" ip: 10.0.10.1 @ 1,0
node lin1 [linux] "LIN1 (dns + linux)" ip: 10.0.10.11 @ 0,1
node lin2 [linux] "LIN2 (linux)" ip: 10.0.10.12 @ 2,1
link bastion -. lin1 "1/2/3-playbook.yml"
link bastion -. lin2 "1/3-playbook.yml"
link lin2 -. lin1 "DNS Query :53"
note: Perulangan Jinja2 otomatis menulis record A untuk seluruh anggota groups['linux'].
```

## Perintah dan Konfigurasi

**1. Playbook Hostname (`linux/1-hostname.yml`):**

```yaml
---
- name: Configure hostname on Linux hosts
  hosts: linux
  become: true
  tasks:
    - name: Set hostname from inventory variable
      ansible.builtin.hostname:
        name: "{{ hostname }}"
```

**2. Template Zona BIND9 (`linux/templates/db.linux.com.j2`):**

```jinja2
$TTL    604800
@       IN      SOA     ns1.linux.com. admin.linux.com. (
                        2024050101 ; Serial
                        604800     ; Refresh
                        86400      ; Retry
                        2419200    ; Expire
                        604800 )   ; Negative Cache TTL
;
@       IN      NS      ns1.linux.com.
@       IN      A       10.0.10.11
ns1     IN      A       10.0.10.11
{% for host in groups['linux'] %}
{{ hostvars[host]['hostname'] }}    IN      A       {{ hostvars[host]['ansible_host'] }}
{% endfor %}
```

**3. Playbook DNS Server (`linux/2-dns-server.yml`):**

```yaml
---
- name: Configure BIND9 DNS Server
  hosts: dns
  become: true
  tasks:
    - name: Install BIND9 packages
      ansible.builtin.apt:
        name:
          - bind9
          - bind9utils
          - dnsutils
        state: present
        update_cache: true
        cache_valid_time: 3600

    - name: Deploy named.conf.local
      ansible.builtin.copy:
        dest: /etc/bind/named.conf.local
        content: |
          zone "linux.com" {
              type master;
              file "/etc/bind/db.linux.com";
          };
        mode: "0644"
      notify: Reload bind9

    - name: Deploy zone file from Jinja2 template
      ansible.builtin.template:
        src: templates/db.linux.com.j2
        dest: /etc/bind/db.linux.com
        mode: "0644"
        validate: "named-checkzone linux.com %s"
      notify: Reload bind9

    - name: Ensure BIND9 service is running and enabled
      ansible.builtin.service:
        name: bind9
        state: started
        enabled: true

  handlers:
    - name: Reload bind9
      ansible.builtin.service:
        name: bind9
        state: reloaded
```

**4. Playbook DNS Client (`linux/3-dns-client.yml`):**

```yaml
---
- name: Configure DNS nameservers on Linux hosts
  hosts: linux
  become: true
  tasks:
    - name: Set DNS nameservers in /etc/resolv.conf
      ansible.builtin.copy:
        dest: /etc/resolv.conf
        content: |
          nameserver 10.0.10.11
          nameserver 10.0.10.20
        mode: "0644"
```

## Output yang Diharapkan

```text
# Eksekusi kedua kali (uji idempotensi)
PLAY RECAP *********************************************************************
LIN1 : ok=5  changed=0  unreachable=0  failed=0  skipped=0  rescued=0  ignored=0
LIN2 : ok=2  changed=0  unreachable=0  failed=0  skipped=0  rescued=0  ignored=0
```

> [!TIP]
> Opsi `cache_valid_time: 3600` pada modul `apt` mencegah status `changed` berulang akibat `update_cache: true` di eksekusi kedua, dan opsi `validate: "named-checkzone linux.com %s"` mencegah file zona yang salah merusak layanan BIND9.

## Kesalahan Umum

- **Memasukkan serial dinamis (`ansible_date_time`) di template zona:** Serial selalu berubah di setiap detik eksekusi sehingga template dianggap `changed` terus-menerus dan gagal uji idempotensi!
- **Lupa memastikan `groups['linux']` berisi variabel `hostname` dan `ansible_host`:** Gunakan `hostvars[host]['hostname']` agar nilai yang diambil berasal dari masing-masing host target, bukan host `dns` saja.
- **`/etc/resolv.conf` tertimpa oleh DHCP client / NetworkManager:** Pastikan interface manajemen memakai IP statis atau atur resolver melalui konfigurasi antarmuka/NetworkManager bila diperlukan.

## Troubleshooting

1. Validasi file zona langsung di server: `named-checkzone linux.com /etc/bind/db.linux.com`.
2. Uji resolusi record dinamis dari `LIN2`: `dig <hostname>.linux.com @10.0.10.11 +short`.
3. Periksa hasil render template tanpa mengubah server: `ansible-playbook -i hosts linux/2-dns-server.yml --check --diff`.

## Latihan Praktik

1. Buat `linux/1-hostname.yml`, `linux/2-dns-server.yml`, dan `linux/3-dns-client.yml`.
2. Jalankan ketiga playbook dua kali berturut-turut dan pastikan eksekusi kedua menghasilkan `changed=0`.
3. Uji dengan mengubah sementara nilai variabel `hostname` di salinan file inventory uji (`hosts.test`), lalu verifikasi bahwa record DNS ikut berubah otomatis.

## Checklist Pengetahuan

- [ ] Saya dapat menggunakan `ansible.builtin.hostname` untuk mengatur hostname dinamis
- [ ] Saya dapat menulis perulangan Jinja2 (`{% for ... %}`) untuk record DNS dari `groups['linux']`
- [ ] Saya memahami fungsi `validate:` dan `handlers` pada playbook BIND9
- [ ] Saya sudah menguji idempotensi pada eksekusi kedua (`changed=0`)
