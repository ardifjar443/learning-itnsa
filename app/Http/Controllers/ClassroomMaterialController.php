<?php

namespace App\Http\Controllers;

use App\Models\Classroom;
use App\Models\LearningItem;
use App\Models\Submission;
use App\Support\Quiz;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class ClassroomMaterialController extends Controller
{
    public function index(Request $request, Classroom $classroom): Response
    {
        Gate::authorize('view', $classroom);

        $modules = $classroom->modules()->orderBy('sort_order')
            // Kolom body tidak diambil: daftar tidak memerlukannya.
            ->with(['learningItems' => fn ($query) => $query->where('is_published', true)
                ->select('id', 'module_id', 'type', 'title', 'summary', 'month', 'duration')
                ->tap($this->order(...))])
            ->get();
        $modules->each(fn ($module) => $module->learningItems->each->append('level'));

        return Inertia::render('Classroom/Materials', [
            'classroom' => $classroom->only('id', 'name', 'period'),
            'modules' => $modules,
            // Status kiriman milik pengguna sendiri, per latihan.
            'statuses' => (object) Submission::where('classroom_id', $classroom->id)->where('user_id', $request->user()->id)
                ->get(['learning_item_id', 'score', 'graded_at'])->keyBy('learning_item_id')->all(),
            'roadmap' => $classroom->competition->roadmap,
            'done' => $request->user()->completedLessons()->pluck('learning_items.id'),
            'canManage' => Gate::allows('manageStudents', $classroom),
        ]);
    }

    public function show(Request $request, Classroom $classroom, LearningItem $item): Response
    {
        Gate::authorize('view', $classroom);
        // 404, bukan 403: materi di luar kelas tidak perlu diketahui keberadaannya.
        abort_unless($classroom->offers($item), 404);

        $canSubmit = $item->type === LearningItem::EXERCISE && Gate::allows('submit', $classroom);

        $quiz = $canSubmit && $item->quiz ? Quiz::forStudent($item->quiz) : null;
        $submission = $canSubmit ? Submission::where('classroom_id', $classroom->id)
            ->where('learning_item_id', $item->id)->where('user_id', $request->user()->id)
            ->first(['id', 'answer', 'file_name', 'submitted_at', 'score', 'feedback', 'graded_at', 'graded_by']) : null;
        // Rincian benar/salah kuis hanya untuk instruktur.
        if ($quiz) {
            $submission?->makeHidden('answer');
        }
        // Siswa cukup tahu bahwa nilainya dari instruktur, bukan siapa orangnya.
        $locked = $quiz && $submission?->graded_at && $submission->graded_by;
        $submission?->makeHidden('graded_by');

        return Inertia::render('Classroom/Material', [
            'classroom' => $classroom->only('id', 'name'),
            'module' => $item->module->only('id', 'title'),
            // Untuk daftar samping serta tombol sebelumnya dan berikutnya.
            'siblings' => LearningItem::where('module_id', $item->module_id)->where('is_published', true)
                ->tap($this->order(...))->get(['id', 'type', 'title', 'month']),
            'canManage' => Gate::allows('manageStudents', $classroom),
            'item' => $item->append('level')
                ->only('id', 'type', 'title', 'month', 'summary', 'duration', 'prerequisites', 'tools', 'level', 'body'),
            'canSubmit' => $canSubmit,
            'done' => $request->user()->completedLessons()->pluck('learning_items.id'),
            'canMark' => $item->type === LearningItem::LESSON && Gate::allows('submit', $classroom),
            'quiz' => $quiz,
            'quizLocked' => (bool) $locked,
            'submission' => $submission,
            'limits' => ['max_kb' => Submission::MAX_FILE_KB, 'extensions' => Submission::EXTENSIONS],
        ]);
    }

    // Urutan belajar: bulan (tanpa jadwal terakhir), materi lalu latihan.
    private function order($query): void
    {
        $query->orderByRaw('month is null')->orderBy('month')->orderBy('type', 'desc')->orderBy('sort_order')->orderBy('id');
    }
}
