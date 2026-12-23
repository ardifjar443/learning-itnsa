<?php

namespace Database\Seeders;

use App\Enums\UserRole;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Akun contoh berpassword "password": hanya untuk komputer lokal.
        if (! app()->environment('local')) {
            return;
        }

        $admin = User::firstOrCreate(
            ['email' => 'test@example.com'],
            ['name' => 'Admin Uji', 'password' => 'password'],
        );
        $admin->roleAssignments()->firstOrCreate(['role' => UserRole::Admin]);
    }
}
