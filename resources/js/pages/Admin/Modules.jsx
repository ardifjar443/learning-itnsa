import { Link, useForm, usePage } from '@inertiajs/react';
import { Pencil } from 'lucide-react';
import { useState } from 'react';
import { DeleteButton } from '../../components/DeleteButton';
import { Dialog, DialogActions } from '../../components/Dialog';
import { AddButton, Empty, Field, Page } from '../../components/Page';

const emptyForm = { competition_id: '', title: '', short_title: '', difficulty: 'Pemula', summary: '' };

export default function Modules({ modules, competitions }) {
  const isAdmin = usePage().props.auth.user.isAdmin;
  const [editing, setEditing] = useState(null);
  const [open, setOpen] = useState(false);
  const form = useForm(emptyForm);
  const { data, setData, errors, processing } = form;

  function show(module) {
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
    setOpen(true);
  }

  function submit(event) {
    event.preventDefault();
    const options = { preserveScroll: true, onSuccess: () => setOpen(false) };

    if (editing) {
      form.put(`/admin/modules/${editing.id}`, options);
    } else {
      form.post('/admin/modules', options);
    }
  }

  const bind = (name) => ({ value: data[name], onChange: (event) => setData(name, event.target.value) });

  return (
    <Page title="Materi" lead={isAdmin ? 'Buka sebuah modul untuk menambah materi dan latihan.' : 'Modul dari kelas yang Anda ajar.'}
      actions={isAdmin && <AddButton onClick={() => show(null)}>Tambah modul</AddButton>}>
      <div className="list-panel">
        {modules.length === 0 && (
          <Empty title="Belum ada modul">{isAdmin ? 'Modul adalah wadah materi dan latihan.' : 'Minta admin menugaskan Anda ke kelas.'}</Empty>
        )}
        <ul>
          {modules.map((module) => (
            <li key={module.id}>
              <div className="item-main">
                <h2><Link href={`/admin/modules/${module.id}`}>{module.title}</Link></h2>
                <p>{module.competition.name}, {module.learning_items_count} materi dan latihan</p>
              </div>
              <div className="row-actions">
                <Link className="btn primary" href={`/admin/modules/${module.id}`}>Buka isi</Link>
                {isAdmin && (
                  <>
                    <button type="button" className="btn secondary" onClick={() => show(module)}>
                      <Pencil size={15} aria-hidden="true" /> Ubah
                    </button>
                    <DeleteButton url={`/admin/modules/${module.id}`} kind="modul" name={module.title}
                      note="Modul harus kosong dan tidak dipakai kelas." />
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>

      <Dialog open={open} title={editing ? 'Ubah modul' : 'Tambah modul'} onClose={() => setOpen(false)}>
        <form onSubmit={submit} className="form-stack">
          {!editing && (
            <Field label="Bidang" error={errors.competition_id}>
              <select required {...bind('competition_id')}>
                <option value="">Pilih bidang</option>
                {competitions.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
              </select>
            </Field>
          )}
          <Field label="Nama modul" error={errors.title}>
            <input required maxLength={255} {...bind('title')} />
          </Field>
          <Field label="Nama pendek (opsional)" error={errors.short_title}>
            <input maxLength={255} {...bind('short_title')} />
          </Field>
          <Field label="Kesulitan" error={errors.difficulty}>
            <input required maxLength={50} list="kesulitan" {...bind('difficulty')} />
          </Field>
          <datalist id="kesulitan"><option value="Pemula" /><option value="Menengah" /><option value="Lanjutan" /></datalist>
          <Field label="Ringkasan (opsional)" error={errors.summary}>
            <textarea rows={3} maxLength={2000} {...bind('summary')} />
          </Field>
          <DialogActions processing={processing} onCancel={() => setOpen(false)} />
        </form>
      </Dialog>
    </Page>
  );
}
