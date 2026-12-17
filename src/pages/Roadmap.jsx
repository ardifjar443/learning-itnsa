import { useState } from 'react'
import { Calendar, ShieldCheck } from 'lucide-react'
import RoadmapCard from '../components/RoadmapCard'
import ProgressTracker from '../components/ProgressTracker'
import { modules, roadmap } from '../lib/content'

export default function Roadmap() {
  const [filter, setFilter] = useState('all')

  return (
    <div className="shell page roadmap-page">
      <div className="page-header">
        <span className="eyebrow">Rencana Belajar · Sumber: roadmap.md</span>
        <h1>Roadmap Persiapan LKS 2027</h1>
        <p className="lead">
          Rencana belajar dari Desember 2026 hingga Mei 2027. Setiap bulan memiliki daftar topik per modul,
          tautan sub bab materi yang sudah tersedia, dan target output praktik.
        </p>
      </div>

      <div className="roadmap-banner">
        <div>
          <strong>Target Persiapan: LKS Tingkat Kabupaten — Mei 2027</strong>
          <p>Fokus terbagi menjadi 2 modul: {modules.map((m) => m.title).join(' & ')}.</p>
        </div>
        <div className="roadmap-window">
          <Calendar size={15} aria-hidden="true" />
          <span>Des 2026 – Mei 2027</span>
        </div>
      </div>

      <div className="filters" role="tablist" aria-label="Filter modul roadmap">
        <button
          type="button"
          className={filter === 'all' ? 'active' : ''}
          onClick={() => setFilter('all')}
        >
          Semua Modul
        </button>
        {modules.map((mod, i) => (
          <button
            type="button"
            key={mod.id}
            className={filter === mod.id ? 'active' : ''}
            onClick={() => setFilter(mod.id)}
          >
            Modul {i + 1}: {mod.title}
          </button>
        ))}
      </div>

      <div className="timeline">
        {roadmap.map((item) => (
          <RoadmapCard item={item} filter={filter} key={item.id} />
        ))}
      </div>

      <ProgressTracker />

      <p className="roadmap-note">
        <ShieldCheck size={16} aria-hidden="true" />
        Mei 2027 merupakan target persiapan. Jadwal kompetisi mengikuti pengumuman resmi penyelenggara.
      </p>
    </div>
  )
}
