import { FileText, Layers, Shapes, Users } from 'lucide-react';
import { MenuCard } from '../components/MenuCard';
import { Page } from '../components/Page';

export default function Admin() {
  return (
    <Page title="Halaman admin" eyebrow="Admin" lead="Hanya akun dengan peran admin yang bisa membuka halaman ini.">
      <div className="module-grid">
        <MenuCard href="/admin/competitions" icon={Shapes} title="Bidang" text="Tambah, ubah, dan aktifkan bidang lomba." />
        <MenuCard href="/admin/classrooms" icon={Layers} title="Kelas" text="Buat kelas dan tugaskan instruktur." />
        <MenuCard href="/admin/modules" icon={FileText} title="Materi" text="Ubah isi materi dan latihan." />
        <MenuCard href="/admin/users" icon={Users} title="Akun" text="Buat akun admin, instruktur, dan siswa." />
      </div>
    </Page>
  );
}
