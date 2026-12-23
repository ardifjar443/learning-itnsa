import { router, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { ClassTabs } from '../../components/ClassTabs';
import { Dialog, DialogActions } from '../../components/Dialog';
import { AddButton, Empty, Field, Page, Pager } from '../../components/Page';
import { useClassCrumbs } from '../../lib/classroom';

// Satu siswa lewat email.
function AddOne({ classroom, close }) {
  const { data, setData, post, processing, errors } = useForm({ email: '' });

  function submit(event) {
    event.preventDefault();
    post(`/classrooms/${classroom.id}/students`, { preserveScroll: true, onSuccess: close });
  }

  return (
    <form className="form-stack" onSubmit={submit}>
      <Field label="Email akun siswa" hint="Akunnya harus sudah ada." error={errors.email}>
        <input type="email" required value={data.email} onChange={(event) => setData('email', event.target.value)} />
      </Field>
      <DialogActions processing={processing} onCancel={close} label="Tambahkan" />
    </form>
  );
}

// Tempel banyak siswa sekaligus. Akun baru hanya bisa dibuat admin.
function AddMany({ classroom, close }) {
  const isAdmin = usePage().props.auth.user.isAdmin;
  const { data, setData, post, processing, errors } = useForm({ list: '', password: '' });

  function submit(event) {
    event.preventDefault();
    post(`/classrooms/${classroom.id}/students/import`, { preserveScroll: true, onSuccess: close });
  }

  return (
    <form className="form-stack" onSubmit={submit}>
      <Field label="Daftar siswa" error={errors.list}
        hint={isAdmin ? 'Satu per baris: Nama, email. Bisa ditempel dari spreadsheet.' : 'Satu email akun siswa per baris.'}>
        <textarea rows={10} required value={data.list} onChange={(event) => setData('list', event.target.value)}
          placeholder={isAdmin ? 'Ani Putri, ani@sekolah.sch.id' : 'ani@sekolah.sch.id'} />
      </Field>
      {isAdmin && (
        <Field label="Password awal untuk akun baru" hint="Dipakai semua akun baru. Siswa wajib menggantinya saat login pertama." error={errors.password}>
          <input type="password" autoComplete="new-password" value={data.password}
            onChange={(event) => setData('password', event.target.value)} />
        </Field>
      )}
      <DialogActions processing={processing} onCancel={close} label="Impor" />
    </form>
  );
}

export default function Students({ classroom, students }) {
  const crumbs = useClassCrumbs(classroom, true);
  const [mode, setMode] = useState(null);
  const close = () => setMode(null);

  function setStatus(student, status) {
    router.patch(`/classrooms/${classroom.id}/students/${student.id}`, { status }, { preserveScroll: true });
  }

  return (
    <Page title="Siswa" lead={`${classroom.name} · ${classroom.period}, ${classroom.competition}`} crumbs={crumbs}
      actions={<AddButton onClick={() => setMode('one')}>Tambah siswa</AddButton>}>
      <ClassTabs classroom={classroom} active="students" canManage />

      <div className="list-panel">
        {students.data.length === 0 && <Empty title="Belum ada siswa">Tambahkan satu per satu atau tempel daftarnya.</Empty>}
        <ul>
          {students.data.map((student) => (
            <li key={student.id}>
              <span className="avatar" aria-hidden="true">{student.name.charAt(0).toUpperCase()}</span>
              <div className="item-main">
                <h3>{student.name}</h3>
                <p>{student.email}</p>
              </div>
              <span className={`badge ${student.status === 'active' ? 'good' : ''}`}>
                {student.status === 'active' ? 'Aktif' : 'Dikeluarkan'}
              </span>
              <button type="button" className="btn secondary"
                onClick={() => setStatus(student, student.status === 'active' ? 'inactive' : 'active')}>
                {student.status === 'active' ? 'Keluarkan' : 'Aktifkan lagi'}
              </button>
            </li>
          ))}
        </ul>
        <Pager page={students} />
      </div>

      <Dialog open={mode !== null} title="Tambah siswa" onClose={close}>
        <div className="px-5 pt-4">
          <div className="segmented" role="group" aria-label="Cara menambah">
            {[['one', 'Satu siswa'], ['many', 'Banyak sekaligus']].map(([value, label]) => (
              <button key={value} type="button" className={mode === value ? 'active' : undefined}
                aria-pressed={mode === value} onClick={() => setMode(value)}>
                {label}
              </button>
            ))}
          </div>
        </div>
        {mode === 'many' ? <AddMany classroom={classroom} close={close} /> : <AddOne classroom={classroom} close={close} />}
      </Dialog>
    </Page>
  );
}
