import { ExternalLink } from 'lucide-react'
import Breadcrumbs from '../components/Breadcrumbs'

const soalLks = [
  { module: 'MA', file: 'LKS_PROVINSI_2024_ITNSA_MA_actual_en.pdf' },
  { module: 'MB', file: 'LKS_PROVINSI_2024_ITNSA_MB_actual_en.pdf' },
  { module: 'MC', file: 'LKS_PROVINSI_2024_ITNSA_MC_actual_en.docx.pdf' },
  { module: 'MD', file: 'LKS_PROVINSI_2024_ITNSA_MD_actual_en.pdf' },
]

export default function SoalLks() {
  return (
    <div className="shell page">
      <Breadcrumbs items={[{ label: 'Beranda', to: '/' }, { label: 'Soal LKS' }]} />

      <div className="page-header">
        <span className="eyebrow">Arsip Soal · LKS Provinsi 2024</span>
        <h1>Soal LKS ITNSA</h1>
        <p className="lead">
          Buka atau unduh berkas soal LKS ITNSA Provinsi 2024 berdasarkan modul.
        </p>
      </div>

      <div className="module-grid">
        {soalLks.map(({ module, file }) => (
          <article className="card module-card" key={module}>
            <div className="module-card-head">
              <h2>Modul {module}</h2>
              <span className="muted small">2024</span>
            </div>
            <a
              className="btn secondary"
              href={`${import.meta.env.BASE_URL}soal/${file}`}
              target="_blank"
              rel="noreferrer"
            >
              Buka soal <ExternalLink size={14} aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>
    </div>
  )
}
