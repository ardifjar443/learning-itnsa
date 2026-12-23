<?php

namespace App\Http\Controllers;

use App\Models\Classroom;
use App\Models\LearningItem;
use App\Models\Submission;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

// Penilaian manual oleh instruktur kelas dan admin (ClassroomPolicy::manageStudents).
class GradingController extends Controller
{
    public function index(Request $request, Classroom $classroom): Response
    {
        Gate::authorize('manageStudents', $classroom);

        return Inertia::render('Classroom/Submissions', [
            'classroom' => $classroom->only('id', 'name', 'period'),
            // Belum dinilai lebih dulu; isi jawaban tidak diambil untuk daftar.
            'submissions' => Submission::where('classroom_id', $classroom->id)
                // Dipakai tautan dari rekap nilai.
                ->when($request->integer('student'), fn ($query, $id) => $query->where('user_id', $id))
                ->select('id', 'user_id', 'learning_item_id', 'submitted_at', 'score', 'graded_at')
                ->with(['student:id,name', 'item:id,title'])
                ->orderByRaw('graded_at is not null')->orderByDesc('submitted_at')->orderByDesc('id')
                ->paginate(20)->withQueryString(),
        ]);
    }

    // Hanya materi dan latihan yang ditawarkan kelas saat ini, sama dengan beranda siswa.
    public function recap(Classroom $classroom): Response
    {
        Gate::authorize('manageStudents', $classroom);

        $items = $this->offeredItems($classroom)->get(['id', 'type']);
        $exercises = $items->where('type', LearningItem::EXERCISE)->pluck('id');
        $lessons = $items->where('type', LearningItem::LESSON)->pluck('id');
        $read = fn ($query) => $query->whereIn('learning_items.id', $lessons);
        $sent = fn ($query) => $query->where('classroom_id', $classroom->id)->whereIn('learning_item_id', $exercises);
        $graded = fn ($query) => $sent($query)->whereNotNull('graded_at');

        return Inertia::render('Classroom/Recap', [
            'classroom' => $classroom->only('id', 'name', 'period'),
            'exercises' => $exercises->count(),
            'lessons' => $lessons->count(),
            'students' => $classroom->students()->wherePivot('status', 'active')
                ->select('users.id', 'users.name')
                ->withCount(['submissions as submitted_count' => $sent, 'submissions as graded_count' => $graded,
                    'completedLessons as read_count' => $read])
                ->withMax(['submissions as last_sent' => $sent], 'submitted_at')
                ->withMax(['completedLessons as last_read' => $read], 'lesson_progress.created_at')
                ->withAvg(['submissions as average_score' => $graded], 'score')
                ->orderBy('users.name')->orderBy('users.id')
                ->paginate(30)
                ->through(fn ($student) => [
                    ...$student->only('id', 'name', 'read_count', 'submitted_count', 'graded_count'),
                    'last_activity' => $this->iso(max($student->last_read, $student->last_sent)),
                    'average_score' => $student->average_score === null ? null : round((float) $student->average_score, 1),
                ]),
        ]);
    }

