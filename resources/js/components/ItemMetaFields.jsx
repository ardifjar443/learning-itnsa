import { FieldError } from './Page';

// Isian yang sama di form tambah dan ubah materi.
export function ItemMetaFields({ bind, errors }) {
  return (
    <>
      <label className="field">
        Judul
        <input required maxLength={255} {...bind('title')} />
        <FieldError message={errors.title} />
      </label>
      <label className="field">
        Bulan jadwal (opsional; Juni 2027 ke atas dihitung Provinsi)
        <input type="month" {...bind('month')} />
        <FieldError message={errors.month} />
      </label>
      <label className="field">
        Kesulitan
        <input required maxLength={50} {...bind('difficulty')} />
        <FieldError message={errors.difficulty} />
      </label>
      <label className="field">
        Durasi
        <input required maxLength={50} {...bind('duration')} />
        <FieldError message={errors.duration} />
      </label>
    </>
  );
}
