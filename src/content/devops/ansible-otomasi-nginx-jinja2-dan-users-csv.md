---
title: Ansible Linux: Otomasi Web Nginx (Jinja2) dan Impor User dari CSV
month: 2027-06
order: 4
difficulty: Menengah
duration: 45 menit
prerequisites: Ansible Linux (hostname & DNS) serta dasar Nginx dan manajemen user Linux
summary: Mengotomatiskan Nginx Virtual Host berbasis variabel dinamis (webport, webcolor, hostname) menggunakan Jinja2 serta impor user massal dari users.csv tanpa menimpa password user lama.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menginstal dan mengonfigurasi **Nginx** pada seluruh host di grup `web` menggunakan template Jinja2.
- Menghasilkan konfigurasi port dinamis (`webport`), `server_name` (`<hostname>.linux.com`), dan halaman HTML dengan warna teks (`webcolor`) dari inventory `hosts`.
- Membaca file **`users.csv`** menggunakan `community.general.read_csv` untuk membuat akun pengguna secara massal.
- Menerapkan parameter **`update_password: on_create`** agar password user yang sudah ada dengan username dan UID sama **tidak berubah** saat playbook dijalankan ulang.

## Prasyarat

- `linux/1-hostname.yml` dan `linux/2-dns-server.yml` sudah berjalan baik.
- Tersedia file `/home/user/workfolder/users.csv` (contoh kolom: `username,uid,password`).

## Penjelasan Konsep

Pada Modul B LKS Provinsi, dua tantangan klasik Ansible adalah:

1. **Konten & Konfigurasi Web Dinamis:** Juri dapat mengubah `webport` (misalnya `8080` → `8090`) atau `webcolor` (misalnya `blue` → `red`) lalu menjalankan ulang playbook. Dengan template Jinja2 (`.j2`), file vhost Nginx dan `index.html` langsung mengikuti variabel terbaru.
2. **Manajemen User Idempoten (`update_password: on_create`):** Secara default, modul `ansible.builtin.user` akan memperbarui password menjadi `changed` jika parameter `password` diberi hash berbeda atau jika user sudah ada. Parameter **`update_password: on_create`** memastikan password hanya disetel saat akun **pertama kali dibuat**.

## Contoh Praktis

Seluruh host pada grup `web` (`LIN1` dan `LIN2`) melayani situs `<hostname>.linux.com:<webport>` dengan pesan berwarna `"Hello from <hostname> !"`, dan seluruh host di grup `linux` memiliki akun pengguna hasil impor dari `users.csv`.

```topology
title: Otomasi Nginx Dinamis & Impor User CSV
subtitle: Variabel per host dan users.csv diproses dari BASTION menuju seluruh node web & linux
node bastion [linux] "BASTION" ip: hosts + users.csv @ 1,0
node lin1 [linux] "LIN1 (web + linux)" ip: port: webport @ 0,1
node lin2 [linux] "LIN2 (web + linux)" ip: port: webport @ 2,1
link bastion -. lin1 "4-web / 5-users.yml"
link bastion -. lin2 "4-web / 5-users.yml"
note: Gunakan update_password: on_create agar user yang sudah ada tidak berubah passwordnya.
```

## Perintah dan Konfigurasi

**1. Template Vhost Nginx (`linux/templates/nginx-site.conf.j2`):**

```jinja2
server {
    listen {{ webport }};
    server_name {{ hostname }}.linux.com;

    root /var/www/{{ hostname }};
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
```

**2. Template HTML Dinamis (`linux/templates/index.html.j2`):**

```jinja2
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>{{ hostname }}.linux.com</title>
</head>
<body>
  <h1 style="color: {{ webcolor }};">Hello from {{ hostname }} !</h1>
</body>
</html>
```

**3. Playbook Web Server (`linux/4-web-server.yml`):**

