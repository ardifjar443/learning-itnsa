<?php

namespace App\Http\Controllers;

use App\Enums\UserRole;
use App\Models\Classroom;
use App\Models\Competition;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class RoadmapController extends Controller
{
    public function show(Request $request, Classroom $classroom): Response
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
            'done' => $request->user()->completedLessons()->pluck('learning_items.id'),
            'canManage' => Gate::allows('manageStudents', $classroom),
            'canEdit' => $this->canEdit($request->user(), $classroom),
            'version' => md5((string) $classroom->competition->roadmap),
        ]);
    }

    // Roadmap milik bidang: perubahan terlihat di semua kelas bidang itu.
    public function update(Request $request, Classroom $classroom): RedirectResponse
    {
        abort_unless($this->canEdit($request->user(), $classroom), 403);

        $data = $request->validate([
            // Minimal satu judul bulan, agar halaman roadmap tidak menjadi kosong.
            'roadmap' => ['required', 'string', 'max:100000', 'regex:/^##[ \t]+\d{4}-\d{2}[ \t]*\|/m'],
            'version' => ['required', 'string'],
        ], ['roadmap.regex' => 'Belum ada judul bulan, contoh: ## 2027-01 | Judul bulan']);

        DB::transaction(function () use ($classroom, $data) {
            $competition = Competition::lockForUpdate()->findOrFail($classroom->competition_id);

            if (md5((string) $competition->roadmap) !== $data['version']) {
                throw ValidationException::withMessages([
                    'roadmap' => 'Roadmap baru saja diubah orang lain. Salin tulisan Anda, lalu muat ulang halaman.',
                ]);
            }

            $competition->update(['roadmap' => $data['roadmap']]);
        });

        return back()->with('success', 'Roadmap disimpan.');
    }

    // Admin, atau instruktur kelas yang masih aktif (sama dengan hak ubah materi).
    private function canEdit(User $user, Classroom $classroom): bool
    {
        return Gate::allows('manageStudents', $classroom)
            && ($user->hasRole(UserRole::Admin) || $classroom->is_active);
    }
}
