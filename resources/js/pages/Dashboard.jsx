import { Link, usePage } from '@inertiajs/react';
import {
  BookOpen, ClipboardCheck, FileText, GraduationCap, Layers, ListChecks, Map, Send, Shapes, Users,
} from 'lucide-react';
import { MenuCard } from '../components/MenuCard';
import { Page } from '../components/Page';
import { StatTile } from '../components/StatTile';

function StudentClass({ classroom }) {
  const percent = classroom.exercises ? Math.round((classroom.submitted / classroom.exercises) * 100) : 0;
  const base = `/classrooms/${classroom.id}`;

  return (
    <article className="card class-card">
      <div>
        <span className="chip">{classroom.competition}</span>
        <h3>{classroom.name} · {classroom.period}</h3>
      </div>

      <div>
        <div className="progress-label">
          <span>Latihan dikirim</span>
          <strong>{classroom.submitted} / {classroom.exercises}</strong>
        </div>
        <div className="progress" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}
          aria-label="Latihan dikirim">
          <span style={{ width: `${percent}%` }} />
        </div>
        <p className="muted small">{classroom.graded} sudah dinilai</p>
      </div>

      {classroom.recent.length > 0 && (
        <ul className="score-list">
          {classroom.recent.map((entry) => (
            <li key={entry.item_id}>
              <Link href={`${base}/materials/${entry.item_id}`}>{entry.title}</Link>
              <strong>{entry.score}</strong>
            </li>
          ))}
        </ul>
      )}

      <div className="row-actions card-actions">
        <Link className="btn primary" href={`${base}/materials`}><BookOpen size={16} aria-hidden="true" /> Materi</Link>
        <Link className="btn secondary" href={`${base}/roadmap`}><Map size={16} aria-hidden="true" /> Roadmap</Link>
      </div>
    </article>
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
        <Link className="btn secondary" href={`${base}/grades`}>Rekap nilai</Link>
        <Link className="btn secondary" href={base}>Siswa</Link>
        <Link className="btn secondary" href={`${base}/materials`}>Materi</Link>
        <Link className="btn secondary" href={`${base}/roadmap`}>Roadmap</Link>
      </div>
    </article>
  );
}

export default function Dashboard({ name, classrooms, teaching, admin }) {
  const { auth } = usePage().props;
  const roles = [auth.user.isAdmin && 'Admin', auth.user.isInstructor && 'Instruktur', auth.user.isStudent && 'Siswa']
    .filter(Boolean);

  return (
    <Page wide title={`Halo, ${name}`} eyebrow={roles.join(' · ') || 'Beranda'}
      lead="Ringkasan kegiatan Anda di LMS LKS TJK.">
      {auth.user.isStudent && (
        <section className="section">
          <h2>Kelas yang Anda ikuti</h2>
          {classrooms.length === 0 && (
            <div className="card empty">
              <GraduationCap size={28} aria-hidden="true" />
              <p>Anda belum terdaftar di kelas aktif. Hubungi admin atau instruktur.</p>
            </div>
          )}
          <div className="module-grid">
            {classrooms.map((classroom) => <StudentClass key={classroom.id} classroom={classroom} />)}
          </div>
        </section>
      )}

      {auth.user.isInstructor && (
        <section className="section">
          <h2>Kelas yang Anda ajar</h2>
          {teaching.length === 0 && <p className="card muted">Belum ada kelas yang ditugaskan.</p>}
          <div className="module-grid">
            {teaching.map((classroom) => <TeachingClass key={classroom.id} classroom={classroom} />)}
          </div>
        </section>
      )}

      {admin && (
        <section className="section">
          <h2>Ringkasan LMS</h2>
          <div className="stat-grid">
            <StatTile icon={Users} value={admin.students} label="Siswa" />
            <StatTile icon={GraduationCap} value={admin.instructors} label="Instruktur" />
            <StatTile icon={Shapes} value={admin.competitions} label="Bidang aktif" />
            <StatTile icon={Layers} value={admin.classrooms} label="Kelas aktif" />
            <StatTile icon={FileText} value={admin.published} label="Materi terbit" />
            <StatTile icon={ClipboardCheck} value={admin.ungraded} label="Belum dinilai" />
          </div>
          {admin.drafts > 0 && <p className="muted small">{admin.drafts} materi masih draf.</p>}
          <div className="module-grid">
            <MenuCard href="/admin/competitions" icon={Shapes} title="Bidang" text="Bidang lomba dan roadmapnya." />
            <MenuCard href="/admin/classrooms" icon={Layers} title="Kelas" text="Kelas, instruktur, dan modul." />
            <MenuCard href="/admin/modules" icon={ListChecks} title="Materi" text="Modul, materi, dan latihan." />
            <MenuCard href="/admin/users" icon={Send} title="Akun" text="Buat akun dan atur peran." />
          </div>
        </section>
      )}
    </Page>
  );
}
