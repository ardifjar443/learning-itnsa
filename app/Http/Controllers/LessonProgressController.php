<?php

namespace App\Http\Controllers;

use App\Models\Classroom;
use App\Models\LearningItem;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;

class LessonProgressController extends Controller
{
    public function store(Request $request, Classroom $classroom, LearningItem $item): RedirectResponse
    {
        $this->check($classroom, $item);
        $request->user()->completedLessons()->syncWithoutDetaching([$item->id]);

        return back();
    }

    public function destroy(Request $request, Classroom $classroom, LearningItem $item): RedirectResponse
    {
        $this->check($classroom, $item);
        $request->user()->completedLessons()->detach($item->id);

        return back();
    }

    // Hanya siswa aktif, hanya materi yang tersedia di kelasnya. Latihan diukur dari kiriman.
    private function check(Classroom $classroom, LearningItem $item): void
    {
        Gate::authorize('submit', $classroom);
        abort_unless($classroom->offers($item) && $item->type === LearningItem::LESSON, 404);
    }
}
