import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import TopNavigation from './TopNavigation'

export default function AppLayout({ children }) {
  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    const updateVisibility = () => setShowBackToTop(window.scrollY > 400)
    updateVisibility()
    window.addEventListener('scroll', updateVisibility, { passive: true })
    return () => window.removeEventListener('scroll', updateVisibility)
  }, [])

  return (
    <div className="app-shell">
      <TopNavigation />
      <main className="main-content">{children}</main>
      {showBackToTop && (
        <button
          type="button"
          className="back-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Kembali ke atas"
          title="Kembali ke atas"
        >
          <ArrowUp size={18} aria-hidden="true" />
        </button>
      )}
      <footer className="footer">
        <div className="shell footer-inner">
          <span>
            <strong>SMKN 1 Garut</strong> · Panduan Belajar Mandiri LKS ITNSA
            {' · '}© {new Date().getFullYear()} ·{' '}
            <a href="https://github.com/ardifjar443" target="_blank" rel="noreferrer">
              ardifjar443
            </a>
          </span>
          <div className="footer-links">
            <Link to="/materi">Materi</Link>
            <Link to="/lab">Latihan</Link>
            <Link to="/soal">Soal LKS</Link>
            <Link to="/roadmap">Roadmap</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
