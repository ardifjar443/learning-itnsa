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

class InstructorContentTest extends TestCase
{
    use RefreshDatabase;

    public function test_instruktur_hanya_mengelola_materi_modul_kelasnya(): void
    {
        $this->withoutVite();
        $competition = Competition::create(['slug' => 'itnsa', 'name' => 'ITNSA', 'is_active' => true]);
        [$mine, $other, $old] = array_map(fn (string $slug) => Module::create([
            'competition_id' => $competition->id, 'slug' => $slug, 'title' => $slug,
            'short_title' => $slug, 'difficulty' => 'Pemula',
        ]), ['mine', 'other', 'old']);
        $item = fn (Module $module) => $module->learningItems()->create([
            'type' => LearningItem::LESSON, 'slug' => 'a', 'title' => 'a', 'difficulty' => 'Pemula',
            'duration' => '25 menit', 'body' => '## Isi',
        ]);
        [$own, $foreign] = [$item($mine), $item($other)];

        $instructor = User::factory()->create();
        $instructor->roleAssignments()->create(['role' => UserRole::Instructor]);
        foreach ([[$mine, true], [$old, false]] as [$module, $active]) {
            $classroom = Classroom::create([
                'competition_id' => $competition->id, 'name' => $module->slug, 'period' => '2027', 'is_active' => $active,
            ]);
            $classroom->modules()->attach($module);
            $classroom->instructors()->attach($instructor);
        }

        $new = ['type' => LearningItem::LESSON, 'title' => 'Baru', 'difficulty' => 'Pemula', 'duration' => '10 menit'];
        $edit = ['title' => 'Diubah', 'body' => '## Baru', 'is_published' => true];
        $this->actingAs($instructor);

        $this->get('/admin/modules')->assertInertia(fn (Assert $page) => $page
            ->has('modules', 1)->where('modules.0.id', $mine->id)->has('competitions', 0));
        $this->get("/admin/modules/{$mine->id}")->assertOk();
        $this->get("/admin/items/{$own->id}/edit")->assertOk();
        $this->post("/admin/modules/{$mine->id}/items", $new)->assertRedirect();
        $this->put("/admin/items/{$own->id}", $edit)->assertSessionHasNoErrors();
        $this->assertSame('Diubah', $own->fresh()->title);

        // Modul kelas lain dan modul kelas nonaktif tertutup.
        foreach ([$other, $old] as $module) {
            $this->get("/admin/modules/{$module->id}")->assertForbidden();
            $this->post("/admin/modules/{$module->id}/items", $new)->assertForbidden();
        }
        $this->get("/admin/items/{$foreign->id}/edit")->assertForbidden();
        $this->put("/admin/items/{$foreign->id}", $edit)->assertForbidden();
        $this->assertSame('a', $foreign->fresh()->title);

        // Modul tetap urusan admin.
        $this->post('/admin/modules', ['competition_id' => $competition->id, 'title' => 'X', 'difficulty' => 'Pemula'])
            ->assertForbidden();
        $this->put("/admin/modules/{$mine->id}", ['title' => 'X', 'difficulty' => 'Pemula'])->assertForbidden();

        $student = User::factory()->create();
        $student->roleAssignments()->create(['role' => UserRole::Student]);
        $this->actingAs($student)->get('/admin/modules')->assertForbidden();
    }
}
