import { Link } from '@inertiajs/react';

const shortDay = (day) => new Date(`${day}T00:00:00`).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });

export function Kpi({ icon: Icon, label, value, note, href }) {
  const body = (
    <>
      <span><Icon size={16} aria-hidden="true" /> {label}</span>
      <strong>{value}</strong>
      {note && <small>{note}</small>}
    </>
  );

  return href ? <Link className="kpi" href={href}>{body}</Link> : <div className="kpi">{body}</div>;
}

// Satu seri, batang per hari. Nilai muncul saat disorot atau difokus; tabelnya untuk pembaca layar.
export function ActivityChart({ title, unit, data }) {
  const max = Math.max(1, ...data.map((entry) => entry.total));
  const total = data.reduce((sum, entry) => sum + entry.total, 0);

  return (
    <article className="card">
      <h2>{title}</h2>
      <p className="muted small">{total} {unit} dalam {data.length} hari terakhir</p>
      <div className="chart" aria-hidden="true">
        {data.map((entry) => (
          <div key={entry.day} className="chart-col" tabIndex={-1}>
            <i style={{ height: `${(entry.total / max) * 100}%` }} />
            <span className="chart-tip">{shortDay(entry.day)}: {entry.total} {unit}</span>
          </div>
        ))}
      </div>
      <div className="chart-axis" aria-hidden="true">
        <span>{shortDay(data[0].day)}</span>
        <span>Paling banyak {total ? max : 0} sehari</span>
        <span>Hari ini</span>
      </div>
      <table className="sr-only">
        <caption>{title}</caption>
        <tbody>
          {data.map((entry) => <tr key={entry.day}><th scope="row">{shortDay(entry.day)}</th><td>{entry.total}</td></tr>)}
        </tbody>
      </table>
    </article>
  );
}

export function Meter({ percent, label }) {
  return (
    <div className="meter" role="img" aria-label={label}>
      <i style={{ width: `${Math.min(100, percent)}%` }} />
    </div>
  );
}

export function ClassProgress({ classes, href }) {
  return (
    <article className="card">
      <h2>Progres latihan per kelas</h2>
      {classes.length === 0 && <p className="muted small">Belum ada kelas aktif.</p>}
      <ul>
        {classes.map((classroom) => (
          <li key={classroom.id} className="class-row">
            <div>
              <h3><Link href={href(classroom)}>{classroom.name} · {classroom.period}</Link></h3>
              <p>{classroom.competition}, {classroom.students_count} siswa</p>
            </div>
            <div>
              <Meter percent={classroom.progress} label={`${classroom.progress}% latihan terkirim`} />
              <p>{classroom.sent} dari {classroom.expected} kiriman ({classroom.progress}%)</p>
            </div>
            <div className="row-actions">
              {classroom.average !== null && <span className="badge">Rata-rata {classroom.average}</span>}
              <span className={`badge ${classroom.ungraded ? 'warn' : 'good'}`}>
                {classroom.ungraded ? `${classroom.ungraded} belum dinilai` : 'Tidak ada antrean'}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </article>
  );
}

export function RecentSubmissions({ entries }) {
  return (
    <article className="card">
      <h2>Kiriman terbaru</h2>
      {entries.length === 0 && <p className="muted small">Belum ada kiriman. Muncul di sini saat siswa mengirim latihan.</p>}
      <ul className="feed">
        {entries.map((entry) => (
          <li key={entry.id}>
            <Link href={`/classrooms/${entry.classroom_id}/submissions/${entry.id}`}>
              <span>
                <strong>{entry.student.name}: {entry.item.title}</strong>
                <small>{entry.classroom.name}, {new Date(entry.submitted_at).toLocaleDateString('id-ID')}</small>
              </span>
              <b className={`badge ${entry.graded_at ? '' : 'warn'}`}>{entry.graded_at ? entry.score : 'Baru'}</b>
            </Link>
          </li>
        ))}
      </ul>
    </article>
  );
}
