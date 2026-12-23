import { usePage } from '@inertiajs/react';
import { CheckCircle2, X } from 'lucide-react';
import { useEffect, useState } from 'react';

// Pesan berhasil dari server (session "success").
export function Toast() {
  const { props } = usePage();
  const [message, setMessage] = useState(null);

  useEffect(() => {
    if (props.flash) setMessage(props.flash);
  }, [props]);

  useEffect(() => {
    if (!message) return undefined;
    const timer = setTimeout(() => setMessage(null), 4000);

    return () => clearTimeout(timer);
  }, [message]);

  return (
    <div className="toast-area" role="status" aria-live="polite">
      {message && (
        <div className="toast">
          <CheckCircle2 size={18} aria-hidden="true" />
          <span>{message}</span>
          <button type="button" onClick={() => setMessage(null)} aria-label="Tutup pesan"><X size={16} /></button>
        </div>
      )}
    </div>
  );
}
