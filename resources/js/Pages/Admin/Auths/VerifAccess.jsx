import { useEffect } from 'react';
import { Head, useForm, router } from '@inertiajs/react';

// ─────────────────────────────────────────────────────────────
//  Icônes SVG inline (pas de dépendance lucide/heroicons requise)
// ─────────────────────────────────────────────────────────────
const IconShield = () => (
    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
);

const IconWarning = () => (
    <svg className="w-8 h-8 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
);

const IconBan = () => (
    <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
            d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
    </svg>
);

const IconBuilding = () => (
    <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
);

// ─────────────────────────────────────────────────────────────
//  Carte commune
// ─────────────────────────────────────────────────────────────
function Card({ icon, badge, title, subtitle, children }) {
    return (
        <div
            className="bg-white rounded-2xl shadow-xl border border-gray-100 w-full max-w-sm p-8 text-center"
            style={{ animation: 'fadeUp .45s cubic-bezier(.22,1,.36,1) both' }}
        >
            {/* Badge icône */}
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-50 mb-5 mx-auto">
                {icon}
            </div>

            {/* Logo */}
            <img
                src="/images/logo/site_logo.png"
                alt="AppSchool"
                className="w-32 mx-auto mb-5"
                onError={(e) => { e.target.style.display = 'none'; }}
            />

            {badge && (
                <span className="inline-block text-xs font-semibold tracking-widest uppercase text-blue-600 bg-blue-50 px-3 py-1 rounded-full mb-3">
                    {badge}
                </span>
            )}

            <h1 className="text-lg font-bold text-gray-900 mb-2">{title}</h1>
            <p className="text-sm text-gray-500 leading-relaxed mb-6">{subtitle}</p>

            {children}
        </div>
    );
}

// ─────────────────────────────────────────────────────────────
//  Vue : compte inactif
// ─────────────────────────────────────────────────────────────
function CompteInactif() {
    const { post, processing } = useForm();

    const handleLogout = (e) => {
        e.preventDefault();
        post(route('logout'));
    };

    return (
        <Card
            icon={<IconBan />}
            badge="Accès refusé"
            title="Compte inactif"
            subtitle="Votre compte n'est pas encore actif. Merci de contacter votre administrateur pour activer l'accès."
        >
            <button
                onClick={handleLogout}
                disabled={processing}
                className="w-full bg-gray-900 hover:bg-gray-800 active:bg-black text-white text-sm font-semibold py-2.5 px-4 rounded-xl transition-all duration-200 disabled:opacity-60"
            >
                {processing ? 'Déconnexion…' : 'Revenir en arrière'}
            </button>
        </Card>
    );
}

// ─────────────────────────────────────────────────────────────
//  Vue : session multiple détectée
// ─────────────────────────────────────────────────────────────
function SessionMultiple() {
    const logout      = useForm();
    const keepSession = useForm();

    return (
        <Card
            icon={<IconWarning />}
            badge="Vérification d'accès"
            title="Session déjà active"
            subtitle="Vous avez déjà une connexion active sur un autre appareil. Voulez-vous déconnecter l'ancienne session ?"
        >
            <div className="flex gap-3">
                {/* NON → déconnexion */}
                <button
                    onClick={(e) => { e.preventDefault(); logout.post(route('logout')); }}
                    disabled={logout.processing || keepSession.processing}
                    className="flex-1 bg-white border border-red-200 text-red-600 hover:bg-red-50 active:bg-red-100 text-sm font-semibold py-2.5 rounded-xl transition-all duration-200 disabled:opacity-60"
                >
                    Non
                </button>

                {/* OUI → garder la nouvelle session */}
                <button
                    onClick={(e) => { e.preventDefault(); keepSession.post(route('connection.multiple')); }}
                    disabled={logout.processing || keepSession.processing}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-sm font-semibold py-2.5 rounded-xl transition-all duration-200 disabled:opacity-60"
                >
                    Oui
                </button>
            </div>
        </Card>
    );
}

