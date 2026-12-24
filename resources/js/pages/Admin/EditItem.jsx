import { router, useForm, useHttp, usePage } from '@inertiajs/react';
import { lazy, Suspense, useEffect, useState } from 'react';
import { ItemMetaFields } from '../../components/ItemMetaFields';
import { DeleteButton } from '../../components/DeleteButton';
import { Field, Page } from '../../components/Page';

const MarkdownPreview = lazy(() => import('../../components/MarkdownPreview'));

export default function EditItem({ item }) {
  const isAdmin = usePage().props.auth.user.isAdmin;
  const [preview, setPreview] = useState(false);
  const { data, setData, put, processing, errors, isDirty, setDefaults } = useForm({
    title: item.title,
    month: item.month ?? '',
    difficulty: item.difficulty,
    duration: item.duration,
    summary: item.summary ?? '',
    body: item.body,
    ...(item.type === 'exercise' && { quiz: item.quiz ?? '' }),
    is_published: item.is_published,
  });

  // Peringatan sebelum meninggalkan halaman dengan perubahan yang belum disimpan.
  // shortcut: tombol kembali browser belum dicegat, tambahkan penanganan popstate bila sering jadi masalah.
  useEffect(() => {
    if (!isDirty) return undefined;

    const unload = (event) => event.preventDefault();
    window.addEventListener('beforeunload', unload);
    // Simpan (put) dan hapus (delete) tidak perlu ditanya.
    const off = router.on('before', (event) => (['put', 'delete'].includes(event.detail.visit.method)
      ? undefined
      : window.confirm('Perubahan belum disimpan. Tinggalkan halaman ini?')));

    return () => {
      window.removeEventListener('beforeunload', unload);
      off();
    };
  }, [isDirty]);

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

  const exercise = item.type === 'exercise';

  return (
    <Page wide title={exercise ? 'Ubah latihan' : 'Ubah materi'} lead={item.title}
      back={[`/admin/modules/${item.module_id}`, 'Daftar materi']}>
      <form onSubmit={submit} className="editor">
        <div className="editor-main">
          <div className="card form-stack">
            <div className="segmented" role="group" aria-label="Tampilan isi">
              <button type="button" className={preview ? undefined : 'active'} onClick={() => setPreview(false)}>Tulis</button>
              <button type="button" className={preview ? 'active' : undefined} onClick={() => setPreview(true)}>Pratinjau</button>
            </div>
            {preview ? (
              <Suspense fallback={<p className="muted">Memuat pratinjau…</p>}>
                <MarkdownPreview content={data.body} />
              </Suspense>
            ) : (
              <>
                <Field label="Isi (Markdown)" error={errors.body}>
                  <textarea rows={22} required spellCheck={false} className="font-mono text-sm" {...bind('body')} />
                </Field>
                <Field label="Sisipkan gambar" hint="png, jpg, gif, webp, maks. 2 MB. Tautannya ditambahkan di akhir isi."
                  error={image.errors.image}>
                  <input key={imageRound} type="file" accept=".png,.jpg,.jpeg,.gif,.webp" disabled={image.processing}
                    onChange={(event) => addImage(event.target.files[0])} />
                </Field>
              </>
            )}
          </div>

          {exercise && (
            <div className="card form-stack">
              <Field label="Kuis otomatis (opsional)" error={errors.quiz}
                hint="Jika diisi, siswa menjawab kuis ini (bukan teks atau berkas) dan nilainya langsung keluar.">
                <textarea rows={10} spellCheck={false} className="font-mono text-sm" {...bind('quiz')}
                  placeholder={'? Port bawaan DNS?\n- 80\n* 53\n- 22\n\n? Perintah melihat alamat IP di Debian?\n= ip a\n= ip addr'} />
              </Field>
              <p className="hint">? soal, - pilihan, * pilihan benar, = jawaban isian yang diterima.</p>
            </div>
          )}
        </div>

        <div className="editor-side">
          <div className="card form-stack">
            <div className="checks">
              <label>
                <input type="checkbox" checked={data.is_published}
                  onChange={(event) => setData('is_published', event.target.checked)} />
                Terbit (terlihat siswa)
              </label>
            </div>
            <button type="submit" className="btn primary" disabled={processing}>Simpan</button>
            <p className="hint" role="status">
              {Object.keys(errors).length > 0 ? 'Belum tersimpan. Periksa isian yang merah.'
                : isDirty ? 'Ada perubahan yang belum disimpan.' : 'Semua perubahan tersimpan.'}
            </p>
          </div>
          <div className="card form-stack">
            <ItemMetaFields bind={bind} errors={errors} />
            <Field label="Ringkasan (opsional)" error={errors.summary}>
              <textarea rows={3} maxLength={2000} {...bind('summary')} />
            </Field>
          </div>
          {isAdmin && (
            <DeleteButton url={`/admin/items/${item.id}`} kind={exercise ? 'latihan' : 'materi'} name={item.title}
              label="Hapus permanen" />
          )}
        </div>
      </form>
    </Page>
  );
}
