import { useForm } from '@inertiajs/react';
import { Pencil } from 'lucide-react';
import { useState } from 'react';
import { Dialog, DialogActions } from '../../components/Dialog';
import { Field } from '../../components/Page';

const EXAMPLE = `## 2027-01 | Judul bulan
### Tingkat
Kabupaten
### Level
Pemula
### Tujuan
Satu paragraf tujuan.
### Linux
- Topik
### Praktik
- Tugas latihan
### Output
Hasil akhir bulan.`;

export function RoadmapEditor({ classroom, competition, roadmap, version }) {
  const [open, setOpen] = useState(false);
  const { data, setData, put, processing, errors, clearErrors } = useForm({ roadmap: '', version: '' });

  // Isi diambil saat dibuka, agar yang diubah selalu versi terbaru di halaman.
  function show() {
    setData({ roadmap: roadmap || EXAMPLE, version });
    clearErrors();
    setOpen(true);
  }

  function submit(event) {
    event.preventDefault();
    put(`/classrooms/${classroom.id}/roadmap`, { preserveScroll: true, onSuccess: () => setOpen(false) });
  }

  return (
    <>
      <button type="button" className="btn secondary" onClick={show}>
        <Pencil size={16} aria-hidden="true" /> Ubah roadmap
      </button>
      <Dialog open={open} title="Ubah roadmap" onClose={() => setOpen(false)}
        hint={`Berlaku untuk semua kelas bidang ${competition}.`}>
        <form onSubmit={submit} className="form-stack">
          <Field label="Isi roadmap" error={errors.roadmap}
            hint={'Tiap bulan diawali "## 2027-01 | Judul". Bagian lain memakai "###", daftar memakai "- ".'}>
            <textarea rows={20} required maxLength={100000} spellCheck={false} className="font-mono text-xs"
              value={data.roadmap} onChange={(event) => setData('roadmap', event.target.value)} />
          </Field>
          <DialogActions processing={processing} onCancel={() => setOpen(false)} />
        </form>
      </Dialog>
    </>
  );
}
