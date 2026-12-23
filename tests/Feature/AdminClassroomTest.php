<?php

namespace Tests\Feature;

use App\Enums\UserRole;
use App\Models\Classroom;
use App\Models\Competition;
use App\Models\Module;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class AdminClassroomTest extends TestCase
{
    use RefreshDatabase;

    private Competition $competition;

    protected function setUp(): void
    {
        parent::setUp();
        $this->competition = Competition::create(['slug' => 'itnsa', 'name' => 'ITNSA']);
    }

    private function userWith(UserRole $role): User
    {
        $user = User::factory()->create();
        $user->roleAssignments()->create(['role' => $role]);

        return $user;
    }

    private function payload(array $override = []): array
    {
        return [
            'competition_id' => $this->competition->id,
            'name' => 'A',
            'period' => '2027',
            'instructor_ids' => [],
            'module_ids' => [],
            'is_active' => true,
            ...$override,
        ];
    }

    private function classroom(string $name = 'A'): Classroom
    {
        return Classroom::create(['competition_id' => $this->competition->id, 'name' => $name, 'period' => '2027']);
    }

    public function test_selain_admin_ditolak(): void
    {
        $classroom = $this->classroom();
        $instructor = $this->userWith(UserRole::Instructor);
        $classroom->instructors()->attach($instructor);

        $this->get('/admin/classrooms')->assertRedirect('/login');

        $this->actingAs($instructor);
        $this->get('/admin/classrooms')->assertForbidden();
        $this->post('/admin/classrooms', $this->payload(['name' => 'B']))->assertForbidden();
        $this->put("/admin/classrooms/{$classroom->id}", $this->payload(['name' => 'B']))->assertForbidden();

        $this->assertDatabaseCount('classrooms', 1);
        $this->assertSame('A', $classroom->fresh()->name);
    }

    public function test_admin_melihat_daftar_tanpa_data_sensitif(): void
    {
        $this->withoutVite();
        $this->classroom()->instructors()->attach($this->userWith(UserRole::Instructor));
        $this->userWith(UserRole::Student);

        $this->actingAs($this->userWith(UserRole::Admin))->get('/admin/classrooms')
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/Classrooms')
                ->has('classrooms.data', 1)
                ->has('instructors', 1)
                ->missing('instructors.0.password'));
    }

    public function test_admin_membuat_kelas_dengan_instruktur(): void
    {
        $instructor = $this->userWith(UserRole::Instructor);

        $this->actingAs($this->userWith(UserRole::Admin))
            ->post('/admin/classrooms', $this->payload(['instructor_ids' => [$instructor->id]]))
            ->assertSessionHasNoErrors();

        $this->assertTrue($instructor->can('manageStudents', Classroom::sole()));
    }

    public function test_input_tidak_valid_ditolak(): void
    {
        $this->classroom();
        $student = $this->userWith(UserRole::Student);
        $this->actingAs($this->userWith(UserRole::Admin));

        $this->post('/admin/classrooms', $this->payload())->assertSessionHasErrors('name');
        $this->post('/admin/classrooms', $this->payload(['competition_id' => 999, 'name' => 'B']))
            ->assertSessionHasErrors('competition_id');
        $this->post('/admin/classrooms', $this->payload(['name' => 'B', 'instructor_ids' => [$student->id]]))
            ->assertSessionHasErrors('instructor_ids.0');

        $this->assertDatabaseCount('classrooms', 1);
    }

    public function test_admin_mengubah_tanpa_memindah_kompetisi(): void
    {
        $classroom = $this->classroom();
        $classroom->instructors()->attach($this->userWith(UserRole::Instructor));
        $other = Competition::create(['slug' => 'web', 'name' => 'Web']);

        $this->actingAs($this->userWith(UserRole::Admin))
            ->put("/admin/classrooms/{$classroom->id}", $this->payload(['competition_id' => $other->id, 'is_active' => false]))
            ->assertSessionHasNoErrors();

        $classroom->refresh();
        $this->assertSame($this->competition->id, $classroom->competition_id);
        $this->assertFalse($classroom->is_active);
        $this->assertCount(0, $classroom->instructors);
    }

    private function module(Competition $competition, string $slug): Module
    {
        return Module::create([
            'competition_id' => $competition->id, 'slug' => $slug, 'title' => $slug,
            'short_title' => $slug, 'difficulty' => 'Pemula',
        ]);
    }

    public function test_modul_kelas_dipilih_dan_bisa_dikosongkan(): void
    {
        $this->actingAs($this->userWith(UserRole::Admin));
        $linux = $this->module($this->competition, 'linux');
        $network = $this->module($this->competition, 'network');

        $this->post('/admin/classrooms', $this->payload(['module_ids' => [$linux->id, $network->id]]))
            ->assertSessionHasNoErrors();
        $classroom = Classroom::sole();
        $this->assertEqualsCanonicalizing([$linux->id, $network->id], $classroom->modules()->pluck('modules.id')->all());

        $this->put("/admin/classrooms/{$classroom->id}", $this->payload(['module_ids' => []]))
            ->assertSessionHasNoErrors();
        $this->assertSame(0, $classroom->modules()->count());
    }

    public function test_modul_kompetisi_lain_ditolak(): void
    {
        $this->actingAs($this->userWith(UserRole::Admin));
        $other = $this->module(Competition::create(['slug' => 'web', 'name' => 'Web']), 'html');
        $classroom = $this->classroom();

        $this->post('/admin/classrooms', $this->payload(['name' => 'B', 'module_ids' => [$other->id]]))
            ->assertSessionHasErrors('module_ids.0');
        // competition_id kiriman diabaikan saat mengubah kelas.
        $this->put("/admin/classrooms/{$classroom->id}", $this->payload([
            'competition_id' => $other->competition_id, 'module_ids' => [$other->id],
        ]))->assertSessionHasErrors('module_ids.0');

        $this->assertDatabaseCount('classrooms', 1);
        $this->assertDatabaseCount('classroom_module', 0);
    }
}
