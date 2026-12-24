import { Link } from '@inertiajs/react';
import { ClassTabs } from '../../components/ClassTabs';
import { Page, Pager } from '../../components/Page';
import { formatDate, useClassCrumbs } from '../../lib/classroom';

export default function Recap({ classroom, exercises, lessons, students }) {
  const crumbs = useClassCrumbs(classroom, true);

  return (
    <Page wide title="Rekap Siswa"
      lead={`Aktivitas dan nilai siswa aktif: ${lessons} materi dan ${exercises} latihan.`} crumbs={crumbs}>
      <ClassTabs classroom={classroom} active="grades" canManage />
      <div className="card">
        {students.data.length === 0 && <p className="muted">Belum ada siswa aktif.</p>}
        {students.data.length > 0 && (
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">Siswa</th>
                <th scope="col">Materi selesai</th>
                <th scope="col">Latihan</th>
                <th scope="col">Rata-rata</th>
                <th scope="col" className="md:text-right">Tindakan</th>
              </tr>
            </thead>
            <tbody>
              {students.data.map((student) => (
                <tr key={student.id}>
                  <th scope="row">
                    <span className="block text-[15px] font-bold">{student.name}</span>
                    <span className="block text-[13px] font-normal text-muted">
                      {student.last_activity ? `Aktivitas terakhir ${formatDate(student.last_activity)}` : 'Belum ada aktivitas'}
                    </span>
                  </th>
                  <td><span className="md:hidden">Materi selesai: </span>{student.read_count} dari {lessons}</td>
                  <td>
                    <span className="md:hidden">Latihan: </span>
                    {student.submitted_count} dari {exercises} dikirim · {student.graded_count} dinilai
                  </td>
                  <td>
                    <span className="md:hidden">Rata-rata: </span>
                    {student.average_score === null ? '-' : Math.round(student.average_score * 10) / 10}
                  </td>
                  <td>
                    <div className="row-actions md:justify-end">
                      <Link className="btn primary" href={`/classrooms/${classroom.id}/students/${student.id}/activity`}>
                        Aktivitas
                      </Link>
                      <Link className="btn secondary" href={`/classrooms/${classroom.id}/submissions?student=${student.id}`}>
                        Kiriman
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <Pager page={students} />
      </div>
    </Page>
  );
}
