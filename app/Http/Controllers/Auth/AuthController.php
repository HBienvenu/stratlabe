<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\AuthRequest;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Str;

class AuthController extends Controller
{
    public function doLogin(AuthRequest $request)
    {
        $email = $request->input('email');
        $key = Str::lower($email) . '|' . $request->ip();

        // Limiter à 5 tentatives toutes les 120 secondes
        if (RateLimiter::tooManyAttempts($key, 5)) {
            $seconds = RateLimiter::availableIn($key);
            return back()->withErrors('message', "Trop de tentatives. Réessayez dans $seconds secondes.");
        }

        $credentials = $request->validated();

        if (Auth::attempt($credentials, $request->filled('remember'))) {

            // Réussite : réinitialiser le compteur
            RateLimiter::clear($key);

            $request->session()->regenerate();

            return redirect()->intended('/verification-acces');
        }

        // Échec : incrémenter le compteur
        RateLimiter::hit($key, 120); // expire après 120 secondes

        return back()->withErrors('message', 'Identifiants incorrects.');
    }
}
