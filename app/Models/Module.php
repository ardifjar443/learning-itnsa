<?php

namespace App\Models;

use App\Models\Concerns\HasUniqueSlug;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Facades\DB;

#[Fillable(['competition_id', 'slug', 'title', 'short_title', 'difficulty', 'summary', 'syllabus', 'sort_order'])]
class Module extends Model
{
    use HasUniqueSlug;

    /** Modul yang dipakai kelas aktif ajaran pengguna. */
    #[Scope]
    protected function taughtBy(Builder $query, User $user): void
    {
        $query->whereIn('modules.id', DB::table('classroom_module')
            ->join('classrooms', 'classrooms.id', '=', 'classroom_module.classroom_id')
            ->join('classroom_instructor', 'classroom_instructor.classroom_id', '=', 'classrooms.id')
            ->where('classrooms.is_active', true)->where('classroom_instructor.user_id', $user->id)
            ->select('classroom_module.module_id'));
    }

    /** @return BelongsTo<Competition, $this> */
    public function competition(): BelongsTo
    {
        return $this->belongsTo(Competition::class);
    }

    /** @return HasMany<LearningItem, $this> */
    public function learningItems(): HasMany
    {
        return $this->hasMany(LearningItem::class);
    }
}
