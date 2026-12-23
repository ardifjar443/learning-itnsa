<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\LearningItem;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class LearningItemController extends Controller
{
    public function edit(LearningItem $item): Response
    {
        return Inertia::render('Admin/EditItem', [
            'item' => $item->only('id', 'module_id', 'title', 'summary', 'body', 'is_published'),
        ]);
    }

    public function update(Request $request, LearningItem $item): RedirectResponse
    {
        $item->update($request->validate([
            'title' => ['required', 'string', 'max:255'],
            'summary' => ['nullable', 'string', 'max:2000'],
            // Batas karakter jauh di bawah kapasitas MEDIUMTEXT.
            'body' => ['required', 'string', 'max:200000'],
            'is_published' => ['required', 'boolean'],
        ]));

        return back();
    }
}
