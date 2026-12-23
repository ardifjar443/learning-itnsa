<?php

namespace App\Http\Controllers;

use App\Models\Competition;
use App\Models\LearningItem;
use App\Models\Module;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

// Halaman depan untuk tamu: hanya nama bidang dan jumlah, tanpa isi materi.
class HomeController extends Controller
{
    public function __invoke(Request $request): Response|RedirectResponse
    {
        if ($request->user()) {
            return to_route('dashboard');
        }

        $competitions = Competition::where('is_active', true)->orderBy('name')->get(['id', 'name', 'description']);
        $modules = Module::whereIn('competition_id', $competitions->modelKeys())->get(['id', 'competition_id']);
        $items = LearningItem::whereIn('module_id', $modules->modelKeys())->where('is_published', true)
            ->selectRaw('type, count(*) as total')->groupBy('type')->pluck('total', 'type');

        return Inertia::render('Home', [
            'competitions' => $competitions->map(fn (Competition $competition) => [
                ...$competition->only('id', 'name', 'description'),
                'modules' => $modules->where('competition_id', $competition->id)->count(),
            ]),
            'totals' => [
                'modules' => $modules->count(),
                'lessons' => (int) ($items[LearningItem::LESSON] ?? 0),
                'exercises' => (int) ($items[LearningItem::EXERCISE] ?? 0),
            ],
        ]);
    }
}
