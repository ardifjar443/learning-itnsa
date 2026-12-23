<?php

namespace Tests\Feature;

use App\Enums\UserRole;
use App\Models\Competition;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class AdminCompetitionTest extends TestCase
{
    use RefreshDatabase;

    private function userWith(UserRole $role): User
    {
        $user = User::factory()->create();
        $user->roleAssignments()->create(['role' => $role]);

        return $user;
    }

    private function competition(): Competition
    {
        return Competition::create(['slug' => 'itnsa', 'name' => 'ITNSA']);
    }

    public function test_selain_admin_ditolak(): void
    {
        $competition = $this->competition();
        $payload = ['slug' => 'web', 'name' => 'Web', 'is_active' => true];

        $this->get('/admin/competitions')->assertRedirect('/login');

        foreach ([UserRole::Instructor, UserRole::Student] as $role) {
            $this->actingAs($this->userWith($role));
            $this->get('/admin/competitions')->assertForbidden();
            $this->post('/admin/competitions', $payload)->assertForbidden();
            $this->put("/admin/competitions/{$competition->id}", $payload)->assertForbidden();
        }

        $this->assertDatabaseCount('competitions', 1);
        $this->assertFalse($competition->fresh()->is_active);
    }

    public function test_admin_melihat_daftar(): void
    {
        $this->withoutVite();
        $this->competition();

        $this->actingAs($this->userWith(UserRole::Admin))->get('/admin/competitions')
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/Competitions')
                ->has('competitions', 1)
                ->where('competitions.0.slug', 'itnsa'));
    }

    public function test_kompetisi_baru_selalu_nonaktif(): void
    {
        $this->actingAs($this->userWith(UserRole::Admin))
            ->post('/admin/competitions', ['slug' => 'web-tech', 'name' => 'Web', 'is_active' => true])
            ->assertSessionHasNoErrors();

        $this->assertDatabaseHas('competitions', ['slug' => 'web-tech', 'is_active' => false]);
    }

    public function test_input_tidak_valid_ditolak(): void
    {
        $this->competition();
        $this->actingAs($this->userWith(UserRole::Admin));

        foreach (['itnsa', 'Web Tech', 'web--tech', ''] as $slug) {
            $this->post('/admin/competitions', ['slug' => $slug, 'name' => 'X'])->assertSessionHasErrors('slug');
        }

        $this->post('/admin/competitions', ['slug' => 'web'])->assertSessionHasErrors('name');
        $this->assertDatabaseCount('competitions', 1);
    }

    public function test_admin_mengubah_dan_mengaktifkan_tanpa_mengganti_slug(): void
    {
        $competition = $this->competition();

        $this->actingAs($this->userWith(UserRole::Admin))
            ->put("/admin/competitions/{$competition->id}", ['slug' => 'ganti', 'name' => 'Baru', 'is_active' => true])
            ->assertSessionHasNoErrors();

        $this->assertDatabaseHas('competitions', ['slug' => 'itnsa', 'name' => 'Baru', 'is_active' => true]);
    }
}
