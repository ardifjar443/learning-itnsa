import { Link } from 'react-router-dom'
import { ArrowRight, Check, Clock } from 'lucide-react'
import { monthName } from '../lib/content'

export default function LessonCard({ moduleId, moduleNumber, index, lesson, isDone }) {
  return (
    <Link
      className={`lesson-card ${isDone ? 'is-done' : ''}`}
      to={`/materi/${moduleId}/${lesson.slug}`}
    >
      <span className="lesson-num">{moduleNumber}.{index + 1}</span>

      <span className="lesson-info">
        <strong>{lesson.title}</strong>
        {lesson.summary && <small>{lesson.summary}</small>}
      </span>

      <span className="lesson-meta">
        <span className="meta-chip">
          <Clock size={12} aria-hidden="true" /> {lesson.duration}
        </span>
        <span className="month-pill">{monthName(lesson.month)}</span>
        {isDone ? (
          <span className="done-pill">
            <Check size={12} aria-hidden="true" /> Selesai
          </span>
        ) : (
          <ArrowRight size={15} className="lesson-arrow" aria-hidden="true" />
        )}
      </span>
    </Link>
  )
}
