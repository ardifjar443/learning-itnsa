import { useForm } from '@inertiajs/react';
import { lazy, Suspense, useState } from 'react';
import { ItemMetaFields } from '../../components/ItemMetaFields';
import { FieldError, Page } from '../../components/Page';

const MarkdownPreview = lazy(() => import('../../components/MarkdownPreview'));

export default function EditItem({ item }) {
  const [preview, setPreview] = useState(false);
  const { data, setData, put, processing, errors, isDirty, recentlySuccessful, setDefaults } = useForm({
    title: item.title,
    month: item.month ?? '',
    difficulty: item.difficulty,
    duration: item.duration,
    summary: item.summary ?? '',
    body: item.body,
    is_published: item.is_published,
  });

  function submit(event) {
    event.preventDefault();
    put(`/admin/items/${item.id}`, { preserveScroll: true, onSuccess: () => setDefaults() });
  }

  const bind = (name) => ({ value: data[name], onChange: (event) => setData(name, event.target.value) });

  return (
    <Page title="Ubah materi" eyebrow="Materi dan latihan" back={[`/admin/modules/${item.module_id}`, 'Kembali ke daftar materi']}>
      <form onSubmit={submit} className="card form-stack">
        <ItemMetaFields bind={bind} errors={errors} />
        <label className="field">
          Ringkasan (opsional)
          <textarea rows={2} maxLength={2000} {...bind('summary')} />
          <FieldError message={errors.summary} />
        </label>
        <label className="field">
          Isi (Markdown)
          <textarea rows={20} required spellCheck={false} className="font-mono" {...bind('body')} />
          <FieldError message={errors.body} />
        </label>
        <div className="checks">
          <label>
            <input type="checkbox" checked={data.is_published}
              onChange={(event) => setData('is_published', event.target.checked)} />
            Terbit (terlihat siswa)
          </label>
        </div>
        <div className="row-actions">
          <button type="submit" className="btn primary" disabled={processing}>Simpan</button>
          <button type="button" className="btn secondary" onClick={() => setPreview(!preview)}>
            {preview ? 'Tutup pratinjau' : 'Pratinjau'}
          </button>
          <span className="muted small" role="status">
            {recentlySuccessful ? 'Tersimpan.' : isDirty ? 'Ada perubahan yang belum disimpan.' : ''}
          </span>
        </div>
      </form>

      {preview && (
        <div className="card">
          <Suspense fallback={<p className="muted">Memuat pratinjau...</p>}>
            <MarkdownPreview content={data.body} />
          </Suspense>
        </div>
      )}
    </Page>
  );
}
