import { router, useForm, usePage } from '@inertiajs/react';
import { ClassTabs } from '../../components/ClassTabs';
import { FieldError, Page, Pager } from '../../components/Page';
import { useClassCrumbs } from '../../lib/classroom';

// Tempel banyak siswa sekaligus. Akun baru hanya bisa dibuat admin.
function ImportForm({ classroom }) {
  const isAdmin = usePage().props.auth.user.isAdmin;
  const { data, setData, post, processing, errors, reset, recentlySuccessful } = useForm({ list: '', password: '' });

  function submit(event) {
    event.preventDefault();
    post(`/classrooms/${classroom.id}/students/import`, { preserveScroll: true, onSuccess: () => reset() });
  }

  return (
    <details className="card">
      <summary><strong>Impor banyak siswa</strong></summary>
      <form className="form-stack import-form" onSubmit={submit}>
        <p className="muted small">
          Satu siswa per baris: {isAdmin ? 'Nama, email. Bisa ditempel dari spreadsheet.' : 'email akun siswa yang sudah ada.'}
        </p>
        <label className="field">
          Daftar siswa
          <textarea rows={8} required value={data.list} onChange={(event) => setData('list', event.target.value)}
            placeholder={isAdmin ? 'Ani Putri, ani@sekolah.sch.id' : 'ani@sekolah.sch.id'} />
          <FieldError message={errors.list} />
        </label>
        {isAdmin && (
          <label className="field">
            Password awal untuk akun baru
            <input type="password" autoComplete="new-password" value={data.password}
              onChange={(event) => setData('password', event.target.value)} />
            <FieldError message={errors.password} />
          </label>
        )}
        <div className="row-actions">
          <button type="submit" className="btn primary" disabled={processing}>Impor</button>
          <span className="muted small" role="status">{recentlySuccessful ? 'Impor selesai.' : ''}</span>
        </div>
      </form>
    </details>
  );
}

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

      <ImportForm classroom={classroom} />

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
