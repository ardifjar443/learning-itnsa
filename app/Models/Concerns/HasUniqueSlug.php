<?php

namespace App\Models\Concerns;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Str;

trait HasUniqueSlug
{
    // Slug dari judul; $siblings membatasi lingkup keunikannya.
    public static function uniqueSlug(string $title, Builder $siblings): string
    {
        $base = Str::limit(Str::slug($title), 90, '') ?: 'materi';
        $slug = $base;

        for ($number = 2; (clone $siblings)->where('slug', $slug)->exists(); $number++) {
            $slug = "{$base}-{$number}";
        }

        return $slug;
    }
}
