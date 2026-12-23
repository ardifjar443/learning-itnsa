<?php

namespace App\Models;

use App\Models\Concerns\HasUniqueSlug;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable(['module_id', 'type', 'slug', 'title', 'month', 'sort_order', 'difficulty', 'duration', 'prerequisites', 'tools', 'summary', 'body', 'quiz', 'is_published'])]
class LearningItem extends Model
{
    use HasUniqueSlug;

    public const LESSON = 'lesson';

    public const EXERCISE = 'exercise';

    // Bulan pertama tahap Provinsi di roadmap.
    private const PROVINCE_FROM = '2027-06';

    protected $attributes = ['is_published' => true];

    // Berisi kunci jawaban: jangan ikut terkirim kecuali diminta lewat only() di halaman ubah.
    protected $hidden = ['quiz'];

    protected function casts(): array
    {
        return ['is_published' => 'boolean'];
    }

    /** @return BelongsTo<Module, $this> */
    public function module(): BelongsTo
    {
        return $this->belongsTo(Module::class);
    }

    // Tingkat tidak disimpan, diturunkan dari bulan.
    protected function level(): Attribute
    {
        return Attribute::get(fn () => $this->month >= self::PROVINCE_FROM ? 'Provinsi' : 'Kabupaten');
    }
}
