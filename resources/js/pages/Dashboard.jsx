import { Head, Link, usePage } from '@inertiajs/react';
import {
  ArrowRight, Award, BookOpen, CheckCircle2, ClipboardCheck, FileText, FlaskConical,
  GraduationCap, Inbox, Layers, Map, Send, Target, UserPlus, Users,
} from 'lucide-react';
import { ActivityChart, ClassProgress, Kpi, RecentSubmissions } from '../components/Widgets';
import { monthName, parseRoadmap } from '../lib/roadmap';

const now = new Date();
const thisMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

function Ring({ percent }) {
  return (
    <div className="ring" style={{ '--percent': percent }} role="img" aria-label={`${percent}% latihan sudah dikirim`}>
      <span><strong>{percent}%</strong><small>latihan</small></span>
    </div>
  );
}

// Satu kelas siswa: progres, fokus bulan ini dari roadmap, dan latihan berikutnya.
function StudentClass({ classroom }) {
  const percent = classroom.exercises ? Math.round((classroom.submitted / classroom.exercises) * 100) : 0;
  const base = `/classrooms/${classroom.id}`;
  const months = parseRoadmap(classroom.roadmap ?? '');
  // Bulan berjalan; sebelum roadmap dimulai, bulan pertama yang akan datang.
  const focus = months.find((month) => month.id === thisMonth) ?? months.find((month) => month.id > thisMonth);

  return (
    <div className="study">
      <article className="card study-main">
        <Ring percent={percent} />
        <div className="study-info">
          <span className="chip">{classroom.competition}</span>
          <h3>{classroom.name} · {classroom.period}</h3>
          <p className="study-facts">
            <span><BookOpen size={14} aria-hidden="true" /> {classroom.read} dari {classroom.lessons} materi selesai</span>
            <span><Send size={14} aria-hidden="true" /> {classroom.submitted} dari {classroom.exercises} dikirim</span>
            <span><CheckCircle2 size={14} aria-hidden="true" /> {classroom.graded} dinilai</span>
            {classroom.average !== null && <span><Award size={14} aria-hidden="true" /> Rata-rata {classroom.average}</span>}
          </p>
          <div className="row-actions">
            <Link className="btn primary" href={`${base}/materials`}><BookOpen size={16} aria-hidden="true" /> Materi</Link>
            <Link className="btn secondary" href={`${base}/roadmap`}><Map size={16} aria-hidden="true" /> Roadmap</Link>
          </div>
        </div>
      </article>

      <div className="study-grid">
        {focus && (
          <article className="card focus-card">
            <h3><Target size={18} aria-hidden="true" /> Fokus {monthName(focus.id)}</h3>
            <strong>{focus.title}</strong>
            {focus.tujuan && <p>{focus.tujuan}</p>}
            <Link className="text-link" href={`${base}/roadmap#bulan-${focus.id}`}>
              Lihat di roadmap <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </article>
        )}

        <article className="card">
          <h3><BookOpen size={18} aria-hidden="true" /> Lanjutkan membaca</h3>
          {classroom.next_lessons.length === 0 && <p className="muted small">Semua materi sudah selesai.</p>}
          <ul className="feed">
            {classroom.next_lessons.map((item) => (
              <li key={item.id}>
                <Link href={`${base}/materials/${item.id}`}>
                  <span><strong>{item.title}</strong><small>{item.month ? monthName(item.month) : 'Tanpa jadwal'}</small></span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </article>

        <article className="card">
          <h3><FlaskConical size={18} aria-hidden="true" /> Latihan berikutnya</h3>
          {classroom.next.length === 0 && <p className="muted small">Semua latihan sudah dikirim.</p>}
          <ul className="feed">
            {classroom.next.map((item) => (
              <li key={item.id}>
                <Link href={`${base}/materials/${item.id}`}>
                  <span><strong>{item.title}</strong><small>{item.month ? monthName(item.month) : 'Tanpa jadwal'}</small></span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </article>

        <article className="card">
          <h3><Award size={18} aria-hidden="true" /> Nilai terbaru</h3>
          {classroom.recent.length === 0 && <p className="muted small">Belum ada nilai.</p>}
          <ul className="feed">
            {classroom.recent.map((entry) => (
              <li key={entry.item_id}>
                <Link href={`${base}/materials/${entry.item_id}`}>
                  <span><strong>{entry.title}</strong></span>
                  <b className="score">{entry.score}</b>
                </Link>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </div>
  );
}

function TeachingClass({ classroom }) {
  const base = `/classrooms/${classroom.id}`;

  return (
    <article className="card class-card">
      <div>
        {!classroom.is_active && <span className="chip">Kelas nonaktif</span>}
        <h3>{classroom.name} · {classroom.period}</h3>
        <p className="muted small">{classroom.students_count} siswa aktif</p>
      </div>
      <p className={classroom.ungraded_count ? 'notice' : 'muted small'}>
        {classroom.ungraded_count ? `${classroom.ungraded_count} kiriman belum dinilai` : 'Semua kiriman sudah dinilai'}
      </p>
      <div className="row-actions card-actions">
        <Link className="btn primary" href={`${base}/submissions`}>Kiriman</Link>
        <Link className="btn secondary" href={`${base}/grades`}>Rekap</Link>
        <Link className="btn secondary" href={base}>Siswa</Link>
        <Link className="btn secondary" href={`${base}/materials`}>Materi</Link>
        <Link className="btn secondary" href={`${base}/roadmap`}>Roadmap</Link>
      </div>
    </article>
  );
}

// Urutan menyiapkan LMS; hilang sendiri setelah semua langkah terisi.
function Setup({ admin }) {
  const steps = [
    [admin.competitions, 'Aktifkan bidang lomba', '/admin/competitions', 'Buka Bidang'],
    [admin.modules && admin.published, 'Siapkan modul dan terbitkan materi', '/admin/modules', 'Buka Materi'],
    [admin.instructors && admin.students, 'Buat akun instruktur dan siswa', '/admin/users', 'Buka Akun'],
    [admin.classrooms, 'Buat kelas, lalu masukkan siswanya', '/admin/classrooms', 'Buka Kelas'],
  ];

  if (steps.every(([count]) => count > 0)) return null;

  return (
    <section className="setup">
      <header><h2>Mulai dari sini</h2><p className="muted small">Kerjakan berurutan.</p></header>
      <ol>
        {steps.map(([count, label, href, action], index) => (
          <li key={label}>
            <span className={`step-dot ${count > 0 ? 'done' : ''}`}>{count > 0 ? <CheckCircle2 size={16} aria-label="Selesai" /> : index + 1}</span>
            <span className="item-main">{label}</span>
            <Link className="btn secondary" href={href}>{action}</Link>
          </li>
        ))}
      </ol>
    </section>
  );
}

// Angka gabungan semua kelas siswa.
function StudentOverview({ classrooms, activity }) {
  const sum = (key) => classrooms.reduce((total, classroom) => total + classroom[key], 0);
  const scores = classrooms.filter((classroom) => classroom.average !== null);
  const graded = scores.reduce((total, classroom) => total + classroom.graded, 0);
  const average = graded
    ? Math.round(scores.reduce((total, classroom) => total + classroom.average * classroom.graded, 0) / graded) : '-';

  return (
    <>
      <div className="kpis">
        <Kpi icon={BookOpen} label="Materi selesai" value={sum('read')} note={`dari ${sum('lessons')} materi`} />
        <Kpi icon={Send} label="Latihan dikirim" value={sum('submitted')} note={`dari ${sum('exercises')} latihan`} />
        <Kpi icon={CheckCircle2} label="Sudah dinilai" value={sum('graded')} note={`${sum('submitted') - sum('graded')} menunggu`} />
        <Kpi icon={Award} label="Nilai rata-rata" value={average} note="dari latihan yang dinilai" />
      </div>
      <div className="section"><ActivityChart title="Aktivitas belajar Anda" unit="aktivitas" data={activity} /></div>
    </>
  );
}

export default function Dashboard({ name, classrooms, teaching, pending, admin, overview, activity }) {
  const { auth } = usePage().props;
  const { isAdmin, isInstructor, isStudent } = auth.user;
  const hour = now.getHours();
  const greeting = hour < 11 ? 'Selamat pagi' : hour < 15 ? 'Selamat siang' : hour < 19 ? 'Selamat sore' : 'Selamat malam';
  const today = now.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  // Sumbernya sama dengan daftar "Progres latihan per kelas": kelas aktif.
  const waiting = overview?.classes.reduce((total, classroom) => total + classroom.ungraded, 0) ?? 0;
  const todo = classrooms.reduce((total, classroom) => total + classroom.exercises - classroom.submitted, 0);
  const message = waiting ? `${waiting} kiriman menunggu penilaian Anda.`
    : todo ? `Masih ada ${todo} latihan yang bisa Anda kerjakan.` : 'Tidak ada tugas yang menunggu.';
  const classLink = (classroom) => `/classrooms/${classroom.id}/grades`;

  return (
    <div className="page page-wide">
      <Head title="Beranda" />
      <header className="dash-head">
        <div>
          <h1>{greeting}, {name}</h1>
          <p>{today}. {message}</p>
        </div>
        <div className="row-actions">
          {isAdmin && (
            <>
              <Link className="btn gold" href="/admin/users"><UserPlus size={16} aria-hidden="true" /> Kelola akun</Link>
              <Link className="btn on-side" href="/admin/modules">Kelola materi</Link>
            </>
          )}
          {!isAdmin && isInstructor && <Link className="btn gold" href="/classrooms">Kelas saya</Link>}
          {!isAdmin && !isInstructor && classrooms[0] && (
            <Link className="btn gold" href={`/classrooms/${classrooms[0].id}/materials`}>Lanjut belajar</Link>
          )}
        </div>
      </header>

      {admin && <Setup admin={admin} />}

      {admin && (
        <div className="kpis">
          <Kpi icon={Users} label="Siswa" value={admin.students} note={`${admin.instructors} instruktur`} href="/admin/users" />
          <Kpi icon={Layers} label="Kelas aktif" value={admin.classrooms} note={`${admin.competitions} bidang aktif`} href="/admin/classrooms" />
          <Kpi icon={FileText} label="Materi terbit" value={admin.published} note={`${admin.drafts} draf, ${admin.modules} modul`} href="/admin/modules" />
          <Kpi icon={ClipboardCheck} label="Belum dinilai" value={waiting} note="kelas aktif" />
        </div>
      )}
      {!admin && isInstructor && overview && (
        <div className="kpis">
          <Kpi icon={Layers} label="Kelas aktif" value={overview.classes.length} href="/classrooms" />
          <Kpi icon={GraduationCap} label="Siswa" value={overview.classes.reduce((total, item) => total + item.students_count, 0)} />
          <Kpi icon={Send} label="Kiriman masuk" value={overview.classes.reduce((total, item) => total + item.sent, 0)} />
          <Kpi icon={ClipboardCheck} label="Belum dinilai" value={waiting} />
        </div>
      )}

      {overview && (
        <>
          <div className="dash-grid">
            <ActivityChart title="Kiriman latihan" unit="kiriman" data={overview.activity} />
            <RecentSubmissions entries={overview.recent} />
          </div>
          <div className="section"><ClassProgress classes={overview.classes} href={classLink} /></div>
        </>
      )}

      {isInstructor && (
        <section className="section">
          <h2>Kelas yang Anda ajar</h2>
          {teaching.length === 0 && <p className="card muted">Belum ada kelas yang ditugaskan.</p>}
          <div className="module-grid">
            {teaching.map((classroom) => <TeachingClass key={classroom.id} classroom={classroom} />)}
          </div>
          {pending.length > 0 && (
            <article className="card mt-4">
              <h3><Inbox size={18} aria-hidden="true" /> Menunggu dinilai paling lama</h3>
              <ul className="feed">
                {pending.map((entry) => (
                  <li key={entry.id}>
                    <Link href={`/classrooms/${entry.classroom_id}/submissions/${entry.id}`}>
                      <span>
                        <strong>{entry.student.name}: {entry.item.title}</strong>
                        <small>{entry.classroom.name}, dikirim {new Date(entry.submitted_at).toLocaleDateString('id-ID')}</small>
                      </span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          )}
        </section>
      )}

      {isStudent && (
        <section className="section">
          <h2>Belajar Anda</h2>
          {classrooms.length === 0 ? (
            <div className="card empty">
              <GraduationCap size={28} aria-hidden="true" />
              <p>Anda belum terdaftar di kelas aktif. Hubungi admin atau instruktur.</p>
            </div>
          ) : (
            <>
              <StudentOverview classrooms={classrooms} activity={activity} />
              {classrooms.map((classroom) => <StudentClass key={classroom.id} classroom={classroom} />)}
            </>
          )}
        </section>
      )}
    </div>
  );
}
