import { Head, router } from '@inertiajs/react';

export default function Dashboard({ name }) {
  return (
    <main className="mx-auto max-w-xl px-6 py-16">
      <Head title="Dashboard" />
      <h1 className="text-2xl font-semibold">Halo, {name}</h1>
      <p className="mt-2">Anda sudah masuk.</p>
      <button type="button" onClick={() => router.post('/logout')}
        className="mt-6 rounded border border-gray-300 px-3 py-2">
        Keluar
      </button>
    </main>
  );
}
