import { Head, Link } from '@inertiajs/react';

export default function Admin() {
  return (
    <main className="mx-auto max-w-xl px-6 py-16">
      <Head title="Admin" />
      <h1 className="text-2xl font-semibold">Halaman admin</h1>
      <p className="mt-2">Hanya akun dengan peran admin yang bisa membuka halaman ini.</p>
      <Link href="/admin/competitions" className="mt-4 block underline">Kelola kompetisi</Link>
      <Link href="/dashboard" className="mt-6 inline-block underline">Kembali ke dashboard</Link>
    </main>
  );
}
