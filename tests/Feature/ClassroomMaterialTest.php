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

class ClassroomMaterialTest extends TestCase
{
    use RefreshDatabase;

    private Classroom $classroom;

    private LearningItem $item;

    private LearningItem $draft;

    private LearningItem $outside;

    private User $student;

    protected function setUp(): void
    {
        parent::setUp();
        $competition = Competition::create(['slug' => 'itnsa', 'name' => 'ITNSA', 'is_active' => true]);
        $this->classroom = Classroom::create(['competition_id' => $competition->id, 'name' => 'A', 'period' => '2027']);

        [$linux, $network] = array_map(fn (string $slug) => Module::create([
            'competition_id' => $competition->id, 'slug' => $slug, 'title' => $slug,
            'short_title' => $slug, 'difficulty' => 'Pemula',
        ]), ['linux', 'network']);
        $this->classroom->modules()->attach($linux);

        $this->item = $this->itemIn($linux, 'terbit');
        $this->draft = $this->itemIn($linux, 'draf', false);
        $this->outside = $this->itemIn($network, 'modul-lain');

        $this->student = $this->userWith(UserRole::Student);
        $this->classroom->students()->attach($this->student);
    }

    private function itemIn(Module $module, string $slug, bool $published = true): LearningItem
    {
        return $module->learningItems()->create([
            'type' => LearningItem::LESSON, 'slug' => $slug, 'title' => $slug, 'month' => '2027-06',
            'difficulty' => 'Pemula', 'duration' => '25 menit', 'body' => '## Isi', 'is_published' => $published,
        ]);
    }

    private function userWith(UserRole $role): User
    {
        $user = User::factory()->create();
        $user->roleAssignments()->create(['role' => $role]);

        return $user;
    }

    private function listUrl(?Classroom $classroom = null): string
    {
        return '/classrooms/'.($classroom ?? $this->classroom)->id.'/materials';
    }

    private function itemUrl(LearningItem $item): string
    {
        return $this->listUrl()."/{$item->id}";
    }

    public function test_siswa_hanya_melihat_materi_terbit_dari_modul_kelas(): void
    {
        $this->withoutVite();
        $this->actingAs($this->student);

        $this->get($this->listUrl())->assertInertia(fn (Assert $page) => $page
            ->component('Classroom/Materials')
            ->has('modules', 1)
            ->has('modules.0.learning_items', 1)
            ->where('modules.0.learning_items.0.level', 'Provinsi')
            ->missing('modules.0.learning_items.0.body'));
        $this->get($this->itemUrl($this->item))->assertInertia(fn (Assert $page) => $page
            ->component('Classroom/Material')->where('item.body', '## Isi'));

        $this->get($this->itemUrl($this->draft))->assertNotFound();
        $this->get($this->itemUrl($this->outside))->assertNotFound();
    }

    public function test_siswa_tidak_bisa_membuka_kelas_lain(): void
    {
        $other = Classroom::create([
            'competition_id' => $this->classroom->competition_id, 'name' => 'B', 'period' => '2027',
        ]);
        $other->modules()->attach($this->item->module_id);

        $this->actingAs($this->student);
        $this->get($this->listUrl($other))->assertForbidden();
        $this->get($this->listUrl($other)."/{$this->item->id}")->assertForbidden();
    }

    public function test_akses_siswa_dicabut_bila_keanggotaan_kelas_atau_kompetisi_nonaktif(): void
    {
        $this->actingAs($this->student);
        $pivot = fn (string $status) => $this->classroom->students()
            ->updateExistingPivot($this->student->id, ['status' => $status]);

        $pivot('inactive');
        $this->get($this->itemUrl($this->item))->assertForbidden();
        $pivot('active');

        $this->classroom->update(['is_active' => false]);
        $this->get($this->itemUrl($this->item))->assertForbidden();
        $this->classroom->update(['is_active' => true]);

        $this->classroom->competition->update(['is_active' => false]);
        $this->get($this->itemUrl($this->item))->assertForbidden();
    }

    public function test_instruktur_kelas_boleh_dan_instruktur_lain_ditolak(): void
    {
        $this->withoutVite();
        $this->get($this->listUrl())->assertRedirect('/login');

        $instructor = $this->userWith(UserRole::Instructor);
        $this->actingAs($instructor)->get($this->itemUrl($this->item))->assertForbidden();

        $this->classroom->instructors()->attach($instructor);
        $this->actingAs($instructor->fresh())->get($this->itemUrl($this->item))->assertOk();
    }
}
