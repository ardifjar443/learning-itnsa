import { Link, router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { Page, Pager } from '../../components/Page';

const emptyForm = { competition_id: '', name: '', period: '', instructor_ids: [] };

export default function Classrooms({ classrooms, competitions, instructors }) {
  const [editing, setEditing] = useState(null);
  const form = useForm(emptyForm);
  const { data, setData, errors, processing } = form;
  const instructorError = Object.entries(errors).find(([key]) => key.startsWith('instructor_ids'))?.[1];

  // Hanya akun yang masih berperan instruktur yang boleh dikirim ulang.
  const assignedIds = (classroom) => classroom.instructors
    .map((user) => user.id)
    .filter((id) => instructors.some((option) => option.id === id));

  const payload = (classroom) => ({
    name: classroom.name,
    period: classroom.period,
    is_active: classroom.is_active,
    instructor_ids: assignedIds(classroom),
  });

  function edit(classroom) {
    setEditing(classroom);
    form.clearErrors();
    setData(classroom ? payload(classroom) : emptyForm);
  }

  function submit(event) {
    event.preventDefault();
    const options = { preserveScroll: true, onSuccess: () => edit(null) };

    if (editing) {
      form.put(`/admin/classrooms/${editing.id}`, options);
    } else {
      form.post('/admin/classrooms', options);
    }
  }

  function toggleInstructor(id, checked) {
    setData('instructor_ids', checked ? [...data.instructor_ids, id] : data.instructor_ids.filter((item) => item !== id));
  }

  const error = (message) => message && <span role="alert" className="form-error">{message}</span>;

  const field = (name, label, props) => (
    <label className="field">
      {label}
      <input {...props} value={data[name]} onChange={(event) => setData(name, event.target.value)} />
      {error(errors[name])}
    </label>
  );

  return (
    <Page title="Kelas" eyebrow="Admin" lead="Kelas per kompetisi dan periode." back={['/admin', 'Kembali ke admin']}>
      <div className="card">
        <ul className="list-rows">
          {classrooms.data.map((classroom) => (
            <li key={classroom.id}>
              <div>
                <h3>{classroom.name} · {classroom.period}</h3>
                <p className="muted small">
                  {classroom.competition.name} · {classroom.is_active ? 'Aktif' : 'Nonaktif'} · Instruktur:{' '}
                  {classroom.instructors.map((user) => user.name).join(', ') || 'belum ada'}
                </p>
              </div>
              <div className="row-actions">
                <Link className="btn secondary" href={`/classrooms/${classroom.id}`}>Siswa</Link>
                <button type="button" className="btn secondary" onClick={() => edit(classroom)}>Ubah</button>
                <button type="button" className="btn secondary"
                  onClick={() => router.put(`/admin/classrooms/${classroom.id}`,
                    { ...payload(classroom), is_active: !classroom.is_active }, { preserveScroll: true })}>
                  {classroom.is_active ? 'Nonaktifkan' : 'Aktifkan'}
                </button>
              </div>
            </li>
          ))}
        </ul>
        {classrooms.data.length === 0 && <p className="muted">Belum ada kelas.</p>}

        <Pager page={classrooms} />
      </div>

      <form onSubmit={submit} className="card form-stack">
        <h2>{editing ? `Ubah ${editing.name}` : 'Tambah kelas'}</h2>
        {!editing && (
          <label className="field">
            Kompetisi
            <select required value={data.competition_id}
              onChange={(event) => setData('competition_id', event.target.value)}>
              <option value="">Pilih kompetisi</option>
              {competitions.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
            </select>
            {error(errors.competition_id)}
          </label>
        )}
        {field('name', 'Nama kelas', { required: true, maxLength: 255 })}
        {field('period', 'Periode (mis. 2027 atau 2026/2027)', { required: true, maxLength: 20 })}

        <fieldset className="checks">
          <legend>Instruktur</legend>
          {instructors.map((user) => (
            <label key={user.id} >
              <input type="checkbox" checked={data.instructor_ids.includes(user.id)}
                onChange={(event) => toggleInstructor(user.id, event.target.checked)} />
              {user.name} ({user.email})
            </label>
          ))}
          {instructors.length === 0 && <p className="muted small">Belum ada akun instruktur. Buat di halaman Akun.</p>}
          {error(instructorError)}
        </fieldset>

        <div className="row-actions">
          <button type="submit" disabled={processing} className="btn primary">Simpan</button>
          {editing && <button type="button" className="btn secondary" onClick={() => edit(null)}>Batal</button>}
        </div>
      </form>
    </Page>
  );
}
