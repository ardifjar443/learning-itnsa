<?php

namespace App\Http\Controllers;

use App\Enums\UserRole;
use App\Models\Classroom;
use App\Models\Competition;
use App\Models\LearningItem;
use App\Models\Module;
use App\Models\Submission;
use App\Models\User;
use App\Support\ClassStats;
use App\Support\StudentProgress;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(Request $request): Response
    {
        $user = $request->user();

        return Inertia::render('Dashboard', [
            'name' => $user->name,
            'classrooms' => $user->hasRole(UserRole::Student) ? StudentProgress::for($user) : [],
            'teaching' => $user->hasRole(UserRole::Instructor) ? $this->instructorSummary($user) : [],
            'admin' => $user->hasRole(UserRole::Admin) ? $this->adminSummary() : null,
            'pending' => $user->hasRole(UserRole::Instructor) ? $this->pendingSubmissions($user) : [],
            // Admin melihat semua kelas aktif; instruktur hanya kelasnya.
            'overview' => $this->overview($user),
            'activity' => $user->hasRole(UserRole::Student) ? $this->studyActivity($user) : [],
        ]);
    }

    private function overview(User $user): ?array
    {
        if ($user->hasRole(UserRole::Admin)) {
            return ClassStats::for(Classroom::query()->where('is_active', true));
        }

        return $user->hasRole(UserRole::Instructor)
            ? ClassStats::for(Classroom::query()->where('is_active', true)
                ->whereHas('instructors', fn ($query) => $query->whereKey($user->id)))
            : null;
    }

    // Materi yang ditandai selesai dan latihan yang dikirim, per hari.
    private function studyActivity(User $user): array
    {
        $since = ClassStats::since();

        return ClassStats::perDay(DB::table('lesson_progress')->where('user_id', $user->id)
            ->where('created_at', '>=', $since)->pluck('created_at')
            ->concat(Submission::where('user_id', $user->id)->where('submitted_at', '>=', $since)->pluck('submitted_at')));
    }

    // Hanya query agregat; tidak ada baris yang dimuat.
    private function adminSummary(): array
    {
        $roles = DB::table('user_roles')->selectRaw('role, count(*) as total')->groupBy('role')->pluck('total', 'role');

        return [
            'students' => (int) ($roles[UserRole::Student->value] ?? 0),
            'instructors' => (int) ($roles[UserRole::Instructor->value] ?? 0),
            'competitions' => Competition::where('is_active', true)->count(),
            'classrooms' => Classroom::where('is_active', true)->count(),
            'modules' => Module::count(),
            'published' => LearningItem::where('is_published', true)->count(),
            'drafts' => LearningItem::where('is_published', false)->count(),
            'ungraded' => Submission::whereNull('graded_at')->count(),
        ];
    }

    // Kiriman terlama yang belum dinilai di kelas yang diajar.
    private function pendingSubmissions(User $user): Collection
    {
        return Submission::whereNull('graded_at')
            ->whereHas('classroom.instructors', fn ($query) => $query->whereKey($user->id))
            ->with(['student:id,name', 'item:id,title', 'classroom:id,name'])
            ->orderBy('submitted_at')->orderBy('id')->limit(5)
            ->get(['id', 'classroom_id', 'user_id', 'learning_item_id', 'submitted_at']);
    }

    private function instructorSummary(User $user): Collection
    {
        return Classroom::whereHas('instructors', fn ($query) => $query->whereKey($user->id))
            ->withCount([
                'students' => fn ($query) => $query->where('classroom_student.status', 'active'),
                'submissions as ungraded_count' => fn ($query) => $query->whereNull('graded_at'),
            ])
            ->orderByDesc('period')->orderBy('name')->get(['id', 'name', 'period', 'is_active']);
    }
}
