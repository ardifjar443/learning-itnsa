import { useState } from 'react'
import { Calendar, ShieldCheck } from 'lucide-react'
import Breadcrumbs from '../components/Breadcrumbs'
import ProgressIndicator from '../components/ProgressIndicator'
import ProgressTracker from '../components/ProgressTracker'
import RoadmapCard from '../components/RoadmapCard'
import RoadmapMap from '../components/RoadmapMap'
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
        <span className="eyebrow">Roadmap 7 Bulan · Kabupaten lalu Provinsi · Sumber: roadmap.md</span>
        <h1>Roadmap Persiapan LKS 2027</h1>
        <p className="lead">
          Perjalanan belajar dari Desember 2026 hingga Juni 2027. Tahap Kabupaten berfokus pada dua modul inti, Client Server Environment dan Network Systems - Cisco Packet Tracer; tahap Provinsi dimulai setelahnya dengan pengantar Network Troubleshooting - Packet Tracer dan Infrastructure Programmable &amp; Automation.
        </p>
      </div>

      <div className="card roadmap-banner">
        <div className="roadmap-banner-info">
          <strong>Target Tahap Kabupaten: Berjuang Meraih Juara — Mei 2027</strong>
          <p>Dua modul inti: Client Server Environment (fokus Linux + pendahuluan Windows Server) dan Network Systems - Cisco Packet Tracer. Tahap Provinsi berlanjut setelah target Kabupaten.</p>
          <div className="roadmap-window">
            <Calendar size={14} aria-hidden="true" />
            <span>Periode Roadmap: Desember 2026 – Juni 2027</span>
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

      <RoadmapMap items={roadmap} modules={modules} />

      <section className="roadmap-details" aria-labelledby="roadmap-details-heading">
        <div className="section-top">
          <div>
            <h2 id="roadmap-details-heading">Rincian Materi per Bulan</h2>
            <p className="muted">Pilih modul untuk melihat topik, materi tertulis, dan praktik terjadwal.</p>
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
          {modules.map((mod) => (
            <button
              type="button"
              key={mod.id}
              className={filter === mod.id ? 'active' : ''}
              onClick={() => setFilter(mod.id)}
            >
              {mod.title}
            </button>
          ))}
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
      </section>

      <ProgressTracker />

      <p className="roadmap-note">
        <ShieldCheck size={16} aria-hidden="true" />
        Mei 2027 adalah target juara tahap Kabupaten; materi pengantar Provinsi tersedia untuk tahap sesudahnya. Jadwal resmi lomba mengikuti pengumuman penyelenggara LKS.
      </p>
    </div>
  )
}
