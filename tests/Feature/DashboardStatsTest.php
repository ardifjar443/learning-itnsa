<?php

namespace Tests\Feature;

use App\Enums\UserRole;
use App\Models\Classroom;
use App\Models\Competition;
use App\Models\LearningItem;
use App\Models\Module;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class DashboardStatsTest extends TestCase
{
    use RefreshDatabase;

    public function test_progres_kelas_dan_grafik_hanya_untuk_kelas_yang_berhak(): void
    {
        $this->withoutVite();
        $competition = Competition::create(['slug' => 'itnsa', 'name' => 'ITNSA', 'is_active' => true]);
        $module = Module::create([
            'competition_id' => $competition->id, 'slug' => 'm', 'title' => 'M',
            'short_title' => 'M', 'difficulty' => 'Pemula',
        ]);
        [$first, $second] = array_map(fn (string $slug) => $module->learningItems()->create([
            'type' => LearningItem::EXERCISE, 'slug' => $slug, 'title' => $slug, 'difficulty' => 'Pemula',
            'duration' => '25 menit', 'body' => '## Isi',
        ]), ['a', 'b']);
        $users = [];
        foreach ([UserRole::Instructor, UserRole::Student, UserRole::Student] as $role) {
            $user = User::factory()->create();
            $user->roleAssignments()->create(['role' => $role]);
            $users[] = $user;
        }
        [$instructor, $student, $other] = $users;

        foreach (['Milik', 'Lain'] as $name) {
            $classroom = Classroom::create(['competition_id' => $competition->id, 'name' => $name, 'period' => '2027']);
            $classroom->modules()->attach($module);
            $classroom->students()->attach([$student->id, $other->id]);
            $classroom->submissions()->create([
                'learning_item_id' => $first->id, 'user_id' => $student->id, 'answer' => 'x', 'submitted_at' => now(),
                'score' => 80, 'graded_at' => now(),
            ]);
        }
        Classroom::where('name', 'Milik')->firstOrFail()->instructors()->attach($instructor);

        // 1 kiriman dari 2 siswa x 2 latihan = 25%.
        $this->actingAs($instructor)->get('/dashboard')->assertInertia(fn (Assert $page) => $page
            ->has('overview.classes', 1)
            ->where('overview.classes.0.name', 'Milik')
            ->where('overview.classes.0.progress', 25)
            ->where('overview.classes.0.average', 80)
            ->has('overview.recent', 1)
            ->has('overview.activity', 14)
            ->where('overview.activity.13.total', 1));

        // Kiriman belum dinilai tetap terhitung walau latihannya ditarik dari terbit.
        $second->update(['is_published' => false]);
        Classroom::where('name', 'Milik')->firstOrFail()->submissions()->create([
            'learning_item_id' => $second->id, 'user_id' => $student->id, 'answer' => 'x', 'submitted_at' => now(),
        ]);
        $this->actingAs($instructor)->get('/dashboard')
            ->assertInertia(fn (Assert $page) => $page->where('overview.classes.0.ungraded', 1));

        $this->actingAs($student)->get('/dashboard')->assertInertia(fn (Assert $page) => $page
            ->where('overview', null)
            ->has('activity', 14)
            ->where('activity.13.total', 3));
    }
}
