<?php

namespace App\Support;

use App\Models\User;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\URL;
use Throwable;

// Tautan aktivasi dikirim lewat API Brevo (HTTPS), jadi tidak perlu port SMTP.
class Invitation
{
    public const DAYS = 7;

    // Tanda tangan relatif agar tetap sah di balik proxy; alamat situs diambil dari APP_URL, bukan header Host.
    public static function link(User $user): string
    {
        return rtrim(config('app.url'), '/').URL::temporarySignedRoute(
            'activation', now()->addDays(self::DAYS), ['user' => $user->id, 'e' => sha1($user->email)], absolute: false);
    }

    /**
     * Satu permintaan untuk banyak penerima. false bila tidak terkirim; akunnya tetap ada dan bisa dikirimi ulang.
     *
     * @param  list<User>  $users
     */
    public static function send(array $users): bool
    {
        if ($users === []) {
            return true;
        }

        if (! config('services.brevo.key')) {
            Log::warning('Undangan tidak dikirim: BREVO_API_KEY belum diisi.');

            return false;
        }

        try {
            $response = Http::withHeaders(['api-key' => config('services.brevo.key')])->timeout(20)
                ->post('https://api.brevo.com/v3/smtp/email', [
                    'sender' => ['name' => config('mail.from.name'), 'email' => config('mail.from.address')],
                    'subject' => 'Aktifkan akun '.config('app.name'),
                    // Wajib ada di tingkat atas; tiap penerima memakai versinya sendiri di bawah.
                    'htmlContent' => self::body(rtrim(config('app.url'), '/').'/login'),
                    'messageVersions' => array_map(fn (User $user) => [
                        'to' => [['email' => $user->email]],
                        'htmlContent' => self::body(self::link($user)),
                    ], $users),
                ]);
        } catch (Throwable $e) {
            Log::warning('Undangan gagal dikirim: '.$e::class);

            return false;
        }

        if ($response->failed()) {
            // Tanpa isi permintaan: di dalamnya ada tautan aktivasi.
            Log::warning('Brevo menolak undangan.', ['status' => $response->status(), 'code' => $response->json('code')]);
        }

        return $response->successful();
    }

    private static function body(string $link): string
    {
        return '<p>Akun Anda di '.e(config('app.name')).' sudah didaftarkan.</p>'
            .'<p><a href="'.e($link).'">Aktifkan akun dan buat password</a></p>'
            .'<p>Tautan ini berlaku '.self::DAYS.' hari. Abaikan email ini jika Anda tidak merasa didaftarkan.</p>';
    }
}
