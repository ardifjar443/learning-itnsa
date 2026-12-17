import { CheckCircle2 } from 'lucide-react'
import { competencies, recordActivity, useStored } from '../lib/content'
import Checklist from './Checklist'
import ProgressIndicator from './ProgressIndicator'

const STORAGE_KEY = 'itsna-training-progress-v1'

export default function ProgressTracker() {
  const [completed] = useStored(STORAGE_KEY, [])
  const doneCount = competencies.filter((c) => completed.includes(c.id)).length

  function handleToggle(item, nowChecked) {
    if (nowChecked) {
      recordActivity({
        type: 'competency',
        id: item.id,
        title: item.label,
        action: 'Menguasai kompetensi',
        path: '/roadmap',
      })
    }
  }

  return (
    <section className="card progress-area" aria-labelledby="tracker-heading">
      <div className="progress-top">
        <div>
          <strong id="tracker-heading">
            <CheckCircle2 size={18} aria-hidden="true" /> Checklist Kompetensi Lomba
          </strong>
          <p className="muted small">
            Centang kompetensi setelah peserta mampu menyelesaikan konfigurasi di lab secara mandiri dari soal yang diberikan.
          </p>
        </div>
      </div>

      <ProgressIndicator
        label="Kesiapan Kompetensi Inti"
        current={doneCount}
        total={competencies.length}
      />

      <Checklist
        storageKey={STORAGE_KEY}
        items={competencies}
        onToggleItem={handleToggle}
      />
    </section>
  )
}
