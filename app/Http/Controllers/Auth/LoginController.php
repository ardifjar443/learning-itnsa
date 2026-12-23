<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class LoginController extends Controller
{
    private const MAX_ATTEMPTS = 5;

    // Longgar karena satu sekolah bisa berbagi satu IP; hanya kegagalan yang dihitung.
    private const MAX_ATTEMPTS_PER_IP = 30;

    public function create(): Response
    {
        return Inertia::render('Auth/Login');
    }

    public function store(Request $request): RedirectResponse
    {
        $credentials = $request->validate([
            'email' => ['required', 'string', 'email'],
            'password' => ['required', 'string'],
        ]);

        // Dikunci per pasangan email + IP selama 60 detik.
        $key = Str::transliterate(Str::lower($credentials['email']).'|'.$request->ip());

        $ipKey = 'login-ip|'.$request->ip();
        $blocked = match (true) {
            RateLimiter::tooManyAttempts($key, self::MAX_ATTEMPTS) => $key,
            RateLimiter::tooManyAttempts($ipKey, self::MAX_ATTEMPTS_PER_IP) => $ipKey,
            default => null,
        };

        if ($blocked) {
            $seconds = RateLimiter::availableIn($blocked);

            throw ValidationException::withMessages([
                'email' => "Terlalu banyak percobaan. Coba lagi dalam {$seconds} detik.",
            ]);
        }

        if (! Auth::attempt($credentials)) {
            RateLimiter::hit($key);
            RateLimiter::hit($ipKey);

            throw ValidationException::withMessages(['email' => 'Email atau password salah.']);
        }

        RateLimiter::clear($key);
        $request->session()->regenerate();

        return redirect()->intended(route('dashboard'));
    }

    public function destroy(Request $request): RedirectResponse
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('login');
    }
}
