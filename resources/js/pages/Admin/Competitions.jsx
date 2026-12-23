import { Link, router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { Page } from '../../components/Page';

const emptyForm = { slug: '', name: '', description: '' };

export default function Competitions({ competitions }) {
  const [editing, setEditing] = useState(null);
  const form = useForm(emptyForm);
  const { data, setData, errors, processing } = form;

  function edit(competition) {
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
  }

  function submit(event) {
    event.preventDefault();
    const options = { preserveScroll: true, onSuccess: () => edit(null) };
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

  const field = (name, label, control) => (
    <label className="field">
      {label}
      {control({ value: data[name] ?? '', onChange: (event) => setData(name, event.target.value) })}
      {errors[name] && <span role="alert" className="form-error">{errors[name]}</span>}
    </label>
  );

  return (
    <Page title="Bidang" eyebrow="Admin" lead="Bidang lomba yang dikelola LMS." back={['/admin', 'Kembali ke admin']}>
      <div className="card">
        <ul className="list-rows">
          {competitions.map((competition) => (
            <li key={competition.id}>
              <div>
                <h3>{competition.name}</h3>
                <p className="muted small">
                  {competition.slug} · {competition.is_active ? 'Aktif' : 'Nonaktif'}
                </p>
              </div>
              <div className="row-actions">
                <button type="button" className="btn secondary" onClick={() => edit(competition)}>Ubah</button>
                <button type="button" className="btn secondary" onClick={() => toggle(competition)}>
                  {competition.is_active ? 'Nonaktifkan' : 'Aktifkan'}
                </button>
              </div>
            </li>
          ))}
        </ul>
        {competitions.length === 0 && <p className="muted">Belum ada bidang.</p>}
      </div>

      <form onSubmit={submit} className="card form-stack">
        <h2>{editing ? `Ubah ${editing.slug}` : 'Tambah bidang'}</h2>
        {!editing && field('slug', 'Slug (huruf kecil, angka, tanda -)', (props) => <input {...props} required maxLength={50} />)}
        {field('name', 'Nama', (props) => <input {...props} required maxLength={255} />)}
        {field('description', 'Deskripsi (opsional)', (props) => <textarea {...props} rows={3} maxLength={2000} />)}
        {editing && field('roadmap', 'Roadmap (Markdown)', (props) => (
          <textarea {...props} rows={14} spellCheck={false} className="font-mono"
            placeholder={'## 2027-01 | Judul bulan\n### Tingkat\nKabupaten\n### Level\nPemula\n### Nama modul\n- Topik\n### Praktik\n- Tugas'} />
        ))}
        <div className="row-actions">
          <button type="submit" disabled={processing} className="btn primary">Simpan</button>
          {editing && <button type="button" className="btn secondary" onClick={() => edit(null)}>Batal</button>}
        </div>
      </form>
    </Page>
  );
}
