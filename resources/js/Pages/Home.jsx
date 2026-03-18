import { Head, Link } from "@inertiajs/react";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AOS from "aos";
import "aos/dist/aos.css";

gsap.registerPlugin(ScrollTrigger);

// ─── ICONS ────────────────────────────────────────────────────────────────────
const IconCoins = () => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="w-7 h-7"
    >
        <circle cx="8" cy="8" r="6" />
        <path d="M18.09 10.37A6 6 0 1 1 10.34 18" />
        <path d="M7 6h1v4" />
        <path d="m16.71 13.88.7.71-2.82 2.82" />
    </svg>
);
const IconShield = () => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="w-7 h-7"
    >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
);
const IconTrendUp = () => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="w-7 h-7"
    >
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline points="16 7 22 7 22 13" />
    </svg>
);
const IconCalendar = () => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="w-7 h-7"
    >
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
);
const IconPiggy = () => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="w-7 h-7"
    >
        <path d="M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8.5 3.1 1.3 4.1A3.6 3.6 0 0 1 7 18v1h2v-1a6 6 0 0 0 2 .5 6 6 0 0 0 2-.5V19h2v-1c.4-.4.8-.8 1.1-1.3 1.3-.4 2.9-1.3 2.9-3.7 0-1-.3-1.8-.6-2.5" />
        <path d="M19 5c0 0 0 2 2 2" />
        <circle cx="16.5" cy="10.5" r=".5" fill="currentColor" />
    </svg>
);
const IconUsers = () => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="w-7 h-7"
    >
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
);
const IconArrow = () => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="w-5 h-5"
    >
        <line x1="5" y1="12" x2="19" y2="12" />
        <polyline points="12 5 19 12 12 19" />
    </svg>
);
const IconMenu = () => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="w-6 h-6"
    >
        <line x1="3" y1="6" x2="21" y2="6" />
        <line x1="3" y1="12" x2="21" y2="12" />
        <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
);
const IconX = () => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="w-6 h-6"
    >
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
);
const IconCheck = () => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        className="w-5 h-5"
    >
        <polyline points="20 6 9 17 4 12" />
    </svg>
);

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const links = [
        { label: "Accueil", href: "#accueil" },
        { label: "Services", href: "#services" },
        { label: "Comment ça marche", href: "#fonctionnement" },
        { label: "À propos", href: "#apropos" },
        { label: "Contact", href: "#contact" },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
                scrolled
                    ? "bg-white/95 backdrop-blur-md shadow-[0_2px_30px_rgba(0,0,0,0.08)]"
                    : "bg-transparent"
            }`}
        >
            <div className="max-w-7xl mx-auto px-5 lg:px-10 flex items-center justify-between h-20">
                {/* Logo */}
                <Link href="/" className="flex items-center group">
                    <img
                        src="/images/logo.png"
                        alt=""
                        width={100}
                        height={100}
                    />
                    <div className="leading-tight">
                        <p
                            className={`font-black text-base tracking-wide ${
                                scrolled ? "text-black" : "text-white"
                            }`}
                            style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                            MicroFinance
                        </p>
                        <p className="text-[#78BE20] text-[10px] tracking-[0.2em] uppercase font-medium">
                            Votre partenaire
                        </p>
                    </div>
                </Link>

                {/* Desktop links */}
                <ul className="hidden lg:flex items-center gap-8">
                    {links.map((l) => (
                        <li key={l.label}>
                            <a
                                href={l.href}
                                className={`text-sm font-medium tracking-wide transition-colors duration-200 relative after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#78BE20] after:transition-all after:duration-300 hover:after:w-full ${scrolled ? "text-[#0D3320]/70 hover:text-[#78BE20]" : "text-white/70 hover:text-[#78BE20]"}`}
                            >
                                {l.label}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* CTA */}
                <div className="hidden lg:flex items-center gap-3">
                    <Link
                        href="/login"
                        className={`text-sm font-medium px-4 py-2 transition-colors ${scrolled ? "text-[#0D3320]/70 hover:text-[#0D3320]" : "text-white/80 hover:text-white"}`}
                    >
                        Connexion
                    </Link>
                    <Link
                        href="/adhesion"
                        className="bg-gradient-to-r from-[#78BE20] to-[#9AD435] text-[#0D3320] text-sm font-bold px-5 py-2.5 rounded-lg hover:shadow-[0_0_20px_rgba(120,190,32,0.4)] transition-all duration-300 hover:scale-105"
                    >
                        Demander un prêt
                    </Link>
                </div>

                {/* Mobile toggle */}
                <button
                    onClick={() => setOpen(!open)}
                    className="lg:hidden text-white p-2"
                >
                    {open ? <IconX /> : <IconMenu />}
                </button>
            </div>

            {/* Mobile menu */}
            <div
                className={`lg:hidden transition-all duration-400 overflow-hidden bg-[#0D3320]/98 backdrop-blur-md ${
                    open ? "max-h-[500px] border-t border-white/10" : "max-h-0"
                }`}
            >
                <div className="px-5 py-6 flex flex-col gap-4">
                    {links.map((l) => (
                        <a
                            key={l.label}
                            href={l.href}
                            onClick={() => setOpen(false)}
                            className="text-white/70 hover:text-[#78BE20] text-base font-medium py-1 border-b border-white/5 transition-colors"
                        >
                            {l.label}
                        </a>
                    ))}
                    <div className="flex flex-col gap-3 mt-2">
                        <Link
                            href="/login"
                            className="text-center border border-white/20 text-white text-sm font-medium px-5 py-3 rounded-lg hover:border-[#78BE20]/50 transition-colors"
                        >
                            Connexion
                        </Link>
                        <Link
                            href="/adhesion"
                            className="text-center bg-gradient-to-r from-[#78BE20] to-[#9AD435] text-[#0D3320] text-sm font-bold px-5 py-3 rounded-lg"
                        >
                            Demander un prêt
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
function Hero() {
    const heroRef = useRef(null);
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);
    const ctaRef = useRef(null);
    const badgeRef = useRef(null);
    const cardsRef = useRef(null);

    useEffect(() => {
        const tl = gsap.timeline({ delay: 0.2 });

        tl.fromTo(
            badgeRef.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
        )
            .fromTo(
                titleRef.current.children,
                { opacity: 0, y: 50, skewY: 3 },
                {
                    opacity: 1,
                    y: 0,
                    skewY: 0,
                    duration: 0.9,
                    stagger: 0.12,
                    ease: "power4.out",
                },
                "-=0.3",
            )
            .fromTo(
                subtitleRef.current,
                { opacity: 0, y: 25 },
                { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
                "-=0.5",
            )
            .fromTo(
                ctaRef.current.children,
                { opacity: 0, y: 20, scale: 0.95 },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.6,
                    stagger: 0.1,
                    ease: "back.out(1.4)",
                },
                "-=0.4",
            )
            .fromTo(
                cardsRef.current.children,
                { opacity: 0, y: 30, scale: 0.95 },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.6,
                    stagger: 0.1,
                    ease: "power3.out",
                },
                "-=0.2",
            );

        // Floating animation for hero cards
        gsap.to(".hero-float", {
            y: -8,
            duration: 2.5,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
            stagger: 0.4,
        });
    }, []);

    return (
        <section
            id="accueil"
            ref={heroRef}
            className="relative min-h-screen flex items-center overflow-hidden"
            style={{
                background:
                    "linear-gradient(135deg, #0A2B16 0%, #0D3320 40%, #0F3D24 70%, #11462A 100%)",
            }}
        >
            {/* Background decorations */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div
                    className="absolute top-20 right-[10%] w-96 h-96 rounded-full opacity-[0.07]"
                    style={{
                        background:
                            "radial-gradient(circle, #78BE20 0%, transparent 70%)",
                    }}
                />
                <div
                    className="absolute bottom-20 left-[5%] w-72 h-72 rounded-full opacity-[0.05]"
                    style={{
                        background:
                            "radial-gradient(circle, #1A6644 0%, transparent 70%)",
                    }}
                />
                {/* Grid lines */}
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage:
                            "linear-gradient(#78BE20 1px, transparent 1px), linear-gradient(90deg, #78BE20 1px, transparent 1px)",
                        backgroundSize: "60px 60px",
                    }}
                />
                {/* Diagonal accent */}
                <div
                    className="absolute top-0 right-0 w-1/2 h-full opacity-[0.04]"
                    style={{
                        background:
                            "linear-gradient(200deg, #78BE20 0%, transparent 50%)",
                    }}
                />
            </div>

            <div className="relative max-w-7xl mx-auto px-5 lg:px-10 py-32 w-full">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left */}
                    <div>
                        <div
                            ref={badgeRef}
                            className="inline-flex items-center gap-2 bg-[#78BE20]/15 border border-[#78BE20]/30 text-[#78BE20] text-xs font-semibold px-4 py-2 rounded-full mb-8 tracking-widest uppercase"
                        >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#78BE20] animate-pulse" />
                            Institution de microfinance
                        </div>

                        <div ref={titleRef}>
                            <h1
                                className="text-5xl lg:text-7xl font-black text-white leading-[1.05] tracking-tight mb-0"
                                style={{
                                    fontFamily: "'Playfair Display', serif",
                                }}
                            >
                                <span className="block">Financez</span>
                                <span className="block bg-gradient-to-r from-[#78BE20] to-[#B5E050] bg-clip-text text-transparent">
                                    votre commerce
                                </span>
                                <span className="block text-white/90">
                                    en toute confiance
                                </span>
                            </h1>
                        </div>

                        <p
                            ref={subtitleRef}
                            className="mt-7 text-white/55 text-lg leading-relaxed max-w-lg"
                        >
                            Des solutions de prêt adaptées aux petits
                            commerçants, avec un suivi transparent, des
                            remboursements flexibles et un système d'épargne
                            intégré.
                        </p>

                        <div
                            ref={ctaRef}
                            className="mt-10 flex flex-wrap gap-4"
                        >
                            <Link
                                href="/adhesion"
                                className="group flex items-center gap-3 bg-gradient-to-r from-[#78BE20] to-[#9AD435] text-[#0D3320] font-bold px-7 py-4 rounded-xl text-sm hover:shadow-[0_8px_30px_rgba(120,190,32,0.45)] transition-all duration-300 hover:-translate-y-0.5"
                            >
                                Soumettre ma demande
                                <span className="group-hover:translate-x-1 transition-transform">
                                    <IconArrow />
                                </span>
                            </Link>
                            <a
                                href="#services"
                                className="flex items-center gap-3 border border-white/20 text-white font-medium px-7 py-4 rounded-xl text-sm hover:border-[#78BE20]/50 hover:bg-white/5 transition-all duration-300"
                            >
                                Découvrir nos services
                            </a>
                        </div>

                        {/* Trust indicators */}
                        <div className="mt-12 flex items-center gap-8">
                            {[
                                {
                                    value: "500+",
                                    label: "Commerçants financés",
                                },
                                { value: "98%", label: "Taux de satisfaction" },
                                { value: "3 ans", label: "D'expérience" },
                            ].map((stat) => (
                                <div key={stat.label} className="text-center">
                                    <p
                                        className="text-[#78BE20] text-2xl font-black"
                                        style={{
                                            fontFamily:
                                                "'Playfair Display', serif",
                                        }}
                                    >
                                        {stat.value}
                                    </p>
                                    <p className="text-white/40 text-xs mt-0.5 whitespace-nowrap">
                                        {stat.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right — floating cards */}
                    <div
                        ref={cardsRef}
                        className="hidden lg:grid grid-cols-2 gap-4"
                    >
                        {[
                            {
                                icon: <IconCoins />,
                                title: "Prêts rapides",
                                desc: "Financement accordé en quelques jours après validation de votre dossier.",
                                color: "#78BE20",
                                delay: "0s",
                            },
                            {
                                icon: <IconCalendar />,
                                title: "Remboursement quotidien",
                                desc: "Remboursez à votre rythme grâce à notre système de collecte journalière.",
                                color: "#1A6644",
                                delay: "0.4s",
                            },
                            {
                                icon: <IconPiggy />,
                                title: "Épargne intégrée",
                                desc: "Constituez votre épargne automatiquement à chaque remboursement.",
                                color: "#3DAF7A",
                                delay: "0.8s",
                            },
                            {
                                icon: <IconShield />,
                                title: "Données sécurisées",
                                desc: "Vos informations financières sont protégées et accessibles en temps réel.",
                                color: "#2E9E6B",
                                delay: "1.2s",
                            },
                        ].map((card, i) => (
                            <div
                                key={i}
                                className={`hero-float bg-white/[0.05] backdrop-blur-sm border border-white/10 rounded-2xl p-5 hover:bg-white/[0.08] hover:border-white/20 transition-all duration-300 cursor-default`}
                                style={{ animationDelay: card.delay }}
                            >
                                <div
                                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                                    style={{
                                        background: `${card.color}20`,
                                        color: card.color,
                                    }}
                                >
                                    {card.icon}
                                </div>
                                <h3 className="text-white font-bold text-sm mb-2">
                                    {card.title}
                                </h3>
                                <p className="text-white/45 text-xs leading-relaxed">
                                    {card.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
                <span className="text-white text-[10px] tracking-widest uppercase">
                    Défiler
                </span>
                <div className="w-px h-12 bg-gradient-to-b from-white to-transparent animate-pulse" />
            </div>
        </section>
    );
}

// ─── SERVICES ─────────────────────────────────────────────────────────────────
function Services() {
    const services = [
        {
            icon: <IconCoins />,
            title: "Octroi de prêts",
            desc: "Bénéficiez de financements par unités adaptées à votre capacité de remboursement. Processus rapide et transparent.",
            features: [
                "Demande en ligne",
                "Étude de dossier",
                "Déblocage rapide",
            ],
            color: "#78BE20",
        },
        {
            icon: <IconCalendar />,
            title: "Collecte journalière",
            desc: "Nos collecteurs se déplacent chaque jour pour recueillir vos remboursements, sans perturber votre activité.",
            features: [
                "Collecte à domicile",
                "Reçu numérique",
                "Suivi en temps réel",
            ],
            color: "#1A6644",
        },
        {
            icon: <IconPiggy />,
            title: "Système d'épargne",
            desc: "Chaque remboursement effectué alimente automatiquement votre compte d'épargne personnel, sécurisé et accessible.",
            features: [
                "Épargne automatique",
                "Solde consultable",
                "Historique détaillé",
            ],
            color: "#3DAF7A",
        },
        {
            icon: <IconTrendUp />,
            title: "Suivi financier",
            desc: "Consultez en temps réel l'état de votre prêt, vos remboursements effectués et votre progression.",
            features: [
                "Tableau de bord",
                "Historique complet",
                "Notifications",
            ],
            color: "#3DAF7A",
        },
        {
            icon: <IconShield />,
            title: "Sécurité & Transparence",
            desc: "Toutes les opérations sont horodatées et traçables. Votre espace personnel garantit la confidentialité de vos données.",
            features: [
                "Données chiffrées",
                "Logs d'accès",
                "Double validation",
            ],
            color: "#2E9E6B",
        },
        {
            icon: <IconUsers />,
            title: "Accompagnement dédié",
            desc: "Un collecteur attitré vous accompagne tout au long de votre parcours pour répondre à vos questions.",
            features: [
                "Conseils personnalisés",
                "Support réactif",
                "Suivi terrain",
            ],
            color: "#A8D428",
        },
    ];

    return (
        <section id="services" className="py-28 bg-[#F0F7F1]">
            <div className="max-w-7xl mx-auto px-5 lg:px-10">
                <div className="text-center mb-20" data-aos="fade-up">
                    <span className="inline-block text-[#78BE20] text-xs font-bold tracking-[0.3em] uppercase mb-4">
                        Ce que nous offrons
                    </span>
                    <h2
                        className="text-4xl lg:text-5xl font-black text-[#0D3320] leading-tight"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                        Nos services{" "}
                        <span className="text-[#78BE20]">financiers</span>
                    </h2>
                    <p className="mt-5 text-[#0D3320]/55 text-lg max-w-xl mx-auto leading-relaxed">
                        Une gamme complète de solutions pensées pour accompagner
                        les petits commerçants dans leur développement
                        économique.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((s, i) => (
                        <div
                            key={i}
                            data-aos="fade-up"
                            data-aos-delay={i * 80}
                            className="group bg-white rounded-2xl p-7 border border-[#0D3320]/5 hover:shadow-[0_20px_60px_rgba(11,31,58,0.12)] hover:-translate-y-2 transition-all duration-400 cursor-default"
                        >
                            <div
                                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                                style={{
                                    background: `${s.color}18`,
                                    color: s.color,
                                }}
                            >
                                {s.icon}
                            </div>
                            <h3
                                className="text-[#0D3320] font-bold text-lg mb-3"
                                style={{
                                    fontFamily: "'Playfair Display', serif",
                                }}
                            >
                                {s.title}
                            </h3>
                            <p className="text-[#0D3320]/55 text-sm leading-relaxed mb-5">
                                {s.desc}
                            </p>
                            <ul className="flex flex-col gap-2">
                                {s.features.map((f, j) => (
                                    <li
                                        key={j}
                                        className="flex items-center gap-2.5 text-xs text-[#0D3320]/70 font-medium"
                                    >
                                        <span
                                            className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                                            style={{
                                                background: `${s.color}20`,
                                                color: s.color,
                                            }}
                                        >
                                            <IconCheck />
                                        </span>
                                        {f}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// ─── STATS ────────────────────────────────────────────────────────────────────
function Stats() {
    const stats = [
        { value: "500+", label: "Commerçants financés", icon: <IconUsers /> },
        { value: "170M+", label: "FCFA décaissés", icon: <IconCoins /> },
        { value: "98%", label: "Taux de remboursement", icon: <IconTrendUp /> },
        { value: "3 ans", label: "D'expertise terrain", icon: <IconShield /> },
    ];

    return (
        <section className="py-20 bg-[#0D3320] relative overflow-hidden">
            <div
                className="absolute inset-0 opacity-[0.04] pointer-events-none"
                style={{
                    backgroundImage:
                        "linear-gradient(#78BE20 1px, transparent 1px), linear-gradient(90deg, #78BE20 1px, transparent 1px)",
                    backgroundSize: "50px 50px",
                }}
            />
            <div className="relative max-w-7xl mx-auto px-5 lg:px-10">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
                    {stats.map((s, i) => (
                        <div
                            key={i}
                            data-aos="zoom-in"
                            data-aos-delay={i * 100}
                            className="text-center group"
                        >
                            <div className="w-14 h-14 rounded-2xl bg-[#78BE20]/10 border border-[#78BE20]/20 flex items-center justify-center mx-auto mb-4 text-[#78BE20] group-hover:bg-[#78BE20]/20 transition-colors">
                                {s.icon}
                            </div>
                            <p
                                className="text-4xl lg:text-5xl font-black text-white mb-2"
                                style={{
                                    fontFamily: "'Playfair Display', serif",
                                }}
                            >
                                {s.value}
                            </p>
                            <p className="text-white/45 text-sm">{s.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// ─── HOW IT WORKS ─────────────────────────────────────────────────────────────
function HowItWorks() {
    const steps = [
        {
            num: "01",
            title: "Soumettez votre demande",
            desc: "Remplissez le formulaire d'adhésion en ligne avec vos informations personnelles et professionnelles.",
            color: "#78BE20",
        },
        {
            num: "02",
            title: "Étude de votre dossier",
            desc: "Notre équipe analyse votre profil et évalue votre éligibilité au financement dans les plus brefs délais.",
            color: "#1A6644",
        },
        {
            num: "03",
            title: "Obtention du prêt",
            desc: "Après validation, votre financement est débloqué par unités selon le plan convenu avec notre équipe.",
            color: "#3DAF7A",
        },
        {
            num: "04",
            title: "Remboursement quotidien",
            desc: "Votre collecteur passe chaque jour recueillir votre remboursement. Chaque paiement alimente votre épargne.",
            color: "#A8D428",
        },
    ];

    return (
        <section id="fonctionnement" className="py-28 bg-white">
            <div className="max-w-7xl mx-auto px-5 lg:px-10">
                <div className="text-center mb-20" data-aos="fade-up">
                    <span className="inline-block text-[#78BE20] text-xs font-bold tracking-[0.3em] uppercase mb-4">
                        Processus simple
                    </span>
                    <h2
                        className="text-4xl lg:text-5xl font-black text-[#0D3320]"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                        Comment ça{" "}
                        <span className="text-[#78BE20]">fonctionne</span> ?
                    </h2>
                    <p className="mt-5 text-[#0D3320]/55 text-lg max-w-xl mx-auto">
                        Un processus simple et transparent en 4 étapes pour
                        accéder au financement dont vous avez besoin.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
                    {/* Connecting line desktop */}
                    <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-[#78BE20]/30 to-transparent" />

                    {steps.map((step, i) => (
                        <div
                            key={i}
                            data-aos="fade-up"
                            data-aos-delay={i * 120}
                            className="relative text-center group"
                        >
                            <div
                                className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-6 border-2 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg bg-white z-10 relative"
                                style={{
                                    borderColor: step.color,
                                    color: step.color,
                                    boxShadow: `0 0 0 4px ${step.color}15`,
                                }}
                            >
                                <span className="text-lg font-black">
                                    {step.num}
                                </span>
                            </div>
                            <h3
                                className="text-[#0D3320] font-bold text-base mb-3"
                                style={{
                                    fontFamily: "'Playfair Display', serif",
                                }}
                            >
                                {step.title}
                            </h3>
                            <p className="text-[#0D3320]/55 text-sm leading-relaxed">
                                {step.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// ─── ABOUT ────────────────────────────────────────────────────────────────────
function About() {
    return (
        <section id="apropos" className="py-28 bg-[#F0F7F1]">
            <div className="max-w-7xl mx-auto px-5 lg:px-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div data-aos="fade-right">
                        <span className="inline-block text-[#78BE20] text-xs font-bold tracking-[0.3em] uppercase mb-4">
                            Notre institution
                        </span>
                        <h2
                            className="text-4xl lg:text-5xl font-black text-[#0D3320] leading-tight mb-6"
                            style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                            Au service des{" "}
                            <span className="text-[#78BE20]">commerçants</span>{" "}
                            depuis des années
                        </h2>
                        <p className="text-[#0D3320]/60 text-base leading-relaxed mb-5">
                            Notre institution de microfinance a été fondée avec
                            une vision claire : permettre aux petits commerçants
                            d'accéder facilement à des financements adaptés pour
                            développer leurs activités.
                        </p>
                        <p className="text-[#0D3320]/60 text-base leading-relaxed mb-8">
                            Grâce à une application numérique performante, nous
                            digitalisons chaque étape — de la demande de prêt au
                            suivi des remboursements — pour garantir
                            transparence, traçabilité et confiance.
                        </p>
                        <ul className="flex flex-col gap-4">
                            {[
                                "Processus entièrement digitalisé et sécurisé",
                                "Collecteurs de terrain disponibles 7j/7",
                                "Système d'épargne automatique intégré",
                                "Tableau de bord personnel pour chaque commerçant",
                            ].map((item, i) => (
                                <li
                                    key={i}
                                    className="flex items-start gap-3 text-[#0D3320]/75 text-sm"
                                >
                                    <span className="w-5 h-5 rounded-full bg-[#78BE20]/20 text-[#78BE20] flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <IconCheck />
                                    </span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div
                        data-aos="fade-left"
                        className="grid grid-cols-2 gap-4"
                    >
                        {[
                            {
                                label: "Prêts accordés",
                                value: "500+",
                                bg: "#0D3320",
                                text: "white",
                            },
                            {
                                label: "FCFA décaissés",
                                value: "170M+",
                                bg: "#78BE20",
                                text: "#0D3320",
                            },
                            {
                                label: "Collecteurs actifs",
                                value: "20+",
                                bg: "#1A6644",
                                text: "white",
                            },
                            {
                                label: "Années d'expérience",
                                value: "3+",
                                bg: "#F0F7F1",
                                text: "#0D3320",
                                border: true,
                            },
                        ].map((card, i) => (
                            <div
                                key={i}
                                className={`rounded-2xl p-7 flex flex-col justify-between aspect-square ${card.border ? "border-2 border-[#0D3320]/10" : ""}`}
                                style={{ background: card.bg }}
                            >
                                <p
                                    className="text-4xl font-black"
                                    style={{
                                        color: card.text,
                                        fontFamily: "'Playfair Display', serif",
                                    }}
                                >
                                    {card.value}
                                </p>
                                <p
                                    className="text-sm font-medium opacity-70"
                                    style={{ color: card.text }}
                                >
                                    {card.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

// ─── CTA ──────────────────────────────────────────────────────────────────────
function CTA() {
    return (
        <section className="py-24 bg-[#0D3320] relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none">
                <div
                    className="absolute top-0 left-1/4 w-72 h-72 rounded-full opacity-10"
                    style={{
                        background:
                            "radial-gradient(circle, #78BE20 0%, transparent 70%)",
                    }}
                />
                <div
                    className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full opacity-5"
                    style={{
                        background:
                            "radial-gradient(circle, #1A6644 0%, transparent 70%)",
                    }}
                />
            </div>
            <div className="relative max-w-3xl mx-auto px-5 text-center">
                <div data-aos="fade-up">
                    <span className="inline-block text-[#78BE20] text-xs font-bold tracking-[0.3em] uppercase mb-6">
                        Rejoignez-nous
                    </span>
                    <h2
                        className="text-4xl lg:text-5xl font-black text-white leading-tight mb-6"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                        Prêt à financer votre{" "}
                        <span className="text-[#78BE20]">
                            activité commerciale
                        </span>{" "}
                        ?
                    </h2>
                    <p className="text-white/50 text-lg mb-10 leading-relaxed">
                        Soumettez votre demande en ligne dès aujourd'hui et
                        faites partie des centaines de commerçants qui nous font
                        déjà confiance.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Link
                            href="/adhesion"
                            className="group flex items-center gap-3 bg-gradient-to-r from-[#78BE20] to-[#9AD435] text-[#0D3320] font-bold px-8 py-4 rounded-xl text-sm hover:shadow-[0_8px_30px_rgba(120,190,32,0.45)] transition-all duration-300 hover:-translate-y-0.5"
                        >
                            Déposer ma demande d'adhésion
                            <span className="group-hover:translate-x-1 transition-transform">
                                <IconArrow />
                            </span>
                        </Link>
                        <Link
                            href="/login"
                            className="flex items-center gap-3 border border-white/20 text-white font-medium px-8 py-4 rounded-xl text-sm hover:border-[#78BE20]/50 hover:bg-white/5 transition-all duration-300"
                        >
                            J'ai déjà un compte
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}

// ─── CONTACT ──────────────────────────────────────────────────────────────────
function Contact() {
    return (
        <section id="contact" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-5 lg:px-10">
                <div className="text-center mb-16" data-aos="fade-up">
                    <span className="inline-block text-[#78BE20] text-xs font-bold tracking-[0.3em] uppercase mb-4">
                        Contactez-nous
                    </span>
                    <h2
                        className="text-4xl lg:text-5xl font-black text-[#0D3320]"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                        Nous sommes à votre{" "}
                        <span className="text-[#78BE20]">écoute</span>
                    </h2>
                </div>
                <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                    {[
                        {
                            icon: "📍",
                            label: "Adresse",
                            value: "Cotonou, Bénin",
                        },
                        {
                            icon: "📞",
                            label: "Téléphone",
                            value: "+229 00 00 00 00",
                        },
                        {
                            icon: "✉️",
                            label: "Email",
                            value: "contact@microfinance.bj",
                        },
                    ].map((c, i) => (
                        <div
                            key={i}
                            data-aos="fade-up"
                            data-aos-delay={i * 100}
                            className="bg-[#F0F7F1] rounded-2xl p-8 text-center hover:shadow-lg transition-shadow"
                        >
                            <div className="text-4xl mb-4">{c.icon}</div>
                            <p className="text-[#78BE20] text-xs font-bold tracking-widest uppercase mb-2">
                                {c.label}
                            </p>
                            <p className="text-[#0D3320] font-semibold">
                                {c.value}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer() {
    return (
        <footer className="bg-[#0A2B16] text-white/50 py-12 border-t border-white/5">
            <div className="max-w-7xl mx-auto px-5 lg:px-10">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#78BE20] to-[#9AD435] flex items-center justify-center">
                            <span className="text-[#0D3320] font-black text-sm">
                                M
                            </span>
                        </div>
                        <p
                            className="text-white font-bold text-sm"
                            style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                            MicroFinance
                        </p>
                    </div>
                    <p className="text-xs text-center">
                        © {new Date().getFullYear()} MicroFinance. Tous droits
                        réservés.
                    </p>
                    <div className="flex items-center gap-6 text-xs">
                        <a
                            href="#"
                            className="hover:text-[#78BE20] transition-colors"
                        >
                            Mentions légales
                        </a>
                        <a
                            href="#"
                            className="hover:text-[#78BE20] transition-colors"
                        >
                            Confidentialité
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

// ─── ROOT ─────────────────────────────────────────────────────────────────────
export default function Home() {
    useEffect(() => {
        AOS.init({
            duration: 700,
            easing: "ease-out-cubic",
            once: true,
            offset: 60,
        });

        // Load Google Fonts
        const link = document.createElement("link");
        link.href =
            "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&display=swap";
        link.rel = "stylesheet";
        document.head.appendChild(link);
    }, []);

    return (
        <>
            <Head title="Accueil — MicroFinance" />
            <Navbar />
            <Hero />
            <Services />
            <Stats />
            <HowItWorks />
            <About />
            <CTA />
            <Contact />
            <Footer />
        </>
    );
}
