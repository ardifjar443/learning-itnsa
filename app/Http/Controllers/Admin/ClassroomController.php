<?php

namespace App\Http\Controllers\Admin;

use App\Enums\UserRole;
use App\Http\Controllers\Controller;
use App\Models\Classroom;
use App\Models\Competition;
use App\Models\Module;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ClassroomController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Classrooms', [
            'classrooms' => Classroom::with(['competition:id,name,is_active', 'instructors:id,name', 'modules:id,title'])
                ->orderByDesc('period')->orderBy('name')->orderBy('id')->paginate(20),
            'competitions' => Competition::orderBy('name')->get(['id', 'name']),
            'modules' => Module::orderBy('sort_order')->get(['id', 'competition_id', 'title']),
            'instructors' => User::whereHas('roleAssignments', fn ($query) => $query->where('role', UserRole::Instructor))
                ->orderBy('name')->get(['id', 'name', 'email']),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        Gate::authorize('create', Classroom::class);

        $competitionId = $request->validate([
            'competition_id' => ['required', 'integer', 'exists:competitions,id'],
        ])['competition_id'];
        $data = $this->validated($request, $competitionId);

        DB::transaction(function () use ($data, $competitionId) {
            $classroom = Classroom::create([...$data, 'competition_id' => $competitionId]);
            $classroom->instructors()->sync($data['instructor_ids']);
            $classroom->modules()->sync($data['module_ids']);
        });

        return back()->with('success', 'Kelas dibuat. Lanjutkan dengan menambahkan siswa.');
    }

    public function update(Request $request, Classroom $classroom): RedirectResponse
    {
        Gate::authorize('update', $classroom);

        // Kompetisi kelas tidak bisa dipindah: modul dan nilai kelas mengikutinya.
        $data = $this->validated($request, $classroom->competition_id, $classroom)
            + $request->validate(['is_active' => ['required', 'boolean']]);

        DB::transaction(function () use ($classroom, $data) {
            $classroom->update($data);
            $classroom->instructors()->sync($data['instructor_ids']);
            $classroom->modules()->sync($data['module_ids']);
        });

        return back()->with('success', 'Kelas disimpan.');
    }

    private function validated(Request $request, int|string $competitionId, ?Classroom $classroom = null): array
    {
        return $request->validate([
            'period' => ['required', 'string', 'max:20'],
            'name' => ['required', 'string', 'max:255', Rule::unique('classrooms')
                ->where('competition_id', $competitionId)
                ->where('period', $request->input('period'))
                ->ignore($classroom)],
            'instructor_ids' => ['present', 'array'],
            'instructor_ids.*' => ['integer', 'distinct', Rule::exists('user_roles', 'user_id')
                ->where('role', UserRole::Instructor->value)],
            'module_ids' => ['present', 'array'],
            'module_ids.*' => ['integer', 'distinct', Rule::exists('modules', 'id')
                ->where('competition_id', $competitionId)],
        ]);
    }
}
