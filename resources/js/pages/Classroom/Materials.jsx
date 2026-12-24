import { Link, useRemember } from '@inertiajs/react';
import { CheckCircle2, ChevronDown, ChevronRight, Clock, FileText, FlaskConical, Map, Search, Send } from 'lucide-react';
import { useEffect, useState } from 'react';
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
    <Link className={`entry-card ${exercise ? 'is-exercise' : ''}`} href={`/classrooms/${classroom.id}/materials/${item.id}`}>
      <span className="entry-icon" aria-hidden="true"><Icon size={18} /></span>
      <span className="entry-body">
        <strong>{item.title}</strong>
        {item.summary && <small className="entry-summary">{item.summary}</small>}
        <span className="entry-meta">
          <span>{exercise ? 'Latihan' : 'Materi'}</span>
          <span>{item.level}</span>
          <span><Clock size={12} aria-hidden="true" /> {item.duration}</span>
          {done && <span className="tag done"><CheckCircle2 size={12} aria-hidden="true" /> Selesai</span>}
          {status && (status.graded_at
            ? <span className="tag done"><CheckCircle2 size={12} aria-hidden="true" /> Nilai {status.score}</span>
            : <span className="tag"><Send size={12} aria-hidden="true" /> Terkirim</span>)}
        </span>
      </span>
      <ChevronRight size={18} className="entry-arrow" aria-hidden="true" />
    </Link>
  );
}

export default function Materials({ classroom, modules, statuses, done, roadmap, canManage }) {
  // Modul, kata cari, dan jenis disimpan di alamat agar bertahan saat kembali atau dimuat ulang.
  const params = new URLSearchParams(window.location.search);
  const [moduleId, setModuleId] = useState(Number(params.get('modul')) || modules[0]?.id);
  const [query, setQuery] = useState(params.get('q') ?? '');
  const [type, setType] = useState(params.get('jenis') ?? '');
  // Di HP tiap bulan dilipat; pilihan diingat saat kembali dari halaman materi.
  const [opened, setOpened] = useRemember({}, 'materials-open');
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const crumbs = useClassCrumbs(classroom, canManage);
  const titles = Object.fromEntries(parseRoadmap(roadmap ?? '').map((month) => [month.id, month.title]));

  const module = modules.find((entry) => entry.id === moduleId) ?? modules[0];
  const searching = query.trim() !== '';
  // Saat mencari, judul modul menjadi h2 sehingga judul bulan turun satu tingkat.
  const Title = searching ? 'h3' : 'h2';
  const matches = (item) => (!type || item.type === type) && item.title.toLowerCase().includes(query.trim().toLowerCase());
  // Pencarian berlaku di semua modul.
  const sections = (searching ? modules : [module].filter(Boolean))
    .map((entry) => ({ ...entry, items: entry.learning_items.filter(matches) }))
    .filter((entry) => entry.items.length > 0);

  useEffect(() => {
    const next = new URLSearchParams();
    if (moduleId) next.set('modul', moduleId);
    if (query) next.set('q', query);
    if (type) next.set('jenis', type);
    window.history.replaceState(window.history.state, '', `?${next}`);
  }, [moduleId, query, type]);

  return (
    <Page wide title="Materi" crumbs={crumbs}
      lead="Pilih modul, lalu ikuti urutan bulannya sesuai roadmap.">
      <ClassTabs classroom={classroom} active="materials" canManage={canManage} />

      {modules.length === 0 && <p className="card muted">Belum ada modul untuk kelas ini.</p>}

      <div className="module-tabs">
        {modules.map((entry) => (
          <button key={entry.id} type="button" onClick={() => setModuleId(entry.id)}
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

      {sections.map((section) => {
        const months = byMonth(section.items);
        // Bulan ini terbuka; bila tidak ada, bulan pertama.
        const first = months.some(([month]) => month === today) ? today : months[0][0];

        return (
        <section key={section.id} className="month-list">
          {searching && <h2>{section.title}</h2>}
          {months.map(([month, items]) => {
            const key = `${section.id}:${month}`;
            // Saat mencari atau menyaring, semua hasil langsung terlihat.
            const open = searching || type !== '' || (opened[key] ?? month === first);

            return (
            <div key={month} className={`month-block ${open ? 'is-open' : ''}`}>
              <div className="month-head">
                <div>
                  <small>{month ? monthName(month) : 'Tanpa jadwal'}</small>
                  {titles[month] && <Title>{titles[month]}</Title>}
                </div>
                {titles[month] && (
                  <Link className="text-link" href={`/classrooms/${classroom.id}/roadmap#bulan-${month}`}>
                    <Map size={15} aria-hidden="true" /> Lihat di roadmap
                  </Link>
                )}
              </div>
              {!searching && type === '' && (
                <button type="button" className="month-toggle" aria-expanded={open}
                  onClick={() => setOpened({ ...opened, [key]: !open })}>
                  {open ? 'Sembunyikan' : `Tampilkan ${items.length} materi dan latihan`}
                  <ChevronDown size={14} aria-hidden="true" className={open ? 'rotate-180' : undefined} />
                </button>
              )}
              <div className="entry-grid">
                {items.map((item) => (
                  <Item key={item.id} classroom={classroom} item={item} status={statuses[item.id]}
                    done={done.includes(item.id)} />
                ))}
              </div>
            </div>
            );
          })}
        </section>
        );
      })}
    </Page>
  );
}
