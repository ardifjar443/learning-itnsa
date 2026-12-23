<?php

use App\Enums\UserRole;
use App\Models\User;
use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rules\Password;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

// Password diketik interaktif, tidak pernah jadi argumen (agar tidak masuk riwayat shell).
Artisan::command('app:create-admin', function () {
    $data = [
        'name' => $this->ask('Nama'),
        'email' => $this->ask('Email'),
        'password' => $this->secret('Password (minimal 8 karakter)'),
        'password_confirmation' => $this->secret('Ulangi password'),
    ];

    $validator = Validator::make($data, [
        'name' => ['required', 'string', 'max:255'],
        'email' => ['required', 'email', 'max:255', 'unique:users'],
        'password' => ['required', 'confirmed', Password::defaults()],
    ]);

    if ($validator->fails()) {
        foreach ($validator->errors()->all() as $message) {
            $this->error($message);
        }

        return 1;
    }

    DB::transaction(function () use ($data) {
        User::create($data)->roleAssignments()->create(['role' => UserRole::Admin]);
    });

    $this->info("Admin {$data['email']} dibuat.");

    return 0;
})->purpose('Buat akun admin');
