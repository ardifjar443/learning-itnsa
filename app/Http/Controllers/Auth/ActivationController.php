<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rules\Password;
use Inertia\Inertia;
use Inertia\Response;

// Pemilik email membuat nama dan passwordnya sendiri dari tautan undangan.
class ActivationController extends Controller
{
    public function show(Request $request, User $user): Response
    {
        $valid = $this->valid($request, $user);

        return Inertia::render('Auth/Activate', [
            'valid' => $valid,
            'email' => $valid ? $user->email : null,
            'name' => $valid ? $user->name : null,
            'url' => $request->getRequestUri(),
        ]);
    }

    public function store(Request $request, User $user): RedirectResponse
    {
        abort_unless($this->valid($request, $user), 403, 'Tautan aktivasi tidak berlaku.');

        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'password' => ['required', 'string', 'confirmed', Password::defaults()],
        ], [
            'password.confirmed' => 'Ulangan password tidak sama.',
            'password.min' => 'Password minimal :min karakter.',
        ]);

        $user->update([...$data, 'invited_at' => null, 'must_change_password' => false]);
        Auth::login($user);
        $request->session()->regenerate();

        return to_route('dashboard')->with('success', 'Akun aktif. Selamat belajar.');
    }

    // Sekali pakai: sesudah aktif, atau emailnya diganti admin, tautan lama mati.
    private function valid(Request $request, User $user): bool
    {
        return $request->hasValidRelativeSignature() && $user->invited_at !== null
            && hash_equals(sha1($user->email), (string) $request->query('e'));
    }
}
