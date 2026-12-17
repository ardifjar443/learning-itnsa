import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { modules, monthName, useStored } from '../lib/content'

export default function RoadmapCard({ item, filter = 'all' }) {
  const [done] = useStored('itnsa-done-lessons', [])
  const visibleModules = modules.filter((m) => filter === 'all' || filter === m.id)

  return (
    <article className="month-block">
      <span className="timeline-dot" aria-hidden="true" />
      <div className="month-card">
        <div className="month-header">
          <div>
            <span className="month-index">{item.phase} · {monthName(item.id)}</span>
            <h3>{item.title}</h3>
          </div>
        </div>

        <div className="month-content">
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
                        const isDone = done.includes(`${mod.id}/${lesson.slug}`)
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
                            <ArrowRight size={14} />
                          </Link>
                        )
                      })}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {item.output && (
            <div className="deliverable">
              <strong>Target Output</strong>
              <p>{item.output}</p>
            </div>
          )}
        </div>
      </div>
    </article>
  )
}
