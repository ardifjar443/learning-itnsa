<?php

namespace Tests\Feature;

use App\Enums\UserRole;
use App\Models\Classroom;
use App\Models\Competition;
use App\Models\LearningItem;
use App\Models\Module;
use App\Models\Submission;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class DashboardTest extends TestCase
{
    use RefreshDatabase;

    private function userWith(UserRole $role): User
    {
        $user = User::factory()->create();
        $user->roleAssignments()->create(['role' => $role]);

        return $user;
    }

    public function test_ringkasan_hanya_menghitung_data_milik_siswa(): void
    {
        $this->withoutVite();
        $competition = Competition::create(['slug' => 'itnsa', 'name' => 'ITNSA', 'is_active' => true]);
        $module = Module::create([
            'competition_id' => $competition->id, 'slug' => 'linux', 'title' => 'Linux',
            'short_title' => 'Linux', 'difficulty' => 'Pemula',
        ]);
        $item = fn (string $slug, string $type = LearningItem::EXERCISE, bool $published = true) => $module
            ->learningItems()->create([
                'type' => $type, 'slug' => $slug, 'title' => $slug, 'difficulty' => 'Pemula',
                'duration' => '25 menit', 'body' => '## Isi', 'is_published' => $published,
            ]);
        [$graded, $sent, $todo, $draft] = [$item('a'), $item('b'), $item('c'), $item('d', published: false)];
        $item('materi', LearningItem::LESSON);

        $student = $this->userWith(UserRole::Student);
        $other = $this->userWith(UserRole::Student);
        $classroom = Classroom::create(['competition_id' => $competition->id, 'name' => 'A', 'period' => '2027']);
        $classroom->modules()->attach($module);
        $classroom->students()->attach([$student->id, $other->id]);
        Classroom::create(['competition_id' => $competition->id, 'name' => 'B', 'period' => '2027']);

        $submit = fn (User $user, LearningItem $lab, ?int $score) => Submission::create([
            'classroom_id' => $classroom->id, 'learning_item_id' => $lab->id, 'user_id' => $user->id,
            'answer' => 'x', 'submitted_at' => now(), 'score' => $score, 'graded_at' => $score === null ? null : now(),
        ]);
        $submit($student, $graded, 90);
        $submit($student, $sent, null);
        $submit($student, $draft, 10);
        $submit($other, $todo, 50);

        $this->actingAs($student)->get('/dashboard')->assertInertia(fn (Assert $page) => $page
            ->has('classrooms', 1)
            ->where('classrooms.0.exercises', 3)
            ->where('classrooms.0.submitted', 2)
            ->where('classrooms.0.graded', 1)
            ->where('classrooms.0.average', 90)
            ->where('classrooms.0.next', [['id' => $todo->id, 'title' => 'c', 'month' => null]])
            ->where('classrooms.0.recent', [['item_id' => $graded->id, 'title' => 'a', 'score' => 90]]));

        $this->actingAs($this->userWith(UserRole::Admin))->get('/dashboard')
            ->assertInertia(fn (Assert $page) => $page->where('classrooms', []));
    }

    public function test_instruktur_hanya_melihat_ringkasan_kelasnya(): void
    {
        $this->withoutVite();
        $competition = Competition::create(['slug' => 'itnsa', 'name' => 'ITNSA', 'is_active' => true]);
        $lab = Module::create([
            'competition_id' => $competition->id, 'slug' => 'linux', 'title' => 'Linux',
            'short_title' => 'Linux', 'difficulty' => 'Pemula',
        ])->learningItems()->create([
            'type' => LearningItem::EXERCISE, 'slug' => 'a', 'title' => 'a', 'difficulty' => 'Pemula',
            'duration' => '25 menit', 'body' => '## Isi',
        ]);

        $instructor = $this->userWith(UserRole::Instructor);
        [$mine, $other] = array_map(fn (string $name) => Classroom::create(
            ['competition_id' => $competition->id, 'name' => $name, 'period' => '2027']), ['A', 'B']);
        $mine->instructors()->attach($instructor);

        foreach ([[$mine, null, 'active'], [$mine, 80, 'inactive'], [$other, null, 'active']] as [$classroom, $score, $status]) {
            $student = $this->userWith(UserRole::Student);
            $classroom->students()->attach($student, ['status' => $status]);
            $classroom->submissions()->create([
                'learning_item_id' => $lab->id, 'user_id' => $student->id, 'answer' => 'x',
                'submitted_at' => now(), 'score' => $score, 'graded_at' => $score === null ? null : now(),
            ]);
        }

        $this->actingAs($instructor)->get('/dashboard')->assertInertia(fn (Assert $page) => $page
            ->has('teaching', 1)
            ->where('teaching.0.name', 'A')
            ->where('teaching.0.students_count', 1)
            ->where('teaching.0.ungraded_count', 1)
            ->has('pending', 1)
            ->where('pending.0.item.title', 'a')
            ->where('classrooms', []));

        $this->actingAs($this->userWith(UserRole::Admin))->get('/dashboard')
            ->assertInertia(fn (Assert $page) => $page->where('teaching', []));
    }
}
