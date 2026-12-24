import { Head, Link, useForm } from '@inertiajs/react';
import { Field, FieldError } from '../../components/Page';

export default function Activate({ valid, email, name, url }) {
  const { data, setData, post, processing, errors, reset } = useForm({
    name: name ?? '', password: '', password_confirmation: '',
  });

  function submit(event) {
    event.preventDefault();
    post(url, { onError: () => reset('password', 'password_confirmation') });
  }

  if (!valid) {
    return (
      <div className="auth">
        <Head title="Aktivasi akun" />
        <h1>Tautan tidak berlaku</h1>
        <p className="lead">Akunnya mungkin sudah aktif, atau tautannya kedaluwarsa. Minta admin mengirim ulang.</p>
        <Link className="btn primary large" href="/login">Ke halaman masuk</Link>
      </div>
    );
  }

  const field = (key, label, props) => (
    <Field label={label} error={errors[key]}>
      <input required value={data[key]} onChange={(event) => setData(key, event.target.value)} {...props} />
    </Field>
  );

  return (
    <div className="auth">
      <Head title="Aktivasi akun" />
      <h1>Aktifkan akun Anda</h1>
      <p className="lead">{email}</p>
      <form onSubmit={submit} className="form-stack">
        {field('name', 'Nama lengkap', { maxLength: 255, autoComplete: 'name' })}
        {field('password', 'Password baru (minimal 8 karakter)', { type: 'password', autoComplete: 'new-password' })}
        {field('password_confirmation', 'Ulangi password', { type: 'password', autoComplete: 'new-password' })}
        <FieldError message={errors.url} />
        <button type="submit" disabled={processing} className="btn primary large">
          {processing ? 'Menyimpan...' : 'Aktifkan akun'}
        </button>
      </form>
    </div>
  );
}
