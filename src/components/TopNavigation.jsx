import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, Moon, Sun, X } from 'lucide-react'

function getInitialTheme() {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-theme')
    if (attr === 'dark' || attr === 'light') return attr
  }
  return 'light'
}

export default function TopNavigation() {
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState(getInitialTheme)
  const close = () => setOpen(false)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('itnsa-theme', theme)
    } catch { /* penyimpanan tidak tersedia */ }
  }, [theme])

  return (
    <header className="topbar">
      <div className="shell nav">
        <Link className="brand" to="/" onClick={close}>
          <span className="brand-mark" aria-hidden="true">
            <img src={`${import.meta.env.BASE_URL}images/smk1logo.png`} alt="" />
          </span>
          <span className="brand-text">
            <strong>SMKN 1 Garut</strong>
            <small>ITNSA Training Hub</small>
          </span>
        </Link>

        <div className="nav-right">
          <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Navigasi utama">
            <NavLink to="/" end onClick={close}>Beranda</NavLink>
            <NavLink to="/materi" onClick={close}>Materi</NavLink>
            <NavLink to="/lab" onClick={close}>Latihan</NavLink>
            <NavLink to="/soal" onClick={close}>Soal LKS</NavLink>
            <NavLink to="/roadmap" onClick={close}>Roadmap</NavLink>
          </nav>

          <button
            type="button"
            className="theme-btn"
            onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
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
  )
}
