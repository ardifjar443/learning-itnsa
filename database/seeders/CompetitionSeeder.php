<?php

namespace Database\Seeders;

use App\Models\Competition;
use Illuminate\Database\Seeder;

// Aman di produksi dan aman diulang: baris yang sudah ada tidak diubah.
class CompetitionSeeder extends Seeder
{
    public function run(): void
    {
        Competition::firstOrCreate(
            ['slug' => 'itnsa'],
            ['name' => 'IT Network Systems Administration'],
        );
    }
}
