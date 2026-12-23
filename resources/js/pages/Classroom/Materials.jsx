import { Link } from '@inertiajs/react';
import { Page } from '../../components/Page';

export default function Materials({ classroom, modules }) {
  return (
    <Page title="Materi" eyebrow={`${classroom.name} · ${classroom.period}`} lead="Materi dan latihan kelas ini.">
      {modules.length === 0 && <p className="card muted">Belum ada modul untuk kelas ini.</p>}
      {modules.map((module) => (
        <details key={module.id} className="card" open={modules.length === 1}>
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
