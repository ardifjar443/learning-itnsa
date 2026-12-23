<?php

namespace App\Http\Controllers;

use App\Models\Competition;
use App\Models\LearningItem;
use App\Models\Module;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

// Halaman depan untuk tamu: judul materi dan roadmap saja, tanpa isi materi.
class HomeController extends Controller
{
    public function __invoke(Request $request): Response|RedirectResponse
    {
        if ($request->user()) {
            return to_route('dashboard');
        }

        $competitions = Competition::where('is_active', true)->orderBy('name')
            ->get(['id', 'name', 'description', 'roadmap']);
        $modules = Module::whereIn('competition_id', $competitions->modelKeys())
            ->orderBy('sort_order')->orderBy('id')->get(['id', 'competition_id', 'title']);
        $items = LearningItem::whereIn('module_id', $modules->modelKeys())->where('is_published', true)
            ->orderByRaw('month is null')->orderBy('month')->orderBy('sort_order')->orderBy('id')
            ->get(['id', 'module_id', 'type', 'title']);
        $lessons = $items->where('type', LearningItem::LESSON);

        return Inertia::render('Home', [
            'competitions' => $competitions->map(fn (Competition $competition) => [
                ...$competition->only('id', 'name', 'description'),
                // Hanya bulan dan judulnya; rincian roadmap tetap untuk yang masuk.
                'months' => $this->months((string) $competition->roadmap),
                'modules' => $modules->where('competition_id', $competition->id)->values()
                    ->map(fn (Module $module) => [
                        ...$module->only('id', 'title'),
                        'lessons' => $lessons->where('module_id', $module->id)->pluck('title'),
                        'exercises' => $items->where('module_id', $module->id)
                            ->where('type', LearningItem::EXERCISE)->count(),
                    ]),
            ]),
            'totals' => [
                'modules' => $modules->count(),
                'lessons' => $lessons->count(),
                'exercises' => $items->count() - $lessons->count(),
            ],
        ]);
    }

    /** @return list<array{id: string, title: string}> */
    private function months(string $roadmap): array
    {
        preg_match_all('/^##[ \t]+(\d{4}-\d{2})[ \t]*\|[ \t]*(.+?)\s*$/m', $roadmap, $found, PREG_SET_ORDER);

        return array_map(fn (array $match) => ['id' => $match[1], 'title' => $match[2]], $found);
    }
}
