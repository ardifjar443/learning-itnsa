<?php

namespace Tests\Feature;

use App\Enums\UserRole;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use Tests\TestCase;

class SecurityTest extends TestCase
{
    use RefreshDatabase;

    private function admin(): User
    {
        $user = User::factory()->create(['password' => 'password-lama']);
        $user->roleAssignments()->create(['role' => UserRole::Admin]);

        return $user;
    }

    private function login(User $user): void
    {
        $this->post('/login', ['email' => $user->email, 'password' => 'password-lama'])->assertRedirect();
    }

    private function changes(User $user): array
    {
        return ['name' => $user->name, 'email' => $user->email, 'roles' => ['admin'],
            'password' => 'password-baru', 'password_confirmation' => 'password-baru'];
    }

    public function test_session_lama_putus_setelah_password_diganti(): void
    {
        $this->withoutVite();
        $user = $this->admin();
        $this->login($user);
        $this->get('/dashboard')->assertOk();

        // Diganti dari tempat lain, misalnya oleh admin lain.
        User::find($user->id)->update(['password' => 'password-baru']);
        Auth::forgetGuards();

        $this->get('/dashboard')->assertRedirect('/login');
    }

    public function test_admin_yang_mengganti_passwordnya_sendiri_tetap_masuk(): void
    {
        $this->withoutVite();
        $user = $this->admin();
        $this->login($user);
        $this->get('/dashboard')->assertOk();

        $this->put("/admin/users/{$user->id}", $this->changes($user))->assertSessionHasNoErrors();
        Auth::forgetGuards();

        $this->get('/dashboard')->assertOk();
    }

    public function test_satu_ip_tidak_bisa_mencoba_banyak_email(): void
    {
        foreach (range(1, 30) as $number) {
            $this->post('/login', ['email' => "a{$number}@example.test", 'password' => 'salah']);
        }

        $this->post('/login', ['email' => 'lain@example.test', 'password' => 'salah'])
            ->assertSessionHasErrors(['email']);
        $this->assertStringStartsWith('Terlalu banyak percobaan', session('errors')->first('email'));
    }

    public function test_header_keamanan_dan_tanpa_rute_berkas_publik(): void
    {
        $this->withoutVite();

        $this->get('/login')
            ->assertHeader('X-Frame-Options', 'DENY')
            ->assertHeader('X-Content-Type-Options', 'nosniff')
            ->assertHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
        $this->assertFalse(Route::has('storage.local'));
    }
}
