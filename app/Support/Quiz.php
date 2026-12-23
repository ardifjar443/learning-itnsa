<?php

namespace App\Support;

use Illuminate\Validation\ValidationException;

/**
 * Kuis latihan ditulis sebagai teks: "? soal", "- pilihan", "* pilihan benar", "= jawaban isian yang diterima".
 * Kunci jawaban hanya ada di server.
 */
class Quiz
{
    private const MAX_QUESTIONS = 50;

    /** @return list<array{text: string, options: list<string>, correct: list<int>, accepted: list<string>}> */
    public static function parse(string $source): array
    {
        $questions = [];
        $errors = [];

        foreach (preg_split('/\R/u', $source) as $number => $line) {
            $line = trim($line);

            if ($line === '') {
                continue;
            }

            $mark = $line[0];
            $text = trim(substr($line, 1));
            $at = 'Baris '.($number + 1).': ';

            if (! in_array($mark, ['?', '-', '*', '='], true) || $text === '') {
                $errors[] = $at.'awali dengan ?, -, *, atau = lalu isinya.';
            } elseif ($mark === '?') {
                $questions[] = ['text' => $text, 'options' => [], 'correct' => [], 'accepted' => []];
            } elseif ($questions === []) {
                $errors[] = $at.'tulis soalnya dulu dengan tanda ?.';
            } else {
                $question = &$questions[array_key_last($questions)];

                if ($mark === '=') {
                    $question['accepted'][] = $text;
                } else {
                    if ($mark === '*') {
                        $question['correct'][] = count($question['options']);
                    }

                    $question['options'][] = $text;
                }

                unset($question);
            }
        }

        foreach ($questions as $index => $question) {
            $choice = $question['options'] !== [];
            $valid = $choice
                ? count($question['options']) > 1 && count($question['correct']) === 1 && $question['accepted'] === []
                : $question['accepted'] !== [];

            if (! $valid) {
                $errors[] = 'Soal '.($index + 1).': pilihan ganda perlu minimal dua pilihan dengan tepat satu *, '
                    .'atau isian dengan minimal satu =.';
            }
        }

        if ($questions === [] && $errors === []) {
            $errors[] = 'Kuis belum berisi soal.';
        }

        if (count($questions) > self::MAX_QUESTIONS) {
            $errors[] = 'Maksimal '.self::MAX_QUESTIONS.' soal.';
        }

        if ($errors !== []) {
            throw ValidationException::withMessages(['quiz' => implode("\n", $errors)]);
        }

        return $questions;
    }

    // Yang boleh dilihat siswa: tanpa kunci jawaban.
    public static function forStudent(string $source): array
    {
        return array_map(fn (array $question) => [
            'text' => $question['text'],
            'options' => $question['options'],
        ], self::parse($source));
    }

    /**
     * @param  array<int, mixed>  $answers  nomor pilihan (pilihan ganda) atau teks (isian), urut per soal
     * @return array{score: int, correct: int, total: int, summary: string}
     */
    public static function grade(string $source, array $answers): array
    {
        $questions = self::parse($source);
        $correct = 0;
        $lines = [];

        foreach ($questions as $index => $question) {
            $given = (string) ($answers[$index] ?? '');

            if ($question['options'] !== []) {
                $right = $given === (string) $question['correct'][0];
                $given = ctype_digit($given) ? ($question['options'][(int) $given] ?? '') : '';
            } else {
                $right = in_array(self::normal($given), array_map(self::normal(...), $question['accepted']), true);
            }

            $correct += $right ? 1 : 0;
            $lines[] = ($index + 1).". {$question['text']}\n   Jawaban: ".($given === '' ? '(kosong)' : $given)
                .($right ? ' (benar)' : ' (salah)');
        }

        return [
            'score' => (int) round($correct / count($questions) * 100),
            'correct' => $correct,
            'total' => count($questions),
            'summary' => implode("\n", $lines),
        ];
    }

    // Huruf besar/kecil dan spasi berlebih diabaikan.
    private static function normal(string $value): string
    {
        return mb_strtolower(trim(preg_replace('/\s+/u', ' ', $value)));
    }
}
