import { Link, router, useForm } from '@inertiajs/react';
import { Pencil, Users } from 'lucide-react';
import { useState } from 'react';
import { DeleteButton } from '../../components/DeleteButton';
import { Dialog, DialogActions } from '../../components/Dialog';
import { AddButton, Empty, Field, FieldError, Page, Pager } from '../../components/Page';

const emptyForm = { competition_id: '', name: '', period: '', instructor_ids: [], module_ids: [] };

export default function Classrooms({ classrooms, competitions, instructors, modules }) {
  const [editing, setEditing] = useState(null);
  const [open, setOpen] = useState(false);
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

  function show(classroom) {
    setEditing(classroom);
    form.clearErrors();
    setData(classroom ? payload(classroom) : emptyForm);
    setOpen(true);
  }

  function submit(event) {
    event.preventDefault();
    const options = { preserveScroll: true, onSuccess: () => setOpen(false) };

    if (editing) {
      form.put(`/admin/classrooms/${editing.id}`, options);
    } else {
      form.post('/admin/classrooms', options);
    }
  }

  function toggle(name, id, checked) {
    setData(name, checked ? [...data[name], id] : data[name].filter((item) => item !== id));
  }

  const input = (name, label, props) => (
    <Field label={label} error={errors[name]}>
      <input {...props} value={data[name]} onChange={(event) => setData(name, event.target.value)} />
    </Field>
  );

  return (
    <Page title="Kelas" lead="Kelas menghubungkan siswa, instruktur, dan modul yang dipelajari."
      actions={<AddButton onClick={() => show(null)}>Tambah kelas</AddButton>}>
      <div className="list-panel">
        {classrooms.data.length === 0 && (
          <Empty title="Belum ada kelas">Siapkan bidang, modul, dan akun instruktur, lalu buat kelas.</Empty>
        )}
        <ul>
          {classrooms.data.map((classroom) => (
            <li key={classroom.id}>
              <div className="item-main">
                <h3>{classroom.name} · {classroom.period}</h3>
                <p>{classroom.competition.name}. Instruktur: {classroom.instructors.map((user) => user.name).join(', ') || 'belum ada'}</p>
                <p>Modul: {classroom.modules.map((module) => module.title).join(', ') || 'belum dipilih'}</p>
                {!classroom.competition.is_active && (
                  <p>
                    <span className="badge warn">Bidang nonaktif, siswa belum bisa membuka</span>{' '}
                    <Link className="text-link" href="/admin/competitions">Aktifkan</Link>
                  </p>
                )}
              </div>
              <span className={`badge ${classroom.is_active ? 'good' : ''}`}>{classroom.is_active ? 'Aktif' : 'Nonaktif'}</span>
              <div className="row-actions">
                <Link className="btn primary" href={`/classrooms/${classroom.id}`}>
                  <Users size={15} aria-hidden="true" /> Kelola siswa
                </Link>
                <button type="button" className="btn secondary" onClick={() => show(classroom)}>
                  <Pencil size={15} aria-hidden="true" /> Ubah
                </button>
                <button type="button" className="btn secondary"
                  onClick={() => router.put(`/admin/classrooms/${classroom.id}`,
                    { ...payload(classroom), is_active: !classroom.is_active }, { preserveScroll: true })}>
                  {classroom.is_active ? 'Nonaktifkan' : 'Aktifkan'}
                </button>
                <DeleteButton url={`/admin/classrooms/${classroom.id}`} kind="kelas" name={classroom.name} />
              </div>
            </li>
          ))}
        </ul>
        <Pager page={classrooms} />
      </div>

      <Dialog open={open} title={editing ? 'Ubah kelas' : 'Tambah kelas'} onClose={() => setOpen(false)}>
        <form onSubmit={submit} className="form-stack">
          {!editing && (
            <Field label="Bidang" hint="Tidak bisa diubah sesudah kelas dibuat." error={errors.competition_id}>
              <select required value={data.competition_id}
                onChange={(event) => setData((values) => ({ ...values, competition_id: event.target.value, module_ids: [] }))}>
                <option value="">Pilih bidang</option>
                {competitions.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
              </select>
            </Field>
          )}
          {input('name', 'Nama kelas', { required: true, maxLength: 255 })}
          {input('period', 'Periode', { required: true, maxLength: 20, placeholder: '2027 atau 2026/2027' })}

          <fieldset className="checks stacked">
            <legend>Modul yang dipelajari</legend>
            {moduleOptions.map((module) => (
              <label key={module.id}>
                <input type="checkbox" checked={data.module_ids.includes(module.id)}
                  onChange={(event) => toggle('module_ids', module.id, event.target.checked)} />
                {module.title}
              </label>
            ))}
            {moduleOptions.length === 0 && (
              <p className="hint">{competitionId ? 'Bidang ini belum punya modul.' : 'Pilih bidang dulu.'}</p>
            )}
            <FieldError message={listError('module_ids')} />
          </fieldset>

          <fieldset className="checks stacked">
            <legend>Instruktur</legend>
            {instructors.map((user) => (
              <label key={user.id}>
                <input type="checkbox" checked={data.instructor_ids.includes(user.id)}
                  onChange={(event) => toggle('instructor_ids', user.id, event.target.checked)} />
                {user.name}
              </label>
            ))}
            {instructors.length === 0 && (
              <p className="hint">Belum ada instruktur. <Link className="text-link" href="/admin/users">Buat di menu Akun</Link></p>
            )}
            <FieldError message={listError('instructor_ids')} />
          </fieldset>
          <DialogActions processing={processing} onCancel={() => setOpen(false)} />
        </form>
      </Dialog>
    </Page>
  );
}
