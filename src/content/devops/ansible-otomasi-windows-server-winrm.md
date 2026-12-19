---
title: Ansible Windows Server: WinRM, Hostname, RDP, DNS, dan IIS
month: 2027-07
order: 1
difficulty: Lanjutan
duration: 50 menit
prerequisites: Arsitektur Ansible, dasar Windows Server, dan konektivitas WinRM
summary: Mengotomatiskan Windows Server 2022 melalui WinRM menggunakan koleksi ansible.windows dan community.windows untuk hostname, penonaktifan RDP, DNS Server/Client, dan IIS.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan perbedaan koneksi Ansible ke Linux (**SSH**) dan ke Windows Server (**WinRM**).
- Mengatur hostname Windows Server secara idempoten dengan `ansible.windows.win_hostname` dan menangani reboot bila diperlukan.
- Menghentikan dan menonaktifkan layanan Remote Desktop (`TermService`) menggunakan `ansible.windows.win_service`.
- Menginstal dan mengonfigurasi **DNS Server**, **DNS Client**, serta **IIS Web Server** (`www.windows.com`) melalui playbook Ansible.

## Prasyarat

- `WIN` (`10.0.10.20`) menjalankan Windows Server 2022 dengan WinRM aktif dan kredensial tersedia di `hosts`.
- Koleksi `ansible.windows` dan `community.windows` serta pustaka Python `pywinrm` terpasang di `BASTION`.

## Penjelasan Konsep

Ansible mengelola Windows Server menggunakan modul khusus berawalan `win_` melalui protokol **WinRM** (port HTTP `5985` atau HTTPS `5986`).

| Tugas | Modul Linux | Modul Windows |
|---|---|---|
| Uji koneksi | `ansible.builtin.ping` | `ansible.windows.win_ping` |
| Atur hostname | `ansible.builtin.hostname` | `ansible.windows.win_hostname` |
| Atur service | `ansible.builtin.service` | `ansible.windows.win_service` |
| Instal paket / role | `ansible.builtin.apt` | `ansible.windows.win_feature` |
| Salin file / konten | `ansible.builtin.copy` | `ansible.windows.win_copy` |
| DNS Server & Record | BIND9 + `template` | `community.windows.win_dns_zone` & `win_dns_record` |
| DNS Client | `/etc/resolv.conf` | `ansible.windows.win_dns_client` |
| Web Server | Nginx + `template` | `community.windows.win_iis_website` |

## Contoh Praktis

`BASTION` mengonfigurasi host `WIN` (`10.0.10.20`) secara berurutan melalui lima playbook di `/home/user/workfolder/windows/`.

```topology
title: Otomasi Windows Server 2022 via WinRM
subtitle: BASTION mengelola seluruh role DNS, IIS, dan hardening RDP tanpa login GUI manual
node bastion [linux] "BASTION (Ansible)" ip: 10.0.10.1 (pywinrm) @ 0,0
node win [winserver] "WIN (Server 2022)" ip: 10.0.10.20 (DNS + IIS) @ 2,0
link bastion -. win "WinRM :5985 / Playbook 1–4"
note: Jangan gunakan modul apt/service/copy biasa pada host Windows; gunakan padanan win_*.
```

## Perintah dan Konfigurasi

**1. Playbook Hostname (`windows/1-hostname.yml`):**

```yaml
---
- name: Configure hostname on Windows hosts
  hosts: windows
  tasks:
    - name: Set Windows hostname from inventory variable
      ansible.windows.win_hostname:
        name: "{{ hostname }}"
      register: host_res

    - name: Reboot Windows host if hostname changed
      ansible.windows.win_reboot:
      when: host_res.reboot_required
```

**2. Playbook Security & Logging (`windows/2-sec-log.yml`):**

```yaml
---
- name: Disable Remote Desktop Service
  hosts: windows
  tasks:
    - name: Stop and disable TermService (RDP)
      ansible.windows.win_service:
        name: TermService
        state: stopped
        start_mode: disabled
```

**3. Playbook DNS Server (`windows/3-dns-server.yml`):**

