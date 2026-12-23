<?php

namespace Tests\Feature;

use App\Models\LearningItem;
use App\Models\Module;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ImportContentTest extends TestCase
{
    use RefreshDatabase;

    private function fileCount(string $folders): int
    {
        return count(array_filter(
            glob(base_path("src/content/{$folders}/*.{md,txt}"), GLOB_BRACE),
            fn (string $path) => ! str_starts_with(basename($path), '_'),
        ));
    }

    public function test_semua_materi_dan_latihan_terimpor(): void
    {
        $this->artisan('content:import')->assertSuccessful();

        $this->assertDatabaseCount('modules', 4);
        $this->assertSame($this->fileCount('{linux,network,troubleshooting,devops}'),
            LearningItem::where('type', LearningItem::LESSON)->count());
        $this->assertSame($this->fileCount('labs'),
            LearningItem::where('type', LearningItem::EXERCISE)->count());

        $lab = LearningItem::firstWhere('slug', 'lab-16-simulasi-modul-a-provinsi-2024');
        $this->assertSame('network', $lab->module->slug);
        $this->assertSame('Provinsi', $lab->level);
        $this->assertStringStartsNotWith('---', ltrim($lab->body));
        $this->assertSame('Client Server Environment', Module::firstWhere('slug', 'linux')->title);
    }

    public function test_impor_ulang_tidak_menggandakan_atau_menimpa(): void
    {
        $this->artisan('content:import')->assertSuccessful();
        $item = LearningItem::first();
        $item->update(['title' => 'Diubah admin', 'body' => 'Isi baru']);
        $total = LearningItem::count();

        $this->artisan('content:import')
            ->expectsOutput('Ditambahkan: 0 modul, 0 materi/latihan.')
            ->assertSuccessful();

        $this->assertSame($total, LearningItem::count());
        $this->assertSame('Isi baru', $item->fresh()->body);
    }
}
