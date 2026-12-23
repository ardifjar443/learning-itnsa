import { Link, usePage } from '@inertiajs/react';
import { MenuCard } from '../components/MenuCard';
import { Page } from '../components/Page';

export default function Dashboard({ name, classrooms, teaching }) {
  const { auth } = usePage().props;

  return (
    <Page title={`Halo, ${name}`} eyebrow="Beranda" lead="Anda sudah masuk ke LMS LKS TJK.">
      <div className="module-grid">
        {auth.user.isStudent && (
          <MenuCard href="/my-classes" title="Kelas Diikuti" text="Buka materi dan latihan kelas Anda." />
        )}
        {auth.user.isInstructor && (
          <MenuCard href="/classrooms" title="Kelas Saya" text="Kelola siswa di kelas yang Anda ajar." />
        )}
        {auth.user.isAdmin && (
          <MenuCard href="/admin" title="Halaman admin" text="Bidang, kelas, dan akun." />
        )}
      </div>

      {teaching.length > 0 && (
        <div className="card">
          <h2>Kelas yang Anda ajar</h2>
          <ul className="list-rows">
            {teaching.map((classroom) => (
              <li key={classroom.id}>
                <div>
                  <h3>{classroom.name} · {classroom.period}</h3>
                  <p className="muted small">
                    {classroom.students_count} siswa aktif · {classroom.ungraded_count} belum dinilai
                    {!classroom.is_active && ' · Kelas nonaktif'}
                  </p>
                </div>
                <Link className="btn secondary" href={`/classrooms/${classroom.id}/submissions`}>Lihat kiriman</Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {classrooms.map((classroom) => (
        <div key={classroom.id} className="card">
          <h2>{classroom.name} · {classroom.period}</h2>
          <p className="muted small">
            {classroom.exercises} latihan · {classroom.submitted} dikirim · {classroom.graded} dinilai
          </p>
          {classroom.recent.length > 0 && (
            <ul className="list-rows">
              {classroom.recent.map((entry) => (
                <li key={entry.item_id}>
                  <Link className="underline" href={`/classrooms/${classroom.id}/materials/${entry.item_id}`}>
                    {entry.title}
                  </Link>
                  <strong>Nilai {entry.score}</strong>
                </li>
              ))}
            </ul>
          )}
          <Link className="btn secondary" href={`/classrooms/${classroom.id}/materials`}>Buka materi</Link>
        </div>
      ))}
    </Page>
  );
}
