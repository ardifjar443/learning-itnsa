import { Link } from '@inertiajs/react';
import { CheckCircle2, Send } from 'lucide-react';
import { ClassTabs } from '../../components/ClassTabs';
import { Page } from '../../components/Page';
import { formatDate, useClassCrumbs } from '../../lib/classroom';

function Event({ classroom, event }) {
  const Icon = event.submission ? Send : CheckCircle2;
  const content = (
    <>
      <Icon size={16} aria-hidden="true" />
      <span>
        <strong>{event.title}</strong>
        <small>{event.submission ? 'Mengirim latihan' : 'Menyelesaikan materi'} · {formatDate(event.at)}</small>
      </span>
      {event.submission && <b className="score">{event.score ?? 'Belum dinilai'}</b>}
    </>
  );

  return event.submission
    ? <Link href={`/classrooms/${classroom.id}/submissions/${event.submission}`}>{content}</Link>
    : <div>{content}</div>;
}

export default function Activity({ classroom, student, modules, events }) {
  const crumbs = useClassCrumbs(classroom, true);

  return (
    <Page title={student.name} eyebrow={`${classroom.name} · ${classroom.period}`} lead="Aktivitas belajar di kelas ini."
      crumbs={[...crumbs, [`/classrooms/${classroom.id}/grades`, 'Rekap']]}>
      <ClassTabs classroom={classroom} active="grades" canManage />

      <div className="card">
        <h3>Materi selesai per modul</h3>
        <ul className="list-rows">
          {modules.map((module) => (
            <li key={module.title}>
              <span>{module.title}</span>
              <strong>{module.read} / {module.lessons}</strong>
            </li>
          ))}
        </ul>
      </div>

      <div className="card">
        <h3>Aktivitas terbaru</h3>
        {events.length === 0 && <p className="muted small">Belum ada aktivitas.</p>}
        <ul className="feed activity">
          {events.map((event) => (
            <li key={`${event.submission ?? 'm'}-${event.title}`}><Event classroom={classroom} event={event} /></li>
          ))}
        </ul>
      </div>
    </Page>
  );
}
