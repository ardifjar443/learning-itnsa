import { router } from '@inertiajs/react';
import { useRef, useState } from 'react';

// Cari dan saring daftar berhalaman di server; ketikan ditunda sebentar.
export function useServerFilter(url, initial) {
  const [filters, setFilters] = useState(initial);
  const timer = useRef(null);

  function update(name, value) {
    const next = { ...filters, [name]: value };
    setFilters(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      router.get(url, Object.fromEntries(Object.entries(next).filter(([, entry]) => entry)),
        { preserveState: true, preserveScroll: true, replace: true });
    }, 300);
  }

  return [filters, update];
}
