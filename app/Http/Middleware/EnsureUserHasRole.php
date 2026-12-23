<?php

namespace App\Http\Middleware;

use App\Enums\UserRole;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

// Pemakaian: ->middleware(['auth', 'role:admin,instructor']). Cukup punya salah satu role.
class EnsureUserHasRole
{
    public function handle(Request $request, Closure $next, string ...$roles): Response
    {
        $user = $request->user();

        abort_unless(
            $user && collect($roles)->contains(fn (string $role) => $user->hasRole(UserRole::from($role))),
            403,
        );

        return $next($request);
    }
}
