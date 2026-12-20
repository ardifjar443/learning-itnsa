import { Link } from 'react-router-dom'
import { Trophy } from 'lucide-react'
import { monthName } from '../lib/content'

const IGNORED_TOPIC_WORDS = new Set([
  'dan', 'dengan', 'untuk', 'pada', 'dalam', 'dari', 'sebagai', 'yang', 'atau',
  'secara', 'setelah', 'sesuai', 'melalui', 'terhadap', 'antar', 'seluruh',
  'dasar', 'pengenalan', 'pengantar', 'pengayaan', 'lanjutan', 'konfigurasi',
  'server', 'modul', 'materi', 'jaringan', 'sistem',
])

function findRelatedLesson(topic, lessons) {
  const topicWords = new Set(
    topic.toLowerCase().match(/[a-z0-9]+/g)?.filter((word) => word.length > 2 && !IGNORED_TOPIC_WORDS.has(word)) || [],
  )
  const candidates = lessons.map((lesson) => {
    const lessonWords = new Set(
      `${lesson.title} ${lesson.summary}`.toLowerCase().match(/[a-z0-9]+/g)?.filter((word) => word.length > 2 && !IGNORED_TOPIC_WORDS.has(word)) || [],
    )
    const matches = [...topicWords].filter((word) => lessonWords.has(word)).length
    return { lesson, matches, ratio: matches / Math.max(topicWords.size, 1) }
  }).sort((a, b) => b.matches - a.matches || b.ratio - a.ratio)

  const best = candidates[0]
  return best && (best.matches >= 2 || lessons.length === 1) ? best.lesson : null
}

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

function ModuleNode({ module, topics, month, side }) {
  const displayName = MODULE_LABELS[module.id] || module.title
  const monthLessons = module.lessons.filter((lesson) => lesson.month === month)

  return (
    <article className={`roadmap-map-module roadmap-map-side-${side} roadmap-map-module-${module.id}`}>
      <h3>
        <span className={`mod-dot mod-dot-${module.id}`} aria-hidden="true" />
        {displayName}
      </h3>
      <ul>
        {topics.map((topic) => {
          const lesson = findRelatedLesson(topic, monthLessons)
          return (
            <li key={topic}>
              {lesson ? (
                <Link
                  className="roadmap-map-topic-link"
                  to={`/materi/${module.id}/${lesson.slug}`}
                  aria-label={`Buka materi ${lesson.title} terkait topik ${topic}`}
                  title={`Buka materi: ${lesson.title}`}
                >
                  {topic}
                </Link>
              ) : topic}
            </li>
          )
        })}
      </ul>
    </article>
  )
}

function PhaseNode({ item, modules, selectedMonth, onSelectMonth }) {
  const activeModules = modules.filter((module) => (item[module.id] || []).length > 0)
  const [leftModule, ...rightModules] = activeModules
  const isSelected = selectedMonth === item.id

  return (
    <article className="roadmap-map-row">
      {leftModule && (
        <ModuleNode module={leftModule} topics={item[leftModule.id]} month={item.id} side="left" />
      )}

      <div className="roadmap-map-center">
        <span className={`roadmap-map-level roadmap-map-level-${levelClass(item.level)}`}>
          {item.level}
        </span>
        <button
          type="button"
          className={`roadmap-map-node roadmap-map-node-${levelClass(item.level)} roadmap-map-stage-${item.tingkat.toLowerCase()} ${isSelected ? 'is-selected' : ''}`}
          onClick={() => onSelectMonth(item.id)}
          aria-label={`Buka rincian ${monthName(item.id)}: ${item.title}`}
          aria-controls="roadmap-details"
          aria-expanded={isSelected}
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
              month={item.id}
              side="right"
            />
          ))}
        </div>
      )}
    </article>
  )
}

export default function RoadmapMap({ items, modules, selectedMonth, onSelectMonth }) {
  const district = items.filter((item) => item.tingkat === 'Kabupaten')
  const province = items.filter((item) => item.tingkat === 'Provinsi')
  const districtGoal = district[district.length - 1]?.output

  return (
    <section className="card roadmap-map-card" aria-labelledby="roadmap-map-heading">
      <div className="roadmap-map-heading">
        <div>
          <h2 id="roadmap-map-heading">Peta Jalur Belajar</h2>
          <p className="muted">Klik node bulan untuk membuka popup rincian materi dan latihan. Tutup dengan tombol Tutup atau tekan Esc.</p>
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

        {district.map((item) => (
          <PhaseNode
            key={item.id}
            item={item}
            modules={modules}
            selectedMonth={selectedMonth}
            onSelectMonth={onSelectMonth}
          />
        ))}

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
        {province.map((item) => (
          <PhaseNode
            key={item.id}
            item={item}
            modules={modules}
            selectedMonth={selectedMonth}
            onSelectMonth={onSelectMonth}
          />
        ))}
      </div>
    </section>
  )
}
