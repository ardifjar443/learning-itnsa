<?php

namespace Tests\Feature;

use App\Enums\UserRole;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Route;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class RoleMiddlewareTest extends TestCase
{
    use RefreshDatabase;

    private function userWith(UserRole ...$roles): User
    {
        $user = User::factory()->create();

        foreach ($roles as $role) {
            $user->roleAssignments()->create(['role' => $role]);
        }

        return $user;
    }

    public function test_admin_boleh_membuka_halaman_admin(): void
    {
        $this->withoutVite();

        $this->actingAs($this->userWith(UserRole::Instructor, UserRole::Admin))->get('/admin')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component('Admin'));
    }

    public function test_role_lain_dan_akun_tanpa_role_ditolak(): void
    {
        foreach ([[UserRole::Instructor], [UserRole::Student], []] as $roles) {
            $this->actingAs($this->userWith(...$roles))->get('/admin')->assertForbidden();
        }
    }

    public function test_tamu_diarahkan_ke_login(): void
    {
        $this->get('/admin')->assertRedirect('/login');
    }

    public function test_beberapa_role_cukup_salah_satu(): void
    {
        Route::get('/uji-role', fn () => 'ok')->middleware(['web', 'auth', 'role:admin,instructor']);

        $this->actingAs($this->userWith(UserRole::Instructor))->get('/uji-role')->assertOk();
        $this->actingAs($this->userWith(UserRole::Student))->get('/uji-role')->assertForbidden();
    }
}
