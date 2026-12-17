import { useMemo } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { competencies, useStored } from '../lib/content'

const STORAGE_KEY = 'itsna-training-progress-v1'

export default function ProgressTracker() {
  const [completed, , toggle] = useStored(STORAGE_KEY, [])
  const total = competencies.length || 1
  const doneCount = competencies.filter((c) => completed.includes(c.id)).length
  const percent = useMemo(() => Math.round((doneCount / total) * 100), [doneCount, total])

  return (
    <section className="progress-area" aria-labelledby="tracker-heading">
      <div className="progress-top">
        <div>
          <strong id="tracker-heading">
            <CheckCircle2 size={18} /> Checklist Kesiapan Lomba
          </strong>
          <p className="muted small">
            Centang kompetensi setelah mampu menyelesaikan konfigurasi di lab tanpa melihat catatan. Tersimpan otomatis di browser ini.
          </p>
        </div>
        <span className="progress-stat">{doneCount}/{competencies.length} ({percent}%)</span>
      </div>

      <div className="progress-track" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
        <div className="progress-fill" style={{ width: `${percent}%` }} />
      </div>

      <div className="checklist">
        {competencies.map((item) => {
          const checked = completed.includes(item.id)
          return (
            <label className={`check-item ${checked ? 'checked' : ''}`} key={item.id}>
              <input
                type="checkbox"
                checked={checked}
                onChange={() => toggle(item.id)}
              />
              <span>{item.label}</span>
            </label>
          )
        })}
      </div>
    </section>
  )
}
