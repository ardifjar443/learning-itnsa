<?php

namespace Tests\Feature;

use App\Enums\UserRole;
use App\Models\Classroom;
use App\Models\Competition;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class StudentImportTest extends TestCase
{
    use RefreshDatabase;

    private function userWith(UserRole $role, string $email): User
    {
        $user = User::factory()->create(['email' => $email, 'name' => 'Lama']);
        $user->roleAssignments()->create(['role' => $role]);

        return $user;
    }

    public function test_admin_membuat_akun_dan_instruktur_hanya_mendaftarkan(): void
    {
        $competition = Competition::create(['slug' => 'itnsa', 'name' => 'ITNSA', 'is_active' => true]);
        $classroom = Classroom::create(['competition_id' => $competition->id, 'name' => 'A', 'period' => '2027']);
        $admin = $this->userWith(UserRole::Admin, 'admin@example.test');
        $instructor = $this->userWith(UserRole::Instructor, 'guru@example.test');
        $classroom->instructors()->attach($instructor);
        $old = $this->userWith(UserRole::Student, 'lama@example.test');
        $classroom->students()->attach($old, ['status' => 'inactive']);
        $url = "/classrooms/{$classroom->id}/students/import";
        $list = "Ani Putri, ANI@example.test\n\nNama Lain\tlama@example.test";

        $this->post($url, ['list' => $list])->assertRedirect('/login');
        $this->actingAs($old)->post($url, ['list' => $list])->assertForbidden();
        $this->actingAs($this->userWith(UserRole::Instructor, 'lain@example.test'))
            ->post($url, ['list' => $list])->assertForbidden();

        // Instruktur tidak boleh membuat akun; tidak ada baris yang diproses.
        $this->actingAs($instructor)->post($url, ['list' => $list, 'password' => 'password-awal'])
            ->assertSessionHasErrors(['list' => 'Baris 1: belum punya akun, minta admin membuatnya.']);
        $this->assertDatabaseMissing('users', ['email' => 'ani@example.test']);
        $this->post($url, ['list' => 'lama@example.test'])->assertSessionHasNoErrors();
        $this->assertDatabaseHas('classroom_student', ['user_id' => $old->id, 'status' => 'active']);

        $this->actingAs($admin)->post($url, ['list' => $list])->assertSessionHasErrors('password');
        $this->post($url, ['list' => "Guru, guru@example.test\nX, bukan-email\nbaru@example.test"])
            ->assertSessionHasErrors('list');
        $this->assertDatabaseCount('classroom_student', 1);

        $this->post($url, ['list' => $list, 'password' => 'password-awal'])->assertSessionHasNoErrors();
        $ani = User::where('email', 'ani@example.test')->firstOrFail();
        $this->assertSame('Ani Putri', $ani->name);
        $this->assertTrue($ani->hasRole(UserRole::Student));
        $this->assertTrue(Hash::check('password-awal', $ani->password));
        // Akun lama tidak diubah namanya maupun passwordnya.
        $this->assertSame('Lama', $old->fresh()->name);
        $this->assertDatabaseCount('classroom_student', 2);
        $this->assertFalse((bool) $old->fresh()->must_change_password);

        // Akun baru tertahan di halaman ganti password sampai passwordnya diganti.
        $this->flushSession();
        $this->withoutVite()->actingAs($ani);
        $this->get('/dashboard')->assertRedirect('/password');
        $this->get('/my-classes')->assertRedirect('/password');
        $this->get('/password')->assertOk();
        $this->put('/password', [
            'current_password' => 'password-awal', 'password' => 'password-sendiri',
            'password_confirmation' => 'password-sendiri',
        ])->assertRedirect('/dashboard');
        $this->assertFalse($ani->fresh()->must_change_password);
        $this->get('/dashboard')->assertOk();
    }
}
