<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class PasswordTest extends TestCase
{
    use RefreshDatabase;

    public function test_pengguna_mengganti_passwordnya_sendiri(): void
    {
        $this->withoutVite();
        $user = User::factory()->create(['password' => 'password-lama']);
        $change = fn (string $current, string $new, ?string $again = null) => $this->put('/password', [
            'current_password' => $current, 'password' => $new, 'password_confirmation' => $again ?? $new,
        ]);

        $this->get('/password')->assertRedirect('/login');
        $this->post('/login', ['email' => $user->email, 'password' => 'password-lama']);

        $change('salah', 'password-baru')->assertSessionHasErrors('current_password');
        $change('password-lama', 'pendek')->assertSessionHasErrors('password');
        $change('password-lama', 'password-lama')->assertSessionHasErrors('password');
        $change('password-lama', 'password-baru', 'beda-sekali')->assertSessionHasErrors('password');
        $this->assertTrue(Hash::check('password-lama', $user->fresh()->password));

        $change('password-lama', 'password-baru')->assertSessionHasNoErrors();
        $this->assertTrue(Hash::check('password-baru', $user->fresh()->password));
        // Perangkat yang mengganti tetap masuk.
        Auth::forgetGuards();
        $this->get('/password')->assertOk();
    }

    public function test_tebakan_password_lama_dibatasi(): void
    {
        $this->actingAs(User::factory()->create());

        foreach (range(1, 6) as $attempt) {
            $this->put('/password', ['current_password' => 'salah'])->assertRedirect();
        }

        $this->put('/password', ['current_password' => 'salah'])->assertStatus(429);
    }
}
