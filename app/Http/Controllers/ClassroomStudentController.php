<?php

namespace App\Http\Controllers;

use App\Enums\UserRole;
use App\Models\Classroom;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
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

    public function index(Request $request, Classroom $classroom): Response
    {
        Gate::authorize('manageStudents', $classroom);

        return Inertia::render('Instructor/Students', [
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
            'back' => $request->user()->hasRole(UserRole::Admin)
                ? ['/admin/classrooms', 'Kembali ke kelola kelas']
                : ['/classrooms', 'Kembali ke kelas saya'],
        ]);
    }

    public function store(Request $request, Classroom $classroom): RedirectResponse
    {
        Gate::authorize('manageStudents', $classroom);

        $email = $request->validate(['email' => ['required', 'string', 'email']])['email'];
        $student = User::where('email', $email)
            ->whereHas('roleAssignments', fn ($query) => $query->where('role', UserRole::Student))
            ->first();

        if (! $student) {
            throw ValidationException::withMessages(['email' => 'Tidak ada akun siswa dengan email tersebut.']);
        }

        if ($classroom->students()->whereKey($student->id)->wherePivot('status', 'active')->exists()) {
            throw ValidationException::withMessages(['email' => 'Siswa ini sudah ada di kelas.']);
        }

        // Baris nonaktif yang lama diaktifkan lagi.
        $classroom->students()->syncWithoutDetaching([$student->id => ['status' => 'active']]);

        return back();
    }

    public function update(Request $request, Classroom $classroom, User $user): RedirectResponse
    {
        Gate::authorize('manageStudents', $classroom);
        abort_unless($classroom->students()->whereKey($user->id)->exists(), 404);

        $classroom->students()->updateExistingPivot($user->id, $request->validate([
            'status' => ['required', Rule::in(['active', 'inactive'])],
        ]));

        return back();
    }
}
