import { Head, Link } from '@inertiajs/react';
import { ArrowRight, Award, BookOpen, FlaskConical, Layers, LogIn } from 'lucide-react';
import { MenuCard } from '../components/MenuCard';
import { StatTile } from '../components/StatTile';

const steps = [
  [BookOpen, 'Pelajari materi', 'Ikuti modul dan roadmap bulanan sesuai bidang kelas Anda.'],
  [FlaskConical, 'Kerjakan latihan', 'Kirim jawaban berupa teks atau berkas langsung dari halaman latihan.'],
  [Award, 'Terima nilai', 'Instruktur memberi nilai dan catatan, progres terlihat di beranda.'],
];

export default function Home({ competitions, totals }) {
  return (
    <>
      <Head title="Beranda" />
      <section className="hero">
        <div className="shell hero-inner">
          <span className="eyebrow">SMKN 1 Garut</span>
          <h1>Latihan terarah untuk LKS bidang TJK</h1>
          <p>Materi, roadmap, latihan, dan penilaian dalam satu tempat bagi siswa dan instruktur.</p>
          <div className="hero-actions">
            <Link className="btn primary large" href="/login"><LogIn size={18} aria-hidden="true" /> Masuk</Link>
            <a className="btn secondary large" href="#bidang">Lihat bidang <ArrowRight size={18} aria-hidden="true" /></a>
          </div>
          <div className="stat-grid">
            <StatTile icon={Layers} value={totals.modules} label="Modul" />
            <StatTile icon={BookOpen} value={totals.lessons} label="Materi" />
            <StatTile icon={FlaskConical} value={totals.exercises} label="Latihan" />
          </div>
        </div>
      </section>

      <div className="shell page">
        <section id="bidang" className="section">
          <h2>Bidang lomba</h2>
          {competitions.length === 0 && <p className="muted">Belum ada bidang yang aktif.</p>}
          <div className="module-grid">
            {competitions.map((competition) => (
              <div key={competition.id} className="card module-card">
                <span className="chip">{competition.modules} modul</span>
                <h3>{competition.name}</h3>
                {competition.description && <p className="muted">{competition.description}</p>}
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <h2>Cara belajar</h2>
          <ol className="steps">
            {steps.map(([Icon, title, text], index) => (
              <li key={title} className="card">
                <span className="stat-icon" aria-hidden="true"><Icon size={18} /></span>
                <h3>{index + 1}. {title}</h3>
                <p className="muted small">{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <MenuCard href="/login" icon={LogIn} title="Sudah punya akun?" text="Masuk dengan email yang diberikan admin." />
      </div>
    </>
  );
}
