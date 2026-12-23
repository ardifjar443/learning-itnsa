import { Link } from '@inertiajs/react';
import { Map, Search } from 'lucide-react';
import { useState } from 'react';
import { Page } from '../../components/Page';

export default function Materials({ classroom, modules }) {
  const [query, setQuery] = useState('');
  const [type, setType] = useState('');
  const filtering = query !== '' || type !== '';
  const visible = modules.map((module) => ({
    ...module,
    learning_items: module.learning_items.filter((item) => (!type || item.type === type)
      && item.title.toLowerCase().includes(query.toLowerCase())),
  })).filter((module) => !filtering || module.learning_items.length > 0);

  return (
    <Page title="Materi" eyebrow={`${classroom.name} · ${classroom.period}`} lead="Materi dan latihan kelas ini.">
      <div className="toolbar">
        <label className="search">
          <Search size={16} aria-hidden="true" />
          <input type="search" placeholder="Cari judul materi" aria-label="Cari judul materi" value={query}
            onChange={(event) => setQuery(event.target.value)} />
        </label>
        <select aria-label="Jenis" value={type} onChange={(event) => setType(event.target.value)}>
          <option value="">Semua jenis</option>
          <option value="lesson">Materi</option>
          <option value="exercise">Latihan</option>
        </select>
        <Link className="btn secondary" href={`/classrooms/${classroom.id}/roadmap`}>
          <Map size={16} aria-hidden="true" /> Roadmap
        </Link>
      </div>

      {modules.length === 0 && <p className="card muted">Belum ada modul untuk kelas ini.</p>}
      {modules.length > 0 && visible.length === 0 && <p className="card muted">Tidak ada yang cocok.</p>}
      {visible.map((module) => (
        <details key={`${module.id}-${filtering}`} className="card" open={filtering || modules.length === 1}>
          <summary>
            <strong>{module.title}</strong>{' '}
            <span className="muted small">{module.learning_items.length} materi dan latihan</span>
          </summary>
          <ul className="list-rows">
            {module.learning_items.map((item) => (
              <li key={item.id}>
                <div>
                  <h3>{item.title}</h3>
                  <p className="muted small">
                    {item.type === 'exercise' ? 'Latihan' : 'Materi'} · {item.level} · {item.duration}
                  </p>
                </div>
                <Link className="btn secondary" href={`/classrooms/${classroom.id}/materials/${item.id}`}>Baca</Link>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </Page>
  );
}
