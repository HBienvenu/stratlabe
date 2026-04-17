<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\AuthRequest;
use App\Http\Requests\Auth\ForgotPasswordRequest;
use App\Models\LoginHistory;
use App\Models\User;
use App\Notifications\Auths\VerificationConnectionMultiple;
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
    // Traitement pour la connection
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

    public function connectionMultiple()
    {
        $user = User::find(Auth::id());

        if ($user) {

            $token = str_pad(rand(0, 999999), 6, '0', STR_PAD_LEFT);
            $verification_token = Str::random(64);

            session()->put('verification_token', $verification_token);
            $user->update(['code' => $token]);

            $subject = $token.' est votre code de vérification de l\'adresse email pour la connection multiple';
            $view = 'emails.admin.auths.verificationConnectionMultiple';

            User::where('id', Auth::id())->first()->notify(new VerificationConnectionMultiple($token, $subject, $view));

            return redirect()->route('verification.connection.multiple', ['token' => $verification_token])
                ->with('status', 'Saisissez le code envoyé à votre adresse email.');
        }

        return redirect()->route('login');
    }

    // La vue pour verifier la connexion multiple avec le code recu par mail
    public function verificationConnectionMultiple($token)
    {
        $user = Auth::user();

        if (! $user || session()->get('verification_token') !== $token) {
            abort(404, 'Token invalide ou expiré.');
        }

        return Inertia::render('Admin/Auths/VerificationConnectionMultiple', ['token' => $token]);
    }

    // Le traitement de la verification de la connexion multiple
    public function doVerificationConnectionMultiple(Request $request)
    {
        $user = User::find(Auth::id());

        $input_token = $request->input('verification_token');
        $input_code = $request->input('code');

        if (! $user || session()->get('verification_token') !== $input_token) {
            Auth::logout();
            $request->session()->invalidate();
        }

        if (! $request->session()->has('verification_attempts')) {
            $request->session()->put('verification_attempts', 0);
        }

        $attempts = $request->session()->get('verification_attempts');

        if ($attempts >= 2) {
            Auth::logout();
            $request->session()->invalidate();

            return redirect()->route('login')->withErrors('message', 'Vous avez dépassé le nombre de tentatives autorisées. Veuillez vous reconnecter.');
        }

        if ($user->code === $input_code) {

            User::where('id', Auth::id())->first()->update(['code' => null]);

            DB::table('sessions')
                ->where('user_id', $user->id)
                ->where('id', '<>', session()->getId())
                ->delete();

            session()->forget('verification_attempts');

            // Récupérer le dernier historique actif
            $old_history = LoginHistory::where('user_id', $user->id)
                ->where('status', 'active')
                ->oldest()
                ->first();

            if ($old_history) {
                $old_history->update([
                    'logged_out_at' => now(),
                    'status' => 'revoked',
                ]);
            }

            // Récupérer l'actuel historique actif
            $last_history = LoginHistory::where('user_id', $user->id)
                ->where('status', 'active')
                ->latest()
                ->first();

            if ($last_history) {
                $last_history->update([
                    'logged_out_at' => null,
                    'status' => 'active',
                ]);
            }

            return to_route('verif-acces');
        } else {
            session()->increment('verification_attempts');
            $chancesRestantes = 3 - session()->get('verification_attempts');

            return redirect()->back()->withErrors([
                'noVerify' => 'Code erroné. Vous avez encore '.$chancesRestantes.' chances.',
            ]);
        }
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
