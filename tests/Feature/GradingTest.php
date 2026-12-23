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

class GradingTest extends TestCase
{
    use RefreshDatabase;

    private Classroom $classroom;

    private Submission $submission;

    private User $student;

    private User $instructor;

    protected function setUp(): void
    {
        parent::setUp();
        $competition = Competition::create(['slug' => 'itnsa', 'name' => 'ITNSA', 'is_active' => true]);
        $this->classroom = Classroom::create(['competition_id' => $competition->id, 'name' => 'A', 'period' => '2027']);
        $module = Module::create([
            'competition_id' => $competition->id, 'slug' => 'linux', 'title' => 'Linux',
            'short_title' => 'Linux', 'difficulty' => 'Pemula',
        ]);
        $lab = $module->learningItems()->create([
            'type' => LearningItem::EXERCISE, 'slug' => 'lab', 'title' => 'Lab',
            'difficulty' => 'Pemula', 'duration' => '25 menit', 'body' => '## Isi',
        ]);

        $this->student = $this->userWith(UserRole::Student);
        $this->instructor = $this->userWith(UserRole::Instructor);
        $this->classroom->instructors()->attach($this->instructor);
        $this->submission = Submission::create([
            'classroom_id' => $this->classroom->id, 'learning_item_id' => $lab->id,
            'user_id' => $this->student->id, 'answer' => 'jawab', 'submitted_at' => now(),
        ]);
    }

    private function userWith(UserRole $role): User
    {
        $user = User::factory()->create();
        $user->roleAssignments()->create(['role' => $role]);

        return $user;
    }

    private function url(?Classroom $classroom = null): string
    {
        return '/classrooms/'.($classroom ?? $this->classroom)->id.'/submissions';
    }

    private function grade(array $override = []): array
    {
        return ['score' => 85, 'feedback' => 'Bagus', 'submitted_at' => $this->submission->submitted_at->toJSON(), ...$override];
    }

    public function test_instruktur_kelas_menilai_lalu_membuka_lagi(): void
    {
        $this->withoutVite();
        $this->actingAs($this->instructor);
        $item = $this->url()."/{$this->submission->id}";

        $this->get($this->url())->assertInertia(fn (Assert $page) => $page
            ->component('Classroom/Submissions')->has('submissions.data', 1)->missing('submissions.data.0.answer'));
        $this->get($item)->assertInertia(fn (Assert $page) => $page
            ->component('Classroom/Grade')->where('submission.answer', 'jawab')->missing('submission.file_path'));

        $this->patch($item, $this->grade())->assertSessionHasNoErrors();
        $graded = $this->submission->fresh();
        $this->assertSame([85, 'Bagus', $this->instructor->id], [$graded->score, $graded->feedback, $graded->graded_by]);
        $this->assertNotNull($graded->graded_at);

        $this->delete("{$item}/grade")->assertRedirect();
        $this->assertNull($this->submission->fresh()->graded_at);
        $this->assertSame(85, $this->submission->fresh()->score);
    }

    public function test_nilai_tidak_valid_dan_versi_lama_ditolak(): void
    {
        $this->actingAs($this->instructor);
        $item = $this->url()."/{$this->submission->id}";

        foreach ([101, -1, 'A', 7.5, null] as $score) {
            $this->patch($item, $this->grade(['score' => $score]))->assertSessionHasErrors('score');
        }

        $old = $this->grade();
        $this->submission->update(['submitted_at' => now()->addMinute()]);
        $this->patch($item, $old)->assertSessionHasErrors('score');

        $this->assertNull($this->submission->fresh()->graded_at);
    }

    public function test_siswa_instruktur_lain_dan_tamu_ditolak(): void
    {
        $item = $this->url()."/{$this->submission->id}";
        $this->get($this->url())->assertRedirect('/login');

        foreach ([$this->student, $this->userWith(UserRole::Instructor)] as $user) {
            $this->actingAs($user);
            $this->get($this->url())->assertForbidden();
            $this->get($item)->assertForbidden();
            $this->patch($item, $this->grade())->assertForbidden();
            $this->delete("{$item}/grade")->assertForbidden();
        }

        $this->assertNull($this->submission->fresh()->score);
    }

    public function test_kiriman_kelas_lain_tidak_bisa_dibuka_lewat_kelas_sendiri(): void
    {
        $other = Classroom::create([
            'competition_id' => $this->classroom->competition_id, 'name' => 'B', 'period' => '2027',
        ]);
        $outsider = $this->userWith(UserRole::Instructor);
        $other->instructors()->attach($outsider);
        $item = $this->url($other)."/{$this->submission->id}";

        $this->actingAs($outsider);
        $this->get($item)->assertNotFound();
        $this->patch($item, $this->grade())->assertNotFound();
        $this->delete("{$item}/grade")->assertNotFound();
    }
}
