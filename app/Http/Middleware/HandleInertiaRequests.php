<?php

namespace App\Http\Middleware;

use App\Enums\UserRole;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'flash' => fn () => $request->session()->get('success'),
            'auth' => fn () => ['user' => $request->user() ? [
                'id' => $request->user()->id,
                'mustChangePassword' => (bool) $request->user()->must_change_password,
                'isAdmin' => $request->user()->hasRole(UserRole::Admin),
                'isInstructor' => $request->user()->hasRole(UserRole::Instructor),
                'isStudent' => $request->user()->hasRole(UserRole::Student),
            ] : null],
        ];
    }
}
