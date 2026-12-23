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

class SubmissionTest extends TestCase
{
    use RefreshDatabase;

    private Classroom $classroom;

    private LearningItem $lab;

    private LearningItem $lesson;

    private User $student;

    protected function setUp(): void
    {
        parent::setUp();
        Storage::fake('local');
        $competition = Competition::create(['slug' => 'itnsa', 'name' => 'ITNSA', 'is_active' => true]);
        $this->classroom = Classroom::create(['competition_id' => $competition->id, 'name' => 'A', 'period' => '2027']);
        $module = Module::create([
            'competition_id' => $competition->id, 'slug' => 'linux', 'title' => 'Linux',
            'short_title' => 'Linux', 'difficulty' => 'Pemula',
        ]);
        $this->classroom->modules()->attach($module);

        [$this->lab, $this->lesson] = array_map(fn (string $type) => $module->learningItems()->create([
            'type' => $type, 'slug' => $type, 'title' => $type,
            'difficulty' => 'Pemula', 'duration' => '25 menit', 'body' => '## Isi',
        ]), [LearningItem::EXERCISE, LearningItem::LESSON]);

        $this->student = $this->member();
    }

    private function userWith(UserRole $role): User
    {
        $user = User::factory()->create();
        $user->roleAssignments()->create(['role' => $role]);

        return $user;
    }

    private function member(): User
    {
        $user = $this->userWith(UserRole::Student);
        $this->classroom->students()->attach($user);

        return $user;
    }

    private function url(?LearningItem $item = null): string
    {
        return "/classrooms/{$this->classroom->id}/materials/".($item ?? $this->lab)->id.'/submission';
    }

    private function file(string $name = 'topologi.pkt', int $kb = 5): UploadedFile
    {
        return UploadedFile::fake()->create($name, $kb);
    }

    public function test_kirim_ulang_mengganti_jawaban_dan_berkas(): void
    {
        $this->withoutVite();
        $this->actingAs($this->student);

        $this->post($this->url(), ['answer' => 'satu', 'file' => $this->file()])->assertSessionHasNoErrors();
        $first = Submission::sole();
        Storage::disk('local')->assertExists($first->file_path);

        // Tanpa berkas baru, lampiran lama tetap ada.
        $this->post($this->url(), ['answer' => 'dua'])->assertSessionHasNoErrors();
        $this->assertSame([$first->file_path, 'dua'], [Submission::sole()->file_path, Submission::sole()->answer]);

        $this->post($this->url(), ['answer' => 'tiga', 'file' => $this->file('baru.zip')])->assertSessionHasNoErrors();
        Storage::disk('local')->assertMissing($first->file_path);
        $this->assertSame('baru.zip', Submission::sole()->file_name);
        $this->assertCount(1, Storage::disk('local')->allFiles('submissions'));

        $this->post($this->url(), ['answer' => 'empat', 'remove_file' => true])->assertSessionHasNoErrors();
        $this->assertNull(Submission::sole()->file_path);
        $this->assertCount(0, Storage::disk('local')->allFiles('submissions'));

        $this->get("/classrooms/{$this->classroom->id}/materials/{$this->lab->id}")->assertInertia(
            fn (Assert $page) => $page->where('submission.answer', 'empat')->missing('submission.file_path'));
    }

    public function test_input_tidak_valid_ditolak_tanpa_meninggalkan_berkas(): void
    {
        $this->actingAs($this->student);

        $this->post($this->url(), ['answer' => ''])->assertSessionHasErrors('answer');
        $this->post($this->url(), ['file' => $this->file('jahat.php')])->assertSessionHasErrors('file');
        $this->post($this->url(), ['file' => $this->file('besar.zip', Submission::MAX_FILE_KB + 1)])
            ->assertSessionHasErrors('file');

        $this->assertDatabaseCount('submissions', 0);
        $this->assertCount(0, Storage::disk('local')->allFiles('submissions'));
    }

    public function test_jawaban_yang_sudah_dinilai_terkunci(): void
    {
        $this->actingAs($this->student);
        $this->post($this->url(), ['answer' => 'satu']);
        Submission::sole()->update(['score' => 80, 'graded_at' => now()]);

        $this->post($this->url(), ['answer' => 'dua', 'file' => $this->file()])->assertForbidden();

        $this->assertSame('satu', Submission::sole()->answer);
        $this->assertCount(0, Storage::disk('local')->allFiles('submissions'));
    }

    public function test_hanya_siswa_aktif_dan_hanya_untuk_latihan_kelas(): void
    {
        $this->post($this->url(), ['answer' => 'x'])->assertRedirect('/login');

        $this->actingAs($this->userWith(UserRole::Student))->post($this->url(), ['answer' => 'x'])->assertForbidden();
        $this->actingAs($this->userWith(UserRole::Admin))->post($this->url(), ['answer' => 'x'])->assertForbidden();

        $this->actingAs($this->student)->post($this->url($this->lesson), ['answer' => 'x'])->assertNotFound();
        $this->lab->update(['is_published' => false]);
        $this->post($this->url(), ['answer' => 'x'])->assertNotFound();

        $this->assertDatabaseCount('submissions', 0);
    }

    public function test_berkas_hanya_bisa_diunduh_pemilik_instruktur_kelas_dan_admin(): void
    {
        $this->actingAs($this->student)->post($this->url(), ['file' => $this->file()]);
        $url = '/submissions/'.Submission::sole()->id.'/file';

        $this->get($url)->assertOk()->assertDownload('topologi.pkt');
        $this->actingAs($this->member())->get($url)->assertForbidden();

        $instructor = $this->userWith(UserRole::Instructor);
        $this->actingAs($instructor)->get($url)->assertForbidden();
        $this->classroom->instructors()->attach($instructor);
        $this->actingAs($instructor->fresh())->get($url)->assertOk();
        $this->actingAs($this->userWith(UserRole::Admin))->get($url)->assertOk();

        $this->classroom->students()->updateExistingPivot($this->student->id, ['status' => 'inactive']);
        $this->actingAs($this->student)->get($url)->assertForbidden();
    }
}
