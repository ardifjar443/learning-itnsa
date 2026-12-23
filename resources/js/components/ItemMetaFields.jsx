import { Field } from './Page';

// Isian yang sama di form tambah dan ubah materi.
export function ItemMetaFields({ bind, errors }) {
  return (
    <>
      <Field label="Judul" error={errors.title}>
        <input required maxLength={255} {...bind('title')} />
      </Field>
      <Field label="Bulan jadwal (opsional)" hint="Juni 2027 ke atas dihitung tingkat Provinsi." error={errors.month}>
        <input type="month" {...bind('month')} />
      </Field>
      <Field label="Kesulitan" error={errors.difficulty}>
        <input required maxLength={50} {...bind('difficulty')} />
      </Field>
      <Field label="Durasi" error={errors.duration}>
        <input required maxLength={50} {...bind('duration')} />
      </Field>
    </>
  );
}
