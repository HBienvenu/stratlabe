import { useState, useEffect } from "react";
import { Link, router, usePage } from "@inertiajs/react";

// ─── ICONS ────────────────────────────────────────────────────────────────────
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

// ─── DARK TOGGLE ──────────────────────────────────────────────────────────────
function DarkToggle({ dark, setDark }) {
    return (
        <button
            onClick={() => setDark(!dark)}
            aria-label="Basculer le mode sombre"
            className={`relative w-12 h-6 rounded-full transition-all duration-300 focus:outline-none flex-shrink-0
                ${dark ? "bg-[#78BE20]" : "bg-[#0D3320]/15 dark:bg-white/20"}`}
        >
            <span
                className={`absolute top-1 w-4 h-4 rounded-full transition-all duration-300 flex items-center justify-center
                ${dark ? "left-7 bg-white text-[#0D3320]" : "left-1 bg-white text-[#0D3320]"}`}
            >
                <span className="w-3 h-3 flex items-center justify-center">
                    {dark ? (
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            className="w-3 h-3"
                        >
                            <circle cx="12" cy="12" r="5" />
                            <line x1="12" y1="1" x2="12" y2="3" />
                            <line x1="12" y1="21" x2="12" y2="23" />
                            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                            <line x1="1" y1="12" x2="3" y2="12" />
                            <line x1="21" y1="12" x2="23" y2="12" />
                        </svg>
                    ) : (
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            className="w-3 h-3"
                        >
                            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                        </svg>
                    )}
                </span>
            </span>
        </button>
    );
}

// ─── NAV LINKS ────────────────────────────────────────────────────────────────
const NAV_LINKS = [
    { label: "Accueil", href: "#accueil" },
    { label: "Services", href: "#services" },
    { label: "Comment ça marche", href: "#fonctionnement" },
    { label: "À propos", href: "#apropos" },
    { label: "Contact", href: "#contact" },
];

const SECTIONS = NAV_LINKS.map((l) => l.href);

