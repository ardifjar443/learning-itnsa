import { Link } from 'react-router-dom'
import TopNavigation from './TopNavigation'

export default function AppLayout({ children }) {
  return (
    <div className="app-shell">
      <TopNavigation />
      <main className="main-content">{children}</main>
      <footer className="footer">
        <div className="shell footer-inner">
          <span>
            <strong>ITNSA Training Hub</strong> · Panduan Belajar Mandiri LKS SMK
          </span>
          <div className="footer-links">
            <Link to="/materi">Materi</Link>
            <Link to="/lab">Latihan</Link>
            <Link to="/roadmap">Roadmap</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
