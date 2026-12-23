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

class LessonProgressTest extends TestCase
{
    use RefreshDatabase;

    public function test_siswa_menandai_materi_selesai_dan_progresnya_tampil(): void
    {
        $this->withoutVite();
        $competition = Competition::create(['slug' => 'itnsa', 'name' => 'ITNSA', 'is_active' => true]);
        $module = Module::create([
            'competition_id' => $competition->id, 'slug' => 'linux', 'title' => 'Linux',
            'short_title' => 'Linux', 'difficulty' => 'Pemula',
        ]);
        $item = fn (string $slug, string $type = LearningItem::LESSON, bool $published = true) => $module
            ->learningItems()->create([
                'type' => $type, 'slug' => $slug, 'title' => $slug, 'difficulty' => 'Pemula',
                'duration' => '25 menit', 'body' => '## Isi', 'is_published' => $published,
            ]);
        [$first, $second, $lab, $draft] = [
            $item('a'), $item('b'), $item('c', LearningItem::EXERCISE), $item('d', published: false),
        ];
        $classroom = Classroom::create(['competition_id' => $competition->id, 'name' => 'A', 'period' => '2027']);
        $classroom->modules()->attach($module);

        $user = function (UserRole $role) {
            $user = User::factory()->create();
            $user->roleAssignments()->create(['role' => $role]);

            return $user;
        };
        $student = $user(UserRole::Student);
        $classroom->students()->attach($student);
        $url = fn (LearningItem $lesson) => "/classrooms/{$classroom->id}/materials/{$lesson->id}/done";

        $this->post($url($first))->assertRedirect('/login');
        $this->actingAs($user(UserRole::Student))->post($url($first))->assertForbidden();
        $this->actingAs($user(UserRole::Admin))->post($url($first))->assertForbidden();

        $this->actingAs($student);
        $this->post($url($lab))->assertNotFound();
        $this->post($url($draft))->assertNotFound();
        $this->post($url($first))->assertRedirect();
        $this->post($url($first))->assertRedirect();
        $this->assertDatabaseCount('lesson_progress', 1);

        foreach (['materials', "materials/{$first->id}", 'roadmap'] as $page) {
            $this->get("/classrooms/{$classroom->id}/{$page}")
                ->assertInertia(fn (Assert $assert) => $assert->where('done', [$first->id]));
        }
        $this->get('/dashboard')->assertInertia(fn (Assert $page) => $page
            ->where('classrooms.0.lessons', 2)
            ->where('classrooms.0.read', 1)
            ->where('classrooms.0.next_lessons', [['id' => $second->id, 'title' => 'b', 'month' => null]]));

        $this->delete($url($first))->assertRedirect();
        $this->assertDatabaseCount('lesson_progress', 0);
    }
}
