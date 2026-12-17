import { Link } from 'react-router-dom'
import { ArrowRight, Check, Network, Terminal } from 'lucide-react'
import { competencies, modules, monthName, roadmap, useStored } from '../lib/content'

const moduleIcons = {
  network: Network,
  linux: Terminal,
}

export default function Home() {
  const [doneLessons] = useStored('itnsa-done-lessons', [])
  const [doneCompetencies] = useStored('itsna-training-progress-v1', [])

  const now = new Date()
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
  const current = roadmap.find((m) => m.id === today) || roadmap[0]

  const totalLessons = modules.reduce((sum, m) => sum + m.lessons.length, 0)
  const finishedLessons = modules.reduce(
    (sum, m) => sum + m.lessons.filter((l) => doneLessons.includes(`${m.id}/${l.slug}`)).length,
    0,
  )

  return (
    <div className="shell page">
      <section className="home-intro">
        <span className="eyebrow">Persiapan LKS SMK · Target Mei 2027</span>
        <h1>Pusat Belajar ITNSA</h1>
        <p className="lead">
          Materi dibagi ke dalam dua modul inti — Network Infrastructure dan Linux Environment.
          Pelajari tiap sub bab secara berurutan, praktikkan di lab, lalu tandai progresnya.
        </p>

        <div className="summary-strip" aria-label="Ringkasan progres belajar">
          <div className="summary-item">
            <span className="summary-label">Sub Bab Selesai</span>
            <strong>{finishedLessons} / {totalLessons}</strong>
          </div>
          <div className="summary-item">
            <span className="summary-label">Kompetensi Lab</span>
            <strong>{doneCompetencies.length} / {competencies.length}</strong>
          </div>
          <div className="summary-item">
            <span className="summary-label">Fokus Bulan Ini</span>
            <strong>{current ? monthName(current.id) : '-'}</strong>
          </div>
        </div>
      </section>

      <section className="section-block" aria-labelledby="modul-heading">
        <div className="section-top">
          <div>
            <h2 id="modul-heading">Modul Pembelajaran</h2>
            <p className="muted">Pilih modul untuk mulai membaca sub bab atau melanjutkan materi terakhir.</p>
          </div>
          <Link className="text-link" to="/materi">
            Lihat semua materi <ArrowRight size={15} />
          </Link>
        </div>

        <div className="module-grid">
          {modules.map((mod, index) => {
            const Icon = moduleIcons[mod.id] || Network
            const finished = mod.lessons.filter((l) => doneLessons.includes(`${mod.id}/${l.slug}`)).length
            const next = mod.lessons.find((l) => !doneLessons.includes(`${mod.id}/${l.slug}`)) || mod.lessons[0]
            const pct = mod.lessons.length ? Math.round((finished / mod.lessons.length) * 100) : 0

            return (
              <section className="card module-card" key={mod.id}>
                <div className="module-card-head">
                  <span className={`module-badge module-badge-${mod.id}`}>
                    <Icon size={16} aria-hidden="true" />
                    Modul {index + 1}
                  </span>
                  <span className="muted small">{finished}/{mod.lessons.length} selesai</span>
                </div>

                <h3>{mod.title}</h3>
                <p className="muted">{mod.summary}</p>

                <div className="progress-track" aria-hidden="true">
                  <div className="progress-fill" style={{ width: `${pct}%` }} />
                </div>

                {mod.lessons.length > 0 ? (
                  <ol className="lesson-preview-list">
                    {mod.lessons.slice(0, 4).map((l, i) => {
                      const isDone = doneLessons.includes(`${mod.id}/${l.slug}`)
                      return (
                        <li key={l.slug}>
                          <Link to={`/materi/${mod.id}/${l.slug}`}>
                            <span className="lesson-num">{index + 1}.{i + 1}</span>
                            <span className="lesson-name">{l.title}</span>
                            {isDone && <Check size={14} className="done-icon" aria-label="Selesai" />}
                          </Link>
                        </li>
                      )
                    })}
                  </ol>
                ) : (
                  <p className="muted small">Belum ada sub bab tersedia.</p>
                )}

                <div className="module-card-foot">
                  <Link className="btn primary" to={next ? `/materi/${mod.id}/${next.slug}` : '/materi'}>
                    {next ? (finished > 0 ? 'Lanjutkan belajar' : 'Mulai modul') : 'Buka daftar materi'}
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </section>
            )
          })}
        </div>
      </section>

      {current && (
        <section className="section-block" aria-labelledby="target-heading">
          <div className="card current-month-card">
            <div className="current-month-head">
              <div>
                <span className="eyebrow">{current.phase} · {monthName(current.id)}</span>
                <h2 id="target-heading">{current.title}</h2>
              </div>
              <Link className="btn secondary" to="/roadmap">
                Buka roadmap lengkap <ArrowRight size={15} />
              </Link>
            </div>

            <div className="track-cols">
              {modules.map((mod) => (
                <div className="track-col" key={mod.id}>
                  <h4>
                    <span className={`mod-dot mod-dot-${mod.id}`} aria-hidden="true" />
                    {mod.title}
                  </h4>
                  <ul>
                    {(current[mod.id] || []).map((topic) => (
                      <li key={topic}>{topic}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {current.output && (
              <div className="deliverable">
                <strong>Target Output Bulan Ini</strong>
                <p>{current.output}</p>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  )
}
