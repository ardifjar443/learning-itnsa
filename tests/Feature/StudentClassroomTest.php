<?php

namespace Tests\Feature;

use App\Enums\UserRole;
use App\Models\Classroom;
use App\Models\Competition;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class StudentClassroomTest extends TestCase
{
    use RefreshDatabase;

    private function userWith(UserRole $role): User
    {
        $user = User::factory()->create();
        $user->roleAssignments()->create(['role' => $role]);

        return $user;
    }

    private function classroom(string $name, bool $competitionActive = true, bool $active = true): Classroom
    {
        $competition = Competition::firstOrCreate(
            ['slug' => $competitionActive ? 'aktif' : 'mati'],
            ['name' => 'Kompetisi', 'is_active' => $competitionActive],
        );

        return Classroom::create([
            'competition_id' => $competition->id, 'name' => $name, 'period' => '2027', 'is_active' => $active,
        ]);
    }

    public function test_siswa_hanya_melihat_kelas_aktif_miliknya(): void
    {
        $this->withoutVite();
        $student = $this->userWith(UserRole::Student);

        $this->classroom('Terlihat')->students()->attach($student);
        $this->classroom('Kelas nonaktif', active: false)->students()->attach($student);
        $this->classroom('Kompetisi nonaktif', competitionActive: false)->students()->attach($student);
        $this->classroom('Sudah keluar')->students()->attach($student, ['status' => 'inactive']);
        $this->classroom('Punya orang lain')->students()->attach($this->userWith(UserRole::Student));

        $this->actingAs($student)->get('/my-classes')->assertInertia(fn (Assert $page) => $page
            ->component('Student/Classrooms')
            ->has('classrooms', 1)
            ->where('classrooms.0.name', 'Terlihat')
            ->has('classrooms.0.instructors')
            ->where('classrooms.0.lessons', 0));
    }

    public function test_selain_siswa_ditolak(): void
    {
        $this->get('/my-classes')->assertRedirect('/login');
        $this->actingAs($this->userWith(UserRole::Instructor))->get('/my-classes')->assertForbidden();
    }
}
