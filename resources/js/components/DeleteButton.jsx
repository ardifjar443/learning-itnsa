import { router } from '@inertiajs/react';
import { Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Dialog } from './Dialog';

// Konfirmasi hapus; alasan penolakan dari server tampil di dalam dialog yang sama.
export function DeleteButton({ url, kind, name, note, label }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  function close() {
    setOpen(false);
    setError(null);
  }

  function destroy() {
    router.delete(url, {
      preserveScroll: true,
      preserveState: true,
      onStart: () => setBusy(true),
      onSuccess: close,
      onError: (errors) => setError(errors.delete),
      onFinish: () => setBusy(false),
    });
  }

  return (
    <>
      <button type="button" className={label ? 'btn danger' : 'icon-btn danger'} onClick={() => setOpen(true)}
        aria-label={`Hapus ${kind} ${name}`} title="Hapus">
        <Trash2 size={16} aria-hidden="true" /> {label}
      </button>
      <Dialog small open={open} title={`Hapus ${kind} ini?`} onClose={close}>
        <p><strong>{name}</strong></p>
        <p className="muted small">{note ?? 'Data dihapus permanen dan tidak bisa dikembalikan.'}</p>
        {error && <p role="alert" className="alert">{error}</p>}
        <footer className="dialog-foot">
          <button type="button" className="btn secondary" onClick={close}>{error ? 'Tutup' : 'Batal'}</button>
          {!error && (
            <button type="button" className="btn danger solid" onClick={destroy} disabled={busy}>Hapus permanen</button>
          )}
        </footer>
      </Dialog>
    </>
  );
}
