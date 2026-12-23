<?php

namespace App\Http\Controllers\Admin;

use App\Enums\UserRole;
use App\Http\Controllers\Controller;
use App\Models\RoleAssignment;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class UserController extends Controller
{
    public function index(Request $request): Response
    {
        $search = trim((string) $request->query('cari'));
        $role = UserRole::tryFrom((string) $request->query('peran'));

        return Inertia::render('Admin/Users', [
            'users' => User::with('roleAssignments')->orderBy('name')->orderBy('id')
                ->when($search !== '', fn ($query) => $query->where(
                    fn ($match) => $match->whereLike('name', "%{$search}%")->orWhereLike('email', "%{$search}%")))
                ->when($role, fn ($query) => $query->whereRelation('roleAssignments', 'role', $role))
                ->paginate(20)->withQueryString()
                ->through(fn (User $user) => [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'roles' => $user->roleAssignments->pluck('role'),
                ]),
            'roles' => array_column(UserRole::cases(), 'value'),
            'filters' => ['cari' => $search, 'peran' => $role?->value ?? ''],
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $this->validated($request);

        DB::transaction(fn () => $this->syncRoles(User::create($data), $data['roles']));

        return back()->with('success', 'Akun ditambahkan.');
    }

    public function update(Request $request, User $user): RedirectResponse
    {
        $data = $this->validated($request, $user);

        DB::transaction(function () use ($user, $data) {
            if (! in_array(UserRole::Admin->value, $data['roles'], true)) {
                // Dikunci agar dua permintaan bersamaan tidak mencabut admin terakhir.
                $adminIds = RoleAssignment::where('role', UserRole::Admin)->lockForUpdate()->pluck('user_id');

                if ($adminIds->contains($user->id) && $adminIds->count() === 1) {
                    throw ValidationException::withMessages(['roles' => 'Admin terakhir tidak boleh kehilangan peran admin.']);
                }
            }

            // Password kosong berarti tidak diganti.
            $user->update(array_filter($data, fn ($value) => $value !== null));
            $this->syncRoles($user, $data['roles']);
        });

        // Tanpa ini, admin yang mengganti password sendiri ikut dikeluarkan.
        if ($user->is($request->user())) {
            Auth::setUser($user);
        }

        // Admin yang mencabut perannya sendiri tidak boleh lagi di halaman ini.
        return $user->is($request->user()) && ! $user->hasRole(UserRole::Admin)
            ? redirect()->route('dashboard')
            : back()->with('success', 'Akun disimpan.');
    }

    private function validated(Request $request, ?User $user = null): array
    {
        return $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', Rule::unique('users')->ignore($user)],
            'password' => [$user ? 'nullable' : 'required', 'string', 'confirmed', Password::defaults()],
            'roles' => ['required', 'array', 'min:1'],
            'roles.*' => ['distinct', Rule::enum(UserRole::class)],
        ]);
    }

    private function syncRoles(User $user, array $roles): void
    {
        $user->roleAssignments()->delete();
        $user->roleAssignments()->createMany(array_map(fn (string $role) => ['role' => $role], $roles));
        $user->unsetRelation('roleAssignments');
    }
}
