import { MenuCard } from '../components/MenuCard';
import { Page } from '../components/Page';

export default function Admin() {
  return (
    <Page title="Halaman admin" eyebrow="Admin" lead="Hanya akun dengan peran admin yang bisa membuka halaman ini.">
      <div className="module-grid">
        <MenuCard href="/admin/competitions" title="Kompetisi" text="Tambah, ubah, dan aktifkan bidang kompetisi." />
        <MenuCard href="/admin/classrooms" title="Kelas" text="Buat kelas dan tugaskan instruktur." />
        <MenuCard href="/admin/modules" title="Materi" text="Ubah isi materi dan latihan." />
        <MenuCard href="/admin/users" title="Akun" text="Buat akun admin, instruktur, dan siswa." />
      </div>
    </Page>
  );
}
