import { Link, router, usePage } from '@inertiajs/react';
import { KeyRound, Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import logo from '../../images/logo.png';

// Padanan TopNavigation + AppLayout situs statis; gayanya di resources/css/app.css (Tailwind).
export default function AppLayout({ children }) {
  const { props: { auth }, url } = usePage();
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(() => document.documentElement.getAttribute('data-theme') ?? 'light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('itnsa-theme', theme);
    } catch { /* penyimpanan tidak tersedia */ }
  }, [theme]);

  const links = auth.user ? [
    ['/dashboard', 'Beranda', true],
    auth.user.isStudent && ['/my-classes', 'Kelas Diikuti'],
    auth.user.isInstructor && ['/classrooms', 'Kelas Saya'],
    auth.user.isAdmin && ['/admin/competitions', 'Bidang'],
    auth.user.isAdmin && ['/admin/classrooms', 'Kelas'],
    (auth.user.isAdmin || auth.user.isInstructor) && ['/admin/modules', auth.user.isAdmin ? 'Materi' : 'Kelola Materi'],
    auth.user.isAdmin && ['/admin/users', 'Akun'],
  ].filter(Boolean) : [];

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="shell nav">
          <Link className="brand" href={auth.user ? '/dashboard' : '/'}>
            <span className="brand-mark" aria-hidden="true"><img src={logo} alt="" /></span>
            <span className="brand-text">
              <strong>SMKN 1 Garut</strong>
              <small>LMS LKS TJK</small>
            </span>
          </Link>

          <div className="nav-right">
            {auth.user && (
              <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Navigasi utama">
                {links.map(([href, label]) => (
                  <Link key={href} href={href} onClick={() => setOpen(false)}
                    className={url.split('?')[0].startsWith(href) ? 'active' : undefined}>
                    {label}
                  </Link>
                ))}
              </nav>
            )}
            <button type="button" className="theme-btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label={theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}>
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              <span className="theme-label">{theme === 'dark' ? 'Terang' : 'Gelap'}</span>
            </button>
            {!auth.user && url !== '/login' && <Link className="btn primary" href="/login">Masuk</Link>}
            {auth.user && (
              <>
                <Link className="theme-btn" href="/password" aria-label="Ganti password" title="Ganti password">
                  <KeyRound size={16} aria-hidden="true" />
                </Link>
                <button type="button" className="theme-btn" onClick={() => router.post('/logout')}>Keluar</button>
                <button type="button" className="menu-btn" onClick={() => setOpen(!open)}
                  aria-label={open ? 'Tutup menu' : 'Buka menu'} aria-expanded={open}>
                  {open ? <X size={18} /> : <Menu size={18} />}
                </button>
              </>
            )}
          </div>
        </div>
      </header>
      <main className="main-content">{children}</main>
      <footer className="footer">
        <div className="shell footer-inner">
          <span><strong>SMKN 1 Garut</strong> · LMS LKS TJK · © {new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>
  );
}
