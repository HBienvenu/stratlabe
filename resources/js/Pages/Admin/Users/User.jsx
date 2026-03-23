import { useState } from "react";
import { Head } from "@inertiajs/react";

// ─── Static Data ───────────────────────────────────────────────────────────────
const SITES = [
    {
        id: 1,
        nom: "Agence Cotonou Centre",
        code: "COT-01",
        ville: "Cotonou",
        region: "Littoral",
        responsable: "Adjonou Koffi",
        clients: 412,
        encours: 87_400_000,
        statut: "actif",
    },
    {
        id: 2,
        nom: "Agence Porto-Novo",
        code: "PNV-01",
        ville: "Porto-Novo",
        region: "Ouémé",
        responsable: "Mèdèssè Rosaline",
        clients: 278,
        encours: 54_200_000,
        statut: "actif",
    },
    {
        id: 3,
        nom: "Agence Parakou",
        code: "PAR-01",
        ville: "Parakou",
        region: "Borgou",
        responsable: "Idrissou Moussa",
        clients: 193,
        encours: 38_700_000,
        statut: "actif",
    },
    {
        id: 4,
        nom: "Agence Abomey",
        code: "ABO-01",
        ville: "Abomey",
        region: "Zou",
        responsable: "Hounsounou Aline",
        clients: 156,
        encours: 29_100_000,
        statut: "actif",
    },
    {
        id: 5,
        nom: "Agence Natitingou",
        code: "NAT-01",
        ville: "Natitingou",
        region: "Atacora",
        responsable: "Biotou Samari",
        clients: 89,
        encours: 15_600_000,
        statut: "inactif",
    },
    {
        id: 6,
        nom: "Agence Lokossa",
        code: "LOK-01",
        ville: "Lokossa",
        region: "Mono",
        responsable: "Dèdèhou Clarisse",
        clients: 134,
        encours: 22_800_000,
        statut: "actif",
    },
];

const STATS = [
    {
        label: "Sites actifs",
        value: "5",
        sub: "+1 ce mois",
        icon: "🏦",
        accent: "border-sky-500",
        subColor: "text-sky-500",
    },
    {
        label: "Total clients",
        value: "1 262",
        sub: "+84 ce mois",
        icon: "👥",
        accent: "border-emerald-500",
        subColor: "text-emerald-500",
    },
    {
        label: "Encours global",
        value: "248 M FCFA",
        sub: "+12% vs N-1",
        icon: "💰",
        accent: "border-amber-500",
        subColor: "text-amber-500",
    },
    {
        label: "Taux remboursement",
        value: "94,3 %",
        sub: "Objectif 95%",
        icon: "📈",
        accent: "border-violet-500",
        subColor: "text-violet-500",
    },
];

const RECENT_CREDITS = [
    {
        ref: "CRD-2025-0891",
        client: "Ahissou Bénédicte",
        site: "Cotonou Centre",
        montant: 1_500_000,
        statut: "approuvé",
        date: "20 mars 2025",
    },
    {
        ref: "CRD-2025-0890",
        client: "Atchadé Gervais",
        site: "Porto-Novo",
        montant: 800_000,
        statut: "en attente",
        date: "20 mars 2025",
    },
    {
        ref: "CRD-2025-0889",
        client: "Gnimavo Lucie",
        site: "Parakou",
        montant: 2_200_000,
        statut: "approuvé",
        date: "19 mars 2025",
    },
    {
        ref: "CRD-2025-0888",
        client: "Sogbo Mathieu",
        site: "Abomey",
        montant: 500_000,
        statut: "rejeté",
        date: "19 mars 2025",
    },
    {
        ref: "CRD-2025-0887",
        client: "Dossou Faridath",
        site: "Lokossa",
        montant: 1_000_000,
        statut: "approuvé",
        date: "18 mars 2025",
    },
];

const ENCOURS_REGIONS = [
    { label: "Littoral", pct: 100, val: "87,4 M" },
    { label: "Ouémé", pct: 62, val: "54,2 M" },
    { label: "Borgou", pct: 44, val: "38,7 M" },
    { label: "Zou", pct: 33, val: "29,1 M" },
    { label: "Mono", pct: 26, val: "22,8 M" },
];

