import { Link } from '@inertiajs/react';
import { Empty, Page } from '../../components/Page';

export default function Classrooms({ classrooms }) {
  return (
    <Page title="Kelas diikuti" lead="Kelas aktif tempat Anda terdaftar.">
      <div className="list-panel">
        {classrooms.length === 0 && <Empty title="Belum ada kelas">Hubungi admin atau instruktur Anda.</Empty>}
        <ul>
          {classrooms.map((classroom) => (
            <li key={classroom.id}>
              <div className="item-main">
                <h3>{classroom.name} · {classroom.period}</h3>
                <p>
                  {classroom.competition.name}. Instruktur:{' '}
                  {classroom.instructors.map((user) => user.name).join(', ') || 'belum ada'}
                </p>
              </div>
              <Link className="btn primary" href={`/classrooms/${classroom.id}/materials`}>Buka materi</Link>
            </li>
          ))}
        </ul>
      </div>
    </Page>
  );
}
