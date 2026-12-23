import { router, usePage } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';

// Dua langkah: "Hapus" lalu "Ya, hapus permanen". Alasan penolakan tampil di DeleteError.
export function DeleteButton({ url, name }) {
  const [asking, setAsking] = useState(false);

  if (!asking) {
    return (
      <button type="button" className="btn secondary" onClick={() => setAsking(true)} aria-label={`Hapus ${name}`}>
        Hapus
      </button>
    );
  }

  return (
    <>
      <button type="button" className="btn danger"
        onClick={() => router.delete(url, { preserveScroll: true, onFinish: () => setAsking(false) })}>
        Ya, hapus permanen
      </button>
      <button type="button" className="btn secondary" onClick={() => setAsking(false)}>Batal</button>
    </>
  );
}

export function DeleteError() {
  const errors = usePage().props.errors;
  const ref = useRef(null);

  // Tombolnya bisa jauh di bawah: gulir ke alasan penolakan, juga saat ditolak berulang.
  useEffect(() => {
    ref.current?.scrollIntoView({ block: 'center' });
  }, [errors]);

  return errors?.delete ? <p ref={ref} role="alert" className="notice">{errors.delete}</p> : null;
}
