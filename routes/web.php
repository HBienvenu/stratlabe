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

    // Les routes pour l'authentification
    Route::get('/login', [HomeController::class, 'login'])->name('login');
    Route::post('/do-login', [AuthController::class, 'doLogin'])->name('doLogin');

    // Mot de passe oublié
    Route::get('/mot-de-passe-oublie', [AuthController::class, 'forgotPassword'])->name('password.forgot');
    Route::post('/mot-de-passe-oublie', [AuthController::class, 'sendResetLinkEmail'])->name('send.email.password.forgot');
    Route::get('/reset-password/{token}', [AuthController::class, 'showResetForm'])->name('password.reset');
    Route::post('/reset-password', [AuthController::class, 'reset'])->name('password.renitialise.update');
});


// Les routes necessitant l'authentification
Route::middleware(['auth', 'check.last.activity'])->group(function () {

    // Verification de l'accès
    Route::get('/verification-acces', [AuthController::class, 'verifAccess'])->name('verif-acces');

    // Les routes auth de navigation
    Route::middleware('check.active')->group(function () {

        // Les routes pour la connection multiple
        Route::post('connexion-multiple', [AuthController::class, 'connectionMultiple'])->name('connection.multiple');
        Route::get('verification-connexion-multiple/{token}', [AuthController::class, 'verificationConnectionMultiple'])->name('verification.connection.multiple');
        Route::post('verification-connexion-multiple', [AuthController::class, 'doVerificationConnectionMultiple'])->name('do.verification.connection.multiple');

        Route::get('/dashboard', [HomeController::class, 'dashboard'])->name('dashboard');

        Route::resource('user', UserController::class);
        Route::resource('site', SiteController::class);
    });

    // La deconnexion
    Route::post('/logout', [AuthController::class, 'logout'])->name('logout'); // Deconnexion
});
