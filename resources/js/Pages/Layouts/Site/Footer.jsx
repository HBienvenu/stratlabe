import { useSmoothScroll } from "../../hooks/Site/useSmoothScroll";

const NAV_LINKS = [
    { label: "Accueil", href: "#accueil" },
    { label: "Services", href: "#services" },
    { label: "Comment ça marche", href: "#fonctionnement" },
    { label: "À propos", href: "#apropos" },
    { label: "Contact", href: "#contact" },
];

const LEGAL_LINKS = [
    { label: "Mentions légales", href: "#" },
    { label: "Confidentialité", href: "#" },
];

export default function Footer() {
    const scrollTo = useSmoothScroll();

    return (
        <footer className="bg-[#0A2B16] dark:bg-gray-950 text-white/50 py-12 border-t border-white/5 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-5 lg:px-10">
                {/* Top row */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
                    {/* Logo + nom */}
                    <div className="flex items-center gap-2.5 shrink-0">
                        <img
                            src="/images/logo.png"
                            alt="Logo MicroFinance"
                            className="w-10 h-10 object-contain"
                        />
                        <div className="leading-tight">
                            <p
                                className="text-white font-bold text-sm"
                                style={{
                                    fontFamily: "'Playfair Display', serif",
                                }}
                            >
                                MicroFinance
                            </p>
                            <p className="text-[#78BE20] text-[9px] tracking-[0.15em] uppercase font-medium">
                                Votre partenaire
                            </p>
                        </div>
                    </div>

                    {/* Nav links */}
                    <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
                        {NAV_LINKS.map((l) => (
                            <li key={l.label}>
                                <a
                                    href={l.href}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        scrollTo(l.href);
                                    }}
                                    className="text-xs text-white/40 hover:text-[#78BE20] transition-colors duration-200"
                                >
                                    {l.label}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <div className="flex items-center gap-5 text-xs shrink-0">
                        {LEGAL_LINKS.map((l) => (
                            <a
                                key={l.label}
                                href={l.href}
                                className="hover:text-[#78BE20] transition-colors duration-200"
                            >
                                {l.label}
                            </a>
                        ))}
                    </div>
                </div>

                <div className="border-t border-white/5 pt-6 text-center">
                    <p className="text-xs">
                        © {new Date().getFullYear()} MicroFinance. Tous droits
                        réservés.
                    </p>
                </div>
            </div>
        </footer>
    );
}
