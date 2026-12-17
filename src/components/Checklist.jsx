import { useStored } from '../lib/content'

export default function Checklist({ storageKey, items = [], onToggleItem }) {
  const [checkedIds, , toggle] = useStored(storageKey, [])

  function handleToggle(item) {
    toggle(item.id)
    if (onToggleItem) {
      onToggleItem(item, !checkedIds.includes(item.id))
    }
  }

  return (
    <div className="checklist">
      {items.map((item) => {
        const checked = checkedIds.includes(item.id)
        return (
          <label className={`check-item ${checked ? 'checked' : ''}`} key={item.id}>
            <input
              type="checkbox"
              checked={checked}
              onChange={() => handleToggle(item)}
            />
            <span>{item.label}</span>
          </label>
        )
      })}
    </div>
  )
}
