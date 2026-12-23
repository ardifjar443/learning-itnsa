import { Head, useForm } from '@inertiajs/react';

const inputClass = 'mt-1 w-full rounded border border-gray-300 px-3 py-2';

export default function Login() {
  const { data, setData, post, processing, errors, reset } = useForm({ email: '', password: '' });

  function submit(event) {
    event.preventDefault();
    post('/login', { onFinish: () => reset('password') });
  }

  return (
    <main className="mx-auto max-w-sm px-6 py-16">
      <Head title="Masuk" />
      <h1 className="text-2xl font-semibold">Masuk ke LMS</h1>
      <form onSubmit={submit} className="mt-6 space-y-4">
        <label className="block">
          Email
          <input type="email" autoComplete="username" required autoFocus className={inputClass}
            value={data.email} onChange={(event) => setData('email', event.target.value)} />
        </label>
        <label className="block">
          Password
          <input type="password" autoComplete="current-password" required className={inputClass}
            value={data.password} onChange={(event) => setData('password', event.target.value)} />
        </label>
        {(errors.email || errors.password) && (
          <p role="alert" className="text-sm text-red-700">{errors.email || errors.password}</p>
        )}
        <button type="submit" disabled={processing}
          className="w-full rounded bg-gray-900 px-3 py-2 text-white disabled:opacity-50">
          Masuk
        </button>
      </form>
    </main>
  );
}
