<?php

namespace Tests\Feature;

use App\Enums\UserRole;
use App\Models\Classroom;
use App\Models\Competition;
use App\Models\LearningItem;
use App\Models\Module;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

// Jumlah query halaman tidak boleh ikut naik saat datanya bertambah (penjaga N+1).
class QueryCountTest extends TestCase
{
    use RefreshDatabase;

    private Competition $competition;

    private User $user;

    private int $number = 0;

    public function test_jumlah_query_tidak_bertambah_bersama_data(): void
    {
        $this->withoutVite();
        $this->competition = Competition::create(['slug' => 'itnsa', 'name' => 'ITNSA', 'is_active' => true]);
        // Satu akun dengan semua peran agar setiap halaman terbuka.
        $this->user = User::factory()->create();
        foreach (UserRole::cases() as $role) {
            $this->user->roleAssignments()->create(['role' => $role]);
        }

        $first = $this->grow();
        $small = $this->measure($first);
        foreach (range(1, 4) as $ignored) {
            $this->grow($first);
        }
        $this->grow();
        $large = $this->measure($first);

        if (getenv('SHOW_QUERIES')) {
            fwrite(STDERR, json_encode(['kecil' => $small, 'besar' => $large], JSON_PRETTY_PRINT));
        }
        $this->assertSame($small, $large);
    }

    // Tambah modul, materi, latihan, siswa, dan kiriman; ke kelas baru atau yang sudah ada.
    private function grow(?Classroom $classroom = null): Classroom
    {
        $n = ++$this->number;
        $classroom ??= Classroom::create(['competition_id' => $this->competition->id, 'name' => "K{$n}", 'period' => '2027']);
        $module = Module::create([
            'competition_id' => $this->competition->id, 'slug' => "m{$n}", 'title' => "M{$n}",
            'short_title' => "M{$n}", 'difficulty' => 'Pemula',
        ]);
        $classroom->modules()->attach($module);
        $classroom->instructors()->syncWithoutDetaching([$this->user->id]);
        [$lesson, $exercise] = array_map(fn (string $type) => $module->learningItems()->create([
            'type' => $type, 'slug' => "{$type}{$n}", 'title' => "{$type}{$n}", 'difficulty' => 'Pemula',
            'duration' => '25 menit', 'body' => '## Isi', 'month' => '2027-01',
        ]), [LearningItem::LESSON, LearningItem::EXERCISE]);

        $student = User::factory()->create();
        $student->roleAssignments()->create(['role' => UserRole::Student]);
        $classroom->students()->syncWithoutDetaching([$student->id, $this->user->id]);
        foreach ([$student, $this->user] as $member) {
            $member->completedLessons()->attach($lesson);
            $classroom->submissions()->create([
                'learning_item_id' => $exercise->id, 'user_id' => $member->id, 'answer' => 'x', 'submitted_at' => now(),
            ]);
        }

        return $classroom;
    }

    private function measure(Classroom $classroom): array
    {
        $base = "/classrooms/{$classroom->id}";
        $item = $classroom->modules()->firstOrFail()->learningItems()->firstOrFail();
        $pages = [
            'beranda' => '/dashboard', 'materi' => "{$base}/materials", 'baca' => "{$base}/materials/{$item->id}",
            'roadmap' => "{$base}/roadmap", 'siswa' => $base, 'kiriman' => "{$base}/submissions",
            'rekap' => "{$base}/grades", 'aktivitas' => "{$base}/students/{$this->user->id}/activity",
            'kelas-saya' => '/my-classes', 'diajar' => '/classrooms', 'admin-kelas' => '/admin/classrooms',
            'admin-akun' => '/admin/users', 'admin-modul' => '/admin/modules',
        ];

        return array_map(function (string $url) {
            // Instance baru tiap permintaan, seperti di server sungguhan.
            Auth::forgetGuards();
            $this->actingAs(User::findOrFail($this->user->id));
            DB::flushQueryLog();
            DB::enableQueryLog();
            $this->get($url)->assertOk();
            DB::disableQueryLog();

            return count(DB::getQueryLog());
        }, $pages);
    }
}
