<?php

namespace Tests\Feature;

use App\Enums\UserRole;
use App\Models\Classroom;
use App\Models\Competition;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class RoadmapTest extends TestCase
{
    use RefreshDatabase;

    public function test_roadmap_bidang_hanya_untuk_anggota_kelas(): void
    {
        $this->withoutVite();
        $competition = Competition::create(['slug' => 'itnsa', 'name' => 'ITNSA', 'is_active' => true, 'roadmap' => '## 2027-01 | Awal']);
        $classroom = Classroom::create(['competition_id' => $competition->id, 'name' => 'A', 'period' => '2027']);
        $student = User::factory()->create();
        $student->roleAssignments()->create(['role' => UserRole::Student]);
        $url = "/classrooms/{$classroom->id}/roadmap";

        $this->get($url)->assertRedirect('/login');
        $this->actingAs($student)->get($url)->assertForbidden();

        $classroom->students()->attach($student);
        $this->get($url)->assertInertia(fn (Assert $page) => $page
            ->component('Classroom/Roadmap')->where('roadmap', '## 2027-01 | Awal'));
    }

    public function test_impor_mengisi_roadmap_yang_kosong_saja(): void
    {
        $this->artisan('content:import')->assertSuccessful();
        $competition = Competition::firstWhere('slug', 'itnsa');
        $this->assertStringContainsString('## 2026-12', $competition->roadmap);

        $competition->update(['roadmap' => 'punya admin']);
        $this->artisan('content:import')->assertSuccessful();
        $this->assertSame('punya admin', $competition->fresh()->roadmap);
    }
}
