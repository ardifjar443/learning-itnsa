<?php

use App\Http\Controllers\Admin\ClassroomController;
use App\Http\Controllers\Admin\CompetitionController;
use App\Http\Controllers\Admin\DeletionController;
use App\Http\Controllers\Admin\LearningItemController;
use App\Http\Controllers\Admin\ModuleController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Auth\ActivationController;
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\ClassroomMaterialController;
use App\Http\Controllers\ClassroomStudentController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\GradingController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\LessonProgressController;
use App\Http\Controllers\MaterialImageController;
use App\Http\Controllers\PasswordController;
use App\Http\Controllers\RoadmapController;
use App\Http\Controllers\StudentClassroomController;
use App\Http\Controllers\StudentImportController;
use App\Http\Controllers\SubmissionController;
use App\Http\Middleware\ForcePasswordChange;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', HomeController::class);

// Halaman uji integrasi Inertia React (Tugas 1.2).
if (app()->environment('local', 'testing')) {
    Route::get('/uji-inertia', function () {
        return Inertia::render('InertiaCheck', [
            'laravelVersion' => app()->version(),
        ]);
    })->name('inertia.check');
}

Route::middleware('guest')->group(function () {
    Route::get('/login', [LoginController::class, 'create'])->name('login');
    Route::post('/login', [LoginController::class, 'store']);
    Route::get('/aktivasi/{user}', [ActivationController::class, 'show'])->name('activation');
    // Longgar: satu kelas bisa mengaktifkan bersamaan dari satu IP.
    Route::post('/aktivasi/{user}', [ActivationController::class, 'store'])->middleware('throttle:60,1');
});

Route::middleware(['auth', ForcePasswordChange::class])->group(function () {
    Route::get('/dashboard', DashboardController::class)->name('dashboard');
    Route::get('/password', [PasswordController::class, 'edit'])->withoutMiddleware(ForcePasswordChange::class);
    Route::put('/password', [PasswordController::class, 'update'])->middleware('throttle:6,1')
        ->withoutMiddleware(ForcePasswordChange::class);
    Route::post('/logout', [LoginController::class, 'destroy'])->name('logout')->withoutMiddleware(ForcePasswordChange::class);

    Route::get('/my-classes', StudentClassroomController::class)->middleware('role:student');

    // Akses per kelas diperiksa ClassroomPolicy::manageStudents di controller.
    Route::get('/classrooms', [ClassroomStudentController::class, 'classrooms'])->middleware('role:instructor');
    Route::get('/classrooms/{classroom}', [ClassroomStudentController::class, 'index']);
    Route::post('/classrooms/{classroom}/students', [ClassroomStudentController::class, 'store']);
    Route::post('/classrooms/{classroom}/students/import', StudentImportController::class);
    Route::patch('/classrooms/{classroom}/students/{user}', [ClassroomStudentController::class, 'update']);

    // Baca materi: ClassroomPolicy::view (admin, instruktur kelas, siswa aktif).
    Route::get('/classrooms/{classroom}/roadmap', [RoadmapController::class, 'show']);
    Route::put('/classrooms/{classroom}/roadmap', [RoadmapController::class, 'update']);
    Route::get('/classrooms/{classroom}/materials', [ClassroomMaterialController::class, 'index']);
    Route::get('/classrooms/{classroom}/materials/{item}', [ClassroomMaterialController::class, 'show']);
    Route::post('/classrooms/{classroom}/materials/{item}/submission', [SubmissionController::class, 'store'])->middleware('throttle:30,1');
    Route::post('/classrooms/{classroom}/materials/{item}/done', [LessonProgressController::class, 'store']);
    Route::delete('/classrooms/{classroom}/materials/{item}/done', [LessonProgressController::class, 'destroy']);
    Route::get('/submissions/{submission}/file', [SubmissionController::class, 'download']);
    Route::get('/media/{name}', [MaterialImageController::class, 'show'])->where('name', '[A-Za-z0-9]+\.(png|jpe?g|gif|webp)');

    Route::get('/classrooms/{classroom}/grades', [GradingController::class, 'recap']);
    Route::get('/classrooms/{classroom}/students/{user}/activity', [GradingController::class, 'activity']);
    Route::get('/classrooms/{classroom}/submissions', [GradingController::class, 'index']);
    Route::get('/classrooms/{classroom}/submissions/{submission}', [GradingController::class, 'show']);
    Route::patch('/classrooms/{classroom}/submissions/{submission}', [GradingController::class, 'update']);
    Route::delete('/classrooms/{classroom}/submissions/{submission}/grade', [GradingController::class, 'destroy']);

    Route::middleware('role:admin')->prefix('admin')->group(function () {
        Route::get('/', fn () => Inertia::render('Admin'))->name('admin');
        Route::resource('competitions', CompetitionController::class)->only(['index', 'store', 'update']);
        Route::resource('users', UserController::class)->only(['index', 'store', 'update']);
        Route::resource('classrooms', ClassroomController::class)->only(['index', 'store', 'update']);
        Route::resource('modules', ModuleController::class)->only(['store', 'update']);
        Route::post('users/{user}/invite', [UserController::class, 'invite'])->middleware('throttle:30,1');
        Route::delete('users/{user}', [DeletionController::class, 'user']);
        Route::delete('classrooms/{classroom}', [DeletionController::class, 'classroom']);
        Route::delete('modules/{module}', [DeletionController::class, 'module']);
        Route::delete('items/{item}', [DeletionController::class, 'item']);
    });

    // Materi juga dikelola instruktur; batas per modul ada di ModulePolicy.
    Route::middleware('role:admin,instructor')->prefix('admin')->group(function () {
        Route::resource('modules', ModuleController::class)->only(['index', 'show']);
        Route::post('modules/{module}/items', [LearningItemController::class, 'store']);
        Route::resource('items', LearningItemController::class)->only(['edit', 'update']);
        Route::post('items/{item}/images', [MaterialImageController::class, 'store'])->middleware('throttle:30,1');
    });
});
