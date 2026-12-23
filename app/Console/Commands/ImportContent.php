<?php

namespace App\Console\Commands;

use App\Models\Competition;
use App\Models\LearningItem;
use App\Models\Module;
use Database\Seeders\CompetitionSeeder;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use RuntimeException;

// Impor src/content ke kompetisi ITNSA. Aman diulang: baris yang sudah ada tidak ditimpa.
class ImportContent extends Command
{
    protected $signature = 'content:import';

    protected $description = 'Impor materi dan latihan Markdown ke database';

    public function handle(): int
    {
        [$modules, $items] = DB::transaction(fn () => $this->import());

        $this->info("Ditambahkan: {$modules} modul, {$items} materi/latihan.");

        return self::SUCCESS;
    }

    private function import(): array
    {
        $this->callSilent('db:seed', ['--class' => CompetitionSeeder::class, '--force' => true]);
        $competition = Competition::where('slug', 'itnsa')->firstOrFail();
        // Roadmap hanya diisi bila masih kosong.
        if (blank($competition->roadmap)) {
            $competition->update(['roadmap' => File::get(base_path('src/content/roadmap.md'))]);
        }

        $modules = [];
        $newModules = $newItems = 0;

        foreach (['linux', 'network', 'troubleshooting', 'devops'] as $order => $slug) {
            [$meta, $body] = $this->parse(base_path("src/content/{$slug}/_modul.md"));
            $modules[$slug] = Module::firstOrCreate(
                ['competition_id' => $competition->id, 'slug' => $slug],
                [
                    'title' => $meta['title'] ?? $slug,
                    'short_title' => $meta['shortTitle'] ?? $meta['title'] ?? $slug,
                    'difficulty' => $meta['difficulty'] ?? 'Pemula → Menengah',
                    'summary' => $meta['summary'] ?? null,
                    'syllabus' => trim($body),
                    'sort_order' => $order + 1,
                ],
            );
            $newModules += (int) $modules[$slug]->wasRecentlyCreated;

            foreach ($this->files($slug) as $path) {
                $newItems += $this->importItem($modules[$slug], LearningItem::LESSON, $path, $this->parse($path));
            }
        }

        foreach ($this->files('labs') as $path) {
            $parsed = $this->parse($path);
            $track = $parsed[0]['track'] ?? 'linux';
            $module = $modules[$track] ?? throw new RuntimeException("Track \"{$track}\" tidak dikenal: {$path}");
            $newItems += $this->importItem($module, LearningItem::EXERCISE, $path, $parsed);
        }

        return [$newModules, $newItems];
    }

    private function importItem(Module $module, string $type, string $path, array $parsed): int
    {
        [$meta, $body] = $parsed;
        $slug = pathinfo($path, PATHINFO_FILENAME);
        $exercise = $type === LearningItem::EXERCISE;

        return (int) LearningItem::firstOrCreate(
            ['module_id' => $module->id, 'type' => $type, 'slug' => $slug],
            [
                'title' => $meta['title'] ?? str_replace('-', ' ', $slug),
                'month' => ($meta['month'] ?? '') ?: null,
                'sort_order' => (int) ($meta['order'] ?? 999) ?: 999,
                'difficulty' => $meta['difficulty'] ?? 'Pemula',
                'duration' => $meta['duration'] ?? ($exercise ? '45 menit' : '25 menit'),
                'prerequisites' => $meta['prerequisites'] ?? null,
                'tools' => $meta['tools'] ?? null,
                'summary' => $meta['summary'] ?? null,
                'body' => $body,
            ],
        )->wasRecentlyCreated;
    }

    // File berawalan "_" adalah template atau metadata modul.
    private function files(string $folder): array
    {
        return array_values(array_filter(
            File::glob(base_path("src/content/{$folder}/*.{md,txt}"), GLOB_BRACE),
            fn (string $path) => ! str_starts_with(basename($path), '_'),
        ));
    }

    // Frontmatter "kunci: nilai" per baris, sama seperti parser di src/lib/content.js.
    private function parse(string $path): array
    {
        $text = str_replace("\r\n", "\n", preg_replace('/^\xEF\xBB\xBF/', '', File::get($path)));

        if (! preg_match('/^---\n(.*?)\n---\n?/s', $text, $match)) {
            return [[], $text];
        }

        $meta = [];

        foreach (explode("\n", $match[1]) as $line) {
            if (str_contains($line, ':')) {
                [$key, $value] = explode(':', $line, 2);
                $meta[trim($key)] = trim($value);
            }
        }

        return [$meta, substr($text, strlen($match[0]))];
    }
}
