import { Trophy } from 'lucide-react'
import { monthName } from '../lib/content'

const levelClass = (level = '') => {
  const normalized = level.toLowerCase()
  if (normalized.includes('lanjutan')) return 'advanced'
  if (normalized.includes('menengah')) return 'intermediate'
  return 'beginner'
}

const MODULE_LABELS = {
  linux: 'Client Server Environment',
  network: 'Network Systems - Cisco Packet Tracer',
  troubleshooting: 'Network Troubleshooting - Packet Tracer',
  devops: 'Infrastructure Programmable & Automation',
}

function ModuleNode({ module, topics, side }) {
  const displayName = MODULE_LABELS[module.id] || module.title
  return (
    <article className={`roadmap-map-module roadmap-map-side-${side} roadmap-map-module-${module.id}`}>
      <h3>
        <span className={`mod-dot mod-dot-${module.id}`} aria-hidden="true" />
        {displayName}
      </h3>
      <ul>
        {topics.map((topic) => <li key={topic}>{topic}</li>)}
      </ul>
    </article>
  )
}

function PhaseNode({ item, modules }) {
  const activeModules = modules.filter((module) => (item[module.id] || []).length > 0)
  const [leftModule, ...rightModules] = activeModules
  const detailId = `roadmap-month-${item.id}`

  return (
    <article className="roadmap-map-row">
      {leftModule && (
        <ModuleNode module={leftModule} topics={item[leftModule.id]} side="left" />
      )}

      <div className="roadmap-map-center">
        <span className={`roadmap-map-level roadmap-map-level-${levelClass(item.level)}`}>
          {item.level}
        </span>
        <button
          type="button"
          className={`roadmap-map-node roadmap-map-node-${levelClass(item.level)} roadmap-map-stage-${item.tingkat.toLowerCase()}`}
          onClick={() => document.getElementById(detailId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          aria-label={`Buka rincian ${monthName(item.id)}: ${item.title}`}
          aria-controls={detailId}
        >
          <small>{item.phase} · {monthName(item.id)}</small>
          <strong>{item.title}</strong>
        </button>
      </div>

      {rightModules.length > 0 && (
        <div className="roadmap-map-right-stack">
          {rightModules.map((module) => (
            <ModuleNode
              key={module.id}
              module={module}
              topics={item[module.id]}
              side="right"
            />
          ))}
        </div>
      )}
    </article>
  )
}

export default function RoadmapMap({ items, modules }) {
  const district = items.filter((item) => item.tingkat === 'Kabupaten')
  const province = items.filter((item) => item.tingkat === 'Provinsi')
  const districtGoal = district[district.length - 1]?.output

  return (
    <section className="card roadmap-map-card" aria-labelledby="roadmap-map-heading">
      <div className="roadmap-map-heading">
        <div>
          <h2 id="roadmap-map-heading">Peta Jalur Belajar</h2>
          <p className="muted">Ikuti node dari atas ke bawah. Cabang menunjukkan modul dan topik pada setiap fase.</p>
        </div>
        <div className="roadmap-map-legend" aria-label="Legenda tingkat materi">
          {[
            ['beginner', 'Pemula'],
            ['intermediate', 'Menengah'],
            ['advanced', 'Lanjutan'],
          ].map(([level, label]) => (
            <span className={`roadmap-map-legend-item roadmap-map-legend-${level}`} key={level}>
              {label}
            </span>
          ))}
        </div>
      </div>

      <div className="roadmap-map-flow">
        <div className="roadmap-map-root">Persiapan LKS ITNSA 2027</div>

        {district.map((item) => <PhaseNode key={item.id} item={item} modules={modules} />)}

        <div className="roadmap-map-goal">
          <Trophy size={20} aria-hidden="true" />
          <div>
            <small>GOAL · TINGKAT KABUPATEN</small>
            <strong>Juara LKS ITNSA tingkat Kabupaten</strong>
            {districtGoal && <p>{districtGoal}</p>}
          </div>
        </div>

        {province.length > 0 && (
          <div className="roadmap-map-transition">Lanjut ke tahap Provinsi</div>
        )}
        {province.map((item) => <PhaseNode key={item.id} item={item} modules={modules} />)}
      </div>
    </section>
  )
}
