<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\LearningItem;
use App\Models\Module;
use App\Support\Quiz;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class LearningItemController extends Controller
{
    // Materi baru selalu draf; isinya diisi di halaman ubah.
    public function store(Request $request, Module $module): RedirectResponse
    {
        Gate::authorize('manage', $module);

        $data = $request->validate([
            'type' => ['required', Rule::in([LearningItem::LESSON, LearningItem::EXERCISE])],
            ...$this->metaRules('required'),
        ]);
        $siblings = $module->learningItems()->where('type', $data['type']);

        $item = $module->learningItems()->create([
            ...$data,
            'slug' => LearningItem::uniqueSlug($data['title'], (clone $siblings)->getQuery()),
            'sort_order' => (int) $siblings->where('sort_order', '<', 999)->max('sort_order') + 1,
            'body' => $data['type'] === LearningItem::EXERCISE
                ? "## Tujuan Lab\n\n## Soal Praktik\n\n## Hasil yang Diharapkan\n"
                : "## Tujuan Belajar\n\n## Penjelasan\n",
            'is_published' => false,
        ]);

        return to_route('items.edit', $item)->with('success', 'Draf dibuat. Tulis isinya, lalu centang Terbit.');
    }

    public function edit(LearningItem $item): Response
    {
        Gate::authorize('manage', $item->module);

        return Inertia::render('Admin/EditItem', [
            'item' => $item->only('id', 'module_id', 'type', 'quiz', 'title', 'month', 'difficulty', 'duration', 'summary', 'body', 'is_published'),
        ]);
    }

    public function update(Request $request, LearningItem $item): RedirectResponse
    {
        Gate::authorize('manage', $item->module);

        $data = $request->validate([
            ...$this->metaRules('sometimes'),
            'summary' => ['nullable', 'string', 'max:2000'],
            // Batas karakter jauh di bawah kapasitas MEDIUMTEXT.
            'body' => ['required', 'string', 'max:200000'],
            'is_published' => ['required', 'boolean'],
            'quiz' => ['nullable', 'string', 'max:20000', Rule::prohibitedIf($item->type !== LearningItem::EXERCISE)],
        ]);

        if ($data['quiz'] ?? null) {
            // Melempar galat per baris bila formatnya salah.
            Quiz::parse($data['quiz']);
        }

        $item->update($data);

        return back()->with('success', 'Materi disimpan.');
    }

    // $presence: isian jadwal boleh tidak dikirim saat mengubah.
    private function metaRules(string $presence): array
    {
        return [
            'title' => ['required', 'string', 'max:255'],
            'month' => ['nullable', 'date_format:Y-m'],
            'difficulty' => [$presence, 'string', 'max:50'],
            'duration' => [$presence, 'string', 'max:50'],
        ];
    }
}
