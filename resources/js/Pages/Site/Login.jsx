import { Head, useForm } from "@inertiajs/react";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import SiteLayout from "../Layouts/Site/SiteLayout";

// ─── ICÔNES ───────────────────────────────────────────────────────────────────
const IconMail = () => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="w-4 h-4"
    >
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
);

const IconLock = () => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="w-4 h-4"
    >
        <rect x="3" y="11" width="18" height="11" rx="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
);

const IconEye = ({ open }) => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="w-4 h-4"
    >
        {open ? (
            <>
                <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
                <circle cx="12" cy="12" r="3" />
            </>
        ) : (
            <>
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-10-8-10-8a18.45 18.45 0 0 1 5.06-5.94" />
                <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 10 8 10 8a18.5 18.5 0 0 1-2.16 3.19" />
                <line x1="2" y1="2" x2="22" y2="22" />
            </>
        )}
    </svg>
);

const IconArrow = () => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
    >
        <path
            d="M5 12h14M12 5l7 7-7 7"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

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
                ${
                    error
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

// ─── FLOATING ORB ─────────────────────────────────────────────────────────────
function Orb({ className, delay = 0 }) {
    const ref = useRef(null);
    useEffect(() => {
        gsap.to(ref.current, {
            y: "+=18",
            x: "+=8",
            duration: 4 + delay,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay,
        });
    }, []);
    return <div ref={ref} className={className} />;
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
                {/* ── Fond décoratif ── */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    <Orb
                        delay={0}
                        className="absolute -top-24 -left-24 w-96 h-96 rounded-full opacity-[0.07] dark:opacity-[0.10]"
                        style={{
                            background:
                                "radial-gradient(circle, #78BE20, transparent 70%)",
                        }}
                    />
                    <Orb
                        delay={1.2}
                        className="absolute -bottom-16 -right-16 w-80 h-80 rounded-full opacity-[0.06] dark:opacity-[0.09]"
                        style={{
                            background:
                                "radial-gradient(circle, #0D3320, transparent 70%)",
                        }}
                    />
                    <svg
                        className="absolute inset-0 w-full h-full opacity-[0.025] dark:opacity-[0.04]"
                        preserveAspectRatio="none"
                    >
                        <defs>
                            <pattern
                                id="lg"
                                width="60"
                                height="60"
                                patternUnits="userSpaceOnUse"
                            >
                                <path
                                    d="M 60 0 L 0 0 0 60"
                                    fill="none"
                                    stroke="#78BE20"
                                    strokeWidth="1"
                                />
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#lg)" />
                    </svg>
                </div>

                {/* ── Carte formulaire ── */}
                <div
                    ref={cardRef}
                    className="relative z-10 w-full max-w-md opacity-0 bg-white dark:bg-gray-900 rounded-3xl shadow-2xl dark:shadow-[0_30px_80px_rgba(0,0,0,0.6)] px-8 sm:px-12 py-12"
                >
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
                            <a
                                href=""
                                className="text-xs text-[#78BE20] hover:underline font-medium transition-colors"
                            >
                                Mot de passe oublié ?
                            </a>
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
                                        Se connecter <IconArrow />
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
