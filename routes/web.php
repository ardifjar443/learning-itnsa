<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return view('welcome');
});

// Halaman uji integrasi Inertia React (Tugas 1.2).
Route::get('/uji-inertia', function () {
    return Inertia::render('InertiaCheck', [
        'laravelVersion' => app()->version(),
    ]);
})->name('inertia.check');
