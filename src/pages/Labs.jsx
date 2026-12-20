import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Check, ChevronDown, Clock, Search, Wrench } from 'lucide-react'
import Breadcrumbs from '../components/Breadcrumbs'
import ExerciseCard from '../components/ExerciseCard'
import MarkdownRenderer from '../components/MarkdownRenderer'
import PreviousNextNavigation from '../components/PreviousNextNavigation'
import ProgressIndicator from '../components/ProgressIndicator'
import TableOfContents from '../components/TableOfContents'
import { labs, monthName, recordActivity, roadmap, useStored } from '../lib/content'

export function LabList() {
  const [doneLabs] = useStored('itnsa-done-labs', [])
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [expandedMonth, setExpandedMonth] = useState(() => {
    const now = new Date()
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
  })

  const q = query.trim().toLowerCase()
  const finishedCount = labs.filter((l) => doneLabs.includes(l.slug)).length

  const filteredLabs = useMemo(() => {
    return labs.filter((lab) => {
      if (filter !== 'all' && lab.track !== filter) return false
      if (!q) return true
      return (
        lab.title.toLowerCase().includes(q) ||
        lab.summary.toLowerCase().includes(q) ||
        lab.tools.toLowerCase().includes(q)
      )
    })
  }, [filter, q])

  const labsByMonth = useMemo(() => {
    const groups = new Map()
    filteredLabs.forEach((lab) => {
      if (!groups.has(lab.month)) groups.set(lab.month, [])
      groups.get(lab.month).push(lab)
    })
    return [...groups.entries()]
  }, [filteredLabs])

  useEffect(() => {
    if (q || !expandedMonth || labsByMonth.length === 0) return
    if (!labsByMonth.some(([month]) => month === expandedMonth)) {
      setExpandedMonth(labsByMonth[0][0])
    }
  }, [expandedMonth, labsByMonth, q])

  const upcomingPractice = roadmap.filter((m) => m.praktik.length > 0 && m.id > '2026-12')

  return (
    <div className="shell page">
      <Breadcrumbs
        items={[
          { label: 'Beranda', to: '/' },
          { label: 'Latihan' },
        ]}
      />

      <div className="page-header">
        <span className="eyebrow">Latihan Hands-On · Praktik Terpisah dari Teori</span>
        <h1>Latihan ITNSA</h1>
        <p className="lead">
          Pilih latihan per bulan atau jalur, lalu buka soal untuk melihat tujuan dan kriteria penilaian.
        </p>
      </div>

      <div className="card lab-progress-banner">
        <ProgressIndicator
          label="Progres Latihan Tersedia"
          current={finishedCount}
          total={labs.length}
        />
      </div>

      <div className="materials-toolbar">
        <label className="materials-filter-select">
          <span>Jalur</span>
          <select
            aria-label="Filter jalur latihan"
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            <option value="all">Semua latihan</option>
            <option value="linux">Client Server Lab</option>
            <option value="network">Network Lab</option>
            <option value="devops">Infra Automation Lab</option>
          </select>
        </label>

        <label className="search-box">
          <Search size={15} aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari latihan"
            aria-label="Cari latihan"
          />
        </label>
      </div>

      {filteredLabs.length > 0 ? (
        q ? (
          <div className="module-grid">
            {filteredLabs.map((lab) => (
              <ExerciseCard key={lab.slug} lab={lab} isDone={doneLabs.includes(lab.slug)} compact />
            ))}
          </div>
        ) : (
          <div className="lab-month-list">
            {labsByMonth.map(([month, monthLabs]) => {
              const isOpen = expandedMonth === month

              return (
                <section className="lab-month-group" key={month}>
                  <button
                    type="button"
                    className="lab-month-toggle"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedMonth(isOpen ? null : month)}
                  >
                    <span className="lab-month-toggle-main">
                      <strong>{monthName(month)}</strong>
                      <span className="lab-month-count">{monthLabs.length} latihan</span>
                    </span>
                    <span className="lab-month-toggle-meta">
                      <span>{monthLabs.filter((lab) => doneLabs.includes(lab.slug)).length} selesai</span>
                      <ChevronDown size={16} className={isOpen ? 'rotated' : ''} aria-hidden="true" />
                    </span>
                  </button>
                  {isOpen && (
                    <div className="lab-month-content">
                      <div className="module-grid">
                        {monthLabs.map((lab) => (
                          <ExerciseCard
                            key={lab.slug}
                            lab={lab}
                            isDone={doneLabs.includes(lab.slug)}
                            compact
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </section>
              )
            })}
          </div>
        )
      ) : (
        <div className="card empty-card">
          <p className="muted">Tidak ada soal lab yang cocok dengan filter atau pencarian saat ini.</p>
        </div>
      )}

      {upcomingPractice.length > 0 && (
        <section className="section-block" aria-labelledby="upcoming-labs-heading">
          <details className="upcoming-practice-details">
            <summary>
              <span id="upcoming-labs-heading">Agenda praktik bulan berikutnya ({upcomingPractice.length} bulan)</span>
              <ChevronDown size={16} aria-hidden="true" />
            </summary>
            <div className="upcoming-practice-content">
              <p className="muted">Rencana praktikum terjadwal sesuai roadmap.</p>
              <div className="upcoming-lab-list">
                {upcomingPractice.map((m) => (
                  <div className="card upcoming-lab-item" key={m.id}>
                    <div className="upcoming-lab-head">
                      <span className="month-pill">{monthName(m.id)}</span>
                      <span className="roadmap-status status-planned">Terjadwal</span>
                    </div>
                    <strong>{m.title}</strong>
                    <ul>
                      {m.praktik.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </details>
        </section>
      )}
    </div>
  )
}

export function LabDetail() {
  const { slug } = useParams()
  const index = labs.findIndex((l) => l.slug === slug)
  const lab = labs[index]
  const [doneLabs, , toggle] = useStored('itnsa-done-labs', [])
  const articleRef = useRef(null)
  const [headings, setHeadings] = useState([])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    if (lab) {
      recordActivity({
        type: 'lab',
        id: lab.slug,
        title: lab.title,
        action: 'Membuka lab',
        path: `/lab/${lab.slug}`,
      })
    }
  }, [slug, lab])

  useEffect(() => {
    if (!articleRef.current) {
      setHeadings([])
      return
    }
    const nodes = [...articleRef.current.querySelectorAll('.markdown h2, .markdown h3')]
    setHeadings(
      nodes.map((el, i) => ({
        key: `${i}-${el.textContent}`,
        text: el.textContent,
        level: el.tagName.toLowerCase(),
        el,
      })),
    )
  }, [lab])

  if (!lab) {
    return (
      <div className="shell page">
        <div className="card not-found-card">
          <h1>Soal lab tidak ditemukan</h1>
          <p className="muted">Lab yang kamu cari belum tersedia atau tautannya berubah.</p>
          <Link className="btn primary" to="/lab">
            <ArrowLeft size={15} aria-hidden="true" /> Kembali ke daftar lab
          </Link>
        </div>
      </div>
    )
  }

  const isDone = doneLabs.includes(lab.slug)
  const prev = labs[index - 1]
  const next = labs[index + 1]

  function handleCompleteToggle() {
    toggle(lab.slug)
    if (!isDone) {
      recordActivity({
        type: 'lab',
        id: lab.slug,
        title: lab.title,
        action: 'Menyelesaikan lab',
        path: `/lab/${lab.slug}`,
      })
    }
  }

  return (
    <div className="shell reader-wrap">
      <Breadcrumbs
        items={[
          { label: 'Beranda', to: '/' },
          { label: 'Latihan', to: '/lab' },
          { label: lab.title },
        ]}
      />

      <div className="reader reader-lab">
        <article className="reader-article" ref={articleRef}>
          <div className="article-meta">
            <span className={`module-badge module-badge-${lab.track}`}>
              <Wrench size={13} aria-hidden="true" />
              {lab.track === 'network'
                ? 'Network Lab'
                : lab.track === 'devops'
                  ? 'Infra Automation Lab'
                  : 'Client Server Lab'}
            </span>
            <span className="month-pill">{monthName(lab.month)}</span>
            <span className="meta-chip"><Clock size={12} aria-hidden="true" /> {lab.duration}</span>
            <span className="meta-chip">{lab.difficulty}</span>
          </div>

          <h1>{lab.title}</h1>
          {lab.summary && <p className="article-lead">{lab.summary}</p>}

          {lab.tools && (
            <div className="prereq-strip">
              <strong>Alat &amp; Lingkungan:</strong> {lab.tools}
            </div>
          )}

          <div key={lab.slug}>
            <MarkdownRenderer
              content={lab.body}
              checklistKey={`itnsa-lab-checks-${lab.slug}`}
            />
          </div>

          <div className="article-complete-bar">
            <div>
              <strong>Seluruh verifikasi lab sudah lulus?</strong>
              <p className="muted small">Tandai lab ini selesai untuk mencatat kesiapan praktikmu.</p>
            </div>
            <button
              type="button"
              className={isDone ? 'btn secondary' : 'btn primary'}
              onClick={handleCompleteToggle}
            >
              <Check size={16} aria-hidden="true" />
              {isDone ? 'Lab sudah lulus (batalkan)' : 'Tandai lab selesai'}
            </button>
          </div>

          <PreviousNextNavigation
            prev={prev ? { to: `/lab/${prev.slug}`, title: prev.title, kicker: 'Lab sebelumnya' } : null}
            next={next ? { to: `/lab/${next.slug}`, title: next.title, kicker: 'Lab berikutnya' } : null}
          />
        </article>

        <TableOfContents headings={headings} />
      </div>
    </div>
  )
}
