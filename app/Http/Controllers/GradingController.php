<?php

namespace App\Http\Controllers;

use App\Models\Classroom;
use App\Models\LearningItem;
use App\Models\Submission;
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

    // Hanya latihan yang ditawarkan kelas saat ini, sama dengan beranda siswa.
    public function recap(Classroom $classroom): Response
    {
        Gate::authorize('manageStudents', $classroom);

        $exercises = LearningItem::where('type', LearningItem::EXERCISE)->where('is_published', true)
            ->whereIn('module_id', $classroom->modules()->pluck('modules.id'))->pluck('id');
        $sent = fn ($query) => $query->where('classroom_id', $classroom->id)->whereIn('learning_item_id', $exercises);
        $graded = fn ($query) => $sent($query)->whereNotNull('graded_at');

        return Inertia::render('Classroom/Recap', [
            'classroom' => $classroom->only('id', 'name', 'period'),
            'exercises' => $exercises->count(),
            'students' => $classroom->students()->wherePivot('status', 'active')
                ->select('users.id', 'users.name')
                ->withCount(['submissions as submitted_count' => $sent, 'submissions as graded_count' => $graded])
                ->withAvg(['submissions as average_score' => $graded], 'score')
                ->orderBy('users.name')->orderBy('users.id')
                ->paginate(30)
                ->through(fn ($student) => [
                    ...$student->only('id', 'name', 'submitted_count', 'graded_count'),
                    'average_score' => $student->average_score === null ? null : round((float) $student->average_score, 1),
                ]),
        ]);
    }

    public function show(Classroom $classroom, Submission $submission): Response
    {
        $this->check($classroom, $submission);

        return Inertia::render('Classroom/Grade', [
            'classroom' => $classroom->only('id', 'name'),
            'submission' => $submission->load(['student:id,name', 'item:id,title'])
                ->only('id', 'student', 'item', 'answer', 'file_name', 'file_size', 'submitted_at', 'score', 'feedback', 'graded_at'),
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
        });

        return back();
    }

    // Buka lagi: siswa boleh mengirim ulang.
    public function destroy(Classroom $classroom, Submission $submission): RedirectResponse
    {
        $this->check($classroom, $submission);
        $submission->update(['graded_at' => null, 'graded_by' => null]);

        return back();
    }

    private function check(Classroom $classroom, Submission $submission): void
    {
        Gate::authorize('manageStudents', $classroom);
        abort_unless($submission->classroom_id === $classroom->id, 404);
    }
}