// ─────────────────────────────────────────────────────────────
//  Vue : choix du site (utilisateur interne multi-sites)
// ─────────────────────────────────────────────────────────────
function ChoixSite({ sites = [] }) {
    const { data, setData, post, processing, errors } = useForm({ site_id: sites[0]?.id ?? '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('do.choix.site.connexion'));
    };

    return (
        <Card
            icon={<IconShield />}
            badge="Vérification d'accès"
            title="Choisir un site"
            subtitle="Vous êtes associé à plusieurs sites. Sélectionnez celui avec lequel vous souhaitez travailler."
        >
            <form onSubmit={handleSubmit} className="text-left space-y-4">
                <div>
                    <label htmlFor="site_id" className="block text-xs font-semibold text-gray-600 mb-1.5 text-center">
                        Sélectionnez un site
                    </label>

                    <div className="relative">
                        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                            <IconBuilding />
                        </div>
                        <select
                            id="site_id"
                            name="site_id"
                            value={data.site_id}
                            onChange={(e) => setData('site_id', e.target.value)}
                            className="w-full pl-9 pr-4 py-2.5 text-sm text-gray-800 bg-gray-50 border border-gray-200 rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                        >
                            {sites.map((s) => (
                                <option key={s.id} value={s.id}>
                                    {s.name}
                                </option>
                            ))}
                        </select>
                        {/* Chevron personnalisé */}
                        <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>

                    {errors.site_id && (
                        <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                            <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                            {errors.site_id}
                        </p>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={processing || !data.site_id}
                    className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-sm font-semibold py-2.5 px-4 rounded-xl transition-all duration-200 disabled:opacity-60 flex items-center justify-center gap-2"
                >
                    {processing ? (
                        <>
                            <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                            </svg>
                            Chargement…
                        </>
                    ) : (
                        'Choisir ce site'
                    )}
                </button>
            </form>
        </Card>
    );
}

// ─────────────────────────────────────────────────────────────
//  Composant principal (page Inertia)
// ─────────────────────────────────────────────────────────────
/**
 * Props transmises par le contrôleur Laravel via Inertia::render() :
 *
 *   return Inertia::render('Auth/InitApp', [
 *       'user'                => $user,
 *       'autreSessionExiste'  => autreSessionExiste(),     // bool
 *       'utilisateurInterne'  => utilisateurInterne(),     // bool
 *       'plusieursSitesAssocies' => plusieursSitesAssocies(), // bool
 *       'hasSiteId'           => !empty(session('site_id')), // bool
 *       'sites'               => Auth::user()->sites->map(fn($s) => [
 *                                    'id'   => $s->site->id,
 *                                    'name' => $s->site->name,
 *                                ]),
 *   ]);
 */
export default function InitApp({
    user,
    autreSessionExiste,
    utilisateurInterne,
    plusieursSitesAssocies,
    hasSiteId,
    sites = [],
    errors = {},
}) {
    // Redirection vers le dashboard si déjà tout est bon
    const shouldRedirect =
        user?.active &&
        !autreSessionExiste &&
        (!utilisateurInterne || !plusieursSitesAssocies || hasSiteId);

    useEffect(() => {
        if (shouldRedirect) {
            router.visit(route('dashboard'), { replace: true });
        }
    }, [shouldRedirect]);

    // Quel contenu afficher ?
    const renderContent = () => {
        if (!user?.active) {
            return <CompteInactif />;
        }

        if (autreSessionExiste) {
            return <SessionMultiple />;
        }

        if (utilisateurInterne && plusieursSitesAssocies && !hasSiteId) {
            return <ChoixSite sites={sites} />;
        }

        // Redirection en cours (useEffect), on affiche un loader discret
        return (
            <div className="flex flex-col items-center gap-3 text-gray-400">
                <svg className="animate-spin w-7 h-7" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                <span className="text-sm">Redirection…</span>
            </div>
        );
    };

    return (
        <>
            <Head title="Initialisation de l'application" />

            {/* Styles d'animation (injectés une seule fois) */}
            <style>{`
                @keyframes fadeUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
            `}</style>

            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex flex-col items-center justify-center p-4">

                {/* Erreurs de validation globales */}
                {Object.keys(errors).length > 0 && (
                    <div className="w-full max-w-sm mb-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-left text-sm">
                        <ul className="list-disc list-inside space-y-1">
                            {Object.values(errors).map((msg, i) => (
                                <li key={i}>{msg}</li>
                            ))}
                        </ul>
                    </div>
                )}

                {renderContent()}
            </div>
        </>
    );
}