import { Head } from '@inertiajs/react';
import { useState } from 'react';

export default function InertiaCheck({ laravelVersion }) {
  const [clicks, setClicks] = useState(0);

  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 560, margin: '64px auto', padding: '0 24px' }}>
      <Head title="Uji Inertia" />
      <h1>Inertia + React berjalan</h1>
      <p>Halaman ini dirender melalui route Laravel {laravelVersion}.</p>
      <button type="button" onClick={() => setClicks((value) => value + 1)}>
        Diklik {clicks} kali
      </button>
    </main>
  );
}