const NAV_ITEMS = [
    { icon: "⊞", label: "Tableau de bord", key: "dashboard" },
    { icon: "🏦", label: "Sites / Agences", key: "sites" },
    { icon: "👥", label: "Clients", key: "clients" },
    { icon: "💳", label: "Crédits", key: "credits" },
    { icon: "📊", label: "Rapports", key: "rapports" },
    { icon: "⚙️", label: "Paramètres", key: "parametres" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fmt = (n) => new Intl.NumberFormat("fr-FR").format(n) + " FCFA";

const statusClasses = {
    actif: "bg-emerald-100 text-emerald-700",
    inactif: "bg-red-100 text-red-700",
    approuvé: "bg-emerald-100 text-emerald-700",
    "en attente": "bg-amber-100 text-amber-700",
    rejeté: "bg-red-100 text-red-700",
};

const StatusBadge = ({ statut }) => (
    <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${statusClasses[statut] ?? "bg-gray-100 text-gray-600"}`}
    >
        {statut.charAt(0).toUpperCase() + statut.slice(1)}
    </span>
);

// ─── Main Component ───────────────────────────────────────────────────────────
export default function AdminDashboard() {
    const [active, setActive] = useState("dashboard");
    const [sideOpen, setSideOpen] = useState(true);
    const [search, setSearch] = useState("");

    const filteredSites = SITES.filter(
        (s) =>
            s.nom.toLowerCase().includes(search.toLowerCase()) ||
            s.ville.toLowerCase().includes(search.toLowerCase()),
    );

    return (
        <>
            <Head title="Administration – MicroFinance" />

            <div className="flex min-h-screen bg-slate-50">
                {/* ══ SIDEBAR ══════════════════════════════════════════════════════════ */}
                <aside
                    className={`fixed top-0 left-0 bottom-0 z-50 flex flex-col bg-gradient-to-b from-slate-900 to-slate-800 shadow-2xl transition-all duration-300 overflow-hidden ${sideOpen ? "w-60" : "w-[68px]"}`}
                >
                    {/* Logo */}
                    <div className="flex items-center gap-3 px-4 py-5 border-b border-white/10 flex-shrink-0">
                        <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center text-lg shadow-lg">
                            🏦
                        </div>
                        {sideOpen && (
                            <div className="overflow-hidden whitespace-nowrap">
                                <p className="text-white font-bold text-sm leading-tight">
                                    MicroFin
                                </p>
                                <p className="text-slate-400 text-xs">
                                    Administration
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Nav */}
                    <nav className="flex-1 px-2 py-3 space-y-0.5 overflow-y-auto">
                        {NAV_ITEMS.map((item) => (
                            <button
                                key={item.key}
                                onClick={() => setActive(item.key)}
                                className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg border-l-[3px] text-sm font-medium transition-all duration-150 cursor-pointer whitespace-nowrap
                  ${
                      active === item.key
                          ? "border-sky-400 bg-sky-400/10 text-sky-400"
                          : "border-transparent text-slate-400 hover:bg-white/5 hover:text-slate-200"
                  }`}
                            >
                                <span className="text-lg flex-shrink-0">
                                    {item.icon}
                                </span>
                                {sideOpen && item.label}
                            </button>
                        ))}
                    </nav>

                    {/* Toggle */}
                    <div className="px-2 py-3 border-t border-white/10 flex-shrink-0">
                        <button
                            onClick={() => setSideOpen(!sideOpen)}
                            className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-slate-400 hover:bg-white/5 hover:text-slate-200 text-sm transition-all cursor-pointer whitespace-nowrap"
                        >
                            <span className="flex-shrink-0 text-base">
                                {sideOpen ? "◀" : "▶"}
                            </span>
                            {sideOpen && "Réduire"}
                        </button>
                    </div>
                </aside>

                {/* ══ MAIN ═════════════════════════════════════════════════════════════ */}
                <div
                    className={`flex flex-col flex-1 transition-all duration-300 min-w-0 ${sideOpen ? "ml-60" : "ml-[68px]"}`}
                >
                    {/* ── HEADER ── */}
                    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 px-7 h-16 flex items-center justify-between shadow-sm flex-shrink-0">
                        <div>
                            <h1 className="text-lg font-bold text-slate-900 leading-tight">
                                {NAV_ITEMS.find((n) => n.key === active)
                                    ?.label ?? "Dashboard"}
                            </h1>
                            <p className="text-xs text-slate-400">
                                Lundi 23 mars 2025 · Exercice en cours
                            </p>
                        </div>

                        <div className="flex items-center gap-4">
                            {/* Search */}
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

                            {/* Notifications */}
                            <div className="relative cursor-pointer">
                                <span className="text-xl">🔔</span>
                                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold rounded-full px-1 min-w-[16px] text-center leading-4">
                                    3
                                </span>
                            </div>

                            {/* Avatar */}
                            <div className="flex items-center gap-2.5 cursor-pointer">
                                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-sky-500 to-violet-500 flex items-center justify-center text-white font-bold text-sm shadow flex-shrink-0">
                                    DG
                                </div>
                                <div className="hidden md:block">
                                    <p className="text-sm font-semibold text-slate-800 leading-tight">
                                        Directeur Général
                                    </p>
                                    <p className="text-xs text-slate-400">
                                        Siège social
                                    </p>
                                </div>
                            </div>
                        </div>
                    </header>

                    {/* ── CONTENT ── */}
                    <main className="flex-1 p-7 overflow-y-auto">
                        {/* KPI Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-7">
                            {STATS.map((s, i) => (
                                <div
                                    key={i}
                                    className={`bg-white rounded-2xl p-5 shadow-sm border-t-4 ${s.accent} flex flex-col gap-2`}
                                >
                                    <div className="flex justify-between items-start">
                                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                                            {s.label}
                                        </p>
                                        <span className="text-2xl">
                                            {s.icon}
                                        </span>
                                    </div>
                                    <p className="text-3xl font-extrabold text-slate-900">
                                        {s.value}
                                    </p>
                                    <p
                                        className={`text-xs font-semibold ${s.subColor}`}
                                    >
                                        {s.sub}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* Body grid */}
                        <div className="grid grid-cols-1 xl:grid-cols-[1fr_340px] gap-6 items-start">
                            {/* ── Sites Table ── */}
                            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                                    <h2 className="text-base font-bold text-slate-900">
                                        Sites / Agences
                                    </h2>
                                    <button className="bg-sky-500 hover:bg-sky-600 text-white text-sm font-semibold px-4 py-1.5 rounded-lg transition cursor-pointer">
                                        + Nouveau site
                                    </button>
                                </div>

                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead className="bg-slate-50 text-slate-500 uppercase text-xs tracking-wide">
                                            <tr>
                                                {[
                                                    "Code",
                                                    "Nom du site",
                                                    "Région",
                                                    "Responsable",
                                                    "Clients",
                                                    "Encours",
                                                    "Statut",
                                                    "",
                                                ].map((h) => (
                                                    <th
                                                        key={h}
                                                        className="px-4 py-3 text-left font-semibold whitespace-nowrap"
                                                    >
                                                        {h}
                                                    </th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-50">
                                            {filteredSites.map((site) => (
                                                <tr
                                                    key={site.id}
                                                    className="hover:bg-sky-50/60 transition-colors"
                                                >
                                                    <td className="px-4 py-3 font-mono text-slate-400 text-xs">
                                                        {site.code}
                                                    </td>
                                                    <td className="px-4 py-3 font-semibold text-slate-800 whitespace-nowrap">
                                                        {site.nom}
                                                    </td>
                                                    <td className="px-4 py-3 text-slate-500 whitespace-nowrap">
                                                        {site.region}
                                                    </td>
                                                    <td className="px-4 py-3 text-slate-500 whitespace-nowrap">
                                                        {site.responsable}
                                                    </td>
                                                    <td className="px-4 py-3 font-bold text-slate-800 text-right">
                                                        {site.clients.toLocaleString(
                                                            "fr-FR",
                                                        )}
                                                    </td>
                                                    <td className="px-4 py-3 text-slate-700 whitespace-nowrap text-right">
                                                        {fmt(site.encours)}
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <StatusBadge
                                                            statut={site.statut}
                                                        />
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <button className="text-xs border border-slate-200 text-slate-500 hover:border-sky-400 hover:text-sky-600 px-3 py-1 rounded-md transition cursor-pointer">
                                                            Voir
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>

                                    {filteredSites.length === 0 && (
                                        <div className="py-12 text-center text-slate-400 text-sm">
                                            Aucun site trouvé pour «&nbsp;
                                            {search}&nbsp;».
                                        </div>
                                    )}
                                </div>

                                {/* Pagination */}
                                <div className="px-6 py-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                                    <span>
                                        Affichage de {filteredSites.length} sur{" "}
                                        {SITES.length} sites
                                    </span>
                                    <div className="flex gap-1">
                                        {["‹", "1", "2", "›"].map((p) => (
                                            <button
                                                key={p}
                                                className={`w-7 h-7 rounded flex items-center justify-center transition cursor-pointer text-xs font-semibold
                        ${p === "1" ? "bg-sky-500 text-white" : "hover:bg-slate-100 text-slate-500"}`}
                                            >
                                                {p}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* ── Right column ── */}
                            <div className="flex flex-col gap-5">
                                {/* Encours par région */}
                                <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-5 text-white shadow-lg">
                                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-4">
                                        Encours par région
                                    </p>
                                    <div className="space-y-3">
                                        {ENCOURS_REGIONS.map((r) => (
                                            <div key={r.label}>
                                                <div className="flex justify-between text-xs mb-1">
                                                    <span className="text-slate-300">
                                                        {r.label}
                                                    </span>
                                                    <span className="text-sky-400 font-bold">
                                                        {r.val} FCFA
                                                    </span>
                                                </div>
                                                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-gradient-to-r from-sky-400 to-sky-500 rounded-full transition-all"
                                                        style={{
                                                            width: `${r.pct}%`,
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Dernières demandes */}
                                <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                                    <div className="px-5 py-4 border-b border-slate-100">
                                        <h3 className="text-sm font-bold text-slate-900">
                                            Dernières demandes de crédit
                                        </h3>
                                    </div>
                                    <div className="divide-y divide-slate-50">
                                        {RECENT_CREDITS.map((c, i) => (
                                            <div
                                                key={i}
                                                className="px-5 py-3 hover:bg-slate-50 transition-colors"
                                            >
                                                <div className="flex justify-between items-start mb-1">
                                                    <p className="text-sm font-semibold text-slate-800">
                                                        {c.client}
                                                    </p>
                                                    <StatusBadge
                                                        statut={c.statut}
                                                    />
                                                </div>
                                                <div className="flex justify-between items-center">
                                                    <p className="text-xs text-slate-400">
                                                        {c.site} · {c.date}
                                                    </p>
                                                    <p className="text-xs font-bold text-sky-600 whitespace-nowrap ml-2">
                                                        {fmt(c.montant)}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="px-5 py-3 border-t border-slate-100">
                                        <button className="text-xs text-sky-500 hover:text-sky-700 font-semibold transition cursor-pointer">
                                            Voir toutes les demandes →
                                        </button>
                                    </div>
                                </div>

                                {/* Alerte agence inactive */}
                                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex gap-3">
                                    <span className="text-xl flex-shrink-0">
                                        ⚠️
                                    </span>
                                    <div>
                                        <p className="text-sm font-semibold text-amber-800">
                                            Agence Natitingou inactive
                                        </p>
                                        <p className="text-xs text-amber-600 mt-0.5">
                                            Aucune activité enregistrée depuis
                                            30 jours. Veuillez contacter le
                                            responsable.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </main>

                    {/* ── FOOTER ── */}
                    <footer className="px-7 py-3 border-t border-slate-200 bg-white flex items-center justify-between text-xs text-slate-400 flex-shrink-0">
                        <span>© 2025 MicroFin · Tous droits réservés</span>
                        <span>v1.0.0</span>
                    </footer>
                </div>
            </div>
        </>
    );
}
