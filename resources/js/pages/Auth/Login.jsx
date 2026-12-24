import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { Field, FieldError } from '../../components/Page';

export default function Login() {
  const { data, setData, post, processing, errors, reset } = useForm({ email: '', password: '' });
  const [show, setShow] = useState(false);

  function submit(event) {
    event.preventDefault();
    post('/login', { onFinish: () => reset('password') });
  }

  return (
    <div className="auth">
      <Head title="Masuk" />
      <h1>Masuk ke kelas Anda</h1>
      <p className="lead">Akun baru? Buka dulu tautan aktivasi yang dikirim ke email Anda.</p>
      <form onSubmit={submit} className="form-stack">
        <Field label="Email">
          <input type="email" autoComplete="username" required autoFocus
            value={data.email} onChange={(event) => setData('email', event.target.value)} />
        </Field>
        <Field label="Password">
          <input type={show ? 'text' : 'password'} autoComplete="current-password" required
            value={data.password} onChange={(event) => setData('password', event.target.value)} />
        </Field>
        <div className="checks">
          <label><input type="checkbox" checked={show} onChange={(event) => setShow(event.target.checked)} /> Tampilkan password</label>
        </div>
        <FieldError message={errors.email || errors.password} />
        <button type="submit" disabled={processing} className="btn primary large">{processing ? 'Memeriksa...' : 'Masuk'}</button>
        <p className="hint">Lupa password? Minta admin menggantinya.</p>
      </form>
    </div>
  );
}
