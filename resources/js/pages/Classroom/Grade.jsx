import { router, useForm } from '@inertiajs/react';
import { FieldError, Page } from '../../components/Page';

const actions = { graded: 'Dinilai', reopened: 'Dibuka lagi', auto: 'Kuis diperiksa otomatis' };

export default function Grade({ classroom, submission, history }) {
  const url = `/classrooms/${classroom.id}/submissions/${submission.id}`;
  const form = useForm({ score: submission.score ?? '', feedback: submission.feedback ?? '' });
  const { data, setData, errors, processing, recentlySuccessful } = form;

  function submit(event) {
    event.preventDefault();
    // Versi yang dinilai ikut dikirim agar kiriman ulang siswa tidak tertimpa.
    form.transform((values) => ({ ...values, submitted_at: submission.submitted_at }));
    form.patch(url, { preserveScroll: true });
  }

  return (
    <Page title={submission.student.name} eyebrow={submission.item.title}
      back={[`/classrooms/${classroom.id}/submissions`, 'Kembali ke daftar kiriman']}>
      <div className="card form-stack">
        <p className="muted small">
          Terkirim {new Date(submission.submitted_at).toLocaleString('id-ID')} ·{' '}
          {submission.graded_at ? 'Sudah dinilai' : 'Belum dinilai'}
        </p>
        {submission.answer
          ? <p className="whitespace-pre-wrap break-words font-mono text-sm">{submission.answer}</p>
          : <p className="muted">Tanpa teks jawaban.</p>}
        {submission.file_name && (
          <p className="small">
            Lampiran: <a className="underline" href={`/submissions/${submission.id}/file`}>{submission.file_name}</a>{' '}
            ({Math.ceil(submission.file_size / 1024)} KB)
          </p>
        )}
      </div>

      <form onSubmit={submit} className="card form-stack">
        <h2>Penilaian</h2>
        <label className="field">
          Nilai (0–100)
          <input type="number" min={0} max={100} step={1} required value={data.score}
            onChange={(event) => setData('score', event.target.value)} />
          <FieldError message={errors.score} />
        </label>
        <label className="field">
          Catatan untuk siswa (opsional)
          <textarea rows={4} maxLength={5000} value={data.feedback}
            onChange={(event) => setData('feedback', event.target.value)} />
          <FieldError message={errors.feedback} />
        </label>
        <div className="row-actions">
          <button type="submit" className="btn primary" disabled={processing}>Simpan nilai</button>
          {submission.graded_at && (
            <button type="button" className="btn secondary"
              onClick={() => router.delete(`${url}/grade`, { preserveScroll: true })}>
              Buka lagi
            </button>
          )}
          <span className="muted small" role="status">{recentlySuccessful ? 'Tersimpan.' : ''}</span>
        </div>
      </form>

      {history.length > 0 && (
        <div className="card">
          <h2>Riwayat nilai</h2>
          <ul className="list-rows">
            {history.map((entry) => (
              <li key={entry.id}>
                <div>
                  <h3>{actions[entry.action]}{entry.action !== 'reopened' && ` · nilai ${entry.score}`}</h3>
                  <p className="muted small">
                    {entry.actor ?? 'Akun terhapus'} · {new Date(entry.at).toLocaleString('id-ID')}
                  </p>
                  {entry.action === 'graded' && entry.feedback && <p className="small">{entry.feedback}</p>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Page>
  );
}
