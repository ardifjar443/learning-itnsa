import { Link } from 'react-router-dom'
import { ArrowRight, Check, Wrench } from 'lucide-react'
import { labs, modules, monthName, useStored } from '../lib/content'

export default function RoadmapCard({ item, filter = 'all', isCurrent = false }) {
  const [doneLessons] = useStored('itnsa-done-lessons', [])
  const [doneLabs] = useStored('itnsa-done-labs', [])

  const visibleModules = modules
    .filter((m) => filter === 'all' || filter === m.id)
    .filter((m) => (item[m.id] || []).length > 0 || m.lessons.some((l) => l.month === item.id))

  const monthLessons = visibleModules.flatMap((m) => m.lessons.filter((l) => l.month === item.id))
  const monthLabs = labs.filter((l) => l.month === item.id && (filter === 'all' || filter === l.track))

  const doneInMonth =
    monthLessons.filter((l) => doneLessons.includes(`${l.module}/${l.slug}`)).length +
    monthLabs.filter((l) => doneLabs.includes(l.slug)).length
  const totalInMonth = monthLessons.length + monthLabs.length

  const statusText = totalInMonth > 0 && doneInMonth === totalInMonth
    ? 'Selesai'
    : isCurrent
      ? 'Sedang berjalan'
      : totalInMonth > 0
        ? `${doneInMonth}/${totalInMonth} selesai`
        : 'Terjadwal'

  const statusClass = totalInMonth > 0 && doneInMonth === totalInMonth
    ? 'status-done'
    : isCurrent
      ? 'status-current'
      : 'status-planned'

  return (
    <article id={`roadmap-month-${item.id}`} className={`card roadmap-month-card ${isCurrent ? 'is-current' : ''}`}>
      <div className="roadmap-month-head">
        <div>
          <span className="month-index">{item.tingkat && `Tahap ${item.tingkat} · `}{item.phase} · {monthName(item.id)}</span>
          <h3>{item.title}</h3>
        </div>
        <span className={`roadmap-status ${statusClass}`}>{statusText}</span>
      </div>

      {item.tujuan && (
        <p className="roadmap-objective">{item.tujuan}</p>
      )}

      <div className="track-cols">
        {visibleModules.map((mod) => {
          const topics = item[mod.id] || []
          const linkedLessons = mod.lessons.filter((l) => l.month === item.id)
          return (
            <div className="track-col" key={mod.id}>
              <h4>
                <span className={`mod-dot mod-dot-${mod.id}`} aria-hidden="true" />
                {mod.title}
              </h4>
              <ul>
                {topics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>

              {linkedLessons.length > 0 && (
                <div className="linked-lessons">
                  {linkedLessons.map((lesson) => {
                    const isDone = doneLessons.includes(`${mod.id}/${lesson.slug}`)
                    return (
                      <Link
                        className={`material-link ${isDone ? 'is-done' : ''}`}
                        key={lesson.slug}
                        to={`/materi/${mod.id}/${lesson.slug}`}
                      >
                        <span>
                          {isDone && <Check size={13} aria-label="Selesai" />}
                          {lesson.title}
                        </span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {(item.praktik.length > 0 || monthLabs.length > 0) && (
        <div className="roadmap-practice-box">
          <strong>Tugas Praktik</strong>
          {item.praktik.length > 0 && (
            <ul>
              {item.praktik.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          )}
          {monthLabs.length > 0 && (
            <div className="roadmap-lab-links">
              {monthLabs.map((lab) => {
                const labDone = doneLabs.includes(lab.slug)
                return (
                  <Link className={`material-link ${labDone ? 'is-done' : ''}`} key={lab.slug} to={`/lab/${lab.slug}`}>
                    <span>
                      {labDone ? <Check size={13} aria-hidden="true" /> : <Wrench size={13} aria-hidden="true" />}
                      {lab.title}
                    </span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      )}

      {item.output && (
        <div className="deliverable">
          <strong>Kompetensi yang Diharapkan</strong>
          <p>{item.output}</p>
        </div>
      )}
    </article>
  )
}
