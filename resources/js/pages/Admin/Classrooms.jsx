import { Link, router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { DeleteButton, DeleteError } from '../../components/DeleteButton';
import { Page, Pager } from '../../components/Page';

const emptyForm = { competition_id: '', name: '', period: '', instructor_ids: [], module_ids: [] };

export default function Classrooms({ classrooms, competitions, instructors, modules }) {
  const [editing, setEditing] = useState(null);
  const form = useForm(emptyForm);
  const { data, setData, errors, processing } = form;
  const listError = (name) => Object.entries(errors).find(([key]) => key.startsWith(name))?.[1];
  const competitionId = Number(editing ? editing.competition_id : data.competition_id);
  const moduleOptions = modules.filter((module) => module.competition_id === competitionId);

  // Hanya akun yang masih berperan instruktur yang boleh dikirim ulang.
  const assignedIds = (classroom) => classroom.instructors
    .map((user) => user.id)
    .filter((id) => instructors.some((option) => option.id === id));

  const payload = (classroom) => ({
    name: classroom.name,
    period: classroom.period,
    is_active: classroom.is_active,
    instructor_ids: assignedIds(classroom),
    module_ids: classroom.modules.map((module) => module.id),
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

  function toggle(name, id, checked) {
    setData(name, checked ? [...data[name], id] : data[name].filter((item) => item !== id));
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
    <Page title="Kelas" eyebrow="Admin" lead="Kelas per bidang dan periode." back={['/admin', 'Kembali ke admin']}>
      <DeleteError />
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
                <p className="muted small">
                  Modul: {classroom.modules.map((module) => module.title).join(', ') || 'belum dipilih'}
                </p>
                {!classroom.competition.is_active && (
                  <p className="notice">
                    Bidang ini nonaktif, siswa belum bisa membuka kelasnya.{' '}
                    <Link className="text-link" href="/admin/competitions">Aktifkan di menu Bidang</Link>
                  </p>
                )}
              </div>
              <div className="row-actions">
                <Link className="btn secondary" href={`/classrooms/${classroom.id}`}>Siswa</Link>
                <Link className="btn secondary" href={`/classrooms/${classroom.id}/submissions`}>Kiriman</Link>
                <Link className="btn secondary" href={`/classrooms/${classroom.id}/grades`}>Rekap</Link>
                <button type="button" className="btn secondary" onClick={() => edit(classroom)}>Ubah</button>
                <button type="button" className="btn secondary"
                  onClick={() => router.put(`/admin/classrooms/${classroom.id}`,
                    { ...payload(classroom), is_active: !classroom.is_active }, { preserveScroll: true })}>
                  {classroom.is_active ? 'Nonaktifkan' : 'Aktifkan'}
                </button>
                <DeleteButton url={`/admin/classrooms/${classroom.id}`} name={classroom.name} />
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
            Bidang
            <select required value={data.competition_id}
              onChange={(event) => setData((values) => ({ ...values, competition_id: event.target.value, module_ids: [] }))}>
              <option value="">Pilih bidang</option>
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
                onChange={(event) => toggle('instructor_ids', user.id, event.target.checked)} />
              {user.name} ({user.email})
            </label>
          ))}
          {instructors.length === 0 && <p className="muted small">Belum ada akun instruktur. Buat di halaman Akun.</p>}
          {error(listError('instructor_ids'))}
        </fieldset>

        <fieldset className="checks">
          <legend>Modul yang dipelajari</legend>
          {moduleOptions.map((module) => (
            <label key={module.id}>
              <input type="checkbox" checked={data.module_ids.includes(module.id)}
                onChange={(event) => toggle('module_ids', module.id, event.target.checked)} />
              {module.title}
            </label>
          ))}
          {moduleOptions.length === 0 && (
            <p className="muted small">{competitionId ? 'Bidang ini belum punya modul.' : 'Pilih bidang dulu.'}</p>
          )}
          {error(listError('module_ids'))}
        </fieldset>

        <div className="row-actions">
          <button type="submit" disabled={processing} className="btn primary">Simpan</button>
          {editing && <button type="button" className="btn secondary" onClick={() => edit(null)}>Batal</button>}
        </div>
      </form>
    </Page>
  );
}
