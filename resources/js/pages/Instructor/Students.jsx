import { router, useForm } from '@inertiajs/react';
import { ClassTabs } from '../../components/ClassTabs';
import { FieldError, Page, Pager } from '../../components/Page';
import { useClassCrumbs } from '../../lib/classroom';

export default function Students({ classroom, students }) {
  const crumbs = useClassCrumbs(classroom, true);
  const { data, setData, post, processing, errors, reset } = useForm({ email: '' });

  function submit(event) {
    event.preventDefault();
    post(`/classrooms/${classroom.id}/students`, { preserveScroll: true, onSuccess: () => reset() });
  }

  function setStatus(student, status) {
    router.patch(`/classrooms/${classroom.id}/students/${student.id}`, { status }, { preserveScroll: true });
  }

  return (
    <Page title={`${classroom.name} · ${classroom.period}`} eyebrow={classroom.competition} crumbs={crumbs}>
      <ClassTabs classroom={classroom} active="students" canManage />

      <form className="card form-stack" onSubmit={submit}>
        <h2>Tambah siswa</h2>
        <label className="field">
          Email akun siswa
          <input type="email" required value={data.email} onChange={(event) => setData('email', event.target.value)} />
          <FieldError message={errors.email} />
        </label>
        <div><button type="submit" className="btn primary" disabled={processing}>Tambahkan</button></div>
      </form>

      <div className="card">
        <h2>Siswa</h2>
        {students.data.length === 0 && <p className="muted">Belum ada siswa.</p>}
        <ul className="list-rows">
          {students.data.map((student) => (
            <li key={student.id}>
              <div>
                <h3>{student.name}</h3>
                <p className="muted small">{student.email} · {student.status === 'active' ? 'Aktif' : 'Nonaktif'}</p>
              </div>
              <button type="button" className="btn secondary"
                onClick={() => setStatus(student, student.status === 'active' ? 'inactive' : 'active')}>
                {student.status === 'active' ? 'Keluarkan' : 'Aktifkan lagi'}
              </button>
            </li>
          ))}
        </ul>
        <Pager page={students} />
      </div>
    </Page>
  );
}
