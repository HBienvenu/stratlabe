import { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';

// ─── Icônes ───────────────────────────────────────────────────
const IconEye = () => (
    <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
);

const IconEyeOff = () => (
    <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
    </svg>
);

const IconMail = () => (
    <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
);

const IconError = () => (
    <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd"
            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
            clipRule="evenodd" />
    </svg>
);

const Spinner = () => (
    <svg className="animate-spin w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
    </svg>
);

// ─── Champ mot de passe avec toggle visibilité ─────────────────
function PasswordField({ id, label, value, onChange, error, placeholder = '••••••••' }) {
    const [visible, setVisible] = useState(false);

    return (
        <div>
            <label htmlFor={id} className="block text-[13px] font-semibold text-slate-600 mb-1.5">
                {label}
            </label>
            <div className="relative">
                <input
                    type={visible ? 'text' : 'password'}
                    id={id}
                    name={id}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    required
                    className={`
                        w-full pr-11 pl-4 py-3 text-[15px] text-slate-900 rounded-xl outline-none
                        border-[1.5px] transition-all duration-200 placeholder:text-slate-300
                        focus:ring-4 focus:bg-white
                        ${error
                            ? 'border-red-400 bg-red-50 focus:ring-red-400/10 focus:border-red-400'
                            : 'border-slate-200 bg-slate-50 focus:border-blue-500 focus:ring-blue-500/10'}
                    `}
                />
                <button
                    type="button"
                    onClick={() => setVisible(v => !v)}
                    className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                    tabIndex={-1}
                    aria-label={visible ? 'Masquer' : 'Afficher'}
                >
                    {visible ? <IconEyeOff /> : <IconEye />}
                </button>
            </div>
            {error && (
                <p className="flex items-center gap-1.5 mt-1.5 text-[13px] text-red-600">
                    <IconError /> {error}
                </p>
            )}
        </div>
    );
}

export default function ResetPassword({ token, email: initialEmail }) {
    const { data, setData, post, processing, errors } = useForm({
        token:                 token ?? '',
        email:                 initialEmail ?? '',
        password:              '',
        password_confirmation: '',
    });

    function handleSubmit(e) {
        e.preventDefault();
        post(route('password.renitialise.update'));
    }

    return (
        <>
            <Head title="Réinitialisation du mot de passe" />

            <style>{`
                @keyframes fadeUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
                .card-enter { animation: fadeUp .45s cubic-bezier(.22,1,.36,1) both; }
            `}</style>

            {/* Fond */}
            <div
                className="min-h-screen flex items-center justify-center px-4 py-10"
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
                    className="card-enter bg-white border border-slate-200 rounded-2xl w-full max-w-md p-8 sm:p-10"
                    style={{ boxShadow: '0 20px 60px rgba(59,91,219,.10), 0 4px 16px rgba(0,0,0,.06)' }}
                >

                    {/* ── Header ── */}
                    <div className="text-center mb-8">
                        <h1 className="text-xl font-bold text-slate-900 mb-2 tracking-tight">
                            Réinitialisation du mot de passe
                        </h1>
                        <p className="text-sm text-slate-500 leading-relaxed">
                            Choisissez un nouveau mot de passe sécurisé pour votre compte.
                        </p>
                    </div>

                    {/* ── Formulaire ── */}
                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                        {/* Token caché */}
                        <input type="hidden" name="token" value={data.token} />

                        {/* Email */}
                        <div>
                            <label htmlFor="email" className="block text-[13px] font-semibold text-slate-600 mb-1.5">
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
                                        w-full pl-11 pr-4 py-3 text-[15px] text-slate-900 rounded-xl outline-none
                                        border-[1.5px] transition-all duration-200 placeholder:text-slate-300
                                        focus:ring-4 focus:bg-white
                                        ${errors.email
                                            ? 'border-red-400 bg-red-50 focus:ring-red-400/10 focus:border-red-400'
                                            : 'border-slate-200 bg-slate-50 focus:border-blue-500 focus:ring-blue-500/10'}
                                    `}
                                />
                            </div>
                            {errors.email && (
                                <p className="flex items-center gap-1.5 mt-1.5 text-[13px] text-red-600">
                                    <IconError /> {errors.email}
                                </p>
                            )}
                        </div>

                        {/* Nouveau mot de passe */}
                        <PasswordField
                            id="password"
                            label="Nouveau mot de passe"
                            value={data.password}
                            onChange={e => setData('password', e.target.value)}
                            error={errors.password}
                        />

                        {/* Confirmation */}
                        <PasswordField
                            id="password_confirmation"
                            label="Confirmer le mot de passe"
                            value={data.password_confirmation}
                            onChange={e => setData('password_confirmation', e.target.value)}
                            error={errors.password_confirmation}
                        />

                        {/* Bouton submit */}
                        <button
                            type="submit"
                            disabled={processing}
                            className="mt-1 flex items-center justify-center gap-2 w-full py-3 px-5 text-[15px] font-semibold text-white rounded-xl transition-all duration-200 disabled:opacity-60"
                            style={{
                                background: 'linear-gradient(135deg, #3b5bdb 0%, #7048e8 100%)',
                                boxShadow: '0 4px 16px rgba(59,91,219,.35)',
                            }}
                        >
                            {processing && <Spinner />}
                            {processing ? 'Réinitialisation…' : 'Réinitialiser le mot de passe'}
                        </button>

                        {/* Retour connexion */}
                        <div className="text-center">
                            <Link
                                href={route('login')}
                                className="text-[13px] text-slate-400 hover:text-blue-600 transition-colors"
                            >
                                ← Retour à la connexion
                            </Link>
                        </div>

                    </form>
                </div>
            </div>
        </>
    );
}
