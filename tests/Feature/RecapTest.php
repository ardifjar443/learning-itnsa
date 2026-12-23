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

class RecapTest extends TestCase
{
    use RefreshDatabase;

    private function userWith(UserRole $role, string $name = 'X'): User
    {
        $user = User::factory()->create(['name' => $name]);
        $user->roleAssignments()->create(['role' => $role]);

        return $user;
    }

    public function test_rekap_per_siswa_dan_pembatasan_akses(): void
    {
        $this->withoutVite();
        $competition = Competition::create(['slug' => 'itnsa', 'name' => 'ITNSA', 'is_active' => true]);
        $module = Module::create([
            'competition_id' => $competition->id, 'slug' => 'linux', 'title' => 'Linux',
            'short_title' => 'Linux', 'difficulty' => 'Pemula',
        ]);
        [$a, $b, $c, $draft] = array_map(fn (string $slug) => $module->learningItems()->create([
            'type' => LearningItem::EXERCISE, 'slug' => $slug, 'title' => $slug, 'difficulty' => 'Pemula',
            'duration' => '25 menit', 'body' => '## Isi', 'is_published' => $slug !== 'd',
        ]), ['a', 'b', 'c', 'd']);

        [$classroom, $other] = array_map(fn (string $name) => Classroom::create(
            ['competition_id' => $competition->id, 'name' => $name, 'period' => '2027']), ['A', 'B']);
        $classroom->modules()->attach($module);
        $other->modules()->attach($module);

        $ani = $this->userWith(UserRole::Student, 'Ani');
        $budi = $this->userWith(UserRole::Student, 'Budi');
        $classroom->students()->attach([$ani->id, $budi->id]);
        $classroom->students()->attach($this->userWith(UserRole::Student, 'Keluar'), ['status' => 'inactive']);

        $lesson = $module->learningItems()->create([
            'type' => LearningItem::LESSON, 'slug' => 'm', 'title' => 'm', 'difficulty' => 'Pemula',
            'duration' => '25 menit', 'body' => '## Isi',
        ]);
        $this->travelTo(now()->startOfSecond());
        $ani->completedLessons()->attach($lesson);

        $submit = fn (Classroom $room, LearningItem $item, ?int $score) => $room->submissions()->create([
            'learning_item_id' => $item->id, 'user_id' => $ani->id, 'answer' => 'x',
            'submitted_at' => now(), 'score' => $score, 'graded_at' => $score === null ? null : now(),
        ]);
        $submit($classroom, $a, 70);
        $submit($classroom, $b, 85);
        $submit($classroom, $c, null);
        $submit($classroom, $draft, 0);
        $submit($other, $a, 10);

        $instructor = $this->userWith(UserRole::Instructor);
        $classroom->instructors()->attach($instructor);
        $url = "/classrooms/{$classroom->id}/grades";

        $this->get($url)->assertRedirect('/login');
        $this->actingAs($ani)->get($url)->assertForbidden();
        $this->actingAs($this->userWith(UserRole::Instructor))->get($url)->assertForbidden();

        $this->actingAs($instructor)->get($url)->assertInertia(fn (Assert $page) => $page
            ->component('Classroom/Recap')
            ->where('exercises', 3)
            ->has('students.data', 2)
            ->where('lessons', 1)
            ->where('students.data.0', [
                'id' => $ani->id, 'name' => 'Ani', 'read_count' => 1, 'submitted_count' => 3, 'graded_count' => 2,
                'last_activity' => now()->toIso8601String(), 'average_score' => 77.5,
            ])
            ->where('students.data.1.last_activity', null)
            ->where('students.data.1.average_score', null));

        $this->get("/classrooms/{$classroom->id}/submissions?student={$budi->id}")
            ->assertInertia(fn (Assert $page) => $page->has('submissions.data', 0));
        $this->get("/classrooms/{$classroom->id}/submissions?student={$ani->id}")
            ->assertInertia(fn (Assert $page) => $page->has('submissions.data', 4));

        $activity = fn (User $student) => "/classrooms/{$classroom->id}/students/{$student->id}/activity";
        $this->get($activity($ani))->assertInertia(fn (Assert $page) => $page
            ->component('Classroom/Activity')
            ->where('modules', [['title' => 'Linux', 'lessons' => 1, 'read' => 1]])
            // Satu materi selesai dan tiga kiriman; draf dan kelas lain tidak ikut.
            ->has('events', 4));
        $this->get($activity($this->userWith(UserRole::Student)))->assertNotFound();
        $this->actingAs($ani)->get($activity($ani))->assertForbidden();
    }
}
