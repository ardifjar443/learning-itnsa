import { router, useForm, usePage } from '@inertiajs/react';
import { Pencil, Send } from 'lucide-react';
import { useState } from 'react';
import { DeleteButton } from '../../components/DeleteButton';
import { Dialog, DialogActions } from '../../components/Dialog';
import { AddButton, Empty, Field, FieldError, Page, Pager, SearchBox } from '../../components/Page';
import { useServerFilter } from '../../lib/useServerFilter';

const emptyForm = { name: '', email: '', password: '', password_confirmation: '', roles: ['student'] };
const roleNames = { admin: 'Admin', instructor: 'Instruktur', student: 'Siswa' };

export default function Users({ users, roles, filters }) {
  const [editing, setEditing] = useState(null);
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useServerFilter('/admin/users', filters);
  const form = useForm(emptyForm);
  const { data, setData, errors, processing } = form;
  const rolesError = errors.roles ?? Object.entries(errors).find(([key]) => key.startsWith('roles.'))?.[1];

  function show(user) {
    setEditing(user);
    form.clearErrors();
    setData(user ? { ...emptyForm, name: user.name, email: user.email, roles: user.roles } : emptyForm);
    setOpen(true);
  }

  function submit(event) {
    event.preventDefault();
    const options = { preserveScroll: true, onSuccess: () => setOpen(false) };

    if (editing) {
      form.put(`/admin/users/${editing.id}`, options);
    } else {
      form.post('/admin/users', options);
    }
  }

  function toggleRole(role, checked) {
    setData('roles', checked ? [...data.roles, role] : data.roles.filter((item) => item !== role));
  }

  const input = (name, label, props, hint) => (
    <Field label={label} hint={hint} error={errors[name]}>
      <input {...props} value={data[name]} onChange={(event) => setData(name, event.target.value)} />
    </Field>
  );
  const myId = usePage().props.auth.user.id;

  return (
    <Page wide title="Akun" lead="Semua admin, instruktur, dan siswa." actions={<AddButton onClick={() => show(null)}>Tambah akun</AddButton>}>
      <div className="toolbar">
        <SearchBox label="Cari nama atau email" value={filter.cari} onChange={(value) => setFilter('cari', value)} />
        <select aria-label="Saring peran" value={filter.peran} onChange={(event) => setFilter('peran', event.target.value)}>
          <option value="">Semua peran</option>
          {roles.map((role) => <option key={role} value={role}>{roleNames[role]}</option>)}
        </select>
      </div>

      <div className="list-panel">
        {users.data.length === 0 && <Empty title="Tidak ada akun yang cocok">Ubah kata cari atau saringan peran.</Empty>}
        {users.data.length > 0 && (
          <table className="data-table">
            <thead>
              <tr><th scope="col">Nama</th><th scope="col">Peran</th><th scope="col" className="md:text-right">Tindakan</th></tr>
            </thead>
            <tbody>
              {users.data.map((user) => (
                <tr key={user.id}>
                  <th scope="row">
                    <span className="flex items-center gap-3">
                      <span className="avatar" aria-hidden="true">{user.name.charAt(0).toUpperCase()}</span>
                      <span className="min-w-0">
                        <span className="block text-[15px] font-bold">{user.name}</span>
                        <span className="block break-words text-[13px] font-normal text-muted">{user.email}</span>
                      </span>
                    </span>
                  </th>
                  <td>
                    <span className="flex flex-wrap gap-1.5">
                      {user.roles.map((role) => <span key={role} className="badge">{roleNames[role]}</span>)}
                      {user.pending && <span className="badge warn">Belum aktivasi</span>}
                    </span>
                  </td>
                  <td>
                    <div className="row-actions md:justify-end">
                      {user.pending && (
                        <button type="button" className="btn secondary"
                          onClick={() => router.post(`/admin/users/${user.id}/invite`, {}, { preserveScroll: true })}>
                          <Send size={15} aria-hidden="true" /> Kirim ulang
                        </button>
                      )}
                      <button type="button" className="btn secondary" onClick={() => show(user)}>
                        <Pencil size={15} aria-hidden="true" /> Ubah
                      </button>
                      {user.id !== myId && <DeleteButton url={`/admin/users/${user.id}`} kind="akun" name={user.name} />}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <Pager page={users} />
      </div>

      <Dialog open={open} title={editing ? 'Ubah akun' : 'Tambah akun'} hint={editing?.email} onClose={() => setOpen(false)}>
        <form onSubmit={submit} className="form-stack">
          {input('email', 'Email', { required: true, type: 'email', autoComplete: 'off' })}
          {input('name', editing ? 'Nama' : 'Nama (opsional)', { required: Boolean(editing), maxLength: 255 },
            editing ? undefined : 'Pemilik akun bisa mengisinya sendiri saat aktivasi.')}
          <fieldset className="checks stacked">
            <legend>Peran</legend>
            {roles.map((role) => (
              <label key={role}>
                <input type="checkbox" checked={data.roles.includes(role)}
                  onChange={(event) => toggleRole(role, event.target.checked)} />
                {roleNames[role]}
              </label>
            ))}
            <FieldError message={rolesError} />
          </fieldset>
          {editing ? (
            <>
              {input('password', 'Password baru', { type: 'password', autoComplete: 'new-password' },
                'Kosongkan jika tidak diganti.')}
              {data.password && input('password_confirmation', 'Ulangi password',
                { required: true, type: 'password', autoComplete: 'new-password' })}
            </>
          ) : <p className="muted small">Tautan aktivasi dikirim ke email ini. Pemiliknya membuat password sendiri.</p>}
          <DialogActions processing={processing} onCancel={() => setOpen(false)}
            label={editing ? 'Simpan' : 'Daftarkan dan kirim email'} />
        </form>
      </Dialog>
    </Page>
  );
}
