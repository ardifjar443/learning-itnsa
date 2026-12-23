<?php

namespace Tests\Feature;

use App\Enums\UserRole;
use App\Models\Competition;
use App\Models\LearningItem;
use App\Models\Module;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class AdminContentTest extends TestCase
{
    use RefreshDatabase;

    private Module $module;

    private LearningItem $item;

    protected function setUp(): void
    {
        parent::setUp();
        $competition = Competition::create(['slug' => 'itnsa', 'name' => 'ITNSA']);
        $this->module = Module::create([
            'competition_id' => $competition->id, 'slug' => 'linux', 'title' => 'Linux',
            'short_title' => 'Linux', 'difficulty' => 'Pemula',
        ]);
        $this->item = $this->module->learningItems()->create([
            'type' => LearningItem::LESSON, 'slug' => 'dns', 'title' => 'DNS',
            'difficulty' => 'Pemula', 'duration' => '25 menit', 'body' => '## Isi',
        ]);
    }

    private function userWith(UserRole $role): User
    {
        $user = User::factory()->create();
        $user->roleAssignments()->create(['role' => $role]);

        return $user;
    }

    private function payload(array $override = []): array
    {
        return ['title' => 'Baru', 'summary' => '', 'body' => '## Baru', 'is_published' => false, ...$override];
    }

    public function test_selain_admin_ditolak(): void
    {
        $this->get('/admin/modules')->assertRedirect('/login');

        foreach ([UserRole::Instructor, UserRole::Student] as $role) {
            $this->actingAs($this->userWith($role));
            $this->get('/admin/modules')->assertForbidden();
            $this->get("/admin/modules/{$this->module->id}")->assertForbidden();
            $this->get("/admin/items/{$this->item->id}/edit")->assertForbidden();
            $this->put("/admin/items/{$this->item->id}", $this->payload())->assertForbidden();
        }

        $this->assertSame('DNS', $this->item->fresh()->title);
    }

    public function test_daftar_tidak_memuat_isi_dan_halaman_ubah_memuatnya(): void
    {
        $this->withoutVite();
        $this->actingAs($this->userWith(UserRole::Admin));

        $this->get('/admin/modules')->assertInertia(fn (Assert $page) => $page
            ->component('Admin/Modules')->where('modules.0.learning_items_count', 1));
        $this->get("/admin/modules/{$this->module->id}")->assertInertia(fn (Assert $page) => $page
            ->component('Admin/ModuleItems')->has('items.data', 1)->missing('items.data.0.body'));
        $this->get("/admin/items/{$this->item->id}/edit")->assertInertia(fn (Assert $page) => $page
            ->component('Admin/EditItem')->where('item.body', '## Isi'));
    }

    public function test_admin_mengubah_materi_tanpa_mengganti_slug(): void
    {
        $this->actingAs($this->userWith(UserRole::Admin))
            ->put("/admin/items/{$this->item->id}", $this->payload(['slug' => 'ganti']))
            ->assertSessionHasNoErrors();

        $item = $this->item->fresh();
        $this->assertSame(['Baru', '## Baru', 'dns', false], [$item->title, $item->body, $item->slug, $item->is_published]);
    }

    public function test_input_tidak_valid_ditolak(): void
    {
        $this->actingAs($this->userWith(UserRole::Admin))
            ->put("/admin/items/{$this->item->id}", $this->payload(['title' => '', 'body' => '']))
            ->assertSessionHasErrors(['title', 'body']);

        $this->assertSame('## Isi', $this->item->fresh()->body);
    }
}
