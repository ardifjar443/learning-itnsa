import { Link } from '@inertiajs/react';
import { ClassTabs } from '../../components/ClassTabs';
import { Page, Pager } from '../../components/Page';
import { formatDate, useClassCrumbs } from '../../lib/classroom';

export default function Recap({ classroom, exercises, lessons, students }) {
  const crumbs = useClassCrumbs(classroom, true);

  return (
    <Page title="Rekap Siswa" eyebrow={`${classroom.name} · ${classroom.period}`}
      lead={`Aktivitas dan nilai siswa aktif: ${lessons} materi dan ${exercises} latihan.`} crumbs={crumbs}>
      <ClassTabs classroom={classroom} active="grades" canManage />
      <div className="card">
        {students.data.length === 0 && <p className="muted">Belum ada siswa aktif.</p>}
        <ul className="list-rows">
          {students.data.map((student) => (
            <li key={student.id}>
              <div>
                <h3>{student.name}</h3>
                <p className="muted small">
                  {student.read_count} dari {lessons} materi selesai · {student.submitted_count} dari {exercises} dikirim · {student.graded_count} dinilai · Rata-rata{' '}
                  {student.average_score === null ? '-' : Math.round(student.average_score * 10) / 10}
                </p>
                <p className="muted small">
                  {student.last_activity ? `Aktivitas terakhir ${formatDate(student.last_activity)}` : 'Belum ada aktivitas'}
                </p>
              </div>
              <div className="row-actions">
                <Link className="btn primary" href={`/classrooms/${classroom.id}/students/${student.id}/activity`}>
                  Aktivitas
                </Link>
                <Link className="btn secondary" href={`/classrooms/${classroom.id}/submissions?student=${student.id}`}>
                  Kiriman
                </Link>
              </div>
            </li>
          ))}
        </ul>
        <Pager page={students} />
      </div>
    </Page>
  );
}
