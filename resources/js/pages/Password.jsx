import { useForm } from '@inertiajs/react';
import { FieldError, Page } from '../components/Page';

export default function Password() {
  const { data, setData, put, processing, errors, reset, recentlySuccessful } = useForm({
    current_password: '', password: '', password_confirmation: '',
  });

  function submit(event) {
    event.preventDefault();
    put('/password', {
      onSuccess: () => reset(),
      onError: () => reset('current_password'),
    });
  }

  const field = (name, label, autoComplete) => (
    <label className="field">
      {label}
      <input type="password" required autoComplete={autoComplete} value={data[name]}
        onChange={(event) => setData(name, event.target.value)} />
      <FieldError message={errors[name]} />
    </label>
  );

  return (
    <Page title="Ganti Password" lead="Setelah diganti, perangkat lain yang memakai akun ini akan keluar."
      back={['/dashboard', 'Kembali ke beranda']}>
      <form className="card form-stack auth-card" onSubmit={submit}>
        {field('current_password', 'Password saat ini', 'current-password')}
        {field('password', 'Password baru (minimal 8 karakter)', 'new-password')}
        {field('password_confirmation', 'Ulangi password baru', 'new-password')}
        <div className="row-actions">
          <button type="submit" className="btn primary" disabled={processing}>Simpan</button>
          <span className="muted small" role="status">{recentlySuccessful ? 'Password sudah diganti.' : ''}</span>
        </div>
      </form>
    </Page>
  );
}
