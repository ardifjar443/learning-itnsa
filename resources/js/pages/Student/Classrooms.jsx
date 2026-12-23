import { Link } from '@inertiajs/react';
import { ArrowRight, BookOpen, FlaskConical, Map, UserRound } from 'lucide-react';
import { Empty, Page } from '../../components/Page';
import { Meter } from '../../components/Widgets';

function Progress({ label, done, total }) {
  const percent = total ? Math.round((done / total) * 100) : 0;

  return (
    <div>
      <p><span>{label}</span> <strong>{done} dari {total}</strong></p>
      <Meter percent={percent} label={`${label}: ${percent}%`} />
    </div>
  );
}

function Next({ icon: Icon, label, item, empty, base }) {
  if (!item) {
    return <p className="course-next done"><Icon size={18} aria-hidden="true" /> <span>{empty}</span></p>;
  }

  return (
    <Link className="course-next" href={`${base}/materials/${item.id}`}>
      <Icon size={18} aria-hidden="true" />
      <span><small>{label}</small>{item.title}</span>
      <ArrowRight size={16} aria-hidden="true" />
    </Link>
  );
}

function Course({ classroom }) {
  const base = `/classrooms/${classroom.id}`;
  const lesson = classroom.next_lessons[0];

  return (
    <li className="course">
      <header>
        <div>
          <p>{classroom.competition}</p>
          <h2>{classroom.name} · {classroom.period}</h2>
          <p className="course-teacher">
            <UserRound size={14} aria-hidden="true" /> {classroom.instructors.join(', ') || 'Belum ada instruktur'}
          </p>
        </div>
        {classroom.average !== null && (
          <p className="course-score"><strong>{classroom.average}</strong> rata-rata nilai</p>
        )}
      </header>
      <div className="course-body">
        <div className="course-progress">
          <Progress label="Materi dibaca" done={classroom.read} total={classroom.lessons} />
          <Progress label="Latihan dikirim" done={classroom.submitted} total={classroom.exercises} />
        </div>
        <div className="course-list">
          <Next icon={BookOpen} label="Bacaan berikutnya" item={lesson} base={base}
            empty={classroom.lessons ? 'Semua materi sudah dibaca' : 'Belum ada materi'} />
          <Next icon={FlaskConical} label="Latihan berikutnya" item={classroom.next[0]} base={base}
            empty={classroom.exercises ? 'Semua latihan sudah dikirim' : 'Belum ada latihan'} />
        </div>
      </div>
      <footer>
        <Link className="btn primary" href={`${base}/materials`}><BookOpen size={16} aria-hidden="true" /> Buka materi</Link>
        <Link className="btn secondary" href={`${base}/roadmap`}><Map size={16} aria-hidden="true" /> Roadmap</Link>
      </footer>
    </li>
  );
}

export default function Classrooms({ classrooms }) {
  return (
    <Page title="Kelas diikuti" lead="Lanjutkan belajar dari tempat terakhir Anda." wide>
      {classrooms.length === 0 ? (
        <div className="list-panel"><Empty title="Belum ada kelas">Hubungi admin atau instruktur Anda.</Empty></div>
      ) : (
        <ul className="courses">
          {classrooms.map((classroom) => <Course key={classroom.id} classroom={classroom} />)}
        </ul>
      )}
    </Page>
  );
}
