import { useState, useEffect, useRef } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import IconMail from "../../Components/Ux/IconMail";
import IconCheck from "../../Components/Ux/IconCheck";

const IconSend = () => (
    <svg className="w-[18px] h-[18px] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
);

const IconArrowLeft = () => (
    <svg className="w-[17px] h-[17px] flex-shrink-0 transition-transform duration-200 group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
    </svg>
);

const IconInfo = () => (
    <svg className="w-4 h-4 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd"
            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
            clipRule="evenodd" />
    </svg>
);

const IconError = () => (
    <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd"
            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
            clipRule="evenodd" />
    </svg>
);

const IconClose = () => (
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const Spinner = () => (
    <svg className="animate-spin w-[18px] h-[18px] flex-shrink-0" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
    </svg>
);

function Alert({ type, message, onClose }) {
    useEffect(() => {
        const t = setTimeout(onClose, 6000);
        return () => clearTimeout(t);
    }, [onClose]);

    const styles = {
        success: 'bg-green-50 border-green-200 text-green-800',
        error:   'bg-red-50   border-red-200   text-red-800',
    };

    return (
        <div
            className={`flex items-start gap-2.5 p-3.5 border rounded-xl text-sm mb-5 ${styles[type]}`}
            style={{ animation: 'fadeUp .35s ease both' }}
        >
            {type === 'success' ? <IconCheck /> : <IconError />}
            <span
                className="flex-1 leading-snug"
                dangerouslySetInnerHTML={{ __html: message }}
            />
            <button onClick={onClose} className="opacity-60 hover:opacity-100 transition-opacity ml-auto">
                <IconClose />
            </button>
        </div>
    );
}

export default function ForgotPassword({ status }) {
    const { data, setData, post, processing, errors, reset } = useForm({ email: '' });
    const [alerts, setAlerts]   = useState([]);
    const alertId               = useRef(0);

    // Afficher le status Inertia (ex: "We have emailed your password reset link!")
    useEffect(() => {
        if (status) addAlert('success', status);
    }, [status]);

    // Afficher les erreurs serveur comme alertes
    useEffect(() => {
        if (errors.email) addAlert('error', errors.email);
    }, [errors.email]);

    function addAlert(type, message) {
        const id = ++alertId.current;
        setAlerts(prev => [...prev, { id, type, message }]);
    }

    function removeAlert(id) {
        setAlerts(prev => prev.filter(a => a.id !== id));
    }

    function handleSubmit(e) {
        e.preventDefault();
        post(route('send.email.password.forgot'), {
            onSuccess: () => {
                reset('email');
                addAlert('success', `Un lien de réinitialisation a été envoyé à <strong>${data.email}</strong>.`);
            },
        });
    }

    const hasEmailError = !!errors.email;

    return (
        <>
            <Head title="Réinitialisation du mot de passe" />

            {/* Styles d'animation */}
            <style>{`
                @keyframes fadeUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
                .card-enter { animation: fadeUp .5s cubic-bezier(.22,1,.36,1) both; }
            `}</style>

            {/* Fond */}
            <div
                className="min-h-screen flex items-center justify-center px-4 py-8"
                style={{
                    background: '#f0f4ff',
                    backgroundImage: `
                        radial-gradient(ellipse 80% 60% at 20% 10%, rgba(59,91,219,.10) 0%, transparent 60%),
                        radial-gradient(ellipse 60% 50% at 80% 90%, rgba(112,72,232,.08) 0%, transparent 60%)
                    `,
                }}
            >
                {/* Carte */}
                <div
                    className="card-enter bg-white border border-slate-200 rounded-2xl shadow-2xl w-full max-w-[440px] p-8 sm:p-10"
                    style={{ boxShadow: '0 20px 60px rgba(59,91,219,.10), 0 4px 16px rgba(0,0,0,.06)' }}
                >

                    {/* ── Alertes flash ── */}
                    <div>
                        {alerts.map(a => (
                            <Alert
                                key={a.id}
                                type={a.type}
                                message={a.message}
                                onClose={() => removeAlert(a.id)}
                            />
                        ))}
                    </div>

                    {/* ── Header ── */}
                    <div className="text-center mb-8">

                        <h1
                            className="text-2xl font-bold text-slate-900 mb-2 tracking-tight"
                            style={{ fontFamily: "'Sora', sans-serif", letterSpacing: '-.02em' }}
                        >
                            Mot de passe oublié ?
                        </h1>
                        <p className="text-sm text-slate-500 leading-relaxed max-w-xs mx-auto">
                            Saisissez votre adresse e-mail et nous vous enverrons un lien pour réinitialiser votre mot de passe.
                        </p>
                    </div>

                    {/* ── Formulaire ── */}
                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                        {/* Champ Email */}
                        <div>
                            <label htmlFor="email" className="block text-[13px] font-semibold text-slate-700 mb-2 tracking-wide">
                                Adresse e-mail
                            </label>

                            <div className="relative">
                                <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none text-slate-400">
                                    <IconMail />
                                </div>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={data.email}
                                    onChange={e => setData('email', e.target.value)}
                                    placeholder="votre@email.com"
                                    autoComplete="email"
                                    required
                                    className={`
                                        w-full pl-11 pr-4 py-3 text-[15px] text-slate-900 rounded-[10px] outline-none
                                        border-[1.5px] transition-all duration-200
                                        placeholder:text-slate-400
                                        focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10
                                        ${hasEmailError
                                            ? 'border-red-400 bg-red-50 focus:ring-red-400/10 focus:border-red-400'
                                            : 'border-slate-200 bg-slate-50'}
                                    `}
                                />
                            </div>

                            {hasEmailError && (
                                <p className="flex items-center gap-1.5 mt-2 text-[13px] text-red-600">
                                    <IconError />
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        {/* Bouton submit */}
                        <button
                            type="submit"
                            disabled={processing}
                            className="flex items-center justify-center gap-2 w-full py-3 px-5 text-[15px] font-semibold text-white rounded-[10px] transition-all duration-200 disabled:opacity-60"
                            style={{
                                background: 'linear-gradient(135deg, #3b5bdb 0%, #7048e8 100%)',
                                boxShadow: '0 4px 16px rgba(59,91,219,.35)',
                            }}
                            onMouseEnter={e => { if (!processing) e.currentTarget.style.filter = 'brightness(1.07)'; }}
                            onMouseLeave={e => { e.currentTarget.style.filter = ''; }}
                        >
                            {processing ? <Spinner /> : <IconSend />}
                            <span>{processing ? 'Envoi en cours…' : 'Envoyer le lien'}</span>
                        </button>

                        {/* Divider */}
                        <div className="flex items-center gap-3 text-[13px] text-slate-400">
                            <span className="flex-1 h-px bg-slate-200" />
                            ou
                            <span className="flex-1 h-px bg-slate-200" />
                        </div>

                        {/* Retour connexion */}
                        <Link
                            href={route('login')}
                            className="group flex items-center justify-center gap-2 w-full py-3 px-5 text-[15px] font-medium text-slate-500 bg-white border-[1.5px] border-slate-200 rounded-[10px] transition-all duration-200 hover:bg-slate-50 hover:border-indigo-200 hover:text-blue-600"
                        >
                            <IconArrowLeft />
                            Retour à la connexion
                        </Link>
                    </form>

                    <div className="flex gap-2.5 mt-6 p-3.5 bg-blue-50 border border-blue-200 rounded-[10px]">
                        <span className="text-blue-600">
                            <IconInfo />
                        </span>
                        <p className="text-[13px] text-blue-800 leading-snug">
                            Si vous ne recevez pas l'e-mail dans les 5 minutes, vérifiez votre dossier spam ou contactez l'assistance.
                        </p>
                    </div>

                </div>
            </div>
        </>
    );
}
