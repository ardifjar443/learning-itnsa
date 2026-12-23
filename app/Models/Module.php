<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(['competition_id', 'slug', 'title', 'short_title', 'difficulty', 'summary', 'syllabus', 'sort_order'])]
class Module extends Model
{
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
