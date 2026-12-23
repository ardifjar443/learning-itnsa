<?php

namespace App\Policies;

use App\Enums\UserRole;
use App\Models\Classroom;
use App\Models\User;

class ClassroomPolicy
{
    public function create(User $user): bool
    {
        return $user->hasRole(UserRole::Admin);
    }

    // Ubah data kelas dan tugaskan instruktur.
    public function update(User $user, Classroom $classroom): bool
    {
        return $user->hasRole(UserRole::Admin);
    }

    public function manageStudents(User $user, Classroom $classroom): bool
    {
        return $user->hasRole(UserRole::Admin)
            || ($user->hasRole(UserRole::Instructor)
                && $classroom->instructors()->whereKey($user->id)->exists());
    }

    public function view(User $user, Classroom $classroom): bool
    {
        return $this->manageStudents($user, $classroom) || $this->submit($user, $classroom);
    }

    // Siswa anggota aktif di kelas dan kompetisi yang aktif.
    public function submit(User $user, Classroom $classroom): bool
    {
        return $user->hasRole(UserRole::Student)
            && $classroom->is_active
            && $classroom->competition->is_active
            && $classroom->students()->whereKey($user->id)->wherePivot('status', 'active')->exists();
    }
}
