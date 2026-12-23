import { useForm } from '@inertiajs/react';
import { FieldError, Page } from '../../components/Page';

export default function Login() {
  const { data, setData, post, processing, errors, reset } = useForm({ email: '', password: '' });

  function submit(event) {
    event.preventDefault();
    post('/login', { onFinish: () => reset('password') });
  }

  return (
    <div className="auth-card">
      <Page title="Masuk" eyebrow="LMS LKS TJK" lead="Gunakan akun yang diberikan admin.">
        <form onSubmit={submit} className="card form-stack">
          <label className="field">
            Email
            <input type="email" autoComplete="username" required autoFocus
              value={data.email} onChange={(event) => setData('email', event.target.value)} />
          </label>
          <label className="field">
            Password
            <input type="password" autoComplete="current-password" required
              value={data.password} onChange={(event) => setData('password', event.target.value)} />
          </label>
          <FieldError message={errors.email || errors.password} />
          <button type="submit" disabled={processing} className="btn primary">Masuk</button>
        </form>
      </Page>
    </div>
  );
}
