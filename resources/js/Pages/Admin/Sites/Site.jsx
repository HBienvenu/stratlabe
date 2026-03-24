import { Head } from "@inertiajs/react";
import AdminLayout from "../../Layouts/Admin/AdminLayout";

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

// ─── Page ──────────────────────────────────────────────────────────────────────
export default function AdminDashboard() {
    return (
        <AdminLayout>
            <Head title="Tableau de bord – MicroFinance" />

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
                            <span className="text-2xl">{s.icon}</span>
                        </div>
                        <p className="text-3xl font-extrabold text-slate-900">
                            {s.value}
                        </p>
                        <p className={`text-xs font-semibold ${s.subColor}`}>
                            {s.sub}
                        </p>
                    </div>
                ))}
            </div>

            {/* Body grid */}
            <div className="grid grid-cols-1 xl:grid-cols-[1fr_340px] gap-6 items-start">
                {/* ── Table Sites ── */}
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
                                {SITES.map((site) => (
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
                                            <StatusBadge statut={site.statut} />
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
                    </div>
                    <div className="px-6 py-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                        <span>
                            Affichage de {SITES.length} sur {SITES.length} sites
                        </span>
                        <div className="flex gap-1">
                            {["‹", "1", "2", "›"].map((p) => (
                                <button
                                    key={p}
                                    className={`w-7 h-7 rounded flex items-center justify-center transition cursor-pointer text-xs font-semibold ${p === "1" ? "bg-sky-500 text-white" : "hover:bg-slate-100 text-slate-500"}`}
                                >
                                    {p}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* ── Colonne droite ── */}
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
                                            className="h-full bg-gradient-to-r from-sky-400 to-sky-500 rounded-full"
                                            style={{ width: `${r.pct}%` }}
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
                                        <StatusBadge statut={c.statut} />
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

                    {/* Alerte */}
                    <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex gap-3">
                        <span className="text-xl flex-shrink-0">⚠️</span>
                        <div>
                            <p className="text-sm font-semibold text-amber-800">
                                Agence Natitingou inactive
                            </p>
                            <p className="text-xs text-amber-600 mt-0.5">
                                Aucune activité enregistrée depuis 30 jours.
                                Veuillez contacter le responsable.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
