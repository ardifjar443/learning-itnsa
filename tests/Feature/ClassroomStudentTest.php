<?php

namespace Tests\Feature;

use App\Enums\UserRole;
use App\Models\Classroom;
use App\Models\Competition;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ClassroomStudentTest extends TestCase
{
    use RefreshDatabase;

    private function userWith(UserRole $role): User
    {
        $user = User::factory()->create();
        $user->roleAssignments()->create(['role' => $role]);

        return $user;
    }

    private function classroom(string $name = 'A', ?User $instructor = null): Classroom
    {
        $competition = Competition::firstOrCreate(['slug' => 'itnsa'], ['name' => 'ITNSA']);
        $classroom = Classroom::create(['competition_id' => $competition->id, 'name' => $name, 'period' => '2027']);

        if ($instructor) {
            $classroom->instructors()->attach($instructor);
        }

        return $classroom;
    }

    public function test_instruktur_hanya_melihat_kelasnya(): void
    {
        $this->withoutVite();
        $instructor = $this->userWith(UserRole::Instructor);
        $this->classroom('A', $instructor);
        $this->classroom('B');

        $this->actingAs($instructor)->get('/classrooms')->assertInertia(fn (Assert $page) => $page
            ->component('Instructor/Classrooms')
            ->has('classrooms', 1)
            ->where('classrooms.0.name', 'A'));

        $this->actingAs($this->userWith(UserRole::Student))->get('/classrooms')->assertForbidden();
    }

    public function test_instruktur_kelas_lain_dan_siswa_ditolak(): void
    {
        $classroom = $this->classroom('A', $this->userWith(UserRole::Instructor));
        $student = $this->userWith(UserRole::Student);
        $classroom->students()->attach($student);
        $other = $this->userWith(UserRole::Instructor);

        foreach ([$other, $student] as $user) {
            $this->actingAs($user);
            $this->get("/classrooms/{$classroom->id}")->assertForbidden();
            $this->post("/classrooms/{$classroom->id}/students", ['email' => $student->email])->assertForbidden();
            $this->patch("/classrooms/{$classroom->id}/students/{$student->id}", ['status' => 'inactive'])
                ->assertForbidden();
        }

        $this->assertDatabaseHas('classroom_student', ['user_id' => $student->id, 'status' => 'active']);
    }

    public function test_tambah_keluarkan_dan_aktifkan_lagi(): void
    {
        $this->withoutVite();
        $instructor = $this->userWith(UserRole::Instructor);
        $classroom = $this->classroom('A', $instructor);
        $student = $this->userWith(UserRole::Student);
        $url = "/classrooms/{$classroom->id}/students";
        $this->actingAs($instructor);

        $this->post($url, ['email' => $student->email])->assertSessionHasNoErrors();
        $this->post($url, ['email' => $student->email])->assertSessionHasErrors('email');

        $this->patch("{$url}/{$student->id}", ['status' => 'inactive'])->assertSessionHasNoErrors();
        $this->assertDatabaseHas('classroom_student', ['user_id' => $student->id, 'status' => 'inactive']);

        $this->post($url, ['email' => $student->email])->assertSessionHasNoErrors();
        $this->assertDatabaseHas('classroom_student', ['user_id' => $student->id, 'status' => 'active']);
        $this->assertDatabaseCount('classroom_student', 1);

        $this->get("/classrooms/{$classroom->id}")->assertInertia(fn (Assert $page) => $page
            ->component('Instructor/Students')
            ->has('students.data', 1)
            ->missing('students.data.0.password'));
    }

    public function test_hanya_akun_siswa_yang_bisa_ditambahkan(): void
    {
        $instructor = $this->userWith(UserRole::Instructor);
        $classroom = $this->classroom('A', $instructor);
        $this->actingAs($instructor);

        foreach ([$this->userWith(UserRole::Admin)->email, 'tidak.ada@example.test'] as $email) {
            $this->post("/classrooms/{$classroom->id}/students", ['email' => $email])->assertSessionHasErrors('email');
        }

        $outsider = $this->userWith(UserRole::Student);
        $this->patch("/classrooms/{$classroom->id}/students/{$outsider->id}", ['status' => 'active'])->assertNotFound();
        $this->assertDatabaseCount('classroom_student', 0);
    }
}
