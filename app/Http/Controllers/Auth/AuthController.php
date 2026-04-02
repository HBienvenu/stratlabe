<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\AuthRequest;
use App\Http\Requests\Auth\ForgotPasswordRequest;
use App\Models\LoginHistory;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Password;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Str;
use Inertia\Inertia;

class AuthController extends Controller
{
    public function doLogin(AuthRequest $request)
    {
        $email = $request->input('email');
        $key = Str::lower($email).'|'.$request->ip();

        // Limiter à 5 tentatives toutes les 120 secondes
        if (RateLimiter::tooManyAttempts($key, 5)) {
            $seconds = RateLimiter::availableIn($key);

            return back()->withErrors(['message' => "Trop de tentatives. Réessayez dans $seconds secondes."]);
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

        return back()->withErrors(['message' => 'Identifiants incorrects.']);
    }

    // La vue pour la verification d'acces au dashboard
    public function verifAccess()
    {
        if (autreSessionExiste()) {
            $history = LoginHistory::where('user_id', Auth::id())
                ->where('status', 'active')
                ->oldest()
                ->first();

            if ($history) {
                $history->update([
                    'logged_out_at' => now(),
                    'status' => 'failed',
                ]);
            }
        }

        return Inertia::render('Admin/Auths/VerifAccess', [
            'user' => Auth::user(),
            'autreSessionExiste' => autreSessionExiste(),
            'utilisateurInterne' => utilisateurInterne(),
            'plusieursSitesAssocies' => plusieursSitesAssocies(),
            'hasSiteId' => ! empty(session('site_id')),
            'sites' => Auth::user()->sites->map(fn ($Fs) => [
                'id' => $s->site?->id ?? null,
                'name' => $s->site?->name ?? null,
            ])->filter(fn ($s) => $s['id'] !== null),
        ]);
    }

    // Afficher le formulaire d'envoi de mail de reinitialisation de mot de passe
    public function forgotPassword()
    {
        return Inertia::render('Admin/Auths/ForgotPassword');
    }

    // Envoie de mail de reinitialisation de mot de passe
    public function sendResetLinkEmail(Request $request)
    {
        $request->validate([
            'email' => ['required', 'email', 'exists:users,email'],
        ], [
            'email.required' => 'L\'email est obligatoire.',
            'email.email' => 'L\'email doit être une adresse valide.',
            'email.exists' => 'Aucun compte trouvé avec cet email.',
        ]);

        $status = Password::sendResetLink($request->only('email'));

        return $status === Password::RESET_LINK_SENT
            ? back()->withErrors(['success' => __($status)])
            : back()->withErrors(['email' => __($status)]);
    }

    // Formulaire de reinitialisation du mot de passe
    public function showResetForm(Request $request, $token)
    {
        $email = $request->query('email');

        $record = DB::table('password_reset_tokens')
            ->where('email', $email)
            ->first();

        if (! $email || ! $record || ! Hash::check($token, $record->token) || Carbon::parse($record->created_at)->addMinutes(60)->isPast()) {
            abort(403, 'Token invalide ou expiré.');
        }

        return Inertia::render('Admin/Auths/ChangeForgotPassword', ['token' => $token]);
    }

    // Le traitement de la reinitialisation du mot de passe
    public function reset(ForgotPasswordRequest $request)
    {
        $status = Password::reset(
            $request->only('email', 'password', 'password_confirmation', 'token'),
            function ($user, string $password) use ($request) {
                $user->password = Hash::make($password);
                $user->setRememberToken(Str::random(60));
                $user->save();

                // Protection session fixation
                $request->session()->regenerate();
            }
        );

        // Nettoyage strict du token utilisé
        DB::table('password_reset_tokens')
            ->where('email', $request->email)
            ->delete();

        return $status === Password::PASSWORD_RESET
            ? redirect()->route('login')->with(['success' => __($status)])
            : back()->withErrors(['email' => [__($status)]]);
    }

    // Pour la deconnexion
    public function logout(Request $request)
    {
        Auth::guard('web')->logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return to_route('login');
    }
}
