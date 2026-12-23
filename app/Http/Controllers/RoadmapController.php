<?php

namespace App\Http\Controllers;

use App\Models\Classroom;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class RoadmapController extends Controller
{
    public function __invoke(Classroom $classroom): Response
    {
        Gate::authorize('view', $classroom);

        // Materi dipakai untuk menautkan topik roadmap; isinya tidak diambil.
        $modules = $classroom->modules()->orderBy('sort_order')
            ->with(['learningItems' => fn ($query) => $query->where('is_published', true)
                ->select('id', 'module_id', 'type', 'title', 'summary', 'month')
                ->orderBy('type', 'desc')->orderBy('sort_order')->orderBy('id')])
            ->get(['modules.id', 'slug', 'title']);

        return Inertia::render('Classroom/Roadmap', [
            'classroom' => $classroom->only('id', 'name', 'period'),
            'competition' => $classroom->competition->name,
            'roadmap' => $classroom->competition->roadmap,
            'modules' => $modules,
            'canManage' => Gate::allows('manageStudents', $classroom),
        ]);
    }
}