```yaml
---
- name: Configure Nginx web server with dynamic variables
  hosts: web
  become: true
  tasks:
    - name: Install Nginx
      ansible.builtin.apt:
        name: nginx
        state: present
        update_cache: true
        cache_valid_time: 3600

    - name: Create document root directory
      ansible.builtin.file:
        path: "/var/www/{{ hostname }}"
        state: directory
        owner: www-data
        group: www-data
        mode: "0755"

    - name: Deploy index.html from template
      ansible.builtin.template:
        src: templates/index.html.j2
        dest: "/var/www/{{ hostname }}/index.html"
        mode: "0644"

    - name: Deploy Nginx virtual host config
      ansible.builtin.template:
        src: templates/nginx-site.conf.j2
        dest: /etc/nginx/sites-available/local-site.conf
        mode: "0644"
      notify: Reload nginx

    - name: Enable virtual host symlink
      ansible.builtin.file:
        src: /etc/nginx/sites-available/local-site.conf
        dest: /etc/nginx/sites-enabled/local-site.conf
        state: link
      notify: Reload nginx

    - name: Ensure Nginx is running and enabled
      ansible.builtin.service:
        name: nginx
        state: started
        enabled: true

  handlers:
    - name: Reload nginx
      ansible.builtin.service:
        name: nginx
        state: reloaded
```

**4. Playbook Impor User dari CSV (`linux/5-users.yml`):**

```yaml
---
- name: Import users from users.csv on all Linux hosts
  hosts: linux
  become: true
  tasks:
    - name: Read users.csv on Bastion
      community.general.read_csv:
        path: /home/user/workfolder/users.csv
      delegate_to: localhost
      become: false
      register: csv_users

    - name: Create users without overwriting existing passwords
      ansible.builtin.user:
        name: "{{ item.username }}"
        uid: "{{ item.uid | int }}"
        password: "{{ item.password | password_hash('sha512') }}"
        shell: /bin/bash
        create_home: true
        state: present
        update_password: on_create
      loop: "{{ csv_users.list }}"
```

## Output yang Diharapkan

```bash
# Uji akses HTTP dari BASTION atau node Linux
curl -s http://app1.linux.com:8080
```

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>app1.linux.com</title>
</head>
<body>
  <h1 style="color: blue;">Hello from app1 !</h1>
</body>
</html>
```

> [!TIP]
> Gunakan `delegate_to: localhost` dan `become: false` saat membaca `users.csv`, karena file CSV berada di mesin **BASTION**, bukan di target `LIN1` atau `LIN2`.

## Kesalahan Umum

- **Password plain text langsung dimasukkan ke modul `user`:** Linux menyimpan password dalam format hash di `/etc/shadow`. Selalu gunakan filter `| password_hash('sha512')`.
- **Tidak memakai `update_password: on_create`:** Password user yang sudah ada akan tertimpa setiap kali playbook dijalankan ulang (atau selalu berstatus `changed`).
- **Port Nginx bentrok dengan `default` site di `sites-enabled/`:** Jika variabel `webport` bernilai `80`, nonaktifkan symlink `/etc/nginx/sites-enabled/default` terlebih dahulu atau pastikan `server_name` sesuai.

## Troubleshooting

1. Validasi sintaks Nginx pada node target: `ansible web -i hosts -m shell -a "nginx -t"`.
2. Cek apakah port `webport` sedang listen: `ansible web -i hosts -m shell -a "ss -tlnp | grep nginx"`.
3. Periksa nama kolom CSV agar sesuai dengan `item.username`, `item.uid`, dan `item.password`.
4. Pastikan koleksi `community.general` dan pustaka Python `passlib` terpasang di BASTION jika filter `password_hash` gagal.

## Latihan Praktik

1. Buat contoh file `users.csv` berisi 3 akun dengan UID unik, lalu jalankan `linux/5-users.yml`.
2. Ubah password salah satu user secara manual di `LIN1`, lalu jalankan ulang `linux/5-users.yml` dan buktikan password tidak berubah serta status tetap `ok`.
3. Ubah variabel `webport` dan `webcolor` pada inventory uji, jalankan `linux/4-web-server.yml`, dan verifikasi output `curl`.

## Checklist Pengetahuan

- [ ] Saya dapat membuat template Nginx & HTML dinamis dengan variabel `hostname`, `webport`, dan `webcolor`
- [ ] Saya memahami cara membaca CSV dari Control Node memakai `delegate_to: localhost`
- [ ] Saya menggunakan `password_hash('sha512')` dan `update_password: on_create`
- [ ] Saya dapat menguji idempotensi dan sintaks Nginx tanpa error
