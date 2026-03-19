import useSmoothScroll from "../../Hooks/Site/useSmoothScroll";

// ─── DATA ─────────────────────────────────────────────────────────────────────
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

const SOCIAL_LINKS = [
    {
        label: "Facebook",
        href: "https://www.facebook.com/profile.php?id=61574483114616",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
        ),
    },
    {
        label: "WhatsApp",
        href: "https://whatsapp.com/channel/0029Vb7GpoiJf05Tr68sdv0L",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.532 5.852L.057 23.25a.75.75 0 0 0 .916.916l5.398-1.475A11.953 11.953 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.693-.524-5.223-1.435l-.374-.224-3.879 1.058 1.024-3.878-.233-.384A9.956 9.956 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
            </svg>
        ),
    },
    {
        label: "YouTube",
        href: "https://www.youtube.com/@Stratlab6",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.96-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
                <polygon
                    className="fill-[#0A2B16] group-hover:fill-[#78BE20]"
                    points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"
                />
            </svg>
        ),
    },
];

// ─── FOOTER ───────────────────────────────────────────────────────────────────
export default function Footer() {
    const scrollTo = useSmoothScroll();

    return (
        <footer className="bg-[#0A2B16] dark:bg-gray-950 text-white/50 border-t border-white/5 transition-colors duration-300">
            {/* ── Main grid ── */}
            <div className="max-w-7xl mx-auto px-5 lg:px-10 py-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                    {/* Col 1 — Logo + description + socials */}
                    <div className="sm:col-span-2 lg:col-span-1 flex flex-col gap-5">
                        <div className="flex items-center gap-2.5">
                            <img
                                src="/images/logo.png"
                                alt="Logo MicroFinance"
                                className="w-15 h-15 object-contain flex-shrink-0"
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

                        <p className="text-white/35 text-xs leading-relaxed">
                            Institution de microfinance dédiée au financement
                            des petits commerçants au Bénin.
                        </p>

                        {/* Social icons */}
                        <div className="flex items-center gap-2">
                            {SOCIAL_LINKS.map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={s.label}
                                    className="group w-8 h-8 rounded-lg bg-white/5 hover:bg-[#78BE20] text-white/50 hover:text-[#0A2B16] flex items-center justify-center transition-all duration-200 hover:scale-110"
                                >
                                    {s.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Col 2 — Navigation */}
                    <div className="flex flex-col gap-4">
                        <p className="text-white text-xs font-bold tracking-[0.2em] uppercase">
                            Navigation
                        </p>
                        <ul className="flex flex-col gap-2.5">
                            {NAV_LINKS.map((l) => (
                                <li key={l.label}>
                                    <a
                                        href={l.href}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            scrollTo(l.href);
                                        }}
                                        className="text-xs text-white/40 hover:text-[#78BE20] transition-colors duration-200 flex items-center gap-2 group"
                                    >
                                        <span className="w-0 group-hover:w-2 h-px bg-[#78BE20] transition-all duration-200" />
                                        {l.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Col 3 — Légal */}
                    <div className="flex flex-col gap-4">
                        <p className="text-white text-xs font-bold tracking-[0.2em] uppercase">
                            Légal
                        </p>
                        <ul className="flex flex-col gap-2.5">
                            {LEGAL_LINKS.map((l) => (
                                <li key={l.label}>
                                    <a
                                        href={l.href}
                                        className="text-xs text-white/40 hover:text-[#78BE20] transition-colors duration-200 flex items-center gap-2 group"
                                    >
                                        <span className="w-0 group-hover:w-2 h-px bg-[#78BE20] transition-all duration-200" />
                                        {l.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Col 4 — Adresse */}
                    <div className="flex flex-col gap-4">
                        <p className="text-white text-xs font-bold tracking-[0.2em] uppercase">
                            Adresse
                        </p>
                        <address className="not-italic flex flex-col gap-3">
                            {/* Localisation */}
                            <div className="flex items-start gap-2.5">
                                <span className="mt-0.5 flex-shrink-0 w-6 h-6 rounded-md bg-[#78BE20]/10 text-[#78BE20] flex items-center justify-center">
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        className="w-3.5 h-3.5"
                                    >
                                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                        <circle cx="12" cy="10" r="3" />
                                    </svg>
                                </span>
                                <p className="text-xs text-white/40 leading-relaxed">
                                    Quartier Zopah von CS grande accadémie
                                    <br />
                                    300m après la nouvelle autoroute
                                    <br />
                                    <span className="text-white/60 font-medium">
                                        Calavi — Bénin
                                    </span>
                                </p>
                            </div>

                            {/* Téléphone */}
                            <div className="flex items-center gap-2.5">
                                <span className="flex-shrink-0 w-6 h-6 rounded-md bg-[#78BE20]/10 text-[#78BE20] flex items-center justify-center">
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        className="w-3.5 h-3.5"
                                    >
                                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.72a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                                    </svg>
                                </span>
                                <a
                                    href="tel:+2290196362771"
                                    className="text-xs text-white/40 hover:text-[#78BE20] transition-colors duration-200"
                                >
                                    +2290196362771
                                </a>
                            </div>

                            {/* Email */}
                            <div className="flex items-center gap-2.5">
                                <span className="flex-shrink-0 w-6 h-6 rounded-md bg-[#78BE20]/10 text-[#78BE20] flex items-center justify-center">
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        className="w-3.5 h-3.5"
                                    >
                                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                        <polyline points="22,6 12,13 2,6" />
                                    </svg>
                                </span>
                                <a
                                    href="mailto:cabinet@stratlabe.com"
                                    className="text-xs text-white/40 hover:text-[#78BE20] transition-colors duration-200 break-all"
                                >
                                    cabinet@stratlabe.com
                                </a>
                            </div>
                        </address>
                    </div>
                </div>
            </div>

            {/* ── Bottom bar ── */}
            <div className="border-t border-white/5">
                <div className="max-w-7xl mx-auto px-5 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
                    <p className="text-xs text-white/90">
                        © {new Date().getFullYear()} MicroFinance. Tous droits
                        réservés.
                    </p>
                    <p className="text-xs text-white/90">
                        Développé par{" "}
                        <a
                            href="https://hbreal.vercel.app"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#78BE20]/60 hover:text-[#78BE20] transition-colors duration-200 font-medium"
                        >
                            HB Dev
                        </a>
                    </p>
                </div>
            </div>
        </footer>
    );
}
