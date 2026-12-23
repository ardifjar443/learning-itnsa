<?php

namespace App\Support;

use App\Models\Classroom;
use App\Models\LearningItem;
use App\Models\Submission;
use App\Models\User;

// Progres siswa per kelas aktif, dipakai beranda dan halaman kelas diikuti.
class StudentProgress
{
    // Jumlah query tetap, berapa pun jumlah kelasnya.
    public static function for(User $user): array
    {
        $classrooms = Classroom::activeForStudent($user)->with(['modules:id', 'competition', 'instructors:id,name'])
            ->orderByDesc('period')->orderBy('name')->get();
        $items = LearningItem::where('is_published', true)
            ->whereIn('module_id', $classrooms->pluck('modules.*.id')->flatten()->unique())
            ->orderByRaw('month is null')->orderBy('month')->orderBy('sort_order')->orderBy('id')
            ->get(['id', 'module_id', 'type', 'title', 'month']);
        $done = $user->completedLessons()->pluck('learning_items.id');
        $submissions = Submission::where('user_id', $user->id)->whereIn('classroom_id', $classrooms->modelKeys())
            ->get(['classroom_id', 'learning_item_id', 'score', 'graded_at']);

        return $classrooms->map(function (Classroom $classroom) use ($items, $done, $submissions) {
            $available = $items->whereIn('module_id', $classroom->modules->modelKeys());
            $offered = $available->where('type', LearningItem::EXERCISE)->keyBy('id');
            $lessons = $available->where('type', LearningItem::LESSON);
            // Kiriman untuk latihan yang sudah tidak ditawarkan tidak ikut dihitung.
            $sent = $submissions->where('classroom_id', $classroom->id)
                ->filter(fn (Submission $submission) => $offered->has($submission->learning_item_id));
            $graded = $sent->whereNotNull('graded_at');

            return [
                ...$classroom->only('id', 'name', 'period'),
                'competition' => $classroom->competition->name,
                'instructors' => $classroom->instructors->pluck('name'),
                'roadmap' => $classroom->competition->roadmap,
                'average' => $graded->isEmpty() ? null : (int) round($graded->avg('score')),
                // Latihan yang belum dikirim, sesuai urutan bulan.
                'next' => $offered->except($sent->pluck('learning_item_id')->all())->take(3)->values()
                    ->map->only('id', 'title', 'month'),
                'exercises' => $offered->count(),
                'lessons' => $lessons->count(),
                'read' => $lessons->whereIn('id', $done)->count(),
                'next_lessons' => $lessons->whereNotIn('id', $done)->take(3)->values()->map->only('id', 'title', 'month'),
                'submitted' => $sent->count(),
                'graded' => $graded->count(),
                'recent' => $graded->sortByDesc('graded_at')->take(3)->map(fn (Submission $submission) => [
                    'item_id' => $submission->learning_item_id,
                    'title' => $offered[$submission->learning_item_id]->title,
                    'score' => $submission->score,
                ])->values(),
            ];
        })->all();
    }
}
