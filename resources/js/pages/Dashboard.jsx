import { usePage } from '@inertiajs/react';
import { MenuCard } from '../components/MenuCard';
import { Page } from '../components/Page';

export default function Dashboard({ name }) {
  const { auth } = usePage().props;

  return (
    <Page title={`Halo, ${name}`} eyebrow="Beranda" lead="Anda sudah masuk ke LMS ITNSA.">
      <div className="module-grid">
        {auth.user.isStudent && (
          <MenuCard href="/my-classes" title="Kelas Diikuti" text="Buka materi dan latihan kelas Anda." />
        )}
        {auth.user.isInstructor && (
          <MenuCard href="/classrooms" title="Kelas Saya" text="Kelola siswa di kelas yang Anda ajar." />
        )}
        {auth.user.isAdmin && (
          <MenuCard href="/admin" title="Halaman admin" text="Kompetisi, kelas, dan akun." />
        )}
      </div>

    </Page>
  );
}
