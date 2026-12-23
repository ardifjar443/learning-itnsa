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
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class DeleteHistoryImageQuizTest extends TestCase
{
    use RefreshDatabase;

    private const QUIZ = "? Port DNS?\n- 80\n* 53\n\n? Lihat IP?\n= ip a\n= ip addr";

    private Competition $competition;

    private Classroom $classroom;

    private Module $module;

    private LearningItem $item;

    private User $admin;

    private User $student;

    protected function setUp(): void
    {
        parent::setUp();
        $this->withoutVite();
        $this->competition = Competition::create(['slug' => 'itnsa', 'name' => 'ITNSA', 'is_active' => true]);
        $this->module = Module::create([
            'competition_id' => $this->competition->id, 'slug' => 'm', 'title' => 'M',
            'short_title' => 'M', 'difficulty' => 'Pemula',
        ]);
        $this->item = $this->module->learningItems()->create([
            'type' => LearningItem::EXERCISE, 'slug' => 'l', 'title' => 'L', 'difficulty' => 'Pemula',
            'duration' => '25 menit', 'body' => '## Isi',
        ]);
        $this->classroom = Classroom::create(['competition_id' => $this->competition->id, 'name' => 'K', 'period' => '2027']);
        $this->classroom->modules()->attach($this->module);
        $this->admin = $this->userWith(UserRole::Admin);
        $this->student = $this->userWith(UserRole::Student);
        $this->classroom->students()->attach($this->student);
    }

    private function userWith(UserRole $role): User
    {
        $user = User::factory()->create();
        $user->roleAssignments()->create(['role' => $role]);

        return $user;
    }

    private function answerUrl(): string
    {
        return "/classrooms/{$this->classroom->id}/materials/{$this->item->id}/submission";
    }

    public function test_hapus_hanya_admin_dan_ditolak_bila_sudah_ada_kiriman(): void
    {
        $this->actingAs($this->userWith(UserRole::Instructor))
            ->delete("/admin/users/{$this->student->id}")->assertForbidden();

        $this->actingAs($this->admin);
        $this->delete("/admin/users/{$this->admin->id}")->assertSessionHasErrors('delete');
        $this->delete("/admin/modules/{$this->module->id}")->assertSessionHasErrors('delete');

        $submission = $this->classroom->submissions()->create([
            'learning_item_id' => $this->item->id, 'user_id' => $this->student->id, 'answer' => 'x', 'submitted_at' => now(),
        ]);
        foreach (["users/{$this->student->id}", "classrooms/{$this->classroom->id}", "items/{$this->item->id}"] as $path) {
            $this->delete("/admin/{$path}")->assertSessionHasErrors('delete');
        }

        $submission->delete();
        foreach (["users/{$this->student->id}", "items/{$this->item->id}", "classrooms/{$this->classroom->id}",
            "modules/{$this->module->id}"] as $path) {
            $this->delete("/admin/{$path}")->assertSessionHasNoErrors();
        }

        $this->assertNull($this->student->fresh());
        $this->assertNull($this->module->fresh());
        $this->assertNull($this->classroom->fresh());
    }

    public function test_perubahan_nilai_tercatat(): void
    {
        $submission = $this->classroom->submissions()->create([
            'learning_item_id' => $this->item->id, 'user_id' => $this->student->id, 'answer' => 'x', 'submitted_at' => now(),
        ]);
        $url = "/classrooms/{$this->classroom->id}/submissions/{$submission->id}";
        $sent = $submission->fresh()->submitted_at->toIso8601String();

        $this->actingAs($this->admin);
        $this->patch($url, ['score' => 60, 'submitted_at' => $sent]);
        $this->patch($url, ['score' => 80, 'submitted_at' => $sent]);
        $this->delete("{$url}/grade");
        $this->delete("{$url}/grade");

        $this->get($url)->assertInertia(fn (Assert $page) => $page
            ->has('history', 3)
            ->where('history.0.action', 'reopened')
            ->where('history.1.score', 80)
            ->where('history.2.score', 60)
            ->where('history.2.actor', $this->admin->name));
    }

    public function test_gambar_materi(): void
    {
        Storage::fake('local');
        $upload = "/admin/items/{$this->item->id}/images";

        $this->actingAs($this->student)->post($upload)->assertForbidden();
        $this->actingAs($this->admin);
        $this->postJson($upload, ['image' => UploadedFile::fake()->create('a.svg', 1, 'image/svg+xml')])
            ->assertJsonValidationErrors('image');

        $url = $this->postJson($upload, ['image' => UploadedFile::fake()->image('a.png')])->assertOk()->json('url');
        $this->actingAs($this->student)->get($url)->assertOk();
        $this->get('/media/tidakada.png')->assertNotFound();

        auth()->logout();
        $this->get($url)->assertRedirect('/login');
    }

    public function test_kuis_diperiksa_otomatis_tanpa_membocorkan_kunci(): void
    {
        $payload = ['title' => 'L', 'body' => '## Isi', 'is_published' => true];

        $this->actingAs($this->admin);
        $this->put("/admin/items/{$this->item->id}", [...$payload, 'quiz' => "? Tanpa kunci\n- a\n- b"])
            ->assertSessionHasErrors('quiz');
        $this->put("/admin/items/{$this->item->id}", [...$payload, 'quiz' => self::QUIZ])->assertSessionHasNoErrors();

        $this->actingAs($this->student);
        $this->post($this->answerUrl(), ['answers' => ['1', 'salah']])->assertSessionHasNoErrors();
        $this->assertSame(50, Submission::sole()->score);

        $this->post($this->answerUrl(), ['answers' => ['1', '  IP   Addr ']])->assertSessionHasNoErrors();
        $submission = Submission::sole();
        $this->assertSame(100, $submission->score);
        $this->assertNotNull($submission->graded_at);
        $this->assertSame([50, 100], $submission->histories()->orderBy('id')->pluck('score')->all());

        $this->get("/classrooms/{$this->classroom->id}/materials/{$this->item->id}")
            ->assertInertia(fn (Assert $page) => $page
                ->has('quiz', 2)
                ->where('quiz.0.options', ['80', '53'])
                ->missing('quiz.0.correct')
                ->missing('quiz.1.accepted')
                ->missing('item.quiz')
                ->missing('submission.answer'));

        // Nilai dari instruktur tidak bisa ditimpa dengan mengulang kuis.
        $submission->update(['score' => 40, 'graded_by' => $this->admin->id]);
        $this->post($this->answerUrl(), ['answers' => ['1', 'IP Addr']])->assertForbidden();
        $this->assertSame(40, $submission->fresh()->score);
        $this->get("/classrooms/{$this->classroom->id}/materials/{$this->item->id}")
            ->assertInertia(fn (Assert $page) => $page
                ->where('quizLocked', true)
                ->missing('submission.graded_by'));
    }
}
