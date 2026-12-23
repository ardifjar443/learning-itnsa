import { useEffect, useState } from 'react'

// State yang tersimpan di browser.
export function useStored(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw ? JSON.parse(raw) : initial
    } catch {
      return initial
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch { /* penyimpanan tidak tersedia */ }
  }, [key, value])

  const toggle = (id) => setValue((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]))
  return [value, setValue, toggle]
}
