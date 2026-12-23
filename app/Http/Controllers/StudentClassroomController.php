<?php

namespace App\Http\Controllers;

use App\Support\StudentProgress;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class StudentClassroomController extends Controller
{
    public function __invoke(Request $request): Response
    {
        return Inertia::render('Student/Classrooms', [
            'classrooms' => StudentProgress::for($request->user()),
        ]);
    }
}
