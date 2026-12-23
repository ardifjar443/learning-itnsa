import { useForm } from '@inertiajs/react';
import { useState } from 'react';
import { FieldError } from '../../components/Page';

export default function SubmissionForm({ url, submission, limits }) {
  const graded = Boolean(submission?.graded_at);
  const { data, setData, post, processing, progress, errors, setError, clearErrors, recentlySuccessful } = useForm({
    answer: submission?.answer ?? '',
    file: null,
    remove_file: false,
  });
  // Dinaikkan sesudah terkirim agar input berkas kosong kembali.
  const [round, setRound] = useState(0);

  function pick(file) {
    clearErrors('file');

    if (file && file.size > limits.max_kb * 1024) {
      setError('file', `Berkas melebihi ${limits.max_kb / 1024} MB.`);
      file = null;
      setRound((value) => value + 1);
    }

    setData('file', file);
  }

  function submit(event) {
    event.preventDefault();
    post(url, {
      preserveScroll: true,
      onSuccess: () => {
        setData((values) => ({ ...values, file: null, remove_file: false }));
        setRound((value) => value + 1);
      },
    });
  }

  return (
    <form onSubmit={submit} className="card form-stack">
      <h2>Jawaban Anda</h2>
      {submission && (
        <p className="muted small">
          Terkirim {new Date(submission.submitted_at).toLocaleString('id-ID')}
          {graded ? ' · Sudah dinilai, tidak bisa diubah.' : ' · Bisa diganti sampai dinilai.'}
        </p>
      )}
      {graded && (
        <p>
          <strong>Nilai: {submission.score ?? '-'}</strong>
          {submission.feedback && ` · ${submission.feedback}`}
        </p>
      )}
      {submission?.file_name && (
        <p className="small">
          Lampiran: <a className="underline" href={`/submissions/${submission.id}/file`}>{submission.file_name}</a>
        </p>
      )}

      {graded && submission.answer && <p className="whitespace-pre-wrap">{submission.answer}</p>}

      {!graded && (
        <>
          <label className="field">
            Teks jawaban
            <textarea rows={8} maxLength={20000} value={data.answer}
              onChange={(event) => setData('answer', event.target.value)} />
            <FieldError message={errors.answer} />
          </label>
          <label className="field">
            {submission?.file_name ? 'Ganti lampiran' : 'Lampiran'} (maks. {limits.max_kb / 1024} MB)
            <input key={round} type="file" accept={limits.extensions.map((ext) => `.${ext}`).join(',')}
              onChange={(event) => pick(event.target.files[0] ?? null)} />
            <span className="muted small">{limits.extensions.join(', ')}</span>
            <FieldError message={errors.file} />
          </label>
          {submission?.file_name && !data.file && (
            <div className="checks">
              <label>
                <input type="checkbox" checked={data.remove_file}
                  onChange={(event) => setData('remove_file', event.target.checked)} />
                Hapus lampiran
              </label>
            </div>
          )}
          <div className="row-actions">
            <button type="submit" className="btn primary" disabled={processing}>
              {submission ? 'Kirim ulang' : 'Kirim jawaban'}
            </button>
            <span className="muted small" role="status">
              {progress ? `Mengunggah ${progress.percentage}%` : recentlySuccessful ? 'Terkirim.' : ''}
            </span>
          </div>
        </>
      )}
    </form>
  );
}
