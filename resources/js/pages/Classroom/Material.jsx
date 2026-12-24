import { Head, Link, router, usePage } from '@inertiajs/react';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, FileText, FlaskConical, List, Map } from 'lucide-react';
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Breadcrumbs } from '../../components/Page';
import { useClassCrumbs } from '../../lib/classroom';
import { monthName } from '../../lib/roadmap';
import QuizForm from './QuizForm';
import SubmissionForm from './SubmissionForm';

const MarkdownPreview = lazy(() => import('../../components/MarkdownPreview'));

export default function Material({ classroom, module, siblings, item, canSubmit, submission, limits, canManage, done, canMark, quiz, quizLocked }) {
  const crumbs = useClassCrumbs(classroom, canManage);
  const userId = usePage().props.auth.user.id;
  const [headings, setHeadings] = useState([]);
  const [open, setOpen] = useState(false);
  const current = useRef(null);
  const base = `/classrooms/${classroom.id}`;
  const listUrl = `${base}/materials?modul=${module.id}`;
  const index = siblings.findIndex((entry) => entry.id === item.id);
  const previous = siblings[index - 1];
  const next = siblings[index + 1];
  const kind = item.type === 'exercise' ? 'Latihan' : 'Materi';
  const finished = done.includes(item.id);
  const [saving, setSaving] = useState(false);

  function toggle() {
    router.visit(`${base}/materials/${item.id}/done`, {
      method: finished ? 'delete' : 'post',
      preserveScroll: true,
      preserveState: true,
      onStart: () => setSaving(true),
      onFinish: () => setSaving(false),
    });
  }

  useEffect(() => {
    setHeadings([]);
    setOpen(false);
    current.current?.scrollIntoView({ block: 'nearest' });
  }, [item.id]);

  const onHeadings = useCallback((list) => setHeadings(list), []);

  return (
    <div className="read-layout pt-6 pb-20">
      <Head title={item.title} />

      <aside className="reader-side">
        <button type="button" className="btn secondary reader-toggle" onClick={() => setOpen(!open)} aria-expanded={open}>
          <List size={16} aria-hidden="true" /> Daftar isi modul ({index + 1}/{siblings.length})
        </button>
        <nav className={`reader-list ${open ? 'open' : ''}`} aria-label={`Isi modul ${module.title}`}>
          <Link className="reader-module" href={listUrl}>
            <ArrowLeft size={14} aria-hidden="true" /> {module.title}
          </Link>
          {siblings.map((entry, position) => {
            const read = done.includes(entry.id);
            const Icon = read ? CheckCircle2 : entry.type === 'exercise' ? FlaskConical : FileText;

            return (
              <div key={entry.id}>
                {entry.month !== siblings[position - 1]?.month && (
                  <p className="reader-month">{entry.month ? monthName(entry.month) : 'Tanpa jadwal'}</p>
                )}
                <Link href={`${base}/materials/${entry.id}`} ref={entry.id === item.id ? current : undefined}
                  className={`reader-link ${entry.id === item.id ? 'active' : ''}`}
                  aria-current={entry.id === item.id ? 'page' : undefined}>
                  <Icon size={14} aria-label={read ? 'Selesai' : undefined} aria-hidden={!read} /> <span>{entry.title}</span>
                </Link>
              </div>
            );
          })}
        </nav>
      </aside>

      <article className="reader-main">
        <Breadcrumbs items={[...crumbs, [listUrl, module.title]]} />
        <header className="page-header">
          <div>
          <h1>{item.title}</h1>
          <p className="small muted">{kind}, {item.level}, {item.duration}</p>
          {item.summary && <p className="lead">{item.summary}</p>}
          {item.month && (
            <Link className="chip-link" href={`${base}/roadmap#bulan-${item.month}`}>
              <Map size={14} aria-hidden="true" /> Roadmap {monthName(item.month)}
            </Link>
          )}
          </div>
        </header>
        {item.prerequisites && <p className="notice">Prasyarat: {item.prerequisites}</p>}
        {item.tools && <p className="notice">Alat: {item.tools}</p>}

        <div className="card">
          <Suspense fallback={<p className="muted">Memuat materi...</p>}>
            {/* Centangan disimpan di browser ini saja, terpisah per akun dan materi. */}
            <MarkdownPreview key={item.id} content={item.body} onHeadings={onHeadings}
              checklistKey={`lms-cek-${userId}-${item.id}`} />
          </Suspense>
        </div>

        {canMark && (
          <div className="done-bar">
            <p>{finished ? 'Materi ini sudah Anda selesaikan.' : 'Sudah paham materi ini?'}</p>
            <button type="button" className={`btn ${finished ? 'secondary' : 'primary'}`} onClick={toggle} disabled={saving}>
              <Check size={16} aria-hidden="true" /> {finished ? 'Batalkan tanda' : 'Tandai selesai'}
            </button>
          </div>
        )}

        {canSubmit && quiz && (
          <QuizForm key={item.id} quiz={quiz} locked={quizLocked} submission={submission} url={`${base}/materials/${item.id}/submission`} />
        )}
        {canSubmit && !quiz && (
          <SubmissionForm key={item.id} limits={limits} submission={submission}
            url={`${base}/materials/${item.id}/submission`} />
        )}

        <nav className="reader-pager" aria-label="Materi sebelum dan sesudahnya">
          {previous ? (
            <Link href={`${base}/materials/${previous.id}`}>
              <small><ArrowLeft size={14} aria-hidden="true" /> Sebelumnya</small>
              <strong>{previous.title}</strong>
            </Link>
          ) : <span />}
          <Link className="next" href={next ? `${base}/materials/${next.id}` : listUrl}>
            <small>{next ? 'Berikutnya' : 'Selesai'} <ArrowRight size={14} aria-hidden="true" /></small>
            <strong>{next ? next.title : 'Kembali ke daftar modul'}</strong>
          </Link>
        </nav>
      </article>

      <aside className="reader-toc">
        {headings.length > 1 && (
          <nav aria-label="Di halaman ini">
            <p>Di halaman ini</p>
            {headings.map((heading) => <a key={heading.id} href={`#${heading.id}`}>{heading.text}</a>)}
          </nav>
        )}
      </aside>
    </div>
  );
}
