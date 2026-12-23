<?php

namespace App\Http\Controllers;

use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rules\Password;
use Inertia\Inertia;
use Inertia\Response;

// Ganti password sendiri, untuk semua peran. Session di perangkat lain ikut putus (authenticateSessions).
class PasswordController extends Controller
{
    public function edit(): Response
    {
        return Inertia::render('Password');
    }

    public function update(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'current_password' => ['required', 'current_password'],
            'password' => ['required', 'string', 'confirmed', 'different:current_password', Password::defaults()],
        ], [
            'current_password.current_password' => 'Password saat ini salah.',
            'password.different' => 'Password baru harus berbeda dari yang lama.',
            'password.confirmed' => 'Ulangan password tidak sama.',
            'password.min' => 'Password minimal :min karakter.',
        ]);

        $forced = $request->user()->must_change_password;
        $request->user()->update(['password' => $data['password'], 'must_change_password' => false]);
        $request->session()->regenerate();

        return ($forced ? to_route('dashboard') : back())->with('success', 'Password diganti.');
    }
}
