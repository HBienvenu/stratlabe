import { Head, useForm, Link } from "@inertiajs/react";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import SiteLayout from "../Layouts/Site/SiteLayout";
import IconMail from "../Components/Ux/IconMail";
import IconLock from "../Components/Ux/IconLock";
import IconArrowLogin from "../Components/Ux/IconArrowLogin";
import IconEye from "../Components/Ux/IconEye";


// ─── CHAMP INPUT ──────────────────────────────────────────────────────────────
function Field({ label, id, icon, error, children, required }) {
    return (
        <div className="flex flex-col gap-1.5">
            <label
                htmlFor={id}
                className="text-xs font-semibold tracking-widest uppercase text-gray-500 dark:text-gray-400 flex items-center gap-1"
            >
                {label}
                {required && <span className="text-[#78BE20]">*</span>}
            </label>
            <div
                className={`relative flex items-center rounded-xl border transition-all duration-200
                ${error
                        ? "border-red-400 dark:border-red-500 bg-red-50/50 dark:bg-red-900/10"
                        : "border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/60 focus-within:border-[#78BE20] dark:focus-within:border-[#78BE20] focus-within:bg-white dark:focus-within:bg-gray-800"
                    }`}
            >
                <span className="absolute left-3.5 text-gray-400 dark:text-gray-500 pointer-events-none">
                    {icon}
                </span>
                {children}
            </div>
            {error && (
                <p className="text-xs text-red-500 dark:text-red-400 flex items-center gap-1 mt-0.5">
                    <span>⚠</span> {error}
                </p>
            )}
        </div>
    );
}

