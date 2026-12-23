import { Link } from '@inertiajs/react';
import { BookOpen, Flag, Trophy } from 'lucide-react';
import { Page } from '../../components/Page';
import { findLesson, monthName, parseRoadmap } from '../../lib/roadmap';

const levelClass = (level) => (/lanjutan/i.test(level) ? 'is-advanced' : /menengah/i.test(level) ? 'is-intermediate' : '');

function Track({ classroom, track, month, modules, side }) {
  const key = track.name.toLowerCase();
  const module = modules.find((item) => item.slug === key || item.title.toLowerCase() === key);
  const lessons = module?.learning_items.filter((lesson) => lesson.month === month) ?? [];

  return (
    <article className={`rm-track ${side}`}>
      <h3>{module?.title ?? track.name}</h3>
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

function Month({ classroom, month, index, modules, current }) {
  const [first, ...others] = month.tracks;

  return (
    <article className={`rm-row ${levelClass(month.level)}`}>
      <div className="rm-left">
        {first && <Track classroom={classroom} track={first} month={month.id} modules={modules} />}
      </div>

      <div className="rm-center">
        <div className={`rm-node ${current ? 'is-current' : ''}`}>
          <small>Bulan {index + 1} · {monthName(month.id)}</small>
          <strong>{month.title}</strong>
          <span className="rm-pill">{current ? 'Bulan ini' : month.level}</span>
        </div>
        <details className="rm-detail">
          <summary>Rincian</summary>
          {month.tujuan && <p>{month.tujuan}</p>}
          {month.praktik.length > 0 && (
            <>
              <h4>Praktik</h4>
              <ul>{month.praktik.map((task) => <li key={task}>{task}</li>)}</ul>
            </>
          )}
          {month.output && (
            <>
              <h4>Hasil akhir bulan</h4>
              <p>{month.output}</p>
            </>
          )}
        </details>
      </div>

      <div className="rm-right">
        {others.map((track) => (
          <Track key={track.name} classroom={classroom} track={track} month={month.id} modules={modules} />
        ))}
      </div>
    </article>
  );
}

export default function Roadmap({ classroom, competition, roadmap, modules }) {
  const months = parseRoadmap(roadmap ?? '');
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  // Penanda target muncul sesudah bulan terakhir tiap tingkat.
  const lastOfStage = new Set(months.filter((month, i) => month.tingkat && months[i + 1]?.tingkat !== month.tingkat).map((month) => month.id));

  return (
    <Page wide title="Peta Jalur Belajar" eyebrow={`${classroom.name} · ${classroom.period}`}
      lead={`Urutan belajar ${competition} per bulan. Topik bergaris bawah bisa dibuka.`}
      back={[`/classrooms/${classroom.id}/materials`, 'Ke daftar materi']}>
      {months.length === 0 ? (
        <div className="card empty">
          <BookOpen size={28} aria-hidden="true" />
          <p>Roadmap bidang ini belum diisi.</p>
        </div>
      ) : (
        <div className="rm">
          <div className="rm-root"><Flag size={16} aria-hidden="true" /> Mulai persiapan</div>
          {months.map((month, index) => (
            <div key={month.id}>
              <Month classroom={classroom} month={month} index={index} modules={modules} current={month.id === today} />
              {lastOfStage.has(month.id) && (
                <div className="rm-goal">
                  <Trophy size={22} aria-hidden="true" />
                  <div>
                    <small>Target tingkat {month.tingkat}</small>
                    <strong>Juara LKS tingkat {month.tingkat}</strong>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </Page>
  );
}
