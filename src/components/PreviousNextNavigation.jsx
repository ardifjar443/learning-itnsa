import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'

export default function PreviousNextNavigation({ prev, next }) {
  if (!prev && !next) return null
  return (
    <nav className="pager" aria-label="Navigasi antar materi">
      {prev ? (
        <Link className="pager-card" to={prev.to}>
          <small>
            <ArrowLeft size={13} aria-hidden="true" /> {prev.kicker || 'Sebelumnya'}
          </small>
          <span>{prev.title}</span>
        </Link>
      ) : (
        <span />
      )}

      {next && (
        <Link className="pager-card next" to={next.to}>
          <small>
            {next.kicker || 'Berikutnya'} <ArrowRight size={13} aria-hidden="true" />
          </small>
          <span>{next.title}</span>
        </Link>
      )}
    </nav>
  )
}
