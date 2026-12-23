<?php

namespace Tests\Feature;

use App\Enums\UserRole;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class AuthTest extends TestCase
{
    use RefreshDatabase;

    public function test_halaman_login_dan_dashboard_dirender(): void
    {
        $this->withoutVite();

        $this->get('/login')->assertInertia(fn (Assert $page) => $page->component('Auth/Login'));

        $user = User::factory()->create();
        $this->actingAs($user)->get('/dashboard')
            ->assertInertia(fn (Assert $page) => $page->component('Dashboard')->where('name', $user->name));
    }

    public function test_tamu_diarahkan_ke_login(): void
    {
        $this->get('/dashboard')->assertRedirect('/login');
    }

    public function test_login_berhasil(): void
    {
        $user = User::factory()->create();

        $this->startSession();
        $sessionId = session()->getId();

        $this->post('/login', ['email' => $user->email, 'password' => 'password'])
            ->assertRedirect('/dashboard');

        $this->assertAuthenticatedAs($user);
        $this->assertNotSame($sessionId, session()->getId());
    }

    public function test_login_gagal(): void
    {
        $user = User::factory()->create();

        $this->post('/login', ['email' => $user->email, 'password' => 'salah'])
            ->assertSessionHasErrors('email');

        $this->assertGuest();
    }

    public function test_login_terkunci_setelah_lima_kali_gagal(): void
    {
        $user = User::factory()->create();

        foreach (range(1, 5) as $attempt) {
            $this->post('/login', ['email' => $user->email, 'password' => 'salah']);
        }

        // Password benar pun ditolak selama terkunci.
        $this->post('/login', ['email' => $user->email, 'password' => 'password'])
            ->assertSessionHasErrors('email');
        $this->assertGuest();

        $this->travel(61)->seconds();
        $this->post('/login', ['email' => $user->email, 'password' => 'password']);
        $this->assertAuthenticatedAs($user);
    }

    public function test_logout(): void
    {
        $this->actingAs(User::factory()->create())->post('/logout')->assertRedirect('/login');

        $this->assertGuest();
    }

    public function test_perintah_membuat_admin(): void
    {
        $this->artisan('app:create-admin')
            ->expectsQuestion('Nama', 'Admin Uji')
            ->expectsQuestion('Email', 'admin@example.test')
            ->expectsQuestion('Password (minimal 8 karakter)', 'rahasia-uji-123')
            ->expectsQuestion('Ulangi password', 'rahasia-uji-123')
            ->assertSuccessful();

        $this->assertTrue(User::firstWhere('email', 'admin@example.test')->hasRole(UserRole::Admin));
    }

    public function test_perintah_menolak_password_yang_tidak_cocok(): void
    {
        $this->artisan('app:create-admin')
            ->expectsQuestion('Nama', 'Admin Uji')
            ->expectsQuestion('Email', 'admin@example.test')
            ->expectsQuestion('Password (minimal 8 karakter)', 'rahasia-uji-123')
            ->expectsQuestion('Ulangi password', 'berbeda-uji-123')
            ->assertFailed();

        $this->assertDatabaseCount('users', 0);
    }
}
