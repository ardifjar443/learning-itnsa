import { Link, useForm } from '@inertiajs/react';
import { FileText, FlaskConical, Pencil } from 'lucide-react';
import { useState } from 'react';
import { Dialog, DialogActions } from '../../components/Dialog';
import { ItemMetaFields } from '../../components/ItemMetaFields';
import { AddButton, Empty, FieldError, Page, Pager, SearchBox } from '../../components/Page';
import { monthName } from '../../lib/roadmap';
import { useServerFilter } from '../../lib/useServerFilter';

export default function ModuleItems({ module, classrooms, items, filters }) {
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useServerFilter(`/admin/modules/${module.id}`, filters);
  const { data, setData, post, processing, errors } = useForm({
    type: 'lesson', title: '', month: '', difficulty: 'Pemula', duration: '25 menit',
  });
  const bind = (name) => ({ value: data[name], onChange: (event) => setData(name, event.target.value) });

  function submit(event) {
    event.preventDefault();
    post(`/admin/modules/${module.id}/items`);
  }

  return (
    <Page title={module.title} lead="Materi dan latihan di modul ini." back={['/admin/modules', 'Semua modul']}
      actions={<AddButton onClick={() => setOpen(true)}>Tambah materi</AddButton>}>
      {classrooms > 1 && (
        <p className="notice">Modul ini dipakai {classrooms} kelas. Perubahan materi terlihat di semuanya.</p>
      )}

      <div className="toolbar">
        <SearchBox label="Cari judul" value={filter.cari} onChange={(value) => setFilter('cari', value)} />
        <select aria-label="Saring jenis" value={filter.jenis} onChange={(event) => setFilter('jenis', event.target.value)}>
          <option value="">Semua jenis</option>
          <option value="lesson">Materi</option>
          <option value="exercise">Latihan</option>
        </select>
      </div>

      <div className="list-panel">
        {items.data.length === 0 && (
          <Empty title="Tidak ada materi">{filter.cari || filter.jenis ? 'Ubah kata cari atau saringan.' : 'Tambahkan materi pertama.'}</Empty>
        )}
        <ul>
          {items.data.map((item) => {
            const Icon = item.type === 'exercise' ? FlaskConical : FileText;

            return (
              <li key={item.id}>
                <span className="avatar" aria-hidden="true"><Icon size={17} /></span>
                <div className="item-main">
                  <h3><Link href={`/admin/items/${item.id}/edit`}>{item.title}</Link></h3>
                  <p>{item.type === 'exercise' ? 'Latihan' : 'Materi'}, {item.month ? monthName(item.month) : 'tanpa jadwal'}</p>
                </div>
                <span className={`badge ${item.is_published ? 'good' : 'warn'}`}>{item.is_published ? 'Terbit' : 'Draf'}</span>
                <Link className="btn secondary" href={`/admin/items/${item.id}/edit`}>
                  <Pencil size={15} aria-hidden="true" /> Ubah
                </Link>
              </li>
            );
          })}
        </ul>
        <Pager page={items} />
      </div>

      <Dialog open={open} title="Tambah materi atau latihan" hint="Disimpan sebagai draf. Isinya ditulis di halaman berikutnya."
        onClose={() => setOpen(false)}>
        <form onSubmit={submit} className="form-stack">
          <div className="segmented" role="group" aria-label="Jenis">
            {[['lesson', 'Materi'], ['exercise', 'Latihan']].map(([value, label]) => (
              <button key={value} type="button" className={data.type === value ? 'active' : undefined}
                aria-pressed={data.type === value} onClick={() => setData('type', value)}>
                {label}
              </button>
            ))}
          </div>
          <FieldError message={errors.type} />
          <ItemMetaFields bind={bind} errors={errors} />
          <DialogActions processing={processing} onCancel={() => setOpen(false)} label="Buat dan tulis isi" />
        </form>
      </Dialog>
    </Page>
  );
}
