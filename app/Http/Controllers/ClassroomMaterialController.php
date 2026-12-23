<?php

namespace App\Http\Controllers;

use App\Models\Classroom;
use App\Models\LearningItem;
use App\Models\Submission;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class ClassroomMaterialController extends Controller
{
    public function index(Classroom $classroom): Response
    {
        Gate::authorize('view', $classroom);

        $modules = $classroom->modules()->orderBy('sort_order')
            // Kolom body tidak diambil: daftar tidak memerlukannya.
            ->with(['learningItems' => fn ($query) => $query->where('is_published', true)
                ->select('id', 'module_id', 'type', 'title', 'month', 'duration')
                ->orderBy('type', 'desc')->orderBy('month')->orderBy('sort_order')->orderBy('id')])
            ->get();
        $modules->each(fn ($module) => $module->learningItems->each->append('level'));

        return Inertia::render('Classroom/Materials', [
            'classroom' => $classroom->only('id', 'name', 'period'),
            'modules' => $modules,
        ]);
    }

    public function show(Request $request, Classroom $classroom, LearningItem $item): Response
    {
        Gate::authorize('view', $classroom);
        // 404, bukan 403: materi di luar kelas tidak perlu diketahui keberadaannya.
        abort_unless($classroom->offers($item), 404);

        $canSubmit = $item->type === LearningItem::EXERCISE && Gate::allows('submit', $classroom);

        return Inertia::render('Classroom/Material', [
            'classroom' => $classroom->only('id', 'name'),
            'item' => $item->append('level')
                ->only('id', 'type', 'title', 'summary', 'duration', 'prerequisites', 'tools', 'level', 'body'),
            'canSubmit' => $canSubmit,
            'submission' => $canSubmit ? Submission::where('classroom_id', $classroom->id)
                ->where('learning_item_id', $item->id)->where('user_id', $request->user()->id)
                ->first(['id', 'answer', 'file_name', 'submitted_at', 'score', 'feedback', 'graded_at']) : null,
            'limits' => ['max_kb' => Submission::MAX_FILE_KB, 'extensions' => Submission::EXTENSIONS],
        ]);
    }
}
