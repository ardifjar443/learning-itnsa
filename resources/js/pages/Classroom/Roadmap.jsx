import { Link } from '@inertiajs/react';
import { BookOpen, CalendarDays, CheckCircle2, ChevronDown, FileText, FlaskConical, Trophy, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ClassTabs } from '../../components/ClassTabs';
import { Page } from '../../components/Page';
import { useClassCrumbs } from '../../lib/classroom';
import { RoadmapEditor } from './RoadmapEditor';
import { findLesson, monthName, parseRoadmap } from '../../lib/roadmap';

const levelClass = (level) => (/lanjutan/i.test(level) ? 'is-advanced' : /menengah/i.test(level) ? 'is-intermediate' : 'is-beginner');

const moduleOf = (track, modules) => {
  const key = track.name.toLowerCase();

  return modules.find((item) => item.slug === key || item.title.toLowerCase() === key);
};

function Track({ classroom, track, month, modules, color }) {
  const module = moduleOf(track, modules);
  const lessons = module?.learning_items.filter((item) => item.month === month && item.type === 'lesson') ?? [];

  return (
    <article className="rm-track">
      <h2><span className={`rm-dot dot-${color}`} aria-hidden="true" />{module?.title ?? track.name}</h2>
      <ul>
        {track.topics.map((topic) => {
          const lesson = findLesson(topic, lessons);

          return (
            <li key={topic}>
              {lesson
                ? <Link href={`/classrooms/${classroom.id}/materials/${lesson.id}`} title={`Buka materi: ${lesson.title}`}>{topic}</Link>
                : topic}
            </li>
          );
        })}
      </ul>
    </article>
  );
}

function MonthDialog({ classroom, month, modules, done, onClose }) {
  const ref = useRef(null);
  const items = modules.flatMap((module) => module.learning_items
    .filter((item) => item.month === month.id)
    .map((item) => ({ ...item, module: module.title })));

  useEffect(() => {
    ref.current.showModal();
  }, []);

  return (
    <dialog ref={ref} className="rm-dialog" onClose={onClose} aria-labelledby="rm-dialog-title">
      <header>
        <div>
          <small>{monthName(month.id)} · {month.tingkat}</small>
          <h2 id="rm-dialog-title">{month.title}</h2>
        </div>
        <button type="button" className="btn secondary" onClick={() => ref.current.close()}>
          <X size={16} aria-hidden="true" /> Tutup
        </button>
      </header>

      {month.tujuan && <p>{month.tujuan}</p>}

      <h3>Materi dan latihan bulan ini</h3>
      {items.length === 0 && <p className="muted small">Belum ada materi terbit untuk bulan ini.</p>}
      <ul className="rm-items">
        {items.map((item) => {
          const read = done.includes(item.id);
          const Icon = read ? CheckCircle2 : item.type === 'exercise' ? FlaskConical : FileText;

          return (
            <li key={item.id}>
              <Link href={`/classrooms/${classroom.id}/materials/${item.id}`}>
                <Icon size={16} aria-hidden="true" />
                <span><strong>{item.title}</strong><small>{item.module}{read && ' · Selesai'}</small></span>
              </Link>
            </li>
          );
        })}
      </ul>

      {month.praktik.length > 0 && (
        <>
          <h3>Praktik</h3>
          <ul className="rm-bullets">{month.praktik.map((task) => <li key={task}>{task}</li>)}</ul>
        </>
      )}
      {month.output && (
        <>
          <h3>Hasil akhir bulan</h3>
          <p>{month.output}</p>
        </>
      )}
    </dialog>
  );
}

