import { useEffect, useRef } from "react";
import { Head, useForm, router } from "@inertiajs/react";
import { animate } from "animejs";

// ════════════════════════════════════════════════════════
//  ICÔNES
// ════════════════════════════════════════════════════════
const IconBan = () => (
    <svg className="w-7 h-7" fill="none" stroke="#ef4444" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
    </svg>
);

const IconWarning = () => (
    <svg className="w-7 h-7" fill="none" stroke="#f59e0b" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
);

const IconShield = () => (
    <svg className="w-7 h-7" fill="none" stroke="#2563eb" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
);

const IconBuilding = () => (
    <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
);

const IconArrowLeft = () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
    </svg>
);

const Spinner = ({ color = "border-white" }) => (
    <span className={`inline-block w-4 h-4 border-2 ${color} border-t-transparent rounded-full animate-spin`} />
);

// ════════════════════════════════════════════════════════
//  COMPOSANT CARTE COMMUNE
// ════════════════════════════════════════════════════════
function Card({ iconBg, icon, badge, badgeColor, title, children, cardRef }) {
    const badgeStyles = {
        blue:  "bg-blue-100 text-blue-700",
        red:   "bg-red-100 text-red-700",
        amber: "bg-amber-100 text-amber-700",
    };

    const iconBgStyles = {
        blue:  "bg-blue-50",
        red:   "bg-red-50",
        amber: "bg-amber-50",
    };

    return (
        <div
            ref={cardRef}
            className="bg-white border border-slate-200 rounded-2xl p-8 w-full max-w-sm text-center"
            style={{
                boxShadow: "0 20px 60px rgba(0,0,0,.09), 0 4px 16px rgba(0,0,0,.05)",
                animation: "fadeUp .45s cubic-bezier(.22,1,.36,1) both",
            }}
        >
            {/* Icône */}
            <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 ${iconBgStyles[iconBg]}`}>
                {icon}
            </div>

            {/* Logo */}
            <img
                src="/images/logo/site_logo.png"
                alt="AppSchool"
                className="w-32 mx-auto mb-4"
                onError={(e) => { e.target.style.display = "none"; }}
            />

            {/* Badge */}
            <span className={`inline-block text-[11px] font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-3 ${badgeStyles[badgeColor]}`}>
                {badge}
            </span>

            {/* Titre */}
            <h1 className="text-lg font-bold text-slate-900 mb-2">{title}</h1>

            {children}
        </div>
    );
}

// ════════════════════════════════════════════════════════
//  VUE 1 — Compte inactif
// ════════════════════════════════════════════════════════
function CompteInactif() {
    const cardRef = useRef(null);
    const { post, processing } = useForm();

    const handleLogout = (e) => {
        e.preventDefault();
        post(route("logout"));
    };

    return (
        <Card
            cardRef={cardRef}
            iconBg="red"
            icon={<IconBan />}
            badge="Accès refusé"
            badgeColor="red"
            title="Compte inactif"
        >
            <p className="text-sm text-slate-500 leading-relaxed mb-6">
                Votre compte n'est pas actif.<br />
                Merci de contacter l'administrateur.
            </p>

            <button
                onClick={handleLogout}
                disabled={processing}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold rounded-xl transition-all duration-200 disabled:opacity-60"
            >
                {processing ? <Spinner /> : <IconArrowLeft />}
                {processing ? "Déconnexion…" : "Revenir en arrière"}
            </button>
        </Card>
    );
}

// ════════════════════════════════════════════════════════
//  VUE 2 — Session multiple
// ════════════════════════════════════════════════════════
function SessionMultiple() {
    const cardRef = useRef(null);
    const logout  = useForm();
    const keepNew = useForm();

    useEffect(() => {
        animate(cardRef.current, {
            scale:   [0.96, 1],
            opacity: [0, 1],
            duration: 400,
            easing: "easeOutQuad",
        });
    }, []);

    return (
        <Card
            cardRef={cardRef}
            iconBg="amber"
            icon={<IconWarning />}
            badge="Vérification d'accès"
            badgeColor="amber"
            title="Session déjà active"
        >
            <p className="text-sm text-slate-500 leading-relaxed mb-6">
                Vous avez déjà une connexion active.<br />
                Voulez-vous déconnecter l'ancienne ?
            </p>

            <div className="flex gap-3">
                {/* NON → logout */}
                <button
                    onClick={(e) => { e.preventDefault(); logout.post(route("logout")); }}
                    disabled={logout.processing || keepNew.processing}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-white border-[1.5px] border-red-200 text-red-600 hover:bg-red-50 text-sm font-semibold rounded-xl transition-all duration-200 disabled:opacity-60"
                >
                    {logout.processing && <Spinner color="border-red-400" />}
                    Non
                </button>

                {/* OUI → garder la nouvelle session */}
                <button
                    onClick={(e) => { e.preventDefault(); keepNew.post(route("connection.multiple")); }}
                    disabled={logout.processing || keepNew.processing}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-all duration-200 disabled:opacity-60"
                >
                    {keepNew.processing && <Spinner />}
                    Oui
                </button>
            </div>
        </Card>
    );
}

// ════════════════════════════════════════════════════════
//  VUE 3 — Choix du site
// ════════════════════════════════════════════════════════
function ChoixSite({ sites = [] }) {
    const cardRef = useRef(null);
    const { data, setData, post, processing, errors } = useForm({
        site_id: sites[0]?.id ?? "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("do.choix.site.connexion"), {
            onError: () => {
                animate(cardRef.current, {
                    translateX: [0, -10, 10, -8, 8, -4, 4, 0],
                    duration: 500,
                    easing: "easeInOutSine",
                });
            },
        });
    };

    return (
        <Card
            cardRef={cardRef}
            iconBg="blue"
            icon={<IconShield />}
            badge="Vérification d'accès"
            badgeColor="blue"
            title="Choisir un site"
        >
            <p className="text-sm text-slate-500 leading-relaxed mb-5">
                Vous êtes associé à plusieurs sites.<br />
                Sélectionnez celui avec lequel vous souhaitez travailler.
            </p>

            <form onSubmit={handleSubmit} className="text-left">
                <label htmlFor="site_id" className="block text-[13px] font-semibold text-slate-600 mb-1.5">
                    Sélectionnez un site
                </label>

                <div className="relative mb-4">
                    <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                        <IconBuilding />
                    </div>
                    <select
                        id="site_id"
                        name="site_id"
                        value={data.site_id}
                        onChange={(e) => setData("site_id", e.target.value)}
                        className={`
                            w-full pl-9 pr-8 py-2.5 text-sm text-slate-800 rounded-xl
                            appearance-none outline-none border-[1.5px] bg-slate-50
                            transition-all duration-200
                            focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white
                            ${errors.site_id ? "border-red-400 bg-red-50" : "border-slate-200"}
                        `}
                    >
                        {sites.map((s) => (
                            <option key={s.id} value={s.id}>{s.name}</option>
                        ))}
                    </select>
                    <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                </div>

                {errors.site_id && (
                    <p className="text-xs text-red-600 mb-3 -mt-2">{errors.site_id}</p>
                )}

                <button
                    type="submit"
                    disabled={processing || !data.site_id}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-all duration-200 disabled:opacity-60"
                >
                    {processing ? <Spinner /> : <IconBuilding />}
                    {processing ? "Chargement…" : "Choisir ce site"}
                </button>
            </form>
        </Card>
    );
}

// ════════════════════════════════════════════════════════
//  VUE 4 — Redirection en cours
// ════════════════════════════════════════════════════════
function Redirection() {
    return (
        <div className="flex flex-col items-center gap-3 text-slate-400 text-sm">
            <span className="w-7 h-7 border-[3px] border-slate-200 border-t-blue-500 rounded-full animate-spin" />
            Redirection vers le tableau de bord…
        </div>
    );
}

// ════════════════════════════════════════════════════════
//  PAGE PRINCIPALE
// ════════════════════════════════════════════════════════
/**
 * Chemin : resources/js/Pages/Auth/InitApp.jsx
 *
 * Contrôleur Laravel :
 * ──────────────────────────────────────────────────────
 *  return Inertia::render('Auth/InitApp', [
 *      'user'                   => $user,
 *      'autreSessionExiste'     => autreSessionExiste(),
 *      'utilisateurInterne'     => utilisateurInterne(),
 *      'plusieursSitesAssocies' => plusieursSitesAssocies(),
 *      'hasSiteId'              => !empty(session('site_id')),
 *      'sites'                  => Auth::user()->sites->map(fn($s) => [
 *                                      'id'   => $s->site->id,
 *                                      'name' => $s->site->name,
 *                                  ]),
 *  ]);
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
    const shouldRedirect =
        user?.active &&
        !autreSessionExiste &&
        (!utilisateurInterne || !plusieursSitesAssocies || hasSiteId);

    useEffect(() => {
        if (shouldRedirect) {
            router.visit(route("dashboard"), { replace: true });
        }
    }, [shouldRedirect]);

    const renderContent = () => {
        if (!user?.active)      return <CompteInactif />;
        if (autreSessionExiste) return <SessionMultiple />;
        if (utilisateurInterne && plusieursSitesAssocies && !hasSiteId)
                                return <ChoixSite sites={sites} />;
        return <Redirection />;
    };

    return (
        <>
            <Head title="Initialisation de l'application" />

            <style>{`
                @keyframes fadeUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
            `}</style>

            <div className="min-h-screen flex flex-col items-center justify-center bg-slate-100 px-4 py-10">

                {/* Erreurs de validation globales */}
                {Object.keys(errors).length > 0 && (
                    <div
                        className="w-full max-w-sm mb-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm text-left"
                        style={{ animation: "fadeUp .3s ease both" }}
                    >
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