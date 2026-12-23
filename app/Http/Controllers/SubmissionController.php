<?php

namespace App\Http\Controllers;

use App\Models\Classroom;
use App\Models\LearningItem;
use App\Models\Submission;
use App\Support\Quiz;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpFoundation\StreamedResponse;
use Throwable;

class SubmissionController extends Controller
{
    public function store(Request $request, Classroom $classroom, LearningItem $item): RedirectResponse
    {
        Gate::authorize('submit', $classroom);
        abort_unless($classroom->offers($item) && $item->type === LearningItem::EXERCISE, 404);

        if ($item->quiz) {
            return $this->storeQuiz($request, $classroom, $item);
        }

        $data = $request->validate([
            'answer' => ['nullable', 'string', 'max:20000'],
            'file' => ['nullable', 'file', 'max:'.Submission::MAX_FILE_KB,
                'extensions:'.implode(',', Submission::EXTENSIONS)],
            'remove_file' => ['boolean'],
        ]);

        $upload = $request->file('file');
        // Nama simpan acak di disk privat; nama asli hanya dipakai saat mengunduh.
        $newPath = $upload?->store('submissions', 'local');

        try {
            $oldPath = DB::transaction(function () use ($request, $classroom, $item, $data, $upload, $newPath) {
                $submission = Submission::lockForUpdate()->firstOrNew([
                    'classroom_id' => $classroom->id,
                    'learning_item_id' => $item->id,
                    'user_id' => $request->user()->id,
                ]);
                abort_if($submission->graded_at !== null, 403, 'Jawaban sudah dinilai.');

                $oldPath = $submission->file_path;

                if ($upload) {
                    $submission->fill([
                        'file_path' => $newPath,
                        'file_name' => mb_substr($upload->getClientOriginalName(), -200),
                        'file_size' => $upload->getSize(),
                    ]);
                } elseif ($data['remove_file'] ?? false) {
                    $submission->fill(['file_path' => null, 'file_name' => null, 'file_size' => null]);
                }

                $submission->answer = $data['answer'] ?? null;

                if ($submission->answer === null && $submission->file_path === null) {
                    throw ValidationException::withMessages(['answer' => 'Isi jawaban atau lampirkan berkas.']);
                }

                $submission->submitted_at = now();
                $submission->save();

                return $oldPath === $submission->file_path ? null : $oldPath;
            });
        } catch (Throwable $e) {
            if ($newPath) {
                Storage::disk('local')->delete($newPath);
            }

            throw $e;
        }

        if ($oldPath) {
            Storage::disk('local')->delete($oldPath);
        }

        return back()->with('success', 'Jawaban terkirim.');
    }

    // Kuis diperiksa otomatis dan boleh diulang sampai instruktur menilainya; yang disimpan percobaan terakhir.
    private function storeQuiz(Request $request, Classroom $classroom, LearningItem $item): RedirectResponse
    {
        $data = $request->validate([
            'answers' => ['required', 'array', 'max:50'],
            'answers.*' => ['nullable', 'string', 'max:500'],
        ]);
        $result = Quiz::grade($item->quiz, $data['answers']);
        $userId = $request->user()->id;

        DB::transaction(function () use ($classroom, $item, $result, $userId) {
            $submission = Submission::lockForUpdate()->firstOrNew([
                'classroom_id' => $classroom->id,
                'learning_item_id' => $item->id,
                'user_id' => $userId,
            ]);
            // Nilai dari manusia tidak boleh tertimpa; instruktur bisa "Buka lagi".
            abort_if($submission->graded_at && $submission->graded_by, 403, 'Kuis ini sudah dinilai instruktur.');
            $submission->fill([
                'answer' => mb_strcut($result['summary'], 0, 60000),
                'score' => $result['score'],
                'feedback' => "{$result['correct']} dari {$result['total']} benar.",
                'submitted_at' => now(),
                'graded_at' => now(),
                'graded_by' => null,
            ])->save();
            $submission->logGrade('auto', $userId);
        });

        return back();
    }

    public function download(Request $request, Submission $submission): StreamedResponse
    {
        $classroom = $submission->classroom;
        $owner = $submission->user_id === $request->user()->id && Gate::allows('submit', $classroom);

        abort_unless($owner || Gate::allows('manageStudents', $classroom), 403);
        abort_unless($submission->file_path && Storage::disk('local')->exists($submission->file_path), 404);

        return Storage::disk('local')->download($submission->file_path, $submission->file_name, [
            'X-Content-Type-Options' => 'nosniff',
        ]);
    }
}
