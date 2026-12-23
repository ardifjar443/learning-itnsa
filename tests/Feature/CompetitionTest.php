<?php

namespace Tests\Feature;

use App\Models\Competition;
use Database\Seeders\CompetitionSeeder;
use Illuminate\Database\UniqueConstraintViolationException;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CompetitionTest extends TestCase
{
    use RefreshDatabase;

    public function test_kompetisi_baru_nonaktif(): void
    {
        $competition = Competition::create(['slug' => 'web', 'name' => 'Web Technologies']);

        $this->assertFalse($competition->fresh()->is_active);
    }

    public function test_slug_harus_unik(): void
    {
        Competition::create(['slug' => 'web', 'name' => 'Web Technologies']);

        $this->expectException(UniqueConstraintViolationException::class);
        Competition::create(['slug' => 'web', 'name' => 'Lain']);
    }

    public function test_seeder_bisa_diulang_tanpa_menimpa_perubahan_admin(): void
    {
        $this->seed(CompetitionSeeder::class);
        Competition::firstWhere('slug', 'itnsa')->update(['name' => 'Diubah admin', 'is_active' => true]);
        $this->seed(CompetitionSeeder::class);

        $this->assertDatabaseCount('competitions', 1);
        $this->assertDatabaseHas('competitions', ['name' => 'Diubah admin', 'is_active' => true]);
    }
}
