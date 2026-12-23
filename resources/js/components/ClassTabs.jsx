import { Link } from '@inertiajs/react';
import { BarChart3, BookOpen, Inbox, Map, Users } from 'lucide-react';

// Satu baris menu untuk berpindah antar halaman sebuah kelas.
export function ClassTabs({ classroom, active, canManage }) {
  const base = `/classrooms/${classroom.id}`;
  const tabs = [
    ['materials', `${base}/materials`, 'Materi', BookOpen],
    ['roadmap', `${base}/roadmap`, 'Roadmap', Map],
    canManage && ['submissions', `${base}/submissions`, 'Kiriman', Inbox],
    canManage && ['grades', `${base}/grades`, 'Rekap nilai', BarChart3],
    canManage && ['students', base, 'Siswa', Users],
  ].filter(Boolean);

  return (
    <nav className="tabs" aria-label="Menu kelas">
      {tabs.map(([key, href, label, Icon]) => (
        <Link key={key} href={href} className={key === active ? 'active' : undefined}
          aria-current={key === active ? 'page' : undefined}>
          <Icon size={16} aria-hidden="true" /> {label}
        </Link>
      ))}
    </nav>
  );
}
