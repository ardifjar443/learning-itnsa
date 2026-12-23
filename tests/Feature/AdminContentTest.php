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

    public function test_tanpa_hak_atas_modul_ditolak(): void
    {
        $this->withoutVite();
        $this->get('/admin/modules')->assertRedirect('/login');

        foreach ([UserRole::Instructor, UserRole::Student] as $role) {
            $this->actingAs($this->userWith($role));
            // Instruktur tanpa kelas boleh membuka daftar, tetapi kosong.
            $role === UserRole::Instructor
                ? $this->get('/admin/modules')->assertOk()->assertInertia(fn ($page) => $page->has('modules', 0))
                : $this->get('/admin/modules')->assertForbidden();
            $this->get("/admin/modules/{$this->module->id}")->assertForbidden();
            $this->get("/admin/items/{$this->item->id}/edit")->assertForbidden();
            $this->put("/admin/items/{$this->item->id}", $this->payload())->assertForbidden();
            $this->post('/admin/modules', [])->assertForbidden();
            $this->put("/admin/modules/{$this->module->id}", [])->assertForbidden();
            $this->post("/admin/modules/{$this->module->id}/items", [])->assertForbidden();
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

    public function test_admin_membuat_modul_untuk_bidang_lain(): void
    {
        $this->actingAs($this->userWith(UserRole::Admin));
        $cabling = Competition::create(['slug' => 'cabling', 'name' => 'IT Cabling']);
        $data = ['competition_id' => $cabling->id, 'title' => 'Fiber Optik', 'difficulty' => 'Pemula'];

        $this->post('/admin/modules', $data)->assertSessionHasNoErrors();
        $this->post('/admin/modules', $data)->assertSessionHasNoErrors();

        $this->assertSame(
            [['fiber-optik', 'Fiber Optik', 1], ['fiber-optik-2', 'Fiber Optik', 2]],
            Module::where('competition_id', $cabling->id)->orderBy('id')->get()
                ->map(fn (Module $module) => [$module->slug, $module->short_title, $module->sort_order])->all(),
        );

        // Bidang tidak bisa dipindah lewat ubah.
        $this->put("/admin/modules/{$this->module->id}", [...$data, 'title' => 'Linux Baru'])->assertSessionHasNoErrors();
        $this->assertSame(['Linux Baru', 'linux', 'itnsa'],
            [$this->module->fresh()->title, $this->module->fresh()->slug, $this->module->competition->slug]);
    }

    public function test_materi_baru_selalu_draf_dengan_slug_unik(): void
    {
        $this->actingAs($this->userWith(UserRole::Admin));
        $url = "/admin/modules/{$this->module->id}/items";
        $data = ['type' => 'lesson', 'title' => 'DNS', 'month' => '2027-07', 'difficulty' => 'Pemula',
            'duration' => '30 menit', 'is_published' => true, 'slug' => 'ganti'];

        $response = $this->post($url, $data);
        $item = LearningItem::latest('id')->first();
        $response->assertRedirect("/admin/items/{$item->id}/edit");
        $this->assertSame(['dns-2', false, 'Provinsi'], [$item->slug, $item->is_published, $item->level]);

        $this->post($url, [...$data, 'type' => 'video', 'month' => '07/2027'])->assertSessionHasErrors(['type', 'month']);
        $this->assertDatabaseCount('learning_items', 2);
    }
}
