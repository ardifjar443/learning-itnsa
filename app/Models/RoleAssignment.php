<?php

namespace App\Models;

use App\Enums\UserRole;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

// Baris user_roles. Primary key gabungan: hapus lewat query, bukan $model->delete().
#[Fillable(['role'])]
class RoleAssignment extends Model
{
    protected $table = 'user_roles';

    public $incrementing = false;

    public $timestamps = false;

    protected function casts(): array
    {
        return ['role' => UserRole::class];
    }
}
