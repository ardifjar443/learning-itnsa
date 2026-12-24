import { Link, router, usePage } from '@inertiajs/react';
import {
  BookOpen, FileText, GraduationCap, House, KeyRound, Layers, LogIn, LogOut, Menu, Moon, Shapes, Sun, Users, X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import logo from '../../images/logo.png';
import { Toast } from './Toast';

function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.getAttribute('data-theme') ?? 'light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#07111d' : '#f3f7fb');
    try {
      localStorage.setItem('itnsa-theme', theme);
    } catch { /* penyimpanan tidak tersedia */ }
  }, [theme]);

  return [theme, () => setTheme(theme === 'dark' ? 'light' : 'dark')];
}

function Brand({ href }) {
  return (
    <Link className="brand" href={href}>
      <img src={logo} alt="" width="36" height="36" />
      <span>
        <strong>LMS LKS TJK</strong>
        <small>SMKN 1 Garut</small>
      </span>
    </Link>
  );
}

function ThemeButton({ theme, toggle, text }) {
  const Icon = theme === 'dark' ? Sun : Moon;
  const label = theme === 'dark' ? 'Mode terang' : 'Mode gelap';

  return (
    <button type="button" className={text ? 'side-link' : 'icon-btn'} onClick={toggle} aria-label={label} title={label}>
      <Icon size={18} aria-hidden="true" /> {text && label}
    </button>
  );
}

// Tamu memakai bilah atas; pengguna yang masuk memakai menu samping.
export default function AppLayout({ children }) {
  const { props: { auth }, url } = usePage();
  const [theme, toggleTheme] = useTheme();
  const [open, setOpen] = useState(false);
  const path = url.split('?')[0];

  useEffect(() => {
    setOpen(false);
  }, [url]);

  // Menu di HP bisa ditutup dengan Escape.
  useEffect(() => {
    if (!open) return undefined;

    const close = (event) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', close);

    return () => window.removeEventListener('keydown', close);
  }, [open]);

  if (!auth.user) {
    return (
      <div className="guest">
        <a className="skip-link" href="#isi">Lewati ke isi</a>
        <header className="guest-bar">
          <div className="wrap">
            <Brand href="/" />
            <div className="row-actions">
              <ThemeButton theme={theme} toggle={toggleTheme} />
              {path !== '/login' && (
                <Link className="btn primary" href="/login"><LogIn size={16} aria-hidden="true" /> Masuk</Link>
              )}
            </div>
          </div>
        </header>
        <main id="isi" tabIndex={-1} className="guest-main">{children}</main>
        <footer className="footer"><div className="wrap">SMKN 1 Garut, {new Date().getFullYear()}</div></footer>
      </div>
    );
  }

  const { isAdmin, isInstructor, isStudent } = auth.user;
  const groups = [
    [null, [['/dashboard', 'Beranda', House]]],
    ['Belajar', isStudent && [['/my-classes', 'Kelas diikuti', BookOpen]]],
    ['Mengajar', isInstructor && [
      ['/classrooms', 'Kelas saya', GraduationCap],
      !isAdmin && ['/admin/modules', 'Materi', FileText],
    ]],
    ['Kelola', isAdmin && [
      ['/admin/competitions', 'Bidang', Shapes],
      ['/admin/modules', 'Materi', FileText],
      ['/admin/users', 'Akun', Users],
      ['/admin/classrooms', 'Kelas', Layers],
    ]],
  ].filter(([, links]) => links);
  // "/classrooms/1/..." milik menu kelas sesuai peran.
  const classHome = isAdmin ? '/admin/classrooms' : isInstructor ? '/classrooms' : '/my-classes';
  const current = path.startsWith('/classrooms/') ? classHome
    : path.startsWith('/admin/items') ? '/admin/modules' : path;
  const active = (href) => current === href || (href.startsWith('/admin/') && current.startsWith(`${href}/`));

  return (
    <div className="app-shell">
      <a className="skip-link" href="#isi">Lewati ke isi</a>
      <header className="mobile-bar">
        <button type="button" className="icon-btn" onClick={() => setOpen(true)} aria-label="Buka menu" aria-expanded={open}>
          <Menu size={20} />
        </button>
        <Brand href="/dashboard" />
        <ThemeButton theme={theme} toggle={toggleTheme} />
      </header>

      {open && <button type="button" className="scrim" onClick={() => setOpen(false)} aria-label="Tutup menu" />}

      <aside className={`app-menu ${open ? 'open' : ''}`}>
        <div className="app-menu-head">
          <Brand href="/dashboard" />
          <button type="button" className="icon-btn lg:hidden" onClick={() => setOpen(false)} aria-label="Tutup menu">
            <X size={18} />
          </button>
        </div>
        <nav aria-label="Navigasi utama">
          {groups.map(([title, links]) => (
            <div key={title ?? 'utama'}>
              {title && <p>{title}</p>}
              {links.filter(Boolean).map(([href, label, Icon]) => (
                <Link key={href} href={href} className={`side-link ${active(href) ? 'active' : ''}`}
                  aria-current={active(href) ? 'page' : undefined}>
                  <Icon size={18} aria-hidden="true" /> {label}
                </Link>
              ))}
            </div>
          ))}
        </nav>
        <div className="app-menu-foot">
          <ThemeButton theme={theme} toggle={toggleTheme} text />
          <Link className={`side-link ${path === '/password' ? 'active' : ''}`} href="/password">
            <KeyRound size={18} aria-hidden="true" /> Ganti password
          </Link>
          <button type="button" className="side-link" onClick={() => router.post('/logout')}>
            <LogOut size={18} aria-hidden="true" /> Keluar
          </button>
        </div>
      </aside>

      <main id="isi" tabIndex={-1} className="main-content">{children}</main>
      <Toast />
    </div>
  );
}
