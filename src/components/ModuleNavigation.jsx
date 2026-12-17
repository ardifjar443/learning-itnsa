import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'

export default function ModuleNavigation({
  modules = [],
  currentModuleIndex,
  currentSlug,
  doneIds = [],
  open = false,
}) {
  const mod = modules[currentModuleIndex]
  if (!mod) return null
  const otherMod = modules.find((m) => m.id !== mod.id)

  return (
    <aside className={`sidebar ${open ? 'open' : ''}`} aria-label="Navigasi sub bab modul">
      <Link className="sidebar-back" to="/materi">
        <ArrowLeft size={14} /> Semua Modul
      </Link>

      <div className="sidebar-module-box">
        <span className="sidebar-kicker">Modul {currentModuleIndex + 1}</span>
        <h2>{mod.title}</h2>
      </div>

      <ol className="sidebar-list">
        {mod.lessons.map((l, i) => {
          const itemDone = doneIds.includes(`${mod.id}/${l.slug}`)
          const active = l.slug === currentSlug
          return (
            <li key={l.slug}>
              <Link className={active ? 'active' : ''} to={`/materi/${mod.id}/${l.slug}`}>
                <span className="sidebar-num">{currentModuleIndex + 1}.{i + 1}</span>
                <span className="sidebar-title">{l.title}</span>
                {itemDone && <Check size={14} className="done-icon" aria-label="Selesai" />}
              </Link>
            </li>
          )
        })}
      </ol>

      {otherMod && otherMod.lessons.length > 0 && (
        <div className="sidebar-switch">
          <span className="sidebar-kicker">Pindah ke Modul Lain</span>
          <Link to={`/materi/${otherMod.id}/${otherMod.lessons[0].slug}`}>
            {otherMod.title} <ArrowRight size={13} />
          </Link>
        </div>
      )}
    </aside>
  )
}