```yaml
---
- name: Configure DNS Server on Windows hosts
  hosts: windows
  tasks:
    - name: Install DNS Server role and tools
      ansible.windows.win_feature:
        name: DNS
        include_management_tools: true
        state: present

    - name: Create primary zone windows.com
      community.windows.win_dns_zone:
        name: windows.com
        type: primary
        state: present

    - name: Create A record for windows.com
      community.windows.win_dns_record:
        name: "@"
        zone: windows.com
        type: A
        value: 10.0.10.20
        state: present

    - name: Create A record for <hostname>.windows.com
      community.windows.win_dns_record:
        name: "{{ hostname }}"
        zone: windows.com
        type: A
        value: "{{ ansible_host }}"
        state: present

    - name: Create A record for www.windows.com
      community.windows.win_dns_record:
        name: www
        zone: windows.com
        type: A
        value: 10.0.10.20
        state: present
```

**4. Playbook DNS Client (`windows/3-dns-client.yml`):**

```yaml
---
- name: Configure DNS client on Windows hosts
  hosts: windows
  tasks:
    - name: Gather network facts or set DNS on active Ethernet adapter
      ansible.windows.win_dns_client:
        adapter_names: "*"
        dns_servers:
          - 10.0.10.20
          - 10.0.10.11
```

**5. Playbook IIS Web Server (`windows/4-web-server.yml`):**

```yaml
---
- name: Configure IIS Web Server on Windows hosts
  hosts: windows
  tasks:
    - name: Install IIS Web Server feature
      ansible.windows.win_feature:
        name: Web-Server
        include_management_tools: true
        state: present

    - name: Ensure site directory exists
      ansible.windows.win_file:
        path: C:\inetpub\windows-site
        state: directory

    - name: Deploy index.html with dynamic hostname
      ansible.windows.win_copy:
        dest: C:\inetpub\windows-site\index.html
        content: "<h1>Hello from {{ hostname }} !</h1>\n"

    - name: Remove Default Web Site if conflicting on port 80
      community.windows.win_iis_website:
        name: Default Web Site
        state: absent

    - name: Create HTTP website for www.windows.com
      community.windows.win_iis_website:
        name: WindowsCom
        state: started
        port: 80
        hostname: www.windows.com
        physical_path: C:\inetpub\windows-site
```

## Output yang Diharapkan

```text
# Uji akses HTTP dari BASTION menggunakan header Host atau DNS
curl -s http://www.windows.com
<h1>Hello from win-srv01 !</h1>

# Eksekusi ulang playbook untuk uji idempotensi
WIN : ok=5  changed=0  unreachable=0  failed=0  skipped=0
```

> [!WARNING]
> Pada `windows/2-sec-log.yml`, menonaktifkan `TermService` (RDP) **tidak** memutus koneksi **WinRM** Ansible. Namun Anda tidak lagi bisa mengakses desktop `WIN` via RDP — gunakan konsol VM bila perlu inspeksi GUI.

## Kesalahan Umum

- **Memakai `become: true` Linux pada host Windows:** Secara default tidak diperlukan (WinRM sudah login sebagai Administrator); memaksakan `become` sudo akan langsung error.
- **Lupa menangani `reboot_required` pada `win_hostname`:** Hostname baru tidak aktif di sistem sebelum reboot dilakukan.
- **Konflik `Default Web Site` pada port 80:** Menonaktifkan atau menghapus `Default Web Site` memastikan `www.windows.com` merespons tanpa error binding.

## Troubleshooting

1. Uji koneksi WinRM dasar: `ansible windows -i hosts -m ansible.windows.win_ping`.
2. Jika `win_dns_client` gagal menemukan adapter, ganti `adapter_names: "*"` dengan nama adapter spesifik (cek via `Get-NetAdapter`).
3. Uji resolusi DNS dan IIS dari `BASTION`: `dig www.windows.com @10.0.10.20 +short` dan `curl -H "Host: www.windows.com" http://10.0.10.20`.

## Latihan Praktik

1. Susun kelima playbook Windows di dalam `/home/user/workfolder/windows/`.
2. Jalankan seluruh playbook secara berurutan dari `/home/user/workfolder` menggunakan perintah `ansible-playbook -i hosts windows/<nama>.yml`.
3. Jalankan ulang seluruh playbook untuk kedua kalinya dan pastikan tidak ada task berstatus `changed`.

## Checklist Pengetahuan

- [ ] Saya memahami perbedaan koneksi SSH (Linux) dan WinRM (Windows)
- [ ] Saya dapat memilih modul `ansible.windows` / `community.windows` yang tepat
- [ ] Saya dapat menangani `reboot_required` secara idempoten dengan `when:`
- [ ] Saya sudah menguji idempotensi kelima playbook Windows
