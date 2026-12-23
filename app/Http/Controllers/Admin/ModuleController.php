<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Module;
use Inertia\Inertia;
use Inertia\Response;

class ModuleController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Modules', [
            'modules' => Module::with('competition:id,name')->withCount('learningItems')
                ->orderBy('competition_id')->orderBy('sort_order')->get(),
        ]);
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
}
