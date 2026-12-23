<?php

use App\Http\Controllers\Admin\CompetitionController;
use App\Http\Controllers\Auth\LoginController;
use Illuminate\Http\Request;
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

Route::middleware('guest')->group(function () {
    Route::get('/login', [LoginController::class, 'create'])->name('login');
    Route::post('/login', [LoginController::class, 'store']);
});

Route::middleware('auth')->group(function () {
    Route::get('/dashboard', fn (Request $request) => Inertia::render('Dashboard', [
        'name' => $request->user()->name,
    ]))->name('dashboard');
    Route::post('/logout', [LoginController::class, 'destroy'])->name('logout');

    Route::middleware('role:admin')->prefix('admin')->group(function () {
        Route::get('/', fn () => Inertia::render('Admin'))->name('admin');
        Route::resource('competitions', CompetitionController::class)->only(['index', 'store', 'update']);
    });
});
