<?php

namespace Tests\Feature;

use App\Enums\UserRole;
use App\Models\User;
use App\Support\Invitation;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Client\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Http;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ActivationTest extends TestCase
{
    use RefreshDatabase;

    public function test_daftar_email_lalu_pemiliknya_mengaktifkan(): void
    {
        $this->withoutVite();
        config(['services.brevo.key' => 'kunci-uji', 'app.url' => 'http://localhost']);
        Http::fake(['api.brevo.com/*' => Http::response(['messageIds' => ['1']], 201)]);
        $admin = User::factory()->create();
        $admin->roleAssignments()->create(['role' => UserRole::Admin]);

        $this->actingAs($admin)->post('/admin/users', ['email' => 'guru.baru@example.test', 'roles' => ['instructor']])
            ->assertSessionHasNoErrors();
        $user = User::firstWhere('email', 'guru.baru@example.test');
        $link = null;
        Http::assertSent(function (Request $request) use (&$link) {
            preg_match('/href="([^"]+)"/', $request['messageVersions'][0]['htmlContent'], $found);
            $link = html_entity_decode($found[1]);

            return $request->hasHeader('api-key', 'kunci-uji')
                && $request['messageVersions'][0]['to'][0]['email'] === 'guru.baru@example.test';
        });
        $path = substr($link, strlen('http://localhost'));
        $form = ['name' => 'Guru Baru', 'password' => 'sandi-sendiri', 'password_confirmation' => 'sandi-sendiri'];

        $this->post('/logout');
        $this->get($path)->assertInertia(fn (Assert $page) => $page->where('valid', true));
        $this->post($path.'x', $form)->assertForbidden();
        $this->post($path, $form)->assertRedirect('/dashboard');
        $this->assertAuthenticatedAs($user);
        $this->assertNull($user->fresh()->invited_at);
        $this->assertTrue(Hash::check('sandi-sendiri', $user->fresh()->password));

        // Sekali pakai, dan tidak berlaku lagi sesudah lewat masanya.
        $this->post('/logout');
        $this->get($path)->assertInertia(fn (Assert $page) => $page->where('valid', false));
        $this->post($path, $form)->assertForbidden();
        $user->update(['invited_at' => now()]);
        $this->travel(Invitation::DAYS + 1)->days();
        $this->post($path, $form)->assertForbidden();
    }

    public function test_email_gagal_tidak_menghilangkan_akun(): void
    {
        config(['services.brevo.key' => 'kunci-uji']);
        Http::fake(['api.brevo.com/*' => Http::response(['code' => 'unauthorized'], 401)]);
        $admin = User::factory()->create();
        $admin->roleAssignments()->create(['role' => UserRole::Admin]);

        $this->actingAs($admin)->post('/admin/users', ['email' => 'a@example.test', 'roles' => ['student']])
            ->assertSessionHas('success', fn (string $text) => str_contains($text, 'gagal'));
        $this->assertDatabaseHas('users', ['email' => 'a@example.test']);
    }
}
