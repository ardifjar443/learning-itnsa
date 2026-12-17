import { useState } from 'react'
import { Calendar, ShieldCheck } from 'lucide-react'
import Breadcrumbs from '../components/Breadcrumbs'
import ProgressIndicator from '../components/ProgressIndicator'
import ProgressTracker from '../components/ProgressTracker'
import RoadmapCard from '../components/RoadmapCard'
import { labs, modules, roadmap, useStored } from '../lib/content'

export default function Roadmap() {
  const [filter, setFilter] = useState('all')
  const [doneLessons] = useStored('itnsa-done-lessons', [])
  const [doneLabs] = useStored('itnsa-done-labs', [])

  const now = new Date()
  const todayId = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`

  const totalLessons = modules.reduce((s, m) => s + m.lessons.length, 0)
  const doneLessonsCount = modules.reduce(
    (s, m) => s + m.lessons.filter((l) => doneLessons.includes(`${m.id}/${l.slug}`)).length,
    0,
  )
  const doneLabsCount = labs.filter((l) => doneLabs.includes(l.slug)).length

  return (
    <div className="shell page roadmap-page">
      <Breadcrumbs items={[{ label: 'Beranda', to: '/' }, { label: 'Roadmap' }]} />

      <div className="page-header">
        <span className="eyebrow">Rencana Belajar 6 Bulan · Sumber: roadmap.md</span>
        <h1>Roadmap Persiapan LKS 2027</h1>
        <p className="lead">
          Perjalanan belajar dari Desember 2026 hingga Mei 2027. Setiap bulan merangkum tujuan utama, topik Linux dan Network, tugas praktik, serta kompetensi yang diharapkan.
        </p>
      </div>

      <div className="card roadmap-banner">
        <div className="roadmap-banner-info">
          <strong>Target Persiapan: LKS Tingkat Kabupaten — Mei 2027</strong>
          <p>Fokus paralel pada Linux System Administration dan Network Systems Administration.</p>
          <div className="roadmap-window">
            <Calendar size={14} aria-hidden="true" />
            <span>Periode Belajar: Desember 2026 – Mei 2027</span>
          </div>
        </div>

        <div className="roadmap-banner-progress">
          <ProgressIndicator
            label="Materi & Lab Tersedia Selesai"
            current={doneLessonsCount + doneLabsCount}
            total={totalLessons + labs.length}
          />
        </div>
      </div>

      <div className="filters" role="tablist" aria-label="Filter jalur roadmap">
        <button
          type="button"
          className={filter === 'all' ? 'active' : ''}
          onClick={() => setFilter('all')}
        >
          Semua Jalur
        </button>
        {['linux', 'network'].map((id) => {
          const mod = modules.find((m) => m.id === id)
          if (!mod) return null
          return (
            <button
              type="button"
              key={mod.id}
              className={filter === mod.id ? 'active' : ''}
              onClick={() => setFilter(mod.id)}
            >
              {mod.title}
            </button>
          )
        })}
      </div>

      <div className="roadmap-list">
        {roadmap.map((item) => (
          <RoadmapCard
            item={item}
            filter={filter}
            isCurrent={item.id === todayId}
            key={item.id}
          />
        ))}
      </div>

      <ProgressTracker />

      <p className="roadmap-note">
        <ShieldCheck size={16} aria-hidden="true" />
        Mei 2027 merupakan target kesiapan belajar. Jadwal resmi lomba mengikuti pengumuman penyelenggara LKS.
      </p>
    </div>
  )
}
