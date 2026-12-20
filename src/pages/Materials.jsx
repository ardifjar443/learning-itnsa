import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Check, ChevronDown, Clock, List, Search } from 'lucide-react'
import Breadcrumbs from '../components/Breadcrumbs'
import LessonCard from '../components/LessonCard'
import MarkdownRenderer from '../components/MarkdownRenderer'
import ModuleNavigation from '../components/ModuleNavigation'
import PreviousNextNavigation from '../components/PreviousNextNavigation'
import ProgressIndicator from '../components/ProgressIndicator'
import TableOfContents from '../components/TableOfContents'
import { modules, monthName, recordActivity, useStored } from '../lib/content'

export function MaterialList() {
  const [done] = useStored('itnsa-done-lessons', [])
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [expandedModules, setExpandedModules] = useState({})
  const [expandedSyllabus, setExpandedSyllabus] = useState({})

  const q = query.trim().toLowerCase()

  const orderedModules = useMemo(() => {
    return modules
      .filter((m) => filter === 'all' || filter === m.id)
      .map((mod) => {
        const modNumber = modules.findIndex((m) => m.id === mod.id) + 1
        const filteredLessons = mod.lessons.filter((l) => {
          if (!q) return true
          return (
            l.title.toLowerCase().includes(q) ||
            l.summary.toLowerCase().includes(q) ||
            l.body.toLowerCase().includes(q)
          )
        })
        return { ...mod, modNumber, filteredLessons }
      })
      .filter((mod) => !q || mod.filteredLessons.length > 0)
  }, [filter, q])

  const toggleSyllabus = (id) => {
    setExpandedSyllabus((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div className="shell page">
      <Breadcrumbs items={[{ label: 'Beranda', to: '/' }, { label: 'Materi' }]} />

      <div className="page-header">
        <span className="eyebrow">Kurikulum Belajar · Kabupaten dan Provinsi</span>
        <h1>Materi Pembelajaran</h1>
        <p className="lead">
          Jelajahi subbab per modul atau cari materi berdasarkan judul, ringkasan, dan isi.
        </p>
      </div>

      <div className="materials-toolbar">
        <label className="materials-filter-select">
          <span>Modul</span>
          <select
            aria-label="Filter modul"
            value={filter}
            onChange={(event) => {
              setFilter(event.target.value)
              setExpandedModules({})
            }}
          >
            <option value="all">Semua Modul</option>
            {modules.map((mod) => <option key={mod.id} value={mod.id}>{mod.shortTitle}</option>)}
          </select>
        </label>

        <label className="search-box">
          <Search size={15} aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setExpandedModules({})
            }}
            placeholder="Cari materi"
            aria-label="Cari materi"
          />
        </label>
      </div>

      {orderedModules.length > 0 ? (
        <div className="tracks-stack">
          {orderedModules.map((mod) => {
            const finishedCount = mod.lessons.filter((l) => done.includes(`${mod.id}/${l.slug}`)).length
            const isOpen = Object.prototype.hasOwnProperty.call(expandedModules, mod.id)
              ? expandedModules[mod.id]
              : Boolean(q || filter === mod.id)

            return (
              <section className="card track-section" key={mod.id}>
                <button
                  type="button"
                  className="track-section-toggle"
                  aria-expanded={isOpen}
                  onClick={() => setExpandedModules((previous) => ({
                    ...previous,
                    [mod.id]: !isOpen,
                  }))}
                >
                  <span className="track-section-toggle-main">
                    <strong>{mod.title}</strong>
                  </span>
                  <span className="track-section-toggle-meta">
                    <span>{q ? `${mod.filteredLessons.length} hasil` : `${mod.lessons.length} subbab`}</span>
                    <span>{finishedCount}/{mod.lessons.length} selesai</span>
                    <ChevronDown size={16} className={isOpen ? 'rotated' : ''} aria-hidden="true" />
                  </span>
                </button>

                {isOpen && (
                  <div className="track-section-content">
                    <div className="track-section-head">
                      <p className="muted">{mod.summary}</p>
                      <div className="track-progress-box">
                        <ProgressIndicator
                          label="Progres sub bab tersedia"
                          current={finishedCount}
                          total={mod.lessons.length}
                        />
                      </div>
                    </div>

                    <div className="track-lessons-block">
                      <h3>Subbab tersedia ({mod.filteredLessons.length})</h3>
                      <div className="lesson-cards-stack">
                        {mod.filteredLessons.map((lesson) => {
                          const realIndex = mod.lessons.findIndex((item) => item.slug === lesson.slug)
                          return (
                            <LessonCard
                              key={lesson.slug}
                              moduleId={mod.id}
                              moduleNumber={mod.modNumber}
                              index={realIndex}
                              lesson={lesson}
                              isDone={done.includes(`${mod.id}/${lesson.slug}`)}
                            />
                          )
                        })}
                      </div>
                    </div>

                    {mod.syllabus.length > 0 && (
                      <div className="syllabus-block">
                        <button
                          type="button"
                          className="syllabus-toggle"
                          onClick={() => toggleSyllabus(mod.id)}
                          aria-expanded={Boolean(expandedSyllabus[mod.id])}
                        >
                          <span>Peta topik kurikulum ({mod.syllabus.length})</span>
                          <ChevronDown
                            size={16}
                            className={expandedSyllabus[mod.id] ? 'rotated' : ''}
                            aria-hidden="true"
                          />
                        </button>

                        {expandedSyllabus[mod.id] && (
                          <ol className="syllabus-list">
                            {mod.syllabus.map((topic, idx) => (
                              <li key={topic}>
                                <span className="syllabus-num">{String(idx + 1).padStart(2, '0')}</span>
                                <span>{topic}</span>
                              </li>
                            ))}
                          </ol>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </section>
            )
          })}
        </div>
      ) : (
        <div className="card empty-card">
          <p className="muted">Tidak ada materi yang cocok dengan pencarian ini.</p>
        </div>
      )}
    </div>
  )
}

export function MaterialDetail() {
  const { track, slug } = useParams()
  const modIndex = modules.findIndex((m) => m.id === track)
  const mod = modules[modIndex]
  const index = mod ? mod.lessons.findIndex((l) => l.slug === slug) : -1
  const lesson = mod?.lessons[index]
  const [done, , toggle] = useStored('itnsa-done-lessons', [])
  const articleRef = useRef(null)
  const [headings, setHeadings] = useState([])
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    setMobileMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'auto' })
    if (lesson) {
      recordActivity({
        type: 'lesson',
        id: `${track}/${slug}`,
        title: lesson.title,
        action: 'Membaca materi',
        path: `/materi/${track}/${slug}`,
      })
    }
  }, [track, slug, lesson])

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
  }, [lesson])

  if (!lesson) {
    return (
      <div className="shell page">
        <div className="card not-found-card">
          <h1>Materi tidak ditemukan</h1>
          <p className="muted">Sub bab yang kamu cari belum tersedia atau tautannya berubah.</p>
          <Link className="btn primary" to="/materi">
            <ArrowLeft size={15} aria-hidden="true" /> Kembali ke daftar materi
          </Link>
        </div>
      </div>
    )
  }

  const id = `${track}/${slug}`
  const isDone = done.includes(id)
  const prev = mod.lessons[index - 1]
  const next = mod.lessons[index + 1]
  const nextModule = modules.slice(modIndex + 1).find((m) => m.lessons.length > 0)

  function handleCompleteToggle() {
    toggle(id)
    if (!isDone) {
      recordActivity({
        type: 'lesson',
        id,
        title: lesson.title,
        action: 'Menyelesaikan materi',
        path: `/materi/${track}/${slug}`,
      })
    }
  }

  const prevNav = prev
    ? { to: `/materi/${track}/${prev.slug}`, title: prev.title, kicker: 'Sub bab sebelumnya' }
    : null

  const nextNav = next
    ? { to: `/materi/${track}/${next.slug}`, title: next.title, kicker: 'Sub bab berikutnya' }
    : nextModule
      ? {
          to: `/materi/${nextModule.id}/${nextModule.lessons[0].slug}`,
          title: nextModule.lessons[0].title,
          kicker: `Lanjut ke ${nextModule.title}`,
        }
      : null

  return (
    <div className="shell reader-wrap">
      <Breadcrumbs
        items={[
          { label: 'Beranda', to: '/' },
          { label: 'Materi', to: '/materi' },
          { label: mod.title, to: '/materi' },
          { label: lesson.title },
        ]}
      />

      <div className="mobile-subbab-bar">
        <button
          type="button"
          className="mobile-subbab-toggle"
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-expanded={mobileMenuOpen}
        >
          <span>
            <List size={16} aria-hidden="true" /> {mod.title} ({index + 1}/{mod.lessons.length})
          </span>
          <ChevronDown size={16} className={mobileMenuOpen ? 'rotated' : ''} aria-hidden="true" />
        </button>
      </div>

      <div className="reader">
        <ModuleNavigation
          modules={modules}
          currentModuleIndex={modIndex}
          currentSlug={slug}
          doneIds={done}
          open={mobileMenuOpen}
        />

        <article className="reader-article" ref={articleRef}>
          <div className="article-meta">
            <span className={`module-badge module-badge-${mod.id}`}>
              {mod.shortTitle} · Sub bab {modIndex + 1}.{index + 1}
            </span>
            <span className="month-pill">{monthName(lesson.month)}</span>
            <span className="meta-chip"><Clock size={12} aria-hidden="true" /> {lesson.duration}</span>
            <span className="meta-chip">{lesson.difficulty}</span>
          </div>

          <h1>{lesson.title}</h1>
          {lesson.summary && <p className="article-lead">{lesson.summary}</p>}

          {lesson.prerequisites && (
            <div className="prereq-strip">
              <strong>Prasyarat:</strong> {lesson.prerequisites}
            </div>
          )}

          <div key={id}>
            <MarkdownRenderer
              content={lesson.body}
              checklistKey={`itnsa-lesson-checks-${id}`}
            />
          </div>

          <div className="article-complete-bar">
            <div>
              <strong>Sudah selesai memahami &amp; mempraktikkan sub bab ini?</strong>
              <p className="muted small">Tandai selesai untuk memperbarui progres belajarmu.</p>
            </div>
            <button
              type="button"
              className={isDone ? 'btn secondary' : 'btn primary'}
              onClick={handleCompleteToggle}
            >
              <Check size={16} aria-hidden="true" />
              {isDone ? 'Sudah selesai (batalkan)' : 'Tandai selesai'}
            </button>
          </div>

          <PreviousNextNavigation prev={prevNav} next={nextNav} />
        </article>

        <TableOfContents headings={headings} />
      </div>
    </div>
  )
}
