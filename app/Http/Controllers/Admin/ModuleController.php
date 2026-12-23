<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Competition;
use App\Models\Module;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ModuleController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Modules', [
            'modules' => Module::with('competition:id,name')->withCount('learningItems')
                ->orderBy('competition_id')->orderBy('sort_order')->orderBy('id')->get(),
            'competitions' => Competition::orderBy('name')->get(['id', 'name']),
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

        return back();
    }

    // Bidang dan slug modul tidak bisa diubah: materi dan kelas bergantung padanya.
    public function update(Request $request, Module $module): RedirectResponse
    {
        $module->update($this->validated($request));

        return back();
    }

    public function show(Module $module): Response
    {
        return Inertia::render('Admin/ModuleItems', [
            'module' => $module->only('id', 'title'),
            // Kolom body tidak diambil: daftar tidak memerlukannya.
            'items' => $module->learningItems()
                ->select('id', 'type', 'title', 'month', 'is_published')
                ->orderBy('type', 'desc')->orderBy('month')->orderBy('sort_order')->orderBy('id')
                ->paginate(20),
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
