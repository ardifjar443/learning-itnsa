<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(['competition_id', 'name', 'period', 'is_active'])]
class Classroom extends Model
{
    // Samakan dengan default database, agar instance yang baru dibuat tidak terbaca nonaktif.
    protected $attributes = ['is_active' => true];

    protected function casts(): array
    {
        return ['is_active' => 'boolean'];
    }

    /** @return BelongsTo<Competition, $this> */
    public function competition(): BelongsTo
    {
        return $this->belongsTo(Competition::class);
    }

    /** @return BelongsToMany<User, $this> */
    public function instructors(): BelongsToMany
    {
        return $this->belongsToMany(User::class, 'classroom_instructor');
    }

    /** @return BelongsToMany<User, $this> */
    public function students(): BelongsToMany
    {
        // status pivot: active | inactive
        return $this->belongsToMany(User::class, 'classroom_student')->withPivot('status')->withTimestamps();
    }

    /** @return BelongsToMany<Module, $this> */
    public function modules(): BelongsToMany
    {
        return $this->belongsToMany(Module::class);
    }

    // Syaratnya sama dengan ClassroomPolicy::submit.
    #[Scope]
    protected function activeForStudent(Builder $query, User $user): void
    {
        $query->where('is_active', true)
            ->whereRelation('competition', 'is_active', true)
            ->whereHas('students', fn (Builder $students) => $students->whereKey($user->id)
                ->where('classroom_student.status', 'active'));
    }

    /** @return HasMany<Submission, $this> */
    public function submissions(): HasMany
    {
        return $this->hasMany(Submission::class);
    }

    // Materi terbit dari salah satu modul kelas.
    public function offers(LearningItem $item): bool
    {
        return $item->is_published && $this->modules()->whereKey($item->module_id)->exists();
    }
}
