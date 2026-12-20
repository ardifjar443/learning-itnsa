import { Link } from 'react-router-dom'
import { ArrowRight, Check, Clock, Wrench } from 'lucide-react'
import { monthName } from '../lib/content'

const TRACK_LABELS = {
  linux: 'Client Server Lab',
  network: 'Network Lab',
  troubleshooting: 'Troubleshooting Lab',
  devops: 'Infra Automation Lab',
}

export default function ExerciseCard({ lab, isDone, compact = false }) {
  return (
    <Link
      className={`card exercise-card ${compact ? 'is-compact' : ''} ${isDone ? 'is-done' : ''}`}
      to={`/lab/${lab.slug}`}
    >
      <div className="exercise-card-head">
        <span className={`module-badge module-badge-${lab.track}`}>
          <Wrench size={13} aria-hidden="true" />
          {TRACK_LABELS[lab.track] || 'Client Server Lab'}
        </span>
        <div className="exercise-meta-right">
          <span className="month-pill">{monthName(lab.month)}</span>
          {isDone && (
            <span className="done-pill">
              <Check size={12} aria-hidden="true" /> Lulus
            </span>
          )}
        </div>
      </div>

      <h3>{lab.title}</h3>
      {lab.summary && <p className="muted">{lab.summary}</p>}

      <div className="exercise-card-foot">
        <span className="meta-chip">
          <Clock size={12} aria-hidden="true" /> {lab.duration}
        </span>
        <span className="meta-chip">{lab.difficulty}</span>
        <span className="exercise-cta">
          {compact ? 'Buka soal' : 'Kerjakan soal lab'} <ArrowRight size={14} aria-hidden="true" />
        </span>
      </div>
    </Link>
  )
}
