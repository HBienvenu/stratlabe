<?php

use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\Home\HomeController;
use App\Http\Controllers\Site\SiteController;
use App\Http\Controllers\User\UserController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return to_route('home');
});

// La page d'accueil
Route::get('/home', [HomeController::class, 'index'])->name('home');

// La page de connexion
Route::middleware('guest')->group(function () {
    Route::get('/login', [HomeController::class, 'login'])->name('login');

    Route::post('/do-login', [AuthController::class, 'doLogin'])->name('doLogin');
});

Route::middleware('guest')->group(function () {
    Route::resource('user', UserController::class);
    Route::resource('site', SiteController::class);
});
