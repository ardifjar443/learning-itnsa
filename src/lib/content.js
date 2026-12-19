// Semua isi website dibaca dari file di src/content (lihat PROGRESS.MD untuk formatnya).
import { useEffect, useState } from 'react'

const roadmapFile = import.meta.glob('../content/roadmap.md', { eager: true, query: '?raw', import: 'default' })
const competencyFile = import.meta.glob('../content/kompetensi.md', { eager: true, query: '?raw', import: 'default' })
const moduleFiles = import.meta.glob('../content/{linux,network,troubleshooting,devops}/*.{md,txt}', { eager: true, query: '?raw', import: 'default' })
const labFiles = import.meta.glob('../content/labs/*.{md,txt}', { eager: true, query: '?raw', import: 'default' })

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

const entries = Object.entries(moduleFiles).map(([path, raw]) => {
  const [module, file] = path.split('/').slice(-2)
  return { module, slug: file.replace(/\.(md|txt)$/, ''), ...parse(raw) }
})

export const modules = ['linux', 'network', 'troubleshooting', 'devops'].map((id) => {
  const info = entries.find((e) => e.module === id && e.slug === '_modul')
  const syllabus = (info?.body || '')
    .split('\n')
    .filter((l) => l.startsWith('- '))
    .map((l) => l.slice(2).trim())

  const lessons = entries
    .filter((e) => e.module === id && !e.slug.startsWith('_'))
    .map((e) => ({
      module: id,
      slug: e.slug,
      title: e.meta.title || e.slug.replace(/-/g, ' '),
      month: e.meta.month || '',
      order: Number(e.meta.order) || 999,
      difficulty: e.meta.difficulty || 'Pemula',
      duration: e.meta.duration || '25 menit',
      prerequisites: e.meta.prerequisites || '',
      summary: e.meta.summary || '',
      body: e.body,
    }))
    .sort((a, b) => (a.month || '9999-99').localeCompare(b.month || '9999-99') || a.order - b.order || a.title.localeCompare(b.title))

  return {
    id,
    title: info?.meta.title || id,
    shortTitle: info?.meta.shortTitle || info?.meta.title || id,
    difficulty: info?.meta.difficulty || 'Pemula → Menengah',
    summary: info?.meta.summary || '',
    syllabus,
    lessons,
  }
})

export const labs = Object.entries(labFiles)
  .map(([path, raw]) => {
    const file = path.split('/').pop()
    const slug = file.replace(/\.(md|txt)$/, '')
    const { meta, body } = parse(raw)
    return {
      slug,
      title: meta.title || slug.replace(/-/g, ' '),
      track: meta.track || 'linux',
      month: meta.month || '',
      order: Number(meta.order) || 999,
      difficulty: meta.difficulty || 'Pemula',
      duration: meta.duration || '45 menit',
      tools: meta.tools || '',
      summary: meta.summary || '',
      body,
    }
  })
  .filter((lab) => !lab.slug.startsWith('_'))
  .sort((a, b) => (a.month || '9999-99').localeCompare(b.month || '9999-99') || a.order - b.order || a.title.localeCompare(b.title))

const monthNames = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember']
export const monthName = (id) => {
  if (!id) return 'Tanpa jadwal'
  const [year, month] = id.split('-')
  return monthNames[Number(month) - 1] ? `${monthNames[Number(month) - 1]} ${year}` : 'Tanpa jadwal'
}

// Format roadmap.md: "## YYYY-MM | Judul", dengan bagian tingkat, level, topik modul, praktik, dan output.
export const roadmap = stripComments(Object.values(roadmapFile)[0] || '')
  .split(/^## /m)
  .slice(1)
  .map((block, index) => {
    const [head, ...parts] = block.split(/^### /m)
    const [id, title = ''] = head.split('\n')[0].split('|').map((s) => s.trim())
    const month = {
      id,
      phase: `Bulan ${index + 1}`,
      title,
      tingkat: '',
      level: '',
      tujuan: '',
      linux: [],
      network: [],
      troubleshooting: [],
      devops: [],
      praktik: [],
      output: '',
    }
    for (const part of parts) {
      const [name, ...lines] = part.split('\n')
      const key = name.trim().toLowerCase()
      if (key === 'tingkat') {
        month.tingkat = lines.map((l) => l.trim()).filter(Boolean).join(' ')
      } else if (key === 'level') {
        month.level = lines.map((l) => l.trim()).filter(Boolean).join(' ')
      } else if (key === 'output' || key === 'tujuan') {
        month[key] = lines.map((l) => l.trim()).filter(Boolean).join(' ')
      } else if (key === 'network' || key === 'linux' || key === 'troubleshooting' || key === 'devops' || key === 'praktik') {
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

const ACTIVITY_KEY = 'itnsa-recent-activity'

export function getRecentActivity() {
  try {
    const raw = localStorage.getItem(ACTIVITY_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function recordActivity(entry) {
  try {
    const current = getRecentActivity().filter((item) => !(item.id === entry.id && item.action === entry.action))
    const next = [{ ...entry, at: new Date().toISOString() }, ...current].slice(0, 6)
    localStorage.setItem(ACTIVITY_KEY, JSON.stringify(next))
    return next
  } catch {
    return []
  }
}

export function formatRelativeTime(iso) {
  if (!iso) return ''
  const diffMin = Math.floor((Date.now() - new Date(iso).getTime()) / 60000)
  if (diffMin < 1) return 'Baru saja'
  if (diffMin < 60) return `${diffMin} menit lalu`
  const diffHour = Math.floor(diffMin / 60)
  if (diffHour < 24) return `${diffHour} jam lalu`
  const diffDay = Math.floor(diffHour / 24)
  return `${diffDay} hari lalu`
}
