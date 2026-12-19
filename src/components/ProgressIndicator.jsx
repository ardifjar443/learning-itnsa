export default function ProgressIndicator({ label, current = 0, total = 0, showPercent = true }) {
  const safeTotal = total > 0 ? total : 1
  const percent = Math.min(100, Math.round((current / safeTotal) * 100))
  const isComplete = total > 0 && current >= total

  return (
    <div className="progress-indicator">
      {label && (
        <div className="progress-indicator-head">
          <span>{label}</span>
          <span className={`progress-indicator-val ${isComplete ? 'is-complete' : ''}`}>
            {current}/{total}{showPercent ? ` (${percent}%)` : ''}
          </span>
        </div>
      )}
      <div
        className="progress-track"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label || 'Progres belajar'}
      >
        <div
          className={`progress-fill ${isComplete ? 'is-complete' : ''}`}
          style={{ transform: `scaleX(${percent / 100})` }}
        />
      </div>
    </div>
  )
}
