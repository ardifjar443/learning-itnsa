<?php

namespace Tests\Feature;

use App\Models\Competition;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class HomeTest extends TestCase
{
    use RefreshDatabase;

    public function test_tamu_hanya_melihat_bidang_aktif_dan_pengguna_dialihkan(): void
    {
        $this->withoutVite();
        Competition::create(['slug' => 'itnsa', 'name' => 'ITNSA', 'is_active' => true, 'roadmap' => "## 2027-01 | Dasar\n### Tujuan\nrahasia"]);
        Competition::create(['slug' => 'draf', 'name' => 'Draf']);

        $this->get('/')->assertInertia(fn (Assert $page) => $page
            ->component('Home')
            ->has('competitions', 1)
            ->where('competitions.0.name', 'ITNSA')
            ->missing('competitions.0.roadmap')
            ->where('competitions.0.months', [['id' => '2027-01', 'title' => 'Dasar']]));

        $this->actingAs(User::factory()->create())->get('/')->assertRedirect('/dashboard');
    }
}
