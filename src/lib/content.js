// Semua isi website dibaca dari file di src/content (lihat PROGRESS.MD untuk formatnya).
import { useEffect, useState } from 'react'

const roadmapFile = import.meta.glob('../content/roadmap.md', { eager: true, query: '?raw', import: 'default' })
const competencyFile = import.meta.glob('../content/kompetensi.md', { eager: true, query: '?raw', import: 'default' })
const files = import.meta.glob('../content/{network,linux}/*.{md,txt}', { eager: true, query: '?raw', import: 'default' })

const clean = (raw) => raw.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n')
const stripComments = (raw) => clean(raw).replace(/<!--[\s\S]*?-->/g, '')

function parse(raw) {
  const text = clean(raw)
  const match = text.match(/^---\n([\s\S]*?)\n---\n?/)
  if (!match) return { meta: {}, body: text }
  const meta = {}
  for (const line of match[1].split('\n')) {
    const i = line.indexOf(':')
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim()
  }
  return { meta, body: text.slice(match[0].length) }
}

const entries = Object.entries(files).map(([path, raw]) => {
  const [module, file] = path.split('/').slice(-2)
  return { module, slug: file.replace(/\.(md|txt)$/, ''), ...parse(raw) }
})

export const modules = ['network', 'linux'].map((id) => {
  const info = entries.find((e) => e.module === id && e.slug === '_modul')
  const lessons = entries
    .filter((e) => e.module === id && !e.slug.startsWith('_'))
    .map((e) => ({
      module: id,
      slug: e.slug,
      title: e.meta.title || e.slug.replace(/-/g, ' '),
      month: e.meta.month || '',
      order: Number(e.meta.order) || 999,
      summary: e.meta.summary || '',
      body: e.body,
    }))
    .sort((a, b) => (a.month || '9999-99').localeCompare(b.month || '9999-99') || a.order - b.order || a.title.localeCompare(b.title))
  return { id, title: info?.meta.title || id, summary: info?.meta.summary || '', lessons }
})

const monthNames = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember']
export const monthName = (id) => {
  if (!id) return 'Tanpa jadwal'
  const [year, month] = id.split('-')
  return monthNames[Number(month) - 1] ? `${monthNames[Number(month) - 1]} ${year}` : 'Tanpa jadwal'
}

// Format roadmap.md: "## YYYY-MM | Judul", lalu "### Network", "### Linux", "### Output".
export const roadmap = stripComments(Object.values(roadmapFile)[0] || '')
  .split(/^## /m)
  .slice(1)
  .map((block, index) => {
    const [head, ...parts] = block.split(/^### /m)
    const [id, title = ''] = head.split('\n')[0].split('|').map((s) => s.trim())
    const month = { id, phase: `Bulan ${index + 1}`, title, network: [], linux: [], output: '' }
    for (const part of parts) {
      const [name, ...lines] = part.split('\n')
      const key = name.trim().toLowerCase()
      if (key === 'output') month.output = lines.map((l) => l.trim()).filter(Boolean).join(' ')
      else if (key === 'network' || key === 'linux') {
        month[key] = lines.filter((l) => l.startsWith('- ')).map((l) => l.slice(2).trim())
      }
    }
    return month
  })

// Format kompetensi.md: "- id | Deskripsi kompetensi"
export const competencies = stripComments(Object.values(competencyFile)[0] || '')
  .split('\n')
  .filter((l) => l.startsWith('- '))
  .map((line, index) => {
    const raw = line.slice(2).trim()
    const sep = raw.indexOf('|')
    if (sep > 0) {
      return { id: raw.slice(0, sep).trim(), label: raw.slice(sep + 1).trim() }
    }
    return { id: `comp-${index + 1}`, label: raw }
  })

// State yang tersimpan di browser.
export function useStored(key, initial) {
  const [value, setValue] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? initial }
    catch { return initial }
  })
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)) }
    catch { /* penyimpanan tidak tersedia */ }
  }, [key, value])
  const toggle = (id) => setValue((list) => list.includes(id) ? list.filter((x) => x !== id) : [...list, id])
  return [value, setValue, toggle]
}
