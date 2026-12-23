import { Link, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { DeleteButton, DeleteError } from '../../components/DeleteButton';
import { Page, Pager } from '../../components/Page';

const emptyForm = { name: '', email: '', password: '', password_confirmation: '', roles: ['student'] };

export default function Users({ users, roles }) {
  const [editing, setEditing] = useState(null);
  const form = useForm(emptyForm);
  const { data, setData, errors, processing } = form;
  const rolesError = errors.roles ?? Object.entries(errors).find(([key]) => key.startsWith('roles.'))?.[1];

  function edit(user) {
    setEditing(user);
    form.clearErrors();
    setData(user ? { ...emptyForm, name: user.name, email: user.email, roles: user.roles } : emptyForm);
  }

  function submit(event) {
    event.preventDefault();
    const options = { preserveScroll: true, onSuccess: () => edit(null) };

    if (editing) {
      form.put(`/admin/users/${editing.id}`, options);
    } else {
      form.post('/admin/users', options);
    }
  }

  function toggleRole(role, checked) {
    setData('roles', checked ? [...data.roles, role] : data.roles.filter((item) => item !== role));
  }

  const field = (name, label, props) => (
    <label className="field">
      {label}
      <input {...props} value={data[name]} onChange={(event) => setData(name, event.target.value)} />
      {errors[name] && <span role="alert" className="form-error">{errors[name]}</span>}
    </label>
  );

  return (
    <Page title="Akun" eyebrow="Admin" lead="Akun admin, instruktur, dan siswa." back={['/admin', 'Kembali ke admin']}>
      <DeleteError />
      <div className="card">
        <ul className="list-rows">
          {users.data.map((user) => (
            <li key={user.id}>
              <div>
                <h3>{user.name}</h3>
                <p className="muted small">{user.email} · {user.roles.join(', ')}</p>
              </div>
              <div className="row-actions">
                <button type="button" className="btn secondary" onClick={() => edit(user)}>Ubah</button>
                <DeleteButton url={`/admin/users/${user.id}`} name={user.name} />
              </div>
            </li>
          ))}
        </ul>

        <Pager page={users} />
      </div>

      <form onSubmit={submit} className="card form-stack">
        <h2>{editing ? `Ubah ${editing.name}` : 'Tambah akun'}</h2>
        {field('name', 'Nama', { required: true, maxLength: 255 })}
        {field('email', 'Email', { required: true, type: 'email', autoComplete: 'off' })}
        {field('password', editing ? 'Password baru (kosongkan jika tidak diganti)' : 'Password (minimal 8 karakter)',
          { required: !editing, type: 'password', autoComplete: 'new-password' })}
        {field('password_confirmation', 'Ulangi password', { required: !editing, type: 'password', autoComplete: 'new-password' })}

        <fieldset className="checks">
          <legend>Peran</legend>
          {roles.map((role) => (
            <label key={role}>
              <input type="checkbox" checked={data.roles.includes(role)}
                onChange={(event) => toggleRole(role, event.target.checked)} />
              {role}
            </label>
          ))}
          {rolesError && <p role="alert" className="form-error">{rolesError}</p>}
        </fieldset>

        <div className="row-actions">
          <button type="submit" disabled={processing} className="btn primary">Simpan</button>
          {editing && <button type="button" className="btn secondary" onClick={() => edit(null)}>Batal</button>}
        </div>
      </form>
    </Page>
  );
}
