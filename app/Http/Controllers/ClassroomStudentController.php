<?php

namespace App\Http\Controllers;

use App\Enums\UserRole;
use App\Models\Classroom;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ClassroomStudentController extends Controller
{
    // Kelas yang ditugaskan kepada instruktur yang login.
    public function classrooms(Request $request): Response
    {
        return Inertia::render('Instructor/Classrooms', [
            'classrooms' => Classroom::whereHas('instructors', fn ($query) => $query->whereKey($request->user()->id))
                ->with('competition:id,name')
                ->withCount(['students' => fn ($query) => $query->where('classroom_student.status', 'active')])
                ->orderByDesc('period')->orderBy('name')->get(),
        ]);
    }

    public function index(Classroom $classroom): Response
    {
        Gate::authorize('manageStudents', $classroom);

        return Inertia::render('Instructor/Students', [
            // Siswa terdaftar yang belum aktif di kelas ini, untuk dipilih.
            // shortcut: dikirim semua dan dicari di browser; pindahkan pencarian ke server bila siswa sudah ribuan.
            'candidates' => User::whereHas('roleAssignments', fn ($query) => $query->where('role', UserRole::Student))
                ->whereNotIn('id', $classroom->students()->wherePivot('status', 'active')->pluck('users.id'))
                ->orderBy('name')->orderBy('id')->get(['id', 'name', 'email']),
            'classroom' => [
                'id' => $classroom->id,
                'name' => $classroom->name,
                'period' => $classroom->period,
                'competition' => $classroom->competition->name,
            ],
            'students' => $classroom->students()->orderBy('name')->orderBy('users.id')->paginate(20)
                ->through(fn (User $student) => [
                    'id' => $student->id,
                    'name' => $student->name,
                    'email' => $student->email,
                    'status' => $student->pivot->status,
                ]),
        ]);
    }

    public function store(Request $request, Classroom $classroom): RedirectResponse
    {
        Gate::authorize('manageStudents', $classroom);

        $ids = $request->validate([
            'user_ids' => ['required', 'array', 'max:500'],
            'user_ids.*' => ['integer', 'distinct', Rule::exists('user_roles', 'user_id')
                ->where('role', UserRole::Student->value)],
        ], [
            'user_ids.required' => 'Pilih minimal satu siswa.',
            'user_ids.*.exists' => 'Ada akun yang bukan siswa. Muat ulang halaman.',
        ])['user_ids'];

        // Baris nonaktif yang lama diaktifkan lagi.
        $classroom->students()->syncWithoutDetaching(array_fill_keys($ids, ['status' => 'active']));

        return back()->with('success', count($ids).' siswa ditambahkan.');
    }

    public function update(Request $request, Classroom $classroom, User $user): RedirectResponse
    {
        Gate::authorize('manageStudents', $classroom);
        abort_unless($classroom->students()->whereKey($user->id)->exists(), 404);

        $data = $request->validate([
            'status' => ['required', Rule::in(['active', 'inactive'])],
        ]);
        $classroom->students()->updateExistingPivot($user->id, $data);

        return back()->with('success', $data['status'] === 'active' ? 'Siswa diaktifkan lagi.' : 'Siswa dikeluarkan dari kelas.');
    }
}
