import { Link } from '@inertiajs/react';
import { Page } from '../../components/Page';

export default function Modules({ modules }) {
  return (
    <Page title="Materi" eyebrow="Admin" lead="Modul beserta materi dan latihannya." back={['/admin', 'Kembali ke admin']}>
      <div className="card">
        {modules.length === 0 && <p className="muted">Belum ada modul. Jalankan php artisan content:import.</p>}
        <ul className="list-rows">
          {modules.map((module) => (
            <li key={module.id}>
              <div>
                <h3>{module.title}</h3>
                <p className="muted small">{module.competition.name} · {module.learning_items_count} materi dan latihan</p>
              </div>
              <Link className="btn secondary" href={`/admin/modules/${module.id}`}>Buka</Link>
            </li>
          ))}
        </ul>
      </div>
    </Page>
  );
}
