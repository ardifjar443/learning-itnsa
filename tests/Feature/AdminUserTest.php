<?php

namespace Tests\Feature;

use App\Enums\UserRole;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class AdminUserTest extends TestCase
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

    private function payload(array $override = []): array
    {
        return [
            'name' => 'Siswa Baru',
            'email' => 'siswa.baru@example.test',
            'password' => 'rahasia-uji-123',
            'password_confirmation' => 'rahasia-uji-123',
            'roles' => ['student'],
            ...$override,
        ];
    }

    public function test_selain_admin_ditolak(): void
    {
        $target = $this->userWith(UserRole::Student);

        $this->get('/admin/users')->assertRedirect('/login');

        $this->actingAs($this->userWith(UserRole::Instructor));
        $this->get('/admin/users')->assertForbidden();
        $this->post('/admin/users', $this->payload())->assertForbidden();
        $this->put("/admin/users/{$target->id}", $this->payload(['roles' => ['admin']]))->assertForbidden();

        $this->assertFalse($target->hasRole(UserRole::Admin));
    }

    public function test_daftar_dipaginasi_tanpa_password(): void
    {
        $this->withoutVite();
        $admin = $this->userWith(UserRole::Admin);
        User::factory(25)->create();

        $this->actingAs($admin)->get('/admin/users')->assertInertia(fn (Assert $page) => $page
            ->component('Admin/Users')
            ->has('users.data', 20)
            ->missing('users.data.0.password'));
    }

    public function test_admin_membuat_akun_dengan_dua_peran(): void
    {
        $this->actingAs($this->userWith(UserRole::Admin))
            ->post('/admin/users', $this->payload(['roles' => ['instructor', 'student']]))
            ->assertSessionHasNoErrors();

        $user = User::firstWhere('email', 'siswa.baru@example.test');
        $this->assertTrue($user->hasRole(UserRole::Instructor));
        $this->assertTrue($user->hasRole(UserRole::Student));
        // Password kiriman admin diabaikan: pemiliknya yang membuat.
        $this->assertFalse(Hash::check('rahasia-uji-123', $user->password));
        $this->assertNotNull($user->invited_at);
    }

    public function test_input_tidak_valid_ditolak(): void
    {
        $this->actingAs($this->userWith(UserRole::Admin));

        $this->post('/admin/users', $this->payload(['roles' => []]))->assertSessionHasErrors('roles');
        $this->post('/admin/users', $this->payload(['roles' => ['root']]))->assertSessionHasErrors('roles.0');
        $this->post('/admin/users', $this->payload(['email' => 'bukan-email']))->assertSessionHasErrors('email');
        $this->assertDatabaseCount('users', 1);
    }

    public function test_password_kosong_tidak_diganti_dan_yang_diisi_diganti(): void
    {
        $this->actingAs($this->userWith(UserRole::Admin));
        $target = $this->userWith(UserRole::Student);
        $payload = $this->payload(['email' => $target->email, 'password' => '', 'password_confirmation' => '']);

        $this->put("/admin/users/{$target->id}", $payload)->assertSessionHasNoErrors();
        $this->assertTrue(Hash::check('password', $target->fresh()->password));

        $payload['password'] = $payload['password_confirmation'] = 'sandi-uji-baru';
        $this->put("/admin/users/{$target->id}", $payload)->assertSessionHasNoErrors();
        $this->assertTrue(Hash::check('sandi-uji-baru', $target->fresh()->password));
    }

    public function test_admin_terakhir_tidak_bisa_dicabut(): void
    {
        $admin = $this->userWith(UserRole::Admin);
        $payload = $this->payload(['email' => $admin->email, 'roles' => ['student']]);

        $this->actingAs($admin)->put("/admin/users/{$admin->id}", $payload)->assertSessionHasErrors('roles');
        $this->assertTrue($admin->hasRole(UserRole::Admin));

        // Dengan admin kedua, boleh mencabut perannya sendiri.
        $this->userWith(UserRole::Admin);
        $this->put("/admin/users/{$admin->id}", $payload)->assertRedirect('/dashboard');
        $this->assertFalse($admin->fresh()->hasRole(UserRole::Admin));
    }
}
