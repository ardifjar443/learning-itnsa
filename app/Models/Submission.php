<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(['classroom_id', 'learning_item_id', 'user_id', 'answer', 'file_path', 'file_name', 'file_size', 'submitted_at', 'score', 'feedback', 'graded_by', 'graded_at'])]
class Submission extends Model
{
    // Batas unggah dalam KB; sama dengan pemeriksaan di halaman materi.
    public const MAX_FILE_KB = 10240;

    public const EXTENSIONS = ['pkt', 'pka', 'zip', 'pdf', 'png', 'jpg', 'txt', 'conf', 'cfg'];

    protected function casts(): array
    {
        return ['submitted_at' => 'datetime', 'graded_at' => 'datetime', 'score' => 'integer'];
    }

    /** @return BelongsTo<Classroom, $this> */
    public function classroom(): BelongsTo
    {
        return $this->belongsTo(Classroom::class);
    }

    /** @return BelongsTo<User, $this> */
    public function student(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    /** @return BelongsTo<LearningItem, $this> */
    public function item(): BelongsTo
    {
        return $this->belongsTo(LearningItem::class, 'learning_item_id');
    }

    /** @return HasMany<GradeHistory, $this> */
    public function histories(): HasMany
    {
        return $this->hasMany(GradeHistory::class);
    }

    // Aksi: graded (instruktur), reopened (buka lagi), auto (kuis).
    public function logGrade(string $action, int $userId): void
    {
        $this->histories()->create([
            'user_id' => $userId,
            'action' => $action,
            'score' => $this->score,
            'feedback' => $this->feedback,
        ]);
    }
}
