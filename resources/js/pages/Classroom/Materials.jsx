import { Link } from '@inertiajs/react';
import { CheckCircle2, ChevronRight, Clock, FileText, FlaskConical, Map, Search, Send } from 'lucide-react';
import { useState } from 'react';
import { ClassTabs } from '../../components/ClassTabs';
import { Page } from '../../components/Page';
import { useClassCrumbs } from '../../lib/classroom';
import { monthName, parseRoadmap } from '../../lib/roadmap';

function byMonth(items) {
  const groups = new globalThis.Map();
  items.forEach((item) => groups.set(item.month ?? '', [...(groups.get(item.month ?? '') ?? []), item]));

  return [...groups];
}

function Item({ classroom, item, status, done }) {
  const exercise = item.type === 'exercise';
  const Icon = exercise ? FlaskConical : FileText;

  return (
    <Link className={`lesson-card ${exercise ? 'is-exercise' : ''}`} href={`/classrooms/${classroom.id}/materials/${item.id}`}>
      <span className="lesson-icon" aria-hidden="true"><Icon size={18} /></span>
      <span className="lesson-body">
        <strong>{item.title}</strong>
        {item.summary && <small className="lesson-summary">{item.summary}</small>}
        <span className="lesson-meta">
          <span>{exercise ? 'Latihan' : 'Materi'}</span>
          <span>{item.level}</span>
          <span><Clock size={12} aria-hidden="true" /> {item.duration}</span>
          {done && <span className="tag done"><CheckCircle2 size={12} aria-hidden="true" /> Selesai</span>}
          {status && (status.graded_at
            ? <span className="tag done"><CheckCircle2 size={12} aria-hidden="true" /> Nilai {status.score}</span>
            : <span className="tag"><Send size={12} aria-hidden="true" /> Terkirim</span>)}
        </span>
      </span>
      <ChevronRight size={18} className="lesson-arrow" aria-hidden="true" />
    </Link>
  );
}

export default function Materials({ classroom, modules, statuses, done, roadmap, canManage }) {
  // Modul terpilih dan kata cari disimpan di alamat agar bertahan saat kembali.
  const params = new URLSearchParams(window.location.search);
  const [moduleId, setModuleId] = useState(Number(params.get('modul')) || modules[0]?.id);
  const [query, setQuery] = useState('');
  const [type, setType] = useState('');
  const crumbs = useClassCrumbs(classroom, canManage);
  const titles = Object.fromEntries(parseRoadmap(roadmap ?? '').map((month) => [month.id, month.title]));

  const module = modules.find((entry) => entry.id === moduleId) ?? modules[0];
  const searching = query.trim() !== '';
  const matches = (item) => (!type || item.type === type) && item.title.toLowerCase().includes(query.trim().toLowerCase());
  // Pencarian berlaku di semua modul.
  const sections = (searching ? modules : [module].filter(Boolean))
    .map((entry) => ({ ...entry, items: entry.learning_items.filter(matches) }))
    .filter((entry) => entry.items.length > 0);

  function choose(id) {
    setModuleId(id);
    window.history.replaceState(window.history.state, '', `?modul=${id}`);
  }

  return (
    <Page wide title="Materi" eyebrow={`${classroom.name} · ${classroom.period}`} crumbs={crumbs}
      lead="Pilih modul, lalu ikuti urutan bulannya sesuai roadmap.">
      <ClassTabs classroom={classroom} active="materials" canManage={canManage} />

      {modules.length === 0 && <p className="card muted">Belum ada modul untuk kelas ini.</p>}

      <div className="module-tabs">
        {modules.map((entry) => (
          <button key={entry.id} type="button" onClick={() => choose(entry.id)}
            className={!searching && entry.id === module?.id ? 'active' : undefined}>
            <strong>{entry.title}</strong>
            <small>
              {entry.learning_items.length} materi dan latihan
              {done.length > 0 && ` · ${entry.learning_items.filter((item) => done.includes(item.id)).length} selesai`}
            </small>
          </button>
        ))}
      </div>

      <div className="toolbar">
        <label className="search">
          <Search size={16} aria-hidden="true" />
          <input type="search" placeholder="Cari di semua modul" aria-label="Cari judul materi" value={query}
            onChange={(event) => setQuery(event.target.value)} />
        </label>
        <select aria-label="Jenis" value={type} onChange={(event) => setType(event.target.value)}>
          <option value="">Semua jenis</option>
          <option value="lesson">Materi</option>
          <option value="exercise">Latihan</option>
        </select>
      </div>

      {modules.length > 0 && sections.length === 0 && <p className="card muted">Tidak ada yang cocok.</p>}

      {sections.map((section) => (
        <section key={section.id} className="month-list">
          {searching && <h2>{section.title}</h2>}
          {byMonth(section.items).map(([month, items]) => (
            <div key={month} className="month-block">
              <div className="month-head">
                <div>
                  <small>{month ? monthName(month) : 'Tanpa jadwal'}</small>
                  {titles[month] && <h3>{titles[month]}</h3>}
                </div>
                {titles[month] && (
                  <Link className="text-link" href={`/classrooms/${classroom.id}/roadmap#bulan-${month}`}>
                    <Map size={15} aria-hidden="true" /> Lihat di roadmap
                  </Link>
                )}
              </div>
              <div className="lesson-grid">
                {items.map((item) => (
                  <Item key={item.id} classroom={classroom} item={item} status={statuses[item.id]}
                    done={done.includes(item.id)} />
                ))}
              </div>
            </div>
          ))}
        </section>
      ))}
    </Page>
  );
}
