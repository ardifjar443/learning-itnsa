import { Link, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { DeleteButton, DeleteError } from '../../components/DeleteButton';
import { FieldError, Page } from '../../components/Page';

const emptyForm = { competition_id: '', title: '', short_title: '', difficulty: 'Pemula', summary: '' };

export default function Modules({ modules, competitions }) {
  const isAdmin = usePage().props.auth.user.isAdmin;
  const [editing, setEditing] = useState(null);
  const form = useForm(emptyForm);
  const { data, setData, errors, processing } = form;

  function edit(module) {
    setEditing(module);
    form.clearErrors();
    setData(module
      ? {
        competition_id: module.competition_id,
        title: module.title,
        short_title: module.short_title,
        difficulty: module.difficulty,
        summary: module.summary ?? '',
      }
      : emptyForm);
  }

  function submit(event) {
    event.preventDefault();
    const options = { preserveScroll: true, onSuccess: () => edit(null) };

    if (editing) {
      form.put(`/admin/modules/${editing.id}`, options);
    } else {
      form.post('/admin/modules', options);
    }
  }

  const bind = (name) => ({ value: data[name], onChange: (event) => setData(name, event.target.value) });

  return (
    <Page title="Materi" eyebrow={isAdmin ? 'Admin' : 'Instruktur'}
      lead={isAdmin ? 'Modul tiap bidang beserta materi dan latihannya.' : 'Modul dari kelas yang Anda ajar.'}
      back={isAdmin ? ['/admin', 'Kembali ke admin'] : ['/dashboard', 'Kembali ke beranda']}>
      <DeleteError />
      <div className="card">
        {modules.length === 0 && <p className="muted">Belum ada modul.</p>}
        <ul className="list-rows">
          {modules.map((module) => (
            <li key={module.id}>
              <div>
                <h3>{module.title}</h3>
                <p className="muted small">{module.competition.name} · {module.learning_items_count} materi dan latihan</p>
              </div>
              <div className="row-actions">
                {isAdmin && <button type="button" className="btn secondary" onClick={() => edit(module)}>Ubah</button>}
                <Link className="btn secondary" href={`/admin/modules/${module.id}`}>Buka</Link>
                {isAdmin && <DeleteButton url={`/admin/modules/${module.id}`} name={module.title} />}
              </div>
            </li>
          ))}
        </ul>
      </div>

      {isAdmin && <form onSubmit={submit} className="card form-stack">
        <h2>{editing ? `Ubah ${editing.title}` : 'Tambah modul'}</h2>
        {!editing && (
          <label className="field">
            Bidang
            <select required {...bind('competition_id')}>
              <option value="">Pilih bidang</option>
              {competitions.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
            </select>
            <FieldError message={errors.competition_id} />
          </label>
        )}
        <label className="field">
          Nama modul
          <input required maxLength={255} {...bind('title')} />
          <FieldError message={errors.title} />
        </label>
        <label className="field">
          Nama pendek (opsional)
          <input maxLength={255} {...bind('short_title')} />
          <FieldError message={errors.short_title} />
        </label>
        <label className="field">
          Kesulitan
          <input required maxLength={50} {...bind('difficulty')} />
          <FieldError message={errors.difficulty} />
        </label>
        <label className="field">
          Ringkasan (opsional)
          <textarea rows={2} maxLength={2000} {...bind('summary')} />
          <FieldError message={errors.summary} />
        </label>
        <div className="row-actions">
          <button type="submit" className="btn primary" disabled={processing}>Simpan</button>
          {editing && <button type="button" className="btn secondary" onClick={() => edit(null)}>Batal</button>}
        </div>
      </form>}
    </Page>
  );
}
