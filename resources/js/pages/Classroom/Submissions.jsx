import { Link } from '@inertiajs/react';
import { ClassTabs } from '../../components/ClassTabs';
import { Page, Pager } from '../../components/Page';
import { useClassCrumbs } from '../../lib/classroom';

export default function Submissions({ classroom, submissions }) {
  const crumbs = useClassCrumbs(classroom, true);

  return (
    <Page title="Kiriman Siswa" eyebrow={`${classroom.name} · ${classroom.period}`}
      lead="Jawaban latihan; yang belum dinilai di atas." crumbs={crumbs}>
      <ClassTabs classroom={classroom} active="submissions" canManage />
      <div className="card">
        {submissions.data.length === 0 && <p className="muted">Belum ada kiriman.</p>}
        <ul className="list-rows">
          {submissions.data.map((submission) => (
            <li key={submission.id}>
              <div>
                <h3>{submission.student.name}</h3>
                <p className="muted small">
                  {submission.item.title} · {new Date(submission.submitted_at).toLocaleString('id-ID')} ·{' '}
                  {submission.graded_at ? `Nilai ${submission.score}` : 'Belum dinilai'}
                </p>
              </div>
              <Link className="btn secondary" href={`/classrooms/${classroom.id}/submissions/${submission.id}`}>
                {submission.graded_at ? 'Lihat' : 'Nilai'}
              </Link>
            </li>
          ))}
        </ul>
        <Pager page={submissions} />
      </div>
    </Page>
  );
}
