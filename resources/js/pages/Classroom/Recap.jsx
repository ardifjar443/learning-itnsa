import { Link } from '@inertiajs/react';
import { Page, Pager } from '../../components/Page';

export default function Recap({ classroom, exercises, students }) {
  return (
    <Page title="Rekap Nilai" eyebrow={`${classroom.name} · ${classroom.period}`}
      lead={`Siswa aktif dan hasil ${exercises} latihan kelas ini.`} back={['/dashboard', 'Kembali ke beranda']}>
      <div className="card">
        {students.data.length === 0 && <p className="muted">Belum ada siswa aktif.</p>}
        <ul className="list-rows">
          {students.data.map((student) => (
            <li key={student.id}>
              <div>
                <h3>{student.name}</h3>
                <p className="muted small">
                  {student.submitted_count} dari {exercises} dikirim · {student.graded_count} dinilai · Rata-rata{' '}
                  {student.average_score === null ? '-' : Math.round(student.average_score * 10) / 10}
                </p>
              </div>
              <Link className="btn secondary" href={`/classrooms/${classroom.id}/submissions?student=${student.id}`}>
                Lihat kiriman
              </Link>
            </li>
          ))}
        </ul>
        <Pager page={students} />
      </div>
    </Page>
  );
}
