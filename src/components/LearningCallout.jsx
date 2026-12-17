import { AlertTriangle, Info, Lightbulb, ShieldAlert } from 'lucide-react'

const VARIANTS = {
  note: { label: 'Catatan', icon: Info, cls: 'callout-note' },
  tip: { label: 'Tips Praktik', icon: Lightbulb, cls: 'callout-tip' },
  warning: { label: 'Perhatian', icon: AlertTriangle, cls: 'callout-warning' },
  important: { label: 'Penting', icon: ShieldAlert, cls: 'callout-important' },
}

export default function LearningCallout({ variant = 'note', title, children }) {
  const cfg = VARIANTS[variant] || VARIANTS.note
  const Icon = cfg.icon

  return (
    <div className={`learning-callout ${cfg.cls}`} role="note">
      <div className="callout-head">
        <Icon size={15} aria-hidden="true" />
        <span>{title || cfg.label}</span>
      </div>
      <div className="callout-body">{children}</div>
    </div>
  )
}