    // Aktivitas satu siswa, dibatasi pada isi kelas ini.
    public function activity(Classroom $classroom, User $user): Response
    {
        Gate::authorize('manageStudents', $classroom);
        abort_unless($classroom->students()->whereKey($user->id)->wherePivot('status', 'active')->exists(), 404);

        $items = $this->offeredItems($classroom)->with('module:id,title,sort_order')->get(['id', 'module_id', 'type', 'title']);
        $lessons = $items->where('type', LearningItem::LESSON);
        $done = $user->completedLessons()->whereIn('learning_items.id', $lessons->pluck('id'))->get(['learning_items.id', 'title']);
        $submissions = Submission::where('classroom_id', $classroom->id)->where('user_id', $user->id)
            ->whereIn('learning_item_id', $items->where('type', LearningItem::EXERCISE)->pluck('id'))
            ->get(['id', 'learning_item_id', 'submitted_at', 'score', 'graded_at']);

        return Inertia::render('Classroom/Activity', [
            'classroom' => $classroom->only('id', 'name', 'period'),
            'student' => $user->only('id', 'name'),
            'modules' => $lessons->sortBy('module.sort_order')->groupBy('module_id')->map(fn ($group) => [
                'title' => $group->first()->module->title,
                'lessons' => $group->count(),
                'read' => $group->whereIn('id', $done->pluck('id'))->count(),
            ])->values(),
            'events' => $done->toBase()->map(fn (LearningItem $item) => [
                'at' => $this->iso($item->pivot->created_at), 'title' => $item->title, 'submission' => null, 'score' => null,
            ])->concat($submissions->toBase()->map(fn (Submission $submission) => [
                'at' => $this->iso($submission->submitted_at),
                'title' => $items->firstWhere('id', $submission->learning_item_id)->title,
                'submission' => $submission->id,
                'score' => $submission->graded_at ? $submission->score : null,
            ]))->sortByDesc('at')->take(30)->values(),
        ]);
    }

    public function show(Classroom $classroom, Submission $submission): Response
    {
        $this->check($classroom, $submission);

        return Inertia::render('Classroom/Grade', [
            'classroom' => $classroom->only('id', 'name'),
            'submission' => $submission->load(['student:id,name', 'item:id,title'])
                ->only('id', 'student', 'item', 'answer', 'file_name', 'file_size', 'submitted_at', 'score', 'feedback', 'graded_at'),
            'history' => $submission->histories()->with('actor:id,name')->latest('id')->limit(20)->get()
                ->map(fn ($entry) => [
                    ...$entry->only('id', 'action', 'score', 'feedback'),
                    'actor' => $entry->actor?->name,
                    'at' => $this->iso($entry->created_at),
                ]),
        ]);
    }

    public function update(Request $request, Classroom $classroom, Submission $submission): RedirectResponse
    {
        $this->check($classroom, $submission);

        $data = $request->validate([
            'score' => ['required', 'integer', 'between:0,100'],
            'feedback' => ['nullable', 'string', 'max:5000'],
            'submitted_at' => ['required', 'date'],
        ]);

        DB::transaction(function () use ($request, $submission, $data) {
            $current = Submission::lockForUpdate()->findOrFail($submission->id);

            // Siswa mengirim ulang saat instruktur masih membaca versi lama.
            if (! $current->submitted_at->equalTo(Carbon::parse($data['submitted_at']))) {
                throw ValidationException::withMessages([
                    'score' => 'Siswa baru saja mengirim ulang. Muat ulang halaman sebelum menilai.',
                ]);
            }

            $current->update([
                'score' => $data['score'],
                'feedback' => $data['feedback'] ?? null,
                'graded_by' => $request->user()->id,
                'graded_at' => now(),
            ]);
            $current->logGrade('graded', $request->user()->id);
        });

        return back()->with('success', 'Nilai disimpan.');
    }

    // Buka lagi: siswa boleh mengirim ulang.
    public function destroy(Request $request, Classroom $classroom, Submission $submission): RedirectResponse
    {
        $this->check($classroom, $submission);

        if ($submission->graded_at) {
            DB::transaction(function () use ($request, $submission) {
                $submission->update(['graded_at' => null, 'graded_by' => null]);
                $submission->logGrade('reopened', $request->user()->id);
            });
        }

        return back()->with('success', 'Kiriman dibuka lagi.');
    }

    private function offeredItems(Classroom $classroom): Builder
    {
        return LearningItem::where('is_published', true)
            ->whereIn('module_id', $classroom->modules()->pluck('modules.id'));
    }

    private function iso(mixed $time): ?string
    {
        return $time ? Carbon::parse($time)->toIso8601String() : null;
    }

    private function check(Classroom $classroom, Submission $submission): void
    {
        Gate::authorize('manageStudents', $classroom);
        abort_unless($submission->classroom_id === $classroom->id, 404);
    }
}
