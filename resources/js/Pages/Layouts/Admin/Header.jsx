import { useRef, useState, useEffect } from "react";
import { NAV_ITEMS } from "./Sidebar";

// ─── Dropdown Hook ─────────────────────────────────────────────────────────────
function useDropdown() {
    const [open, setOpen] = useState(false);
    const ref = useRef(null);
    useEffect(() => {
        const handler = (e) => {
            if (ref.current && !ref.current.contains(e.target)) setOpen(false);
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);
    return { open, setOpen, ref };
}

// ─── Notifications data ────────────────────────────────────────────────────────
const NOTIFICATIONS = [
    {
        icon: "⚠️",
        title: "Agence Natitingou inactive",
        desc: "Aucune activité depuis 30 jours.",
        time: "Il y a 2h",
        unread: true,
    },
    {
        icon: "💳",
        title: "Nouvelle demande de crédit",
        desc: "Atchadé Gervais · Porto-Novo · 800 000 FCFA",
        time: "Il y a 4h",
        unread: true,
    },
    {
        icon: "✅",
        title: "Crédit approuvé",
        desc: "Ahissou Bénédicte · 1 500 000 FCFA",
        time: "Il y a 6h",
        unread: true,
    },
    {
        icon: "📊",
        title: "Rapport mensuel disponible",
        desc: "Rapport de février 2025 généré.",
        time: "Hier",
        unread: false,
    },
];

const PROFILE_MENU = [
    { icon: "👤", label: "Mon profil" },
    { icon: "🏢", label: "Mon organisation" },
    { icon: "⚙️", label: "Paramètres" },
    { icon: "🔐", label: "Sécurité" },
];

// ─── Header Component ──────────────────────────────────────────────────────────
export default function Header({ active, search, setSearch }) {
    const notifDD = useDropdown();
    const profileDD = useDropdown();

    // Résout le titre à partir de la clé active (gère les sous-menus)
    const resolveTitle = () => {
        const parent = NAV_ITEMS.find(
            (n) =>
                n.key === active || n.children?.some((c) => c.key === active),
        );
        const child = parent?.children?.find((c) => c.key === active);
        return child
            ? `${parent.label} · ${child.label}`
            : (parent?.label ?? "Dashboard");
    };

    return (
        <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 px-7 h-16 flex items-center justify-between shadow-sm flex-shrink-0">
            {/* ── Titre ── */}
            <div>
                <h1 className="text-lg font-bold text-slate-900 leading-tight">
                    {resolveTitle()}
                </h1>
                <p className="text-xs text-slate-400">
                    Lundi 23 mars 2025 · Exercice en cours
                </p>
            </div>

            <div className="flex items-center gap-4">
                {/* ── Recherche ── */}
                <div className="relative hidden sm:block">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none">
                        🔍
                    </span>
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Rechercher un site…"
                        className="pl-9 pr-4 py-1.5 text-sm rounded-lg border border-slate-200 bg-slate-50 text-slate-800 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100 w-52 transition"
                    />
                </div>

                {/* ── Notifications ── */}
                <div className="relative" ref={notifDD.ref}>
                    <button
                        onClick={() => {
                            notifDD.setOpen(!notifDD.open);
                            profileDD.setOpen(false);
                        }}
                        className="relative cursor-pointer p-1.5 rounded-lg hover:bg-slate-100 transition"
                    >
                        <span className="text-xl">🔔</span>
                        <span className="absolute top-0.5 right-0.5 bg-red-500 text-white text-[10px] font-bold rounded-full px-1 min-w-[16px] text-center leading-4">
                            {NOTIFICATIONS.filter((n) => n.unread).length}
                        </span>
                    </button>

                    {notifDD.open && (
                        <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-slate-100 z-50 overflow-hidden">
                            <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                                <p className="text-sm font-bold text-slate-800">
                                    Notifications
                                </p>
                                <span className="text-xs text-sky-500 font-semibold cursor-pointer hover:underline">
                                    Tout marquer lu
                                </span>
                            </div>
                            <div className="divide-y divide-slate-50 max-h-72 overflow-y-auto">
                                {NOTIFICATIONS.map((n, i) => (
                                    <div
                                        key={i}
                                        className={`flex gap-3 px-4 py-3 hover:bg-slate-50 cursor-pointer transition ${n.unread ? "bg-sky-50/40" : ""}`}
                                    >
                                        <span className="text-lg flex-shrink-0 mt-0.5">
                                            {n.icon}
                                        </span>
                                        <div className="flex-1 min-w-0">
                                            <p
                                                className={`text-xs text-slate-800 ${n.unread ? "font-bold" : "font-semibold"}`}
                                            >
                                                {n.title}
                                            </p>
                                            <p className="text-xs text-slate-500 truncate">
                                                {n.desc}
                                            </p>
                                            <p className="text-[10px] text-slate-400 mt-0.5">
                                                {n.time}
                                            </p>
                                        </div>
                                        {n.unread && (
                                            <span className="w-2 h-2 rounded-full bg-sky-500 flex-shrink-0 mt-1.5" />
                                        )}
                                    </div>
                                ))}
                            </div>
                            <div className="px-4 py-2.5 border-t border-slate-100 text-center">
                                <button className="text-xs text-sky-500 hover:text-sky-700 font-semibold transition cursor-pointer">
                                    Voir toutes les notifications →
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {/* ── Profil ── */}
                <div className="relative" ref={profileDD.ref}>
                    <button
                        onClick={() => {
                            profileDD.setOpen(!profileDD.open);
                            notifDD.setOpen(false);
                        }}
                        className="flex items-center gap-2.5 cursor-pointer p-1.5 rounded-lg hover:bg-slate-100 transition"
                    >
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-500 to-violet-500 flex items-center justify-center text-white font-bold text-sm shadow flex-shrink-0">
                            DG
                        </div>
                        <div className="hidden md:block text-left">
                            <p className="text-sm font-semibold text-slate-800 leading-tight">
                                Directeur Général
                            </p>
                            <p className="text-xs text-slate-400">
                                Siège social
                            </p>
                        </div>
                        <span
                            className="hidden md:block text-slate-400 text-xs ml-1 transition-transform duration-300"
                            style={{
                                display: "inline-block",
                                transform: profileDD.open
                                    ? "rotate(180deg)"
                                    : "rotate(0deg)",
                            }}
                        >
                            ▾
                        </span>
                    </button>

                    {profileDD.open && (
                        <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 z-50 overflow-hidden">
                            <div className="px-4 py-3 border-b border-slate-100">
                                <p className="text-sm font-bold text-slate-800">
                                    Directeur Général
                                </p>
                                <p className="text-xs text-slate-400">
                                    dg@microfin.bj
                                </p>
                            </div>
                            <div className="py-1">
                                {PROFILE_MENU.map((item, i) => (
                                    <button
                                        key={i}
                                        className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition cursor-pointer"
                                    >
                                        <span>{item.icon}</span>
                                        {item.label}
                                    </button>
                                ))}
                            </div>
                            <div className="border-t border-slate-100 py-1">
                                <button className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition cursor-pointer font-medium">
                                    <span>🚪</span>
                                    Se déconnecter
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
