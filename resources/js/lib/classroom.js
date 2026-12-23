import { usePage } from '@inertiajs/react';

// Awal jejak navigasi halaman kelas, sesuai peran.
export function useClassCrumbs(classroom, canManage) {
  const { auth } = usePage().props;
  const list = !canManage ? ['/my-classes', 'Kelas Diikuti']
    : auth.user.isAdmin ? ['/admin/classrooms', 'Kelas'] : ['/classrooms', 'Kelas Saya'];

  return [['/dashboard', 'Beranda'], list, [`/classrooms/${classroom.id}/materials`, classroom.name]];
}
