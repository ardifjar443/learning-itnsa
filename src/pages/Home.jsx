import { Link } from 'react-router-dom'
import { ArrowRight, Calendar, Check, Clock, GitBranch, History, Network, Terminal, Wrench } from 'lucide-react'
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

  const nextLab = labs.find((l) => !doneLabs.includes(l.slug)) || labs[0]

  const recentActivity = getRecentActivity()

  return (
    <div className="shell page">
      <section className="dashboard-header">
        <div className="dashboard-header-main">
          <span className="eyebrow">Persiapan LKS ITNSA · Target Kabupaten Mei 2027</span>
          <h1>Persiapan LKS ITNSA 2027</h1>
          <p className="lead">
            Kuasai Client Server Environment (fokus Linux) dan Network Systems - Cisco Packet Tracer untuk Kabupaten, lalu lanjutkan pengantar Network Troubleshooting - Packet Tracer dan Infrastructure Programmable &amp; Automation di Provinsi.
          </p>
        </div>

        {currentMonth && (
          <div className="card roadmap-focus-card">
            <div className="roadmap-focus-top">
              <span className="roadmap-focus-kicker">Roadmap berjalan</span>
              <span className="roadmap-focus-level">{currentMonth.tingkat}</span>
            </div>
            <div className="roadmap-focus-content">
              <span className="roadmap-focus-period">
                <Calendar size={14} aria-hidden="true" />
                {monthName(currentMonth.id)}
              </span>
              <h2>{currentMonth.title}</h2>
              <p>{currentMonth.tujuan}</p>
            </div>
            <div className="roadmap-focus-bottom">
              <div className="roadmap-focus-position">
                <span>Bulan {currentMonthIndex + 1} dari {roadmap.length}</span>
                <div className="roadmap-focus-track" aria-hidden="true">
                  <span style={{ width: `${((currentMonthIndex + 1) / roadmap.length) * 100}%` }} />
                </div>
              </div>
              <Link className="btn primary roadmap-focus-action" to="/roadmap">
                Lihat roadmap
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}

        <div className="summary-strip" aria-label="Ringkasan progres belajar">
          <div className="summary-item">
            <span className="summary-label">Materi selesai</span>
            <strong>{finishedLessonsCount} / {allLessons.length}</strong>
            <small className="muted">sub bab selesai</small>
          </div>
          <div className="summary-item">
            <span className="summary-label">Latihan lulus</span>
            <strong>{finishedLabsCount} / {labs.length}</strong>
            <small className="muted">lab lulus uji</small>
          </div>
          <div className="summary-item">
            <span className="summary-label">Kompetensi</span>
            <strong>{finishedCompCount} / {competencies.length}</strong>
            <small className="muted">kompetensi siap</small>
          </div>
          <div className="summary-item">
            <span className="summary-label">Tahap saat ini</span>
            <strong>{currentMonth ? currentMonth.tingkat : '-'}</strong>
            <small className="muted">{currentMonth ? `${monthName(currentMonth.id)} · ${currentMonth.phase}` : ''}</small>
          </div>
        </div>
      </section>

      <section className="section-block next-lab-section" aria-labelledby="next-lab-heading">
        <div className="section-top">
          <div>
            <h2 id="next-lab-heading">Latihan terdekat</h2>
            <p className="muted">Uji materi yang sedang dipelajari dengan praktik terarah.</p>
          </div>
          <Link className="text-link" to="/lab">
            Semua latihan <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
        {nextLab && (
          <div className="card next-lab-card">
            <span className="eyebrow">Rekomendasi berikutnya</span>
            <h3>{nextLab.title}</h3>
            <p className="muted">{nextLab.summary}</p>
            <div className="continue-meta">
              <span className="meta-chip"><Clock size={13} aria-hidden="true" /> {nextLab.duration}</span>
              <span className="meta-chip">{nextLab.difficulty}</span>
            </div>
            <div className="continue-actions">
              <Link className="btn secondary" to={`/lab/${nextLab.slug}`}>
                <Wrench size={15} aria-hidden="true" /> Kerjakan latihan
              </Link>
            </div>
          </div>
        )}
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
            const remaining = mod.lessons.filter((l) => !doneLessons.includes(`${mod.id}/${l.slug}`))
            const previewLessons = remaining.length > 0 ? remaining.slice(0, 3) : mod.lessons.slice(0, 3)
            const next = remaining[0] || mod.lessons[0]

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
                    {previewLessons.map((l) => {
                      const i = mod.lessons.findIndex((lesson) => lesson.slug === l.slug)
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
                {mod.lessons.length > previewLessons.length && (
                  <Link className="module-more-link" to="/materi">
                    Lihat semua {mod.lessons.length} materi
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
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
                <span className="roadmap-step-info">
                  <strong>{m.title}</strong>
                  <small className="muted">{m.tingkat ? `Tahap ${m.tingkat} · ` : ''}{m.phase}</small>
                </span>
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
