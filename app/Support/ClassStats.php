<?php

namespace App\Support;

use App\Models\Classroom;
use App\Models\LearningItem;
use App\Models\Submission;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;

// Angka dashboard untuk sekumpulan kelas; jumlah query tetap, berapa pun kelasnya.
class ClassStats
{
    public const DAYS = 14;

    // Sekolahnya di WIB; waktu disimpan UTC.
    private const ZONE = 'Asia/Jakarta';

    /** @param Builder<Classroom> $classrooms */
    public static function for(Builder $classrooms): array
    {
        $list = $classrooms->with('competition:id,name')
            ->withCount(['students' => fn ($query) => $query->where('classroom_student.status', 'active')])
            ->orderByDesc('period')->orderBy('name')->get(['id', 'competition_id', 'name', 'period', 'is_active']);
        $ids = $list->modelKeys();

        $exercises = DB::table('classroom_module')
            ->join('learning_items', 'learning_items.module_id', '=', 'classroom_module.module_id')
            ->whereIn('classroom_module.classroom_id', $ids)
            ->where('learning_items.type', LearningItem::EXERCISE)->where('learning_items.is_published', true)
            ->groupBy('classroom_module.classroom_id')
            ->selectRaw('classroom_module.classroom_id as id, count(*) as total')->pluck('total', 'id');

        // Hanya kiriman siswa aktif untuk latihan yang masih ditawarkan kelasnya.
        $sent = Submission::query()->toBase()
            ->join('classroom_student', fn ($join) => $join
                ->on('classroom_student.classroom_id', '=', 'submissions.classroom_id')
                ->on('classroom_student.user_id', '=', 'submissions.user_id'))
            ->join('learning_items', 'learning_items.id', '=', 'submissions.learning_item_id')
            ->join('classroom_module', fn ($join) => $join
                ->on('classroom_module.classroom_id', '=', 'submissions.classroom_id')
                ->on('classroom_module.module_id', '=', 'learning_items.module_id'))
            ->whereIn('submissions.classroom_id', $ids)
            ->where('classroom_student.status', 'active')->where('learning_items.is_published', true)
            ->groupBy('submissions.classroom_id')
            ->selectRaw('submissions.classroom_id as id, count(*) as total, '
                .'avg(case when submissions.graded_at is not null then submissions.score end) as average')
            ->get()->keyBy('id');
        // Antrean menghitung semua kiriman kelas, sama dengan halaman Kiriman.
        $ungraded = Submission::whereIn('classroom_id', $ids)->whereNull('graded_at')
            ->groupBy('classroom_id')->selectRaw('classroom_id as id, count(*) as total')->pluck('total', 'id');

        return [
            'classes' => $list->map(function (Classroom $classroom) use ($exercises, $sent, $ungraded) {
                $row = $sent->get($classroom->id);
                $expected = $classroom->students_count * (int) ($exercises[$classroom->id] ?? 0);

                return [
                    ...$classroom->only('id', 'name', 'period', 'is_active', 'students_count'),
                    'competition' => $classroom->competition->name,
                    'progress' => $expected ? (int) round(($row->total ?? 0) * 100 / $expected) : 0,
                    'sent' => (int) ($row->total ?? 0),
                    'expected' => $expected,
                    'ungraded' => (int) ($ungraded[$classroom->id] ?? 0),
                    'average' => isset($row->average) ? (int) round($row->average) : null,
                ];
            })->values(),
            'activity' => self::perDay(Submission::whereIn('classroom_id', $ids)
                ->where('submitted_at', '>=', self::since())->pluck('submitted_at')),
            'recent' => Submission::whereIn('classroom_id', $ids)
                ->with(['student:id,name', 'item:id,title', 'classroom:id,name'])
                ->orderByDesc('submitted_at')->orderByDesc('id')->limit(6)
                ->get(['id', 'classroom_id', 'user_id', 'learning_item_id', 'submitted_at', 'score', 'graded_at']),
        ];
    }

    public static function since(): Carbon
    {
        return now(self::ZONE)->startOfDay()->subDays(self::DAYS - 1)->utc();
    }

    // Hari kosong tetap muncul sebagai nol.
    /** @param Collection<int, mixed> $times */
    public static function perDay(Collection $times): array
    {
        $counts = $times->countBy(fn ($time) => Carbon::parse($time, 'UTC')->setTimezone(self::ZONE)->toDateString());

        return collect(range(self::DAYS - 1, 0))->map(function (int $ago) use ($counts) {
            $day = now(self::ZONE)->subDays($ago)->toDateString();

            return ['day' => $day, 'total' => $counts[$day] ?? 0];
        })->all();
    }
}
