import { Link } from '@inertiajs/react';
import { Page, Pager } from '../../components/Page';

export default function ModuleItems({ module, items }) {
  return (
    <Page title={module.title} eyebrow="Materi dan latihan" back={['/admin/modules', 'Kembali ke daftar modul']}>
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
    </Page>
  );
}
