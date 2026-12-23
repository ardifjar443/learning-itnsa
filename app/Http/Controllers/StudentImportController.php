<?php

namespace App\Http\Controllers;

use App\Enums\UserRole;
use App\Models\Classroom;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;
use Illuminate\Validation\Rules\Password;
use Illuminate\Validation\ValidationException;

// Daftarkan banyak siswa: satu baris "Nama, email". Hanya admin yang boleh membuat akun baru.
class StudentImportController extends Controller
{
    private const MAX_LINES = 100;

    public function __invoke(Request $request, Classroom $classroom): RedirectResponse
    {
        Gate::authorize('manageStudents', $classroom);
        $isAdmin = $request->user()->hasRole(UserRole::Admin);
        $request->validate(['list' => ['required', 'string', 'max:20000']]);

        $rows = $this->rows($request->string('list'));
        if (count($rows) > self::MAX_LINES) {
            $this->fail(['Maksimal '.self::MAX_LINES.' baris sekali impor.']);
        }

        $users = User::with('roleAssignments')->whereIn('email', array_column($rows, 'email'))->get()
            ->keyBy(fn (User $user) => Str::lower($user->email));
        $errors = [];
        $seen = [];
        $new = [];

        foreach ($rows as ['line' => $line, 'name' => $name, 'email' => $email]) {
            $user = $users->get($email);
            $problem = match (true) {
                Validator::make(['email' => $email], ['email' => 'required|email|max:255'])->fails() => 'email tidak valid',
                isset($seen[$email]) => 'email ditulis dua kali',
                $user && ! $user->roleAssignments->contains('role', UserRole::Student) => 'akun ini bukan siswa',
                ! $user && ! $isAdmin => 'belum punya akun, minta admin membuatnya',
                ! $user && ($name === '' || mb_strlen($name) > 255) => 'nama wajib diisi untuk akun baru',
                default => null,
            };
            $seen[$email] = true;

            if ($problem) {
                $errors[] = "Baris {$line}: {$problem}.";
            } elseif (! $user) {
                $new[$email] = $name;
            }
        }

        // Semua atau tidak sama sekali, agar daftar bisa diperbaiki lalu ditempel ulang.
        if ($errors) {
            $this->fail($errors);
        }

        $password = $new
            ? $request->validate(['password' => ['required', 'string', Password::defaults()]], [
                'password.required' => 'Isi password awal untuk akun baru.',
                'password.min' => 'Password awal minimal :min karakter.',
            ])['password']
            : null;

        DB::transaction(function () use ($classroom, $users, $new, $password) {
            $ids = $users->pluck('id')->all();
            // Di-hash sekali saja: bcrypt per akun terlalu lambat untuk satu kelas.
            $hash = $new ? Hash::make($password) : null;

            foreach ($new as $email => $name) {
                $user = User::create([
                    'name' => $name, 'email' => $email, 'password' => $hash, 'must_change_password' => true,
                ]);
                $user->roleAssignments()->create(['role' => UserRole::Student]);
                $ids[] = $user->id;
            }

            // Anggota nonaktif diaktifkan lagi.
            $classroom->students()->syncWithoutDetaching(array_fill_keys($ids, ['status' => 'active']));
        });

        return back()->with('success', 'Impor selesai.');
    }

    // Pemisah koma, titik koma, atau tab (tempel dari spreadsheet). Email selalu kolom terakhir.
    private function rows(string $list): array
    {
        $rows = [];

        foreach (preg_split('/\R/u', $list) as $index => $text) {
            if (trim($text) === '') {
                continue;
            }

            $parts = array_values(array_filter(array_map('trim', preg_split('/[\t;,]/', $text)), 'strlen'));
            $email = Str::lower((string) array_pop($parts));
            $rows[] = ['line' => $index + 1, 'name' => implode(', ', $parts), 'email' => $email];
        }

        return $rows;
    }

    private function fail(array $errors): never
    {
        throw ValidationException::withMessages(['list' => implode("\n", array_slice($errors, 0, 10))]);
    }
}
