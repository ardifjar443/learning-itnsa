import { Head, Link, router, useForm } from '@inertiajs/react';
import { useState } from 'react';

const inputClass = 'mt-1 w-full rounded border border-gray-300 px-3 py-2';
const buttonClass = 'rounded border border-gray-300 px-3 py-1 disabled:opacity-50';
const emptyForm = { slug: '', name: '', description: '' };

export default function Competitions({ competitions }) {
  const [editing, setEditing] = useState(null);
  const form = useForm(emptyForm);
  const { data, setData, errors, processing } = form;

  function edit(competition) {
    setEditing(competition);
    form.clearErrors();
    setData(competition
      ? { name: competition.name, description: competition.description ?? '', is_active: competition.is_active }
      : emptyForm);
  }

  function submit(event) {
    event.preventDefault();
    const options = { preserveScroll: true, onSuccess: () => edit(null) };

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
    <label className="block">
      {label}
      {control({ className: inputClass, value: data[name] ?? '', onChange: (event) => setData(name, event.target.value) })}
      {errors[name] && <span role="alert" className="text-sm text-red-700">{errors[name]}</span>}
    </label>
  );

  return (
    <main className="mx-auto max-w-2xl px-6 py-12">
      <Head title="Kelola kompetisi" />
      <Link href="/admin" className="underline">Kembali ke admin</Link>
      <h1 className="mt-4 text-2xl font-semibold">Kompetisi</h1>

      <ul className="mt-4 divide-y divide-gray-200">
        {competitions.map((competition) => (
          <li key={competition.id} className="flex items-center justify-between gap-4 py-3">
            <div>
              <p className="font-medium">{competition.name}</p>
              <p className="text-sm text-gray-600">
                {competition.slug} · {competition.is_active ? 'Aktif' : 'Nonaktif'}
              </p>
            </div>
            <div className="flex gap-2">
              <button type="button" className={buttonClass} onClick={() => edit(competition)}>Ubah</button>
              <button type="button" className={buttonClass} onClick={() => toggle(competition)}>
                {competition.is_active ? 'Nonaktifkan' : 'Aktifkan'}
              </button>
            </div>
          </li>
        ))}
      </ul>
      {competitions.length === 0 && <p className="mt-4">Belum ada kompetisi.</p>}

      <form onSubmit={submit} className="mt-8 space-y-4">
        <h2 className="text-lg font-semibold">{editing ? `Ubah ${editing.slug}` : 'Tambah kompetisi'}</h2>
        {!editing && field('slug', 'Slug (huruf kecil, angka, tanda -)', (props) => <input {...props} required maxLength={50} />)}
        {field('name', 'Nama', (props) => <input {...props} required maxLength={255} />)}
        {field('description', 'Deskripsi (opsional)', (props) => <textarea {...props} rows={3} maxLength={2000} />)}
        <div className="flex gap-2">
          <button type="submit" disabled={processing} className={buttonClass}>Simpan</button>
          {editing && <button type="button" className={buttonClass} onClick={() => edit(null)}>Batal</button>}
        </div>
      </form>
    </main>
  );
}
