<?php

use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

// Verifie le nombre de sessions en cours
if (!function_exists('autreSessionExiste')) {
    function autreSessionExiste()
    {
        if (Auth::check()) {
            $user_id = Auth::id();
            $current_session_id = session()->getId();
            // Vérifie s'il y a d'autres sessions pour cet utilisateur
            $otherSessions = DB::table('sessions')
                ->where('user_id', $user_id)
                ->where('id', '<>', $current_session_id)
                ->get();
            return  $otherSessions->count() > 0;
        }
    }
}

// Verifie si l'utilisateur choisira son site avant connexion (non eleve ou tuteur)
if (!function_exists('utilisateurInterne')) {
    function utilisateurInterne()
    {
        $user = Auth::check() ? Auth::user() : null;
        if (!$user) return false;

        $rolesExclus = ['collecteur', 'client']; // Rôles à exclure

        $rolesUtilisateur = $user->roles->map(fn($ru) => $ru->role->name)->pluck('name');

        // Retirer les rôles exclus => garder seulement les rôles internes
        $rolesRestants = $rolesUtilisateur?->diff($rolesExclus);

        // Si des rôles restants existent → utilisateur interne
        return $rolesRestants?->isNotEmpty();
    }
}

// Verifie si l'utilisateur a plusieurs sites associes
if (!function_exists('plusieursSitesAssocies')) {
    function plusieursSitesAssocies()
    {
        $user = Auth::check() ? Auth::user() : null;
        if (!$user) return false;

        $sitesCount = !$user->sites ? 0 : $user->sites->count();

        return $sitesCount > 1;
    }
}
