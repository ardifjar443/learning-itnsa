import { Link } from '@inertiajs/react';
import { Empty, Page } from '../../components/Page';

export default function Classrooms({ classrooms }) {
  return (
    <Page title="Kelas saya" lead="Kelas yang ditugaskan kepada Anda.">
      <div className="list-panel">
        {classrooms.length === 0 && <Empty title="Belum ada kelas">Minta admin menugaskan Anda ke sebuah kelas.</Empty>}
        <ul>
          {classrooms.map((classroom) => (
            <li key={classroom.id}>
              <div className="item-main">
                <h2>{classroom.name} · {classroom.period}</h2>
                <p>{classroom.competition.name}, {classroom.students_count} siswa aktif</p>
              </div>
              {!classroom.is_active && <span className="badge warn">Nonaktif</span>}
              <div className="row-actions">
                <Link className="btn primary" href={`/classrooms/${classroom.id}/submissions`}>Periksa kiriman</Link>
                <Link className="btn secondary" href={`/classrooms/${classroom.id}/materials`}>Materi</Link>
                <Link className="btn secondary" href={`/classrooms/${classroom.id}/grades`}>Rekap</Link>
                <Link className="btn secondary" href={`/classrooms/${classroom.id}`}>Siswa</Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Page>
  );
}
