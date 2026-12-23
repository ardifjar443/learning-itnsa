<?php

namespace App\Http\Controllers;

use App\Models\Classroom;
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
    public function index(Classroom $classroom): Response
    {
        Gate::authorize('manageStudents', $classroom);

        return Inertia::render('Classroom/Submissions', [
            'classroom' => $classroom->only('id', 'name', 'period'),
            // Belum dinilai lebih dulu; isi jawaban tidak diambil untuk daftar.
            'submissions' => Submission::where('classroom_id', $classroom->id)
                ->select('id', 'user_id', 'learning_item_id', 'submitted_at', 'score', 'graded_at')
                ->with(['student:id,name', 'item:id,title'])
                ->orderByRaw('graded_at is not null')->orderByDesc('submitted_at')->orderByDesc('id')
                ->paginate(20),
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
