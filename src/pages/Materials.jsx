import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { ArrowLeft, ArrowRight, Check, ChevronDown, Copy, List, Network, Search, Terminal } from 'lucide-react'
import { modules, monthName, useStored } from '../lib/content'

// Path gambar lokal (mis. images/foo.svg) disesuaikan dengan base path Vite.
const asset = (src = '') => (/^(https?:|data:)/.test(src) ? src : import.meta.env.BASE_URL + src.replace(/^\.?\//, ''))

const moduleIcons = {
  network: Network,
  linux: Terminal,
}

function CodeBlock({ children }) {
  const ref = useRef(null)
  const [copied, setCopied] = useState(false)

  const codeClass = children?.props?.className || ''
  const langMatch = codeClass.match(/language-([\w-]+)/)
  const lang = langMatch ? langMatch[1] : 'text'

  async function copy() {
    try {
      await navigator.clipboard.writeText(ref.current?.innerText || '')
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch { /* clipboard tidak tersedia */ }
  }

  return (
    <div className="code-block">
      <div className="code-bar">
        <span className="code-lang">{lang}</span>
        <button type="button" className="copy-btn" onClick={copy}>
          {copied ? <Check size={13} /> : <Copy size={13} />}
          <span>{copied ? 'Tersalin' : 'Salin'}</span>
        </button>
      </div>
      <pre ref={ref}>{children}</pre>
    </div>
  )
}

const markdownParts = {
  pre: CodeBlock,
  img: ({ node, src, alt, ...props }) => (
    <figure className="md-figure">
      <img {...props} src={asset(src)} alt={alt || ''} loading="lazy" />
      {alt && <figcaption>{alt}</figcaption>}
    </figure>
  ),
  a: ({ node, href, children, ...props }) => (
    <a {...props} href={href} target="_blank" rel="noreferrer">{children}</a>
  ),
}

export function MaterialList() {
  const [done] = useStored('itnsa-done-lessons', [])
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')

  const q = query.trim().toLowerCase()

  const visibleModules = useMemo(() => {
    return modules
      .filter((m) => filter === 'all' || filter === m.id)
      .map((mod, idx) => {
        const modNumber = modules.findIndex((m) => m.id === mod.id) + 1
        const lessons = mod.lessons.filter((l) => {
          if (!q) return true
          return (
            l.title.toLowerCase().includes(q) ||
            l.summary.toLowerCase().includes(q) ||
            l.body.toLowerCase().includes(q)
          )
        })
        return { ...mod, modNumber, originalIndex: idx, filteredLessons: lessons }
      })
  }, [filter, q])

  return (
    <div className="shell page">
      <div className="page-header">
        <span className="eyebrow">Kurikulum Belajar</span>
        <h1>Materi Pembelajaran</h1>
        <p className="lead">
          Materi disusun menjadi 2 modul utama. Pilih sub bab yang ingin dipelajari dan tandai selesai setelah dipraktikkan.
        </p>
      </div>

      <div className="materials-toolbar">
        <div className="filters" role="tablist" aria-label="Filter modul">
          <button
            type="button"
            className={filter === 'all' ? 'active' : ''}
            onClick={() => setFilter('all')}
          >
            Semua Modul
          </button>
          {modules.map((mod, i) => (
            <button
              type="button"
              key={mod.id}
              className={filter === mod.id ? 'active' : ''}
              onClick={() => setFilter(mod.id)}
            >
              Modul {i + 1}: {mod.title}
            </button>
          ))}
        </div>

        <label className="search-box">
          <Search size={15} aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari topik atau perintah..."
            aria-label="Cari materi"
          />
        </label>
      </div>

      <div className="module-grid">
        {visibleModules.map((mod) => {
          const Icon = moduleIcons[mod.id] || Network
          const finishedCount = mod.lessons.filter((l) => done.includes(`${mod.id}/${l.slug}`)).length
          const pct = mod.lessons.length ? Math.round((finishedCount / mod.lessons.length) * 100) : 0

          return (
            <section className="card module-card" key={mod.id}>
              <div className="module-card-head">
                <span className={`module-badge module-badge-${mod.id}`}>
                  <Icon size={16} aria-hidden="true" />
                  Modul {mod.modNumber}
                </span>
                <span className="muted small">{finishedCount}/{mod.lessons.length} sub bab selesai</span>
              </div>

              <h2>{mod.title}</h2>
              <p className="muted">{mod.summary}</p>

              <div className="progress-track" aria-hidden="true">
                <div className="progress-fill" style={{ width: `${pct}%` }} />
              </div>

              {mod.filteredLessons.length > 0 ? (
                <ol className="lesson-list">
                  {mod.filteredLessons.map((l) => {
                    const realIndex = mod.lessons.findIndex((item) => item.slug === l.slug) + 1
                    const isDone = done.includes(`${mod.id}/${l.slug}`)
                    return (
                      <li key={l.slug}>
                        <Link className={isDone ? 'is-done' : ''} to={`/materi/${mod.id}/${l.slug}`}>
                          <span className="lesson-num">{mod.modNumber}.{realIndex}</span>
                          <span className="lesson-info">
                            <strong>{l.title}</strong>
                            <small>{l.summary || monthName(l.month)}</small>
                          </span>
                          <span className="lesson-meta">
                            <span className="month-pill">{monthName(l.month)}</span>
                            {isDone && (
                              <span className="done-pill">
                                <Check size={13} /> Selesai
                              </span>
                            )}
                          </span>
                        </Link>
                      </li>
                    )
                  })}
                </ol>
              ) : (
                <p className="muted empty-state">
                  {q ? `Tidak ada sub bab yang cocok dengan "${query}".` : 'Belum ada sub bab pada modul ini.'}
                </p>
              )}
            </section>
          )
        })}
      </div>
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
  const article = useRef(null)
  const [headings, setHeadings] = useState([])
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    setMobileMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [track, slug])

  useEffect(() => {
    if (!article.current) {
      setHeadings([])
      return
    }
    const nodes = [...article.current.querySelectorAll('.markdown h2, .markdown h3')]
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
            <ArrowLeft size={15} /> Kembali ke daftar materi
          </Link>
        </div>
      </div>
    )
  }

  const id = `${track}/${slug}`
  const isDone = done.includes(id)
  const prev = mod.lessons[index - 1]
  const next = mod.lessons[index + 1]
  const otherMod = modules.find((m) => m.id !== track)

  return (
    <div className="shell reader-wrap">
      <div className="mobile-subbab-bar">
        <button
          type="button"
          className="mobile-subbab-toggle"
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-expanded={mobileMenuOpen}
        >
          <span>
            <List size={16} /> Modul {modIndex + 1}: {mod.title} ({index + 1}/{mod.lessons.length})
          </span>
          <ChevronDown size={16} className={mobileMenuOpen ? 'rotated' : ''} />
        </button>
      </div>

      <div className="reader">
        <aside className={`sidebar ${mobileMenuOpen ? 'open' : ''}`} aria-label="Daftar sub bab modul">
          <Link className="sidebar-back" to="/materi">
            <ArrowLeft size={14} /> Semua Modul
          </Link>

          <div className="sidebar-module-box">
            <span className="sidebar-kicker">Modul {modIndex + 1}</span>
            <h2>{mod.title}</h2>
          </div>

          <ol className="sidebar-list">
            {mod.lessons.map((l, i) => {
              const itemDone = done.includes(`${track}/${l.slug}`)
              const active = l.slug === slug
              return (
                <li key={l.slug}>
                  <Link className={active ? 'active' : ''} to={`/materi/${track}/${l.slug}`}>
                    <span className="sidebar-num">{modIndex + 1}.{i + 1}</span>
                    <span className="sidebar-title">{l.title}</span>
                    {itemDone && <Check size={14} className="done-icon" aria-label="Selesai" />}
                  </Link>
                </li>
              )
            })}
          </ol>

          {otherMod && otherMod.lessons.length > 0 && (
            <div className="sidebar-switch">
              <span className="sidebar-kicker">Pindah Modul</span>
              <Link to={`/materi/${otherMod.id}/${otherMod.lessons[0].slug}`}>
                {otherMod.title} <ArrowRight size={13} />
              </Link>
            </div>
          )}
        </aside>

        <article className="reader-article" ref={article}>
          <div className="article-meta">
            <span className={`module-badge module-badge-${mod.id}`}>
              Modul {modIndex + 1} · Sub bab {modIndex + 1}.{index + 1}
            </span>
            <span className="month-pill">{monthName(lesson.month)}</span>
          </div>

          <h1>{lesson.title}</h1>
          {lesson.summary && <p className="article-lead">{lesson.summary}</p>}

          <div className="markdown" key={id}>
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownParts}>
              {lesson.body}
            </ReactMarkdown>
          </div>

          <div className="article-complete-bar">
            <div>
              <strong>Sudah selesai praktik materi ini?</strong>
              <p className="muted small">Tandai selesai untuk menyimpan progres belajarmu di perangkat ini.</p>
            </div>
            <button
              type="button"
              className={isDone ? 'btn secondary' : 'btn primary'}
              onClick={() => toggle(id)}
            >
              {isDone ? (
                <>
                  <Check size={16} /> Sudah selesai (batalkan)
                </>
              ) : (
                <>
                  <Check size={16} /> Tandai selesai
                </>
              )}
            </button>
          </div>

          <nav className="pager" aria-label="Navigasi sub bab">
            {prev ? (
              <Link className="pager-card" to={`/materi/${track}/${prev.slug}`}>
                <small><ArrowLeft size={13} /> Sebelumnya</small>
                <span>{prev.title}</span>
              </Link>
            ) : <span />}

            {next ? (
              <Link className="pager-card next" to={`/materi/${track}/${next.slug}`}>
                <small>Berikutnya <ArrowRight size={13} /></small>
                <span>{next.title}</span>
              </Link>
            ) : (
              otherMod && otherMod.lessons.length > 0 && (
                <Link className="pager-card next" to={`/materi/${otherMod.id}/${otherMod.lessons[0].slug}`}>
                  <small>Lanjut ke {otherMod.title} <ArrowRight size={13} /></small>
                  <span>{otherMod.lessons[0].title}</span>
                </Link>
              )
            )}
          </nav>
        </article>

        <aside className="toc" aria-label="Daftar isi halaman">
          {headings.length > 0 && (
            <div className="toc-sticky">
              <p className="toc-title">Di halaman ini</p>
              <ul>
                {headings.map((h) => (
                  <li key={h.key} className={h.level === 'h3' ? 'toc-sub' : ''}>
                    <button
                      type="button"
                      onClick={() => h.el.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                    >
                      {h.text}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  )
}