// ─── LOGIN PAGE ───────────────────────────────────────────────────────────────
export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        email: "",
        password: "",
        remember: false,
    });

    const [showPass, setShowPass] = useState(false);
    const wrapRef = useRef(null);
    const cardRef = useRef(null);

    // ── Entrance GSAP ──
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.timeline({ defaults: { ease: "power3.out" } })
                .fromTo(
                    cardRef.current,
                    { opacity: 0, y: 30, scale: 0.97 },
                    { opacity: 1, y: 0, scale: 1, duration: 0.9 },
                )
                .fromTo(
                    cardRef.current.querySelectorAll(".field-animate"),
                    { opacity: 0, y: 18 },
                    { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 },
                    "-=0.5",
                );
        }, wrapRef);

        return () => ctx.revert();
    }, []);

    const shakeForm = () => {
        import("animejs").then(({ default: anime }) => {
            anime({
                targets: cardRef.current,
                translateX: [0, -10, 10, -8, 8, -4, 4, 0],
                duration: 500,
                easing: "easeInOutSine",
            });
        });
    };

    const submit = (e) => {
        e.preventDefault();
        post(route("doLogin"), { onError: shakeForm });
    };

    const handleFocus = (e) => {
        import("animejs").then(({ default: anime }) => {
            anime({
                targets: e.currentTarget.parentElement,
                scale: [1, 1.01, 1],
                duration: 300,
                easing: "easeOutBack",
            });
        });
    };

    return (
        <SiteLayout>
            <Head title="Connexion — MicroFinance" />

            <section
                ref={wrapRef}
                className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-50 dark:bg-gray-950 pt-20 pb-12 px-4"
            >

                {/* ── Carte formulaire ── */}
                <div
                    ref={cardRef}
                    className="relative z-10 w-full max-w-md opacity-0 bg-white dark:bg-gray-900 rounded-3xl shadow-2xl dark:shadow-[0_30px_80px_rgba(0,0,0,0.6)] px-8 sm:px-12 py-12"
                >
                    {/* Erreur générale (identifiants incorrects, trop de tentatives…) */}
                    {errors.message && (
                        <div className="mb-5 flex items-start gap-2.5 px-4 py-3 rounded-xl bg-red-50 dark:bg-red-900/15 border border-red-200 dark:border-red-700/50">
                            <span className="text-red-400 mt-0.5 flex-shrink-0">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                                    <circle cx="12" cy="12" r="10" />
                                    <line x1="12" y1="8" x2="12" y2="12" />
                                    <line x1="12" y1="16" x2="12.01" y2="16" />
                                </svg>
                            </span>
                            <p className="text-sm text-red-600 dark:text-red-400">{errors.message}</p>
                        </div>
                    )}
                    <form onSubmit={submit} className="flex flex-col gap-5">
                        {/* Email */}
                        <div className="field-animate opacity-0">
                            <Field
                                label="Adresse e-mail"
                                id="email"
                                icon={<IconMail />}
                                error={errors.email}
                                required
                            >
                                <input
                                    id="email"
                                    type="email"
                                    autoComplete="email"
                                    value={data.email}
                                    onFocus={handleFocus}
                                    onChange={(e) =>
                                        setData("email", e.target.value)
                                    }
                                    placeholder="nom@exemple.com"
                                    className="w-full pl-10 pr-4 py-3.5 bg-transparent text-sm text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none rounded-xl"
                                />
                            </Field>
                        </div>

                        {/* Mot de passe */}
                        <div className="field-animate opacity-0">
                            <Field
                                label="Mot de passe"
                                id="password"
                                icon={<IconLock />}
                                error={errors.password}
                                required
                            >
                                <input
                                    id="password"
                                    type={showPass ? "text" : "password"}
                                    autoComplete="current-password"
                                    value={data.password}
                                    onFocus={handleFocus}
                                    onChange={(e) =>
                                        setData("password", e.target.value)
                                    }
                                    placeholder="••••••••"
                                    className="w-full pl-10 pr-12 py-3.5 bg-transparent text-sm text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none rounded-xl"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPass(!showPass)}
                                    className="absolute right-3.5 text-gray-400 hover:text-[#78BE20] transition-colors"
                                    aria-label={
                                        showPass ? "Masquer" : "Afficher"
                                    }
                                >
                                    <IconEye open={showPass} />
                                </button>
                            </Field>
                        </div>

                        {/* Se souvenir + Mot de passe oublié */}
                        <div className="field-animate opacity-0 flex items-center justify-between">
                            <label className="flex items-center gap-2.5 cursor-pointer group">
                                <div
                                    onClick={() =>
                                        setData("remember", !data.remember)
                                    }
                                    className={`w-4 h-4 rounded flex items-center justify-center border-2 transition-all duration-200 flex-shrink-0
                                        ${data.remember ? "bg-[#78BE20] border-[#78BE20]" : "border-gray-300 dark:border-gray-600 group-hover:border-[#78BE20]/50"}`}
                                >
                                    {data.remember && (
                                        <svg
                                            viewBox="0 0 12 10"
                                            fill="none"
                                            className="w-2.5 h-2.5"
                                        >
                                            <path
                                                d="M1 5l3 3 7-7"
                                                stroke="#0D3320"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                    )}
                                </div>
                                <span className="text-xs text-gray-500 dark:text-gray-400 select-none">
                                    Se souvenir de moi
                                </span>
                            </label>
                            <Link
                                href={route("password.forgot")}
                                className="text-xs text-[#78BE20] hover:underline font-medium transition-colors"
                            >
                                Mot de passe oublié ?
                            </Link>
                        </div>

                        {/* Bouton submit */}
                        <div className="field-animate opacity-0 mt-1">
                            <button
                                type="submit"
                                disabled={processing}
                                className="group w-full flex items-center justify-center gap-2 bg-[#78BE20] hover:bg-[#6aad18] text-[#0D3320] font-bold py-3.5 rounded-xl text-sm tracking-wide shadow-[0_4px_20px_rgba(120,190,32,0.3)] hover:shadow-[0_6px_28px_rgba(120,190,32,0.45)] transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                            >
                                {processing ? (
                                    <>
                                        <svg
                                            className="animate-spin w-4 h-4"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                        >
                                            <circle
                                                cx="12"
                                                cy="12"
                                                r="10"
                                                stroke="currentColor"
                                                strokeWidth="3"
                                                strokeDasharray="31.4"
                                                strokeDashoffset="10"
                                            />
                                        </svg>
                                        Connexion en cours…
                                    </>
                                ) : (
                                    <>
                                        Se connecter <IconArrowLogin />
                                    </>
                                )}
                            </button>
                        </div>
                    </form>

                    {/* Séparateur */}
                    <div className="field-animate opacity-0 flex items-center gap-3 my-6">
                        <div className="flex-1 h-px bg-gray-100 dark:bg-gray-800" />
                        <span className="text-[10px] text-gray-300 dark:text-gray-600 uppercase tracking-widest">
                            ou
                        </span>
                        <div className="flex-1 h-px bg-gray-100 dark:bg-gray-800" />
                    </div>

                    {/* Lien inscription */}
                    <p className="field-animate opacity-0 text-center text-sm text-gray-400 dark:text-gray-500">
                        Pas encore membre ?{" "}
                        <a
                            href="/adhesion"
                            className="text-[#78BE20] font-semibold hover:underline"
                        >
                            Faire une demande de prêt
                        </a>
                    </p>
                </div>
            </section>
        </SiteLayout>
    );
}
