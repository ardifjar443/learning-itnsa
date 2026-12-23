<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

// Password awal dipakai bersama satu kelas: akunnya tidak bisa dipakai sebelum diganti.
class ForcePasswordChange
{
    public function handle(Request $request, Closure $next): Response
    {
        return $request->user()->must_change_password ? redirect('/password') : $next($request);
    }
}
