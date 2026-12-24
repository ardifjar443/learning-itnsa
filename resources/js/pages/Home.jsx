import { Head, Link } from '@inertiajs/react';
import { LogIn } from 'lucide-react';
import { monthName } from '../lib/roadmap';

const now = new Date();
const thisMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

// Jalur belajar nyata dari roadmap: bulan berjalan dan beberapa bulan sesudahnya.
function LearningPath({ competition }) {
  const { months } = competition;
  const start = Math.max(0, months.findIndex((month) => month.id >= thisMonth));
  const shown = months.slice(start, start + 6);

  if (shown.length === 0) return null;

  return (
    <aside className="path">
      <h2>Jalur belajar {competition.name}</h2>
      <ol>
        {shown.map((month) => (
          <li key={month.id} className={month.id === thisMonth ? 'now' : undefined}>
            <strong>{month.title}</strong>
            <small>{monthName(month.id)}</small>
          </li>
        ))}
      </ol>
    </aside>
  );
}

export default function Home({ competitions, totals }) {
  const featured = competitions.find((competition) => competition.months.length > 0);

  return (
    <>
      <Head title="Beranda" />
      <div className="wrap">
        <section className="hero">
          <div>
            <h1>Persiapan LKS bidang TJK, dari konfigurasi pertama sampai lomba</h1>
            <p>
              {totals.lessons} materi dan {totals.exercises} latihan yang tersusun per bulan.
              Siswa mengirim jawaban, instruktur memberi nilai.
            </p>
            <div className="hero-actions">
              <Link className="btn primary large" href="/login"><LogIn size={18} aria-hidden="true" /> Masuk</Link>
              <a className="btn secondary large" href="#materi">Lihat daftar materi</a>
            </div>
          </div>
          {featured && <LearningPath competition={featured} />}
        </section>

        <section id="materi" className="guest-section">
          <h2>Yang dipelajari</h2>
          {competitions.length === 0 && <p className="muted">Belum ada bidang yang aktif.</p>}
          {competitions.map((competition) => (
            <div key={competition.id} className="mt-6">
              <h3>{competition.name}</h3>
              {competition.description && <p className="muted">{competition.description}</p>}
              <div className="catalog">
                {competition.modules.map((module) => (
                  <details key={module.id}>
                    <summary>
                      {module.title}
                      <small>{module.lessons.length} materi, {module.exercises} latihan</small>
                    </summary>
                    <ul>{module.lessons.map((title, index) => <li key={index}>{title}</li>)}</ul>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section className="guest-section">
          <h2>Cara bergabung</h2>
          <ol className="steps">
            <li><h3>1. Minta akun</h3><p className="muted small">Admin sekolah mendaftarkan email Anda. Tidak ada pendaftaran mandiri.</p></li>
            <li><h3>2. Aktifkan akun</h3><p className="muted small">Buka tautan aktivasi di email Anda, lalu buat password sendiri.</p></li>
            <li><h3>3. Masuk dan belajar</h3><p className="muted small">Buka kelas, kirim latihan, lalu lihat nilai dan catatan instruktur di beranda.</p></li>
          </ol>
        </section>
      </div>
    </>
  );
}
