import { router, useForm } from '@inertiajs/react';
import { Pencil } from 'lucide-react';
import { useState } from 'react';
import { Dialog, DialogActions } from '../../components/Dialog';
import { AddButton, Empty, Field, Page } from '../../components/Page';

const emptyForm = { slug: '', name: '', description: '' };

export default function Competitions({ competitions }) {
  const [editing, setEditing] = useState(null);
  const [open, setOpen] = useState(false);
  const form = useForm(emptyForm);
  const { data, setData, errors, processing } = form;

  function show(competition) {
    setEditing(competition);
    form.clearErrors();
    setData(competition
      ? {
        name: competition.name,
        description: competition.description ?? '',
        roadmap: competition.roadmap ?? '',
        is_active: competition.is_active,
      }
      : emptyForm);
    setOpen(true);
  }

  function submit(event) {
    event.preventDefault();
    const options = { preserveScroll: true, onSuccess: () => setOpen(false) };
    // Roadmap kosong yang memang belum pernah diisi tidak dikirim.
    form.transform((values) => {
      if (values.roadmap || editing?.roadmap) return values;
      const { roadmap, ...rest } = values;
      return rest;
    });

    if (editing) {
      form.put(`/admin/competitions/${editing.id}`, options);
    } else {
      form.post('/admin/competitions', options);
    }
  }

  function toggle(competition) {
    router.put(`/admin/competitions/${competition.id}`, {
      name: competition.name,
      description: competition.description,
      is_active: !competition.is_active,
    }, { preserveScroll: true });
  }

  const control = (name) => ({ value: data[name] ?? '', onChange: (event) => setData(name, event.target.value) });

  return (
    <Page title="Bidang" lead="Bidang lomba. Siswa hanya bisa membuka kelas dari bidang yang aktif."
      actions={<AddButton onClick={() => show(null)}>Tambah bidang</AddButton>}>
      <div className="list-panel">
        {competitions.length === 0 && <Empty title="Belum ada bidang">Tambahkan bidang pertama, misalnya ITNSA.</Empty>}
        <ul>
          {competitions.map((competition) => (
            <li key={competition.id}>
              <div className="item-main">
                <h2>{competition.name}</h2>
                <p>{competition.description || competition.slug}</p>
              </div>
              <span className={`badge ${competition.is_active ? 'good' : 'warn'}`}>
                {competition.is_active ? 'Aktif' : 'Nonaktif'}
              </span>
              <div className="row-actions">
                <button type="button" className="btn secondary" onClick={() => toggle(competition)}>
                  {competition.is_active ? 'Nonaktifkan' : 'Aktifkan'}
                </button>
                <button type="button" className="btn secondary" onClick={() => show(competition)}>
                  <Pencil size={15} aria-hidden="true" /> Ubah
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <Dialog open={open} title={editing ? 'Ubah bidang' : 'Tambah bidang'} hint={editing?.slug} onClose={() => setOpen(false)}>
        <form onSubmit={submit} className="form-stack">
          <Field label="Nama" error={errors.name}>
            <input {...control('name')} required maxLength={255} />
          </Field>
          {!editing && (
            <Field label="Kode singkat" hint="Huruf kecil, angka, dan tanda -. Tidak bisa diubah nanti." error={errors.slug}>
              <input {...control('slug')} required maxLength={50} placeholder="it-cabling" />
            </Field>
          )}
          <Field label="Deskripsi (opsional)" error={errors.description}>
            <textarea {...control('description')} rows={3} maxLength={2000} />
          </Field>
          {editing && (
            <Field label="Roadmap (Markdown)" error={errors.roadmap}>
              <textarea {...control('roadmap')} rows={14} spellCheck={false} className="font-mono text-xs"
                placeholder={'## 2027-01 | Judul bulan\n### Tingkat\nKabupaten\n### Level\nPemula\n### Nama modul\n- Topik\n### Praktik\n- Tugas'} />
            </Field>
          )}
          <DialogActions processing={processing} onCancel={() => setOpen(false)} />
        </form>
      </Dialog>
    </Page>
  );
}
