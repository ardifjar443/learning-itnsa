<?php

namespace Tests\Feature;

use App\Enums\UserRole;
use App\Models\User;
use Illuminate\Database\UniqueConstraintViolationException;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UserRoleTest extends TestCase
{
    use RefreshDatabase;

    public function test_satu_akun_bisa_punya_dua_role(): void
    {
        $user = User::factory()->create();
        $user->roleAssignments()->create(['role' => UserRole::Admin]);
        $user->roleAssignments()->create(['role' => UserRole::Instructor]);

        $this->assertTrue($user->hasRole(UserRole::Admin));
        $this->assertTrue($user->hasRole(UserRole::Instructor));
        $this->assertFalse($user->hasRole(UserRole::Student));
    }

    public function test_role_ganda_ditolak(): void
    {
        $user = User::factory()->create();
        $user->roleAssignments()->create(['role' => UserRole::Student]);

        $this->expectException(UniqueConstraintViolationException::class);
        $user->roleAssignments()->create(['role' => UserRole::Student]);
    }

    public function test_role_ikut_terhapus_bersama_user(): void
    {
        $user = User::factory()->create();
        $user->roleAssignments()->create(['role' => UserRole::Student]);

        $user->delete();

        $this->assertDatabaseCount('user_roles', 0);
    }
}
