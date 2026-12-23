import { useForm, useHttp, usePage } from '@inertiajs/react';
import { lazy, Suspense, useState } from 'react';
import { ItemMetaFields } from '../../components/ItemMetaFields';
import { DeleteButton, DeleteError } from '../../components/DeleteButton';
import { FieldError, Page } from '../../components/Page';

const MarkdownPreview = lazy(() => import('../../components/MarkdownPreview'));

export default function EditItem({ item }) {
  const isAdmin = usePage().props.auth.user.isAdmin;
  const [preview, setPreview] = useState(false);
  const { data, setData, put, processing, errors, isDirty, recentlySuccessful, setDefaults } = useForm({
    title: item.title,
    month: item.month ?? '',
    difficulty: item.difficulty,
    duration: item.duration,
    summary: item.summary ?? '',
    body: item.body,
    ...(item.type === 'exercise' && { quiz: item.quiz ?? '' }),
    is_published: item.is_published,
  });

  function submit(event) {
    event.preventDefault();
    put(`/admin/items/${item.id}`, { preserveScroll: true, onSuccess: () => setDefaults() });
  }

  const image = useHttp({ image: null });
  const [imageRound, setImageRound] = useState(0);

  // Gambar diunggah lebih dulu, lalu tautannya ditambahkan di akhir isi.
  function addImage(file) {
    if (!file) return;

    image.transform(() => ({ image: file }));
    image.post(`/admin/items/${item.id}/images`)
      .then(({ url }) => setData((values) => ({ ...values, body: `${values.body.trimEnd()}\n\n![Keterangan gambar](${url})\n` })))
      .catch(() => {})
      .finally(() => setImageRound((value) => value + 1));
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
        <label className="field">
          Sisipkan gambar (png, jpg, gif, webp; maks. 2 MB)
          <input key={imageRound} type="file" accept=".png,.jpg,.jpeg,.gif,.webp" disabled={image.processing}
            onChange={(event) => addImage(event.target.files[0])} />
          <span className="muted small">Tautannya ditambahkan di akhir isi. Pindahkan bila perlu, lalu Simpan.</span>
          <FieldError message={image.errors.image} />
        </label>
        {item.type === 'exercise' && (
          <label className="field">
            Kuis otomatis (opsional)
            <textarea rows={10} spellCheck={false} className="font-mono" {...bind('quiz')}
              placeholder={'? Port bawaan DNS?\n- 80\n* 53\n- 22\n\n? Perintah melihat alamat IP di Debian?\n= ip a\n= ip addr'} />
            <span className="muted small">
              ? soal, - pilihan, * pilihan benar, = jawaban isian yang diterima. Jika diisi, siswa menjawab kuis ini
              (bukan teks atau berkas) dan nilainya keluar otomatis.
            </span>
            <FieldError message={errors.quiz} />
          </label>
        )}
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

      {isAdmin && (
        <div className="card form-stack">
          <h2>Hapus</h2>
          <DeleteError />
          <div className="row-actions">
            <DeleteButton url={`/admin/items/${item.id}`} name={item.title} />
          </div>
        </div>
      )}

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
