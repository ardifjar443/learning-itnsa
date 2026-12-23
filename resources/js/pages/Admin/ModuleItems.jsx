import { Link, useForm } from '@inertiajs/react';
import { ItemMetaFields } from '../../components/ItemMetaFields';
import { FieldError, Page, Pager } from '../../components/Page';

export default function ModuleItems({ module, classrooms, items }) {
  const { data, setData, post, processing, errors } = useForm({
    type: 'lesson', title: '', month: '', difficulty: 'Pemula', duration: '25 menit',
  });
  const bind = (name) => ({ value: data[name], onChange: (event) => setData(name, event.target.value) });

  function submit(event) {
    event.preventDefault();
    post(`/admin/modules/${module.id}/items`);
  }

  return (
    <Page title={module.title} eyebrow="Materi dan latihan" back={['/admin/modules', 'Kembali ke daftar modul']}>
      {classrooms > 1 && (
        <p className="notice">Modul ini dipakai {classrooms} kelas. Perubahan materi terlihat di semuanya.</p>
      )}

      <div className="card">
        {items.data.length === 0 && <p className="muted">Modul ini belum punya materi.</p>}
        <ul className="list-rows">
          {items.data.map((item) => (
            <li key={item.id}>
              <div>
                <h3>{item.title}</h3>
                <p className="muted small">
                  {item.type === 'exercise' ? 'Latihan' : 'Materi'} · {item.month ?? 'tanpa jadwal'} ·{' '}
                  {item.is_published ? 'Terbit' : 'Draf'}
                </p>
              </div>
              <Link className="btn secondary" href={`/admin/items/${item.id}/edit`}>Ubah</Link>
            </li>
          ))}
        </ul>
        <Pager page={items} />
      </div>

      <form onSubmit={submit} className="card form-stack">
        <h2>Tambah materi atau latihan</h2>
        <label className="field">
          Jenis
          <select {...bind('type')}>
            <option value="lesson">Materi</option>
            <option value="exercise">Latihan</option>
          </select>
          <FieldError message={errors.type} />
        </label>
        <ItemMetaFields bind={bind} errors={errors} />
        <p className="muted small">Tersimpan sebagai draf. Tulis isinya di halaman berikutnya, lalu centang Terbit.</p>
        <div className="row-actions">
          <button type="submit" className="btn primary" disabled={processing}>Buat dan tulis isi</button>
        </div>
      </form>
    </Page>
  );
}
