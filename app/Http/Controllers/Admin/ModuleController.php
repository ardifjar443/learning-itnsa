<?php

namespace App\Http\Controllers\Admin;

use App\Enums\UserRole;
use App\Http\Controllers\Controller;
use App\Models\Competition;
use App\Models\LearningItem;
use App\Models\Module;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ModuleController extends Controller
{
    public function index(Request $request): Response
    {
        $isAdmin = $request->user()->hasRole(UserRole::Admin);

        return Inertia::render('Admin/Modules', [
            'modules' => Module::with('competition:id,name')->withCount('learningItems')
                // Instruktur hanya melihat modul kelas yang diajarnya.
                ->when(! $isAdmin, fn ($query) => $query->taughtBy($request->user()))
                ->orderBy('competition_id')->orderBy('sort_order')->orderBy('id')->get(),
            'competitions' => $isAdmin ? Competition::orderBy('name')->get(['id', 'name']) : [],
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $competitionId = $request->validate([
            'competition_id' => ['required', 'integer', Rule::exists('competitions', 'id')],
        ])['competition_id'];
        $data = $this->validated($request);
        $siblings = Module::where('competition_id', $competitionId);

        Module::create([
            ...$data,
            'competition_id' => $competitionId,
            'slug' => Module::uniqueSlug($data['title'], clone $siblings),
            'sort_order' => (int) $siblings->max('sort_order') + 1,
        ]);

        return back()->with('success', 'Modul ditambahkan.');
    }

    // Bidang dan slug modul tidak bisa diubah: materi dan kelas bergantung padanya.
    public function update(Request $request, Module $module): RedirectResponse
    {
        $module->update($this->validated($request));

        return back()->with('success', 'Modul disimpan.');
    }

    public function show(Request $request, Module $module): Response
    {
        Gate::authorize('manage', $module);

        $search = trim((string) $request->query('cari'));
        $type = (string) $request->query('jenis');

        return Inertia::render('Admin/ModuleItems', [
            'filters' => ['cari' => $search, 'jenis' => $type],
            'module' => $module->only('id', 'title'),
            // Perubahan materi terlihat di semua kelas yang memakai modul ini.
            'classrooms' => DB::table('classroom_module')->where('module_id', $module->id)->count(),
            // Kolom body tidak diambil: daftar tidak memerlukannya.
            'items' => $module->learningItems()
                ->select('id', 'type', 'title', 'month', 'is_published')
                ->when($search !== '', fn ($query) => $query->whereLike('title', "%{$search}%"))
                ->when(in_array($type, [LearningItem::LESSON, LearningItem::EXERCISE], true),
                    fn ($query) => $query->where('type', $type))
                ->orderBy('type', 'desc')->orderBy('month')->orderBy('sort_order')->orderBy('id')
                ->paginate(20)->withQueryString(),
        ]);
    }

    private function validated(Request $request): array
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'short_title' => ['nullable', 'string', 'max:255'],
            'difficulty' => ['required', 'string', 'max:50'],
            'summary' => ['nullable', 'string', 'max:2000'],
        ]);
        $data['short_title'] ??= $data['title'];

        return $data;
    }
}
