import { useForm, usePage } from '@inertiajs/react';
import { FieldError, Page } from '../components/Page';

export default function Password() {
  const forced = usePage().props.auth.user.mustChangePassword;
  const { data, setData, put, processing, errors, reset } = useForm({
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
    <Page narrow title="Ganti password" lead="Setelah diganti, perangkat lain yang memakai akun ini akan keluar.">
      {forced && (
        <p className="notice" role="status">
          Ganti dulu password awal dari sekolah. Halaman lain terbuka sesudahnya.
        </p>
      )}
      <form className="card form-stack" onSubmit={submit}>
        {field('current_password', 'Password saat ini', 'current-password')}
        {field('password', 'Password baru (minimal 8 karakter)', 'new-password')}
        {field('password_confirmation', 'Ulangi password baru', 'new-password')}
        <div className="row-actions">
          <button type="submit" className="btn primary" disabled={processing}>Simpan</button>
        </div>
      </form>
    </Page>
  );
}
