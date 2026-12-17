import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { BookOpen, Menu, Moon, Sun, X } from 'lucide-react'

function getInitialTheme() {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-theme')
    if (attr === 'dark' || attr === 'light') return attr
  }
  return 'light'
}

export default function Layout({ children }) {
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState(getInitialTheme)
  const close = () => setOpen(false)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('itnsa-theme', theme)
    } catch { /* penyimpanan tidak tersedia */ }
  }, [theme])

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="shell nav">
          <Link className="brand" to="/" onClick={close}>
            <span className="brand-mark" aria-hidden="true">
              <BookOpen size={18} />
            </span>
            <span className="brand-text">
              <strong>ITNSA Training Hub</strong>
              <small>Panduan LKS SMK</small>
            </span>
          </Link>

          <div className="nav-right">
            <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Navigasi utama">
              <NavLink to="/" end onClick={close}>Beranda</NavLink>
              <NavLink to="/materi" onClick={close}>Materi</NavLink>
              <NavLink to="/roadmap" onClick={close}>Roadmap</NavLink>
            </nav>

            <button
              type="button"
              className="theme-btn"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
              title={theme === 'dark' ? 'Mode Terang' : 'Mode Gelap'}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              <span className="theme-label">{theme === 'dark' ? 'Terang' : 'Gelap'}</span>
            </button>

            <button
              type="button"
              className="menu-btn"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={open}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <main className="main-content">{children}</main>

      <footer className="footer">
        <div className="shell footer-inner">
          <span><strong>ITNSA Training Hub</strong> · Materi &amp; Roadmap Persiapan LKS SMK 2027</span>
          <div className="footer-links">
            <Link to="/materi">Materi</Link>
            <Link to="/roadmap">Roadmap</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
