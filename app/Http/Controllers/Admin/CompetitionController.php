<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Competition;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CompetitionController extends Controller
{
    private const RULES = [
        'name' => ['required', 'string', 'max:255'],
        'description' => ['nullable', 'string', 'max:2000'],
        'roadmap' => ['sometimes', 'nullable', 'string', 'max:100000'],
    ];

    public function index(): Response
    {
        // shortcut: tanpa pagination, tambahkan jika kompetisi sudah puluhan.
        return Inertia::render('Admin/Competitions', [
            'competitions' => Competition::orderBy('name')->get(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        // is_active sengaja tidak diterima: kompetisi baru selalu nonaktif.
        Competition::create($request->validate([
            'slug' => ['required', 'string', 'max:50', 'regex:/^[a-z0-9]+(-[a-z0-9]+)*$/', 'unique:competitions'],
            ...self::RULES,
        ]));

        return back()->with('success', 'Bidang ditambahkan. Aktifkan bila sudah siap dipakai.');
    }

    public function update(Request $request, Competition $competition): RedirectResponse
    {
        // Slug tidak bisa diubah: dipakai di alamat halaman.
        $competition->update($request->validate([
            ...self::RULES,
            'is_active' => ['required', 'boolean'],
        ]));

        return back()->with('success', 'Bidang disimpan.');
    }
}