function Row({ classroom, month, index, modules, colors, current, done, onOpen }) {
  const lessons = modules.flatMap((module) => module.learning_items
    .filter((item) => item.month === month.id && item.type === 'lesson'));
  const read = lessons.filter((item) => done.includes(item.id)).length;
  const [first, ...others] = month.tracks;
  // Di HP daftar topik dilipat agar halaman tidak terlalu panjang; bulan yang dituju terbuka.
  const [topics, setTopics] = useState(() => current || window.location.hash === `#bulan-${month.id}`);
  const track = (entry) => (
    <Track key={entry.name} classroom={classroom} track={entry} month={month.id} modules={modules}
      color={colors.indexOf(entry.name) % 4} />
  );

  return (
    <article id={`bulan-${month.id}`} className={`rm-row ${levelClass(month.level)} ${topics ? 'show-topics' : ''}`}>
      <div className={`rm-side rm-left ${first ? 'has-track' : ''}`}>{first && track(first)}</div>

      <div className="rm-center">
        <span className="rm-level">{month.level}</span>
        <button type="button" className={`rm-node ${current ? 'is-current' : ''}`} onClick={onOpen}
          aria-label={`Buka rincian ${monthName(month.id)}: ${month.title}`}>
          <small>Bulan {index + 1} · {monthName(month.id)}</small>
          <strong>{month.title}</strong>
          <span>{current ? 'Bulan ini · ' : ''}{read > 0 ? `${read}/${lessons.length} selesai` : 'Lihat materi'}</span>
        </button>
        {month.tracks.length > 0 && (
          <button type="button" className="rm-toggle" aria-expanded={topics} onClick={() => setTopics(!topics)}>
            {topics ? 'Sembunyikan topik' : 'Lihat topik'}
            <ChevronDown size={14} aria-hidden="true" className={topics ? 'rotate-180' : undefined} />
          </button>
        )}
      </div>

      <div className={`rm-side rm-right ${others.length ? 'has-track' : ''}`}>{others.map(track)}</div>
    </article>
  );
}

export default function Roadmap({ classroom, competition, roadmap, modules, done, canManage, canEdit, version }) {
  const months = parseRoadmap(roadmap ?? '');
  const colors = [...new Set(months.flatMap((month) => month.tracks.map((track) => track.name)))];
  const crumbs = useClassCrumbs(classroom, canManage);
  const [selected, setSelected] = useState(null);
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

  useEffect(() => {
    // Datang dari daftar atau halaman materi: langsung ke bulannya.
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ block: 'center' });
  }, []);

  return (
    <Page wide title="Peta Jalur Belajar" crumbs={crumbs}
      actions={(
        <>
          {months.some((month) => month.id === today) && (
            <button type="button" className="btn secondary"
              onClick={() => document.getElementById(`bulan-${today}`).scrollIntoView({ block: 'center' })}>
              <CalendarDays size={16} aria-hidden="true" /> Ke bulan ini
            </button>
          )}
          {canEdit && (
            <RoadmapEditor classroom={classroom} competition={competition} roadmap={roadmap} version={version} />
          )}
        </>
      )}
      lead={`Urutan belajar ${competition} per bulan. Klik kotak bulan untuk membuka materinya.`}>
      <ClassTabs classroom={classroom} active="roadmap" canManage={canManage} />

      {months.length === 0 ? (
        <div className="card empty">
          <BookOpen size={28} aria-hidden="true" />
          <p>Roadmap bidang ini belum diisi.</p>
        </div>
      ) : (
        <div className="card">
          <div className="rm-legend" aria-label="Legenda tingkat">
            <span className="is-beginner">Pemula</span>
            <span className="is-intermediate">Menengah</span>
            <span className="is-advanced">Lanjutan</span>
          </div>

          <div className="rm">
            <div className="rm-root">Persiapan {competition}</div>
            {months.map((month, index) => {
              const before = months[index - 1];
              const last = month.tingkat && months[index + 1]?.tingkat !== month.tingkat;

              return (
                <div key={month.id} className="rm-step">
                  {before && before.tingkat !== month.tingkat && <div className="rm-transition">Lanjut ke tahap {month.tingkat}</div>}
                  <Row classroom={classroom} month={month} index={index} modules={modules} colors={colors}
                    current={month.id === today} done={done} onOpen={() => setSelected(month)} />
                  {last && (
                    <div className="rm-goal">
                      <Trophy size={20} aria-hidden="true" />
                      <div>
                        <small>GOAL · TINGKAT {month.tingkat.toUpperCase()}</small>
                        <strong>Juara LKS tingkat {month.tingkat}</strong>
                        {month.output && <p>{month.output}</p>}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {selected && <MonthDialog classroom={classroom} month={selected} modules={modules} done={done} onClose={() => setSelected(null)} />}
    </Page>
  );
}
