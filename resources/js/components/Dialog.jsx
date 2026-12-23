import { X } from 'lucide-react';
import { useEffect, useId, useRef } from 'react';

// Panel formulir: di kanan pada layar lebar, dari bawah di HP. Klik luar tidak menutup agar isian tidak hilang.
export function Dialog({ open, title, hint, onClose, small, children }) {
  const ref = useRef(null);
  const id = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog ref={ref} className={small ? 'confirm' : 'drawer'} aria-labelledby={id}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}>
      {open && (
        <>
          <header className="dialog-head">
            <div>
              <h2 id={id}>{title}</h2>
              {hint && <p className="muted small">{hint}</p>}
            </div>
            <button type="button" className="icon-btn" onClick={onClose} aria-label="Tutup"><X size={18} /></button>
          </header>
          {children}
        </>
      )}
    </dialog>
  );
}

// Tombol aksi formulir panel, selalu terlihat di bawah.
export function DialogActions({ processing, onCancel, label = 'Simpan' }) {
  return (
    <footer className="dialog-foot">
      <button type="button" className="btn secondary" onClick={onCancel}>Batal</button>
      <button type="submit" className="btn primary" disabled={processing}>{processing ? 'Menyimpan...' : label}</button>
    </footer>
  );
}
