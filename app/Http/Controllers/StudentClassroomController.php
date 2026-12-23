<?php

namespace App\Http\Controllers;

use App\Models\Classroom;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class StudentClassroomController extends Controller
{
    // Syaratnya sama dengan bagian siswa di ClassroomPolicy::view.
    public function __invoke(Request $request): Response
    {
        return Inertia::render('Student/Classrooms', [
            'classrooms' => Classroom::where('is_active', true)
                ->whereRelation('competition', 'is_active', true)
                ->whereHas('students', fn ($query) => $query->whereKey($request->user()->id)
                    ->where('classroom_student.status', 'active'))
                ->with(['competition:id,name', 'instructors:id,name'])
                ->orderByDesc('period')->orderBy('name')->get(),
        ]);
    }
}
