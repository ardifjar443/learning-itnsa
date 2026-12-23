import { Link } from '@inertiajs/react';
import { Page } from '../../components/Page';

export default function Classrooms({ classrooms }) {
  return (
    <Page title="Kelas Diikuti" eyebrow="Siswa" lead="Kelas aktif tempat Anda terdaftar.">
      <div className="card">
        {classrooms.length === 0 && <p className="muted">Anda belum terdaftar di kelas aktif.</p>}
        <ul className="list-rows">
          {classrooms.map((classroom) => (
            <li key={classroom.id}>
              <div>
                <h3>{classroom.name} · {classroom.period}</h3>
                <p className="muted small">
                  {classroom.competition.name} · Instruktur:{' '}
                  {classroom.instructors.map((user) => user.name).join(', ') || 'belum ada'}
                </p>
              </div>
              <Link className="btn secondary" href={`/classrooms/${classroom.id}/materials`}>Buka materi</Link>
            </li>
          ))}
        </ul>
      </div>
    </Page>
  );
}
