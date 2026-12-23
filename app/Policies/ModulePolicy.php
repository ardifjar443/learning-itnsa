<?php

namespace App\Policies;

use App\Enums\UserRole;
use App\Models\Module;
use App\Models\User;

class ModulePolicy
{
    // Tulis materi dan latihan modul: admin, atau instruktur kelas aktif yang memakai modulnya.
    public function manage(User $user, Module $module): bool
    {
        return $user->hasRole(UserRole::Admin)
            || ($user->hasRole(UserRole::Instructor) && Module::taughtBy($user)->whereKey($module->id)->exists());
    }
}
