import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Calendar, Check, Clock, GitBranch, History, Network, Terminal, Wrench } from 'lucide-react'
import ExerciseCard from '../components/ExerciseCard'
import ProgressIndicator from '../components/ProgressIndicator'
import {
  competencies,
  formatRelativeTime,
  getRecentActivity,
  labs,
  modules,
  monthName,
  roadmap,
  useStored,
} from '../lib/content'

const moduleIcons = {
  linux: Terminal,
  network: Network,
  troubleshooting: Wrench,
  devops: GitBranch,
}

export default function Home() {
  const [doneLessons] = useStored('itnsa-done-lessons', [])
  const [doneLabs] = useStored('itnsa-done-labs', [])
  const [doneCompetencies] = useStored('itsna-training-progress-v1', [])

  const now = new Date()
  const todayId = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
  const currentMonthIndex = Math.max(0, roadmap.findIndex((m) => m.id === todayId))
  const currentMonth = roadmap[currentMonthIndex] || roadmap[0]

  const orderedModules = ['linux', 'network']
    .map((id) => modules.find((m) => m.id === id))
    .filter(Boolean)

  const allLessons = modules.flatMap((m) => m.lessons)
  const finishedLessonsCount = allLessons.filter((l) => doneLessons.includes(`${l.module}/${l.slug}`)).length
  const finishedLabsCount = labs.filter((l) => doneLabs.includes(l.slug)).length
  const finishedCompCount = competencies.filter((c) => doneCompetencies.includes(c.id)).length

  // Rekomendasi sub bab berikutnya yang belum selesai
  const nextLesson = allLessons.find((l) => !doneLessons.includes(`${l.module}/${l.slug}`)) || allLessons[0]
  const nextLessonModule = nextLesson ? modules.find((m) => m.id === nextLesson.module) : null
  const nextLab = labs.find((l) => !doneLabs.includes(l.slug)) || labs[0]

  // Hitung sisa bulan menuju target Mei 2027
  const targetDate = new Date(2027, 4, 1)
  const monthsRemaining = Math.max(
    0,
    (targetDate.getFullYear() - now.getFullYear()) * 12 + (targetDate.getMonth() - now.getMonth()),
  )

  const recentActivity = getRecentActivity()

  return (
    <div className="shell page">
      {/* Compact Welcome Header */}
      <section className="dashboard-header">
        <div className="dashboard-header-main">
          <span className="eyebrow">
            Persiapan LKS SMK ITNSA · Target Mei 2027 ({monthsRemaining} bulan tersisa)
          </span>
          <h1>Dasbor Belajar ITNSA</h1>
          <p className="lead">
            Kuasai dua modul inti Linux dan Network untuk tingkat Kabupaten, lalu lanjutkan pengantar Troubleshooting dan DevOps untuk tingkat Provinsi.
          </p>
        </div>

        <div className="summary-strip" aria-label="Ringkasan progres belajar">
          <div className="summary-item">
            <span className="summary-label">Materi Sub Bab</span>
            <strong>{finishedLessonsCount} / {allLessons.length}</strong>
            <small className="muted">sub bab selesai</small>
          </div>
          <div className="summary-item">
            <span className="summary-label">Latihan</span>
            <strong>{finishedLabsCount} / {labs.length}</strong>
            <small className="muted">lab lulus uji</small>
          </div>
          <div className="summary-item">
            <span className="summary-label">Kompetensi Lomba</span>
            <strong>{finishedCompCount} / {competencies.length}</strong>
            <small className="muted">kompetensi siap</small>
          </div>
          <div className="summary-item">
            <span className="summary-label">Fase Saat Ini</span>
            <strong>{currentMonth ? currentMonth.phase : '-'}</strong>
            <small className="muted">{currentMonth ? monthName(currentMonth.id) : ''}</small>
          </div>
        </div>
      </section>

      {/* Continue Learning & Recommended Next Step */}
      <section className="section-block" aria-labelledby="continue-heading">
        <div className="continue-grid">
          {nextLesson && nextLessonModule && (
            <div className="card continue-card">
              <div className="continue-card-top">
                <span className="eyebrow">
                  {finishedLessonsCount > 0 ? 'Lanjutkan Belajar' : 'Mulai Dari Sini · Rekomendasi'}
                </span>
                <span className={`module-badge module-badge-${nextLessonModule.id}`}>
                  {nextLessonModule.title}
                </span>
              </div>
              <h2 id="continue-heading">{nextLesson.title}</h2>
              <p className="muted">{nextLesson.summary}</p>
              <div className="continue-meta">
                <span className="meta-chip"><Clock size={13} aria-hidden="true" /> {nextLesson.duration}</span>
                <span className="meta-chip">{nextLesson.difficulty}</span>
                <span className="month-pill">{monthName(nextLesson.month)}</span>
              </div>
              <div className="continue-actions">
                <Link className="btn primary" to={`/materi/${nextLesson.module}/${nextLesson.slug}`}>
                  <BookOpen size={15} aria-hidden="true" />
                  {finishedLessonsCount > 0 ? 'Lanjutkan materi' : 'Mulai pelajari'}
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link className="btn secondary" to="/materi">
                  Lihat semua modul
                </Link>
              </div>
            </div>
          )}

          {nextLab && (
            <div className="card next-lab-card">
              <span className="eyebrow">Latihan Terdekat</span>
              <h3>{nextLab.title}</h3>
              <p className="muted">{nextLab.summary}</p>
              <div className="continue-meta">
                <span className="meta-chip"><Clock size={13} aria-hidden="true" /> {nextLab.duration}</span>
                <span className="meta-chip">{nextLab.difficulty}</span>
              </div>
              <div className="continue-actions">
                <Link className="btn secondary" to={`/lab/${nextLab.slug}`}>
                  <Wrench size={15} aria-hidden="true" /> Kerjakan soal lab
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Two Primary Learning Tracks */}
      <section className="section-block" aria-labelledby="tracks-heading">
        <div className="section-top">
          <div>
            <h2 id="tracks-heading">Jalur Pembelajaran Utama</h2>
            <p className="muted">Dua modul inti tingkat Kabupaten berjalan paralel hingga Mei 2027. Pengantar modul Provinsi tersedia setelahnya.</p>
          </div>
          <Link className="text-link" to="/materi">
            Buka semua materi <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="module-grid">
          {orderedModules.map((mod) => {
            const Icon = moduleIcons[mod.id] || Terminal
            const finished = mod.lessons.filter((l) => doneLessons.includes(`${mod.id}/${l.slug}`)).length
            const next = mod.lessons.find((l) => !doneLessons.includes(`${mod.id}/${l.slug}`)) || mod.lessons[0]

            return (
              <section className="card module-card" key={mod.id}>
                <div className="module-card-head">
                  <span className={`module-badge module-badge-${mod.id}`}>
                    <Icon size={15} aria-hidden="true" />
                    {mod.shortTitle}
                  </span>
                  <span className="meta-chip">{mod.difficulty}</span>
                </div>

                <h3>{mod.title}</h3>
                <p className="muted">{mod.summary}</p>

                <ProgressIndicator
                  label={`${mod.syllabus.length} topik kurikulum · ${mod.lessons.length} sub bab tersedia`}
                  current={finished}
                  total={mod.lessons.length}
                />

                {mod.lessons.length > 0 && (
                  <ol className="lesson-preview-list">
                    {mod.lessons.map((l, i) => {
                      const isDone = doneLessons.includes(`${mod.id}/${l.slug}`)
                      return (
                        <li key={l.slug}>
                          <Link to={`/materi/${mod.id}/${l.slug}`}>
                            <span className="lesson-num">0{i + 1}</span>
                            <span className="lesson-name">{l.title}</span>
                            {isDone && <Check size={14} className="done-icon" aria-label="Selesai" />}
                          </Link>
                        </li>
                      )
                    })}
                  </ol>
                )}

                <div className="module-card-foot">
                  <Link className="btn primary" to={next ? `/materi/${mod.id}/${next.slug}` : '/materi'}>
                    {next ? (finished > 0 ? 'Lanjutkan jalur ini' : 'Mulai belajar') : 'Lihat silabus'}
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </section>
            )
          })}
        </div>
      </section>

      {/* Learning Roadmap Overview */}
      <section className="section-block" aria-labelledby="roadmap-overview-heading">
        <div className="section-top">
          <div>
            <h2 id="roadmap-overview-heading">Ringkasan Roadmap (Des 2026 – Jun 2027)</h2>
            <p className="muted">Posisi belajarmu pada tahap Kabupaten dan pengantar tahap Provinsi dalam roadmap 7 bulan.</p>
          </div>
          <Link className="text-link" to="/roadmap">
            Detail roadmap <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="roadmap-strip">
          {roadmap.map((m, idx) => {
            const isCurrent = currentMonth?.id === m.id
            const isPast = idx < currentMonthIndex
            return (
              <Link
                to="/roadmap"
                key={m.id}
                className={`roadmap-step ${isCurrent ? 'is-current' : ''} ${isPast ? 'is-past' : ''}`}
              >
                <div className="roadmap-step-top">
                  <span className="roadmap-step-month">
                    <Calendar size={12} aria-hidden="true" /> {monthName(m.id)}
                  </span>
                  {isCurrent && <span className="current-pill">Aktif</span>}
                </div>
                <strong>{m.title}</strong>
                <small className="muted">{m.tingkat ? `Tahap ${m.tingkat} · ` : ''}{m.phase}</small>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Practical Exercises & Recent Activity */}
      <section className="section-block dashboard-bottom-grid">
        <div>
          <div className="section-top">
            <div>
              <h2>Latihan Tersedia</h2>
              <p className="muted">Uji kemampuan konfigurasi langsung di VM dan simulator jaringan.</p>
            </div>
            <Link className="text-link" to="/lab">
              Semua latihan <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="lab-stack">
            {labs.slice(0, 2).map((lab) => (
              <ExerciseCard key={lab.slug} lab={lab} isDone={doneLabs.includes(lab.slug)} />
            ))}
          </div>
        </div>

        <div>
          <div className="section-top">
            <div>
              <h2>Aktivitas Belajar Terbaru</h2>
              <p className="muted">Catatan materi, lab, dan kompetensi terakhir di perangkat ini.</p>
            </div>
          </div>

          <div className="card activity-card">
            {recentActivity.length > 0 ? (
              <ul className="activity-list">
                {recentActivity.map((act, idx) => (
                  <li key={`${act.id}-${act.action}-${idx}`}>
                    <Link to={act.path || '/'}>
                      <span className="activity-icon" aria-hidden="true">
                        <History size={14} />
                      </span>
                      <span className="activity-info">
                        <strong>{act.action}: {act.title}</strong>
                        <small className="muted">{formatRelativeTime(act.at)}</small>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="activity-empty">
                <p className="muted">
                  Belum ada aktivitas belajar tercatat. Buka salah satu materi atau latihan untuk mulai merekam progresmu.
                </p>
                <Link className="text-link" to="/materi">
                  Mulai dari Modul 1 <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
