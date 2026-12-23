<?php

namespace App\Http\Controllers;

use App\Enums\UserRole;
use App\Models\Classroom;
use App\Models\LearningItem;
use App\Models\Submission;
use App\Models\User;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(Request $request): Response
    {
        $user = $request->user();

        return Inertia::render('Dashboard', [
            'name' => $user->name,
            'classrooms' => $user->hasRole(UserRole::Student) ? $this->studentSummary($user) : [],
            'teaching' => $user->hasRole(UserRole::Instructor) ? $this->instructorSummary($user) : [],
        ]);
    }

    private function instructorSummary(User $user): Collection
    {
        return Classroom::whereHas('instructors', fn ($query) => $query->whereKey($user->id))
            ->withCount([
                'students' => fn ($query) => $query->where('classroom_student.status', 'active'),
                'submissions as ungraded_count' => fn ($query) => $query->whereNull('graded_at'),
            ])
            ->orderByDesc('period')->orderBy('name')->get(['id', 'name', 'period', 'is_active']);
    }

    // Tiga query tetap, berapa pun jumlah kelasnya.
    private function studentSummary(User $user): array
    {
        $classrooms = Classroom::activeForStudent($user)->with('modules:id')
            ->orderByDesc('period')->orderBy('name')->get();
        $exercises = LearningItem::where('type', LearningItem::EXERCISE)->where('is_published', true)
            ->whereIn('module_id', $classrooms->pluck('modules.*.id')->flatten()->unique())
            ->get(['id', 'module_id', 'title']);
        $submissions = Submission::where('user_id', $user->id)->whereIn('classroom_id', $classrooms->modelKeys())
            ->get(['classroom_id', 'learning_item_id', 'score', 'graded_at']);

        return $classrooms->map(function (Classroom $classroom) use ($exercises, $submissions) {
            $offered = $exercises->whereIn('module_id', $classroom->modules->modelKeys())->keyBy('id');
            // Kiriman untuk latihan yang sudah tidak ditawarkan tidak ikut dihitung.
            $sent = $submissions->where('classroom_id', $classroom->id)
                ->filter(fn (Submission $submission) => $offered->has($submission->learning_item_id));
            $graded = $sent->whereNotNull('graded_at');

            return [
                ...$classroom->only('id', 'name', 'period'),
                'exercises' => $offered->count(),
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
