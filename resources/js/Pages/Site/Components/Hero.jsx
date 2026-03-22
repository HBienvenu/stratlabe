import { useRef, useEffect } from "react";
import { Link } from "@inertiajs/react";
import gsap from "gsap";
import useSmoothScroll from "../../Hooks/Site/useSmoothScroll"; // Ton hook pour scroll
import IconArrow from "../../Components/Ux/IconArrow";
import IconCoins from "../../Components/Ux/IconCoins";
import IconCalendar from "../../Components/Ux/IconCalendar";
import IconPiggy from "../../Components/Ux/IconPiggy";
import IconShield from "../../Components/Ux/IconShield";

export default function Hero() {
    const heroRef = useRef(null);
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);
    const ctaRef = useRef(null);
    const badgeRef = useRef(null);
    const cardsRef = useRef(null);
    const scrollTo = useSmoothScroll();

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

        gsap.to(".hero-float", {
            y: -8,
            duration: 2.5,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
            stagger: 0.4,
        });
    }, []);

    const cards = [
        {
            icon: <IconCoins />,
            title: "Prêts rapides",
            desc: "Financement accordé en quelques jours après validation de votre dossier.",
            color: "#78BE20",
        },
        {
            icon: <IconCalendar />,
            title: "Remboursement quotidien",
            desc: "Remboursez à votre rythme grâce à notre système de collecte journalière.",
            color: "#1A6644",
        },
        {
            icon: <IconPiggy />,
            title: "Épargne intégrée",
            desc: "Constituez votre épargne automatiquement à chaque remboursement.",
            color: "#3DAF7A",
        },
        {
            icon: <IconShield />,
            title: "Données sécurisées",
            desc: "Vos informations financières sont protégées et accessibles en temps réel.",
            color: "#2E9E6B",
        },
    ];

    const stats = [
        { value: "500+", label: "Commerçants financés" },
        { value: "98%", label: "Taux de satisfaction" },
        { value: "3 ans", label: "D'expérience" },
    ];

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
            {/* Background Blobs & Patterns */}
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
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage:
                            "linear-gradient(#78BE20 1px, transparent 1px), linear-gradient(90deg, #78BE20 1px, transparent 1px)",
                        backgroundSize: "60px 60px",
                    }}
                />
                <div
                    className="absolute top-0 right-0 w-1/2 h-full opacity-[0.04]"
                    style={{
                        background:
                            "linear-gradient(200deg, #78BE20 0%, transparent 50%)",
                    }}
                />
            </div>

            {/* Content */}
            <div className="relative max-w-7xl mx-auto px-5 lg:px-10 py-32 w-full">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left Content */}
                    <div>
                        {/* Badge */}
                        <div
                            ref={badgeRef}
                            className="inline-flex items-center gap-2 bg-[#78BE20]/15 border border-[#78BE20]/30 text-[#78BE20] text-xs font-semibold px-4 py-2 rounded-full mb-8 tracking-widest uppercase"
                        >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#78BE20] animate-pulse" />
                            Institution de microfinance
                        </div>

                        {/* Title */}
                        <div ref={titleRef}>
                            <h1
                                className="text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-[1.05] tracking-tight"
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

                        {/* Subtitle */}
                        <p
                            ref={subtitleRef}
                            className="mt-7 text-white/55 text-lg leading-relaxed max-w-lg"
                        >
                            Des solutions de prêt adaptées aux petits
                            commerçants, avec un suivi transparent, des
                            remboursements flexibles et un système d'épargne
                            intégré.
                        </p>

                        {/* CTA */}
                        <div
                            ref={ctaRef}
                            className="mt-10 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4"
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
                                onClick={(e) => {
                                    e.preventDefault();
                                    scrollTo("#services");
                                }}
                                className="flex items-center gap-3 border border-white/20 text-white font-medium px-7 py-4 rounded-xl text-sm hover:border-[#78BE20]/50 hover:bg-white/5 transition-all duration-300"
                            >
                                Découvrir nos services
                            </a>
                        </div>

                        {/* Stats */}
                        <div className="mt-12 flex items-center gap-4 sm:gap-8 flex-wrap">
                            {stats.map((stat) => (
                                <div key={stat.label} className="text-center">
                                    <p
                                        className="text-[#78BE20] text-xl sm:text-2xl font-black"
                                        style={{
                                            fontFamily:
                                                "'Playfair Display', serif",
                                        }}
                                    >
                                        {stat.value}
                                    </p>
                                    <p className="text-white/40 text-[10px] sm:text-xs mt-0.5 whitespace-nowrap">
                                        {stat.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Cards */}
                    <div
                        ref={cardsRef}
                        className="hidden lg:grid grid-cols-2 gap-4"
                    >
                        {cards.map((card, i) => (
                            <div
                                key={i}
                                className="hero-float bg-white/[0.05] backdrop-blur-sm border border-white/10 rounded-2xl p-5 hover:bg-white/[0.08] hover:border-white/20 transition-all duration-300 cursor-default"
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

            {/* Scroll Button */}
            <button
                onClick={() => scrollTo("#services")}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40 hover:opacity-70 transition-opacity cursor-pointer"
            >
                <span className="text-white text-[10px] tracking-widest uppercase">
                    Défiler
                </span>
                <div className="w-px h-12 bg-gradient-to-b from-white to-transparent animate-pulse" />
            </button>
        </section>
    );
}
