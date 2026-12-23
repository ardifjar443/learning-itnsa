import { Link } from '@inertiajs/react';
import { Page } from '../../components/Page';

export default function Classrooms({ classrooms }) {
  return (
    <Page title="Kelas Saya" eyebrow="Instruktur" lead="Kelas yang ditugaskan kepada Anda.">
      <div className="card">
        {classrooms.length === 0 && <p className="muted">Belum ada kelas yang ditugaskan.</p>}
        <ul className="list-rows">
          {classrooms.map((classroom) => (
            <li key={classroom.id}>
              <div>
                <h3>{classroom.name} · {classroom.period}</h3>
                <p className="muted small">
                  {classroom.competition.name} · {classroom.students_count} siswa aktif
                  {!classroom.is_active && ' · Kelas nonaktif'}
                </p>
              </div>
              <div className="row-actions">
                <Link className="btn secondary" href={`/classrooms/${classroom.id}/materials`}>Materi</Link>
                <Link className="btn secondary" href={`/classrooms/${classroom.id}/submissions`}>Kiriman</Link>
                <Link className="btn secondary" href={`/classrooms/${classroom.id}/grades`}>Rekap nilai</Link>
                <Link className="btn secondary" href={`/classrooms/${classroom.id}`}>Kelola siswa</Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Page>
  );
}
