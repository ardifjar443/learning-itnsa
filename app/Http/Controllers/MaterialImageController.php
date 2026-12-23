<?php

namespace App\Http\Controllers;

use App\Models\LearningItem;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Storage;
use Symfony\Component\HttpFoundation\StreamedResponse;

// Gambar materi disimpan di disk privat (tidak perlu storage:link) dan hanya untuk pengguna yang sudah masuk.
class MaterialImageController extends Controller
{
    // SVG sengaja tidak diterima: bisa membawa skrip.
    private const TYPES = 'png,jpg,jpeg,gif,webp';

    public function store(Request $request, LearningItem $item): JsonResponse
    {
        Gate::authorize('manage', $item->module);

        $request->validate(['image' => ['required', 'file', 'image', 'mimes:'.self::TYPES, 'max:2048']]);
        $path = $request->file('image')->store('materials', 'local');

        return response()->json(['url' => '/media/'.basename($path)]);
    }

    public function show(string $name): StreamedResponse
    {
        abort_unless(Storage::disk('local')->exists("materials/{$name}"), 404);

        return Storage::disk('local')->response("materials/{$name}", headers: ['Cache-Control' => 'private, max-age=604800']);
    }
}