// ─── SCROLL LENT PERSONNALISÉ ─────────────────────────────────────────────────
// Augmente `duration` (ms) pour ralentir encore plus
function smoothScrollTo(selector, duration = 1200) {
    const el = document.querySelector(selector);
    if (!el) return;

    const navHeight = 50; // h-20 = 80px en desktop, h-16 = 64px en mobile
    const offset = 24; // espace de respiration

    const start = window.scrollY;
    const targetTop =
        el.getBoundingClientRect().top + window.scrollY - navHeight - offset;
    const diff = targetTop - start;
    let startTime = null;

    // Easing ease-in-out cubique
    const ease = (t) =>
        t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    function step(timestamp) {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);
        window.scrollTo(0, start + diff * ease(progress));
        if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
export default function Navbar({ dark, setDark }) {
    const { url } = usePage(); // URL Inertia réactive (change sans rechargement)

    const isHome = url === "/" || url.startsWith("/#");
    const isLogin = url.startsWith("/login");

    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    // active = ancre courante sur la home, "login" sur /login, "" ailleurs
    const [active, setActive] = useState(() => {
        if (isLogin) return "login";
        if (isHome) return "#accueil";
        return "";
    });

    // Resynchronise quand Inertia change de page
    useEffect(() => {
        if (isLogin) {
            setActive("login");
            return;
        }
        if (!isHome) {
            setActive("");
            return;
        }
        // Sur la home on laisse l'IntersectionObserver gérer
    }, [url]);

    // Scroll detection + IntersectionObserver (home seulement)
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", onScroll);

        if (!isHome) {
            return () => window.removeEventListener("scroll", onScroll);
        }

        const observers = SECTIONS.map((id) => {
            const el = document.querySelector(id);
            if (!el) return null;
            const obs = new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) setActive(id);
                },
                { rootMargin: "-40% 0px -55% 0px" },
            );
            obs.observe(el);
            return obs;
        });

        return () => {
            window.removeEventListener("scroll", onScroll);
            observers.forEach((o) => o && o.disconnect());
        };
    }, [isHome]);

    // ─── HANDLER ANCRES ───────────────────────────────────────────────────────
    const handleAnchor = (e, href) => {
        e.preventDefault();
        e.stopPropagation();

        setActive(href);
        setOpen(false);

        if (isHome) {
            // Sur la home : scroll lent direct
            smoothScrollTo(href);
        } else {
            // Sur /login ou autre : navigation SPA sans saut visuel vers le haut
            router.visit("/", {
                preserveScroll: true,
                onSuccess: () => {
                    requestAnimationFrame(() => {
                        requestAnimationFrame(() => smoothScrollTo(href));
                    });
                },
            });
        }
    };
    // ──────────────────────────────────────────────────────────────────────────

    return (
        <nav
            style={{
                willChange: "transform",
                WebkitTransform: "translateZ(0)",
                transform: "translateZ(0)",
            }}
            className="fixed top-0 left-0 right-0 z-50 transition-colors duration-500 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-[0_2px_30px_rgba(0,0,0,0.08)] dark:shadow-[0_2px_30px_rgba(0,0,0,0.4)]"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-5 lg:px-10 flex items-center justify-between h-16 lg:h-20 min-w-0">
                {/* Logo */}
                <a
                    href="#accueil"
                    onClick={(e) => handleAnchor(e, "#accueil")}
                    className="flex items-center gap-1.5 shrink-0 min-w-0"
                >
                    <img
                        src="/images/logo.png"
                        alt="Logo"
                        className="w-8 h-8 sm:w-12 sm:h-12 lg:w-[60px] lg:h-[60px] object-contain flex-shrink-0"
                    />
                    <div className="leading-tight min-w-0">
                        <p
                            className="font-black text-xs sm:text-sm lg:text-base tracking-wide transition-colors truncate text-gray-900 dark:text-white"
                            style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                            MicroFinance
                        </p>
                        <p className="text-[#78BE20] text-[7px] sm:text-[9px] lg:text-[10px] tracking-[0.15em] uppercase font-medium truncate">
                            Votre partenaire
                        </p>
                    </div>
                </a>

                {/* Desktop links */}
                <ul className="hidden lg:flex items-center gap-8">
                    {NAV_LINKS.map((l) => (
                        <li key={l.href}>
                            <a
                                href={l.href}
                                onClick={(e) => handleAnchor(e, l.href)}
                                className={`relative text-sm font-medium tracking-wide transition-colors duration-300 group
                                    ${
                                        active === l.href
                                            ? "text-[#78BE20]"
                                            : "text-gray-600 dark:text-gray-300 hover:text-[#78BE20] dark:hover:text-[#78BE20]"
                                    }`}
                            >
                                {l.label}
                                <span
                                    className={`absolute -bottom-1 left-0 h-[2px] bg-[#78BE20] rounded-full transition-all duration-300
                                    ${active === l.href ? "w-full" : "w-0 group-hover:w-full"}`}
                                />
                                {active === l.href && (
                                    <span className="absolute -bottom-[7px] left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#78BE20]" />
                                )}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Desktop CTA */}
                <div className="hidden lg:flex items-center gap-3">
                    <DarkToggle dark={dark} setDark={setDark} />

                    {/* Connexion — même style actif que les ancres */}
                    <Link
                        href={route("login")}
                        className={`relative text-sm font-medium px-4 py-2 transition-colors duration-300 group
                            ${
                                active === "login"
                                    ? "text-[#78BE20]"
                                    : "text-gray-600 dark:text-gray-300 hover:text-[#78BE20] dark:hover:text-[#78BE20]"
                            }`}
                    >
                        Connexion
                        <span
                            className={`absolute -bottom-1 left-4 right-4 h-[2px] bg-[#78BE20] rounded-full transition-all duration-300
                            ${active === "login" ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100"}`}
                        />
                        {active === "login" && (
                            <span className="absolute -bottom-[7px] left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#78BE20]" />
                        )}
                    </Link>

                    <Link
                        href="/adhesion"
                        className="bg-gradient-to-r from-[#78BE20] to-[#9AD435] text-[#0D3320] text-sm font-bold px-5 py-2.5 rounded-lg hover:shadow-[0_0_20px_rgba(120,190,32,0.4)] transition-all duration-300 hover:scale-105"
                    >
                        Demander un prêt
                    </Link>
                </div>

                {/* Mobile right side */}
                <div className="flex lg:hidden items-center gap-2 flex-shrink-0">
                    <DarkToggle dark={dark} setDark={setDark} />
                    <button
                        onClick={() => setOpen(!open)}
                        className="p-1.5 transition-colors rounded-lg text-gray-900 dark:text-white"
                    >
                        {open ? <IconX /> : <IconMenu />}
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            <div
                className={`lg:hidden overflow-hidden transition-all duration-500 ease-in-out bg-white dark:bg-gray-900
                ${open ? "max-h-[520px] border-t border-[#78BE20]/20 dark:border-[#78BE20]/10 shadow-xl" : "max-h-0"}`}
            >
                <div className="px-5 py-5 flex flex-col gap-1">
                    {NAV_LINKS.map((l, i) => (
                        <a
                            key={l.href}
                            href={l.href}
                            onClick={(e) => handleAnchor(e, l.href)}
                            className={`flex items-center gap-3 text-base font-medium py-3 px-4 rounded-xl transition-all duration-200
                                ${
                                    active === l.href
                                        ? "bg-[#78BE20]/10 text-[#78BE20]"
                                        : "text-gray-600 dark:text-gray-300 hover:bg-[#78BE20]/5 hover:text-[#78BE20]"
                                }`}
                            style={{
                                transitionDelay: open ? `${i * 40}ms` : "0ms",
                            }}
                        >
                            {active === l.href && (
                                <span className="w-1.5 h-1.5 rounded-full bg-[#78BE20] flex-shrink-0" />
                            )}
                            {l.label}
                        </a>
                    ))}

                    <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                        {/* Connexion mobile — même style actif que les ancres */}
                        <Link
                            href="/login"
                            className={`flex items-center gap-3 text-base font-medium py-3 px-4 rounded-xl transition-all duration-200
                                ${
                                    active === "login"
                                        ? "bg-[#78BE20]/10 text-[#78BE20]"
                                        : "border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 justify-center text-sm hover:border-[#78BE20]/50"
                                }`}
                        >
                            {active === "login" && (
                                <span className="w-1.5 h-1.5 rounded-full bg-[#78BE20] flex-shrink-0" />
                            )}
                            Connexion
                        </Link>

                        <Link
                            href="/adhesion"
                            className="text-center bg-gradient-to-r from-[#78BE20] to-[#9AD435] text-[#0D3320] text-sm font-bold px-5 py-3 rounded-xl"
                        >
                            Demander un prêt
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
