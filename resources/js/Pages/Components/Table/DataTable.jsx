import { useState, useMemo } from "react";

// ─── Icônes de tri ─────────────────────────────────────────────────────────────
function SortIcon({ direction }) {
    if (!direction) return (
        <span className="inline-flex flex-col gap-[2px] ml-1 opacity-30">
            <span className="border-l-[4px] border-r-[4px] border-b-[5px] border-l-transparent border-r-transparent border-b-slate-500" />
            <span className="border-l-[4px] border-r-[4px] border-t-[5px] border-l-transparent border-r-transparent border-t-slate-500" />
        </span>
    );
    return direction === "asc"
        ? <span className="inline-block ml-1 text-sky-500 text-[10px] leading-none">▲</span>
        : <span className="inline-block ml-1 text-sky-500 text-[10px] leading-none">▼</span>;
}

// ─── DataTable ─────────────────────────────────────────────────────────────────
/**
 * Props :
 *  - columns : [{ key, label, sortable?, render?(value, row) => JSX, className? }]
 *  - data    : array of objects
 *  - pageSize: number (default 10)
 *  - searchPlaceholder: string
 *  - searchKeys: [string]  — clés sur lesquelles porte la recherche globale
 *  - actions?: (row) => JSX  — colonne d'actions optionnelle
 *  - emptyMessage?: string
 */
export default function DataTable({
    columns = [],
    data = [],
    pageSize = 10,
    searchPlaceholder = "Rechercher…",
    searchKeys = [],
    actions,
    emptyMessage = "Aucun résultat trouvé.",
}) {
    const [search,    setSearch]    = useState("");
    const [sortKey,   setSortKey]   = useState(null);
    const [sortDir,   setSortDir]   = useState("asc");  // "asc" | "desc"
    const [page,      setPage]      = useState(1);

    // ── Recherche ──────────────────────────────────────────────────────────────
    const filtered = useMemo(() => {
        if (!search.trim()) return data;
        const q = search.toLowerCase();
        return data.filter(row =>
            (searchKeys.length ? searchKeys : columns.map(c => c.key))
                .some(key => String(row[key] ?? "").toLowerCase().includes(q))
        );
    }, [data, search, searchKeys, columns]);

    // ── Tri ────────────────────────────────────────────────────────────────────
    const sorted = useMemo(() => {
        if (!sortKey) return filtered;
        return [...filtered].sort((a, b) => {
            const va = a[sortKey] ?? "";
            const vb = b[sortKey] ?? "";
            const cmp = typeof va === "number"
                ? va - vb
                : String(va).localeCompare(String(vb), "fr", { sensitivity: "base" });
            return sortDir === "asc" ? cmp : -cmp;
        });
    }, [filtered, sortKey, sortDir]);

    // ── Pagination ─────────────────────────────────────────────────────────────
    const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
    const currentPage = Math.min(page, totalPages);
    const paginated = sorted.slice((currentPage - 1) * pageSize, currentPage * pageSize);

    const handleSort = (key) => {
        if (sortKey === key) {
            setSortDir(d => d === "asc" ? "desc" : "asc");
        } else {
            setSortKey(key);
            setSortDir("asc");
        }
        setPage(1);
    };

    const handleSearch = (e) => {
        setSearch(e.target.value);
        setPage(1);
    };

    // Pages à afficher dans la pagination
    const pageNumbers = useMemo(() => {
        const delta = 2;
        const range = [];
        for (let i = Math.max(1, currentPage - delta); i <= Math.min(totalPages, currentPage + delta); i++) {
            range.push(i);
        }
        if (range[0] > 2) range.unshift("...");
        if (range[0] !== 1) range.unshift(1);
        if (range[range.length - 1] < totalPages - 1) range.push("...");
        if (range[range.length - 1] !== totalPages) range.push(totalPages);
        return range;
    }, [currentPage, totalPages]);

    return (
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">

            {/* ── Barre de recherche ── */}
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between gap-4 flex-wrap">
                <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none">🔍</span>
                    <input
                        type="text"
                        value={search}
                        onChange={handleSearch}
                        placeholder={searchPlaceholder}
                        className="pl-9 pr-4 py-1.5 text-sm rounded-lg border border-slate-200 bg-slate-50 text-slate-800 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100 w-56 transition"
                    />
                    {search && (
                        <button
                            onClick={() => { setSearch(""); setPage(1); }}
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-sm cursor-pointer"
                        >
                            ✕
                        </button>
                    )}
                </div>
                <p className="text-xs text-slate-400">
                    {sorted.length} résultat{sorted.length !== 1 ? "s" : ""}
                    {search ? ` pour « ${search} »` : ""}
                </p>
            </div>

            {/* ── Tableau (desktop) / Cards (mobile) ── */}

            {/* Desktop */}
            <div className="hidden sm:block overflow-x-auto">
                <table className="w-full text-sm">
                    <thead className="bg-slate-50 text-slate-500 uppercase text-xs tracking-wide">
                        <tr>
                            {columns.map(col => (
                                <th
                                    key={col.key}
                                    className={`px-4 py-3 text-left font-semibold whitespace-nowrap select-none
                                        ${col.sortable !== false ? "cursor-pointer hover:text-slate-800 hover:bg-slate-100 transition" : ""}
                                        ${col.className ?? ""}`}
                                    onClick={() => col.sortable !== false && handleSort(col.key)}
                                >
                                    {col.label}
                                    {col.sortable !== false && (
                                        <SortIcon direction={sortKey === col.key ? sortDir : null} />
                                    )}
                                </th>
                            ))}
                            {actions && <th className="px-4 py-3 text-left font-semibold">Actions</th>}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {paginated.length === 0 ? (
                            <tr>
                                <td colSpan={columns.length + (actions ? 1 : 0)} className="py-14 text-center text-slate-400 text-sm">
                                    {emptyMessage}
                                </td>
                            </tr>
                        ) : paginated.map((row, i) => (
                            <tr key={row.id ?? i} className="hover:bg-sky-50/50 transition-colors">
                                {columns.map(col => (
                                    <td
                                        key={col.key}
                                        className={`px-4 py-3 text-slate-700 ${col.className ?? ""}`}
                                    >
                                        {col.render ? col.render(row[col.key], row) : row[col.key]}
                                    </td>
                                ))}
                                {actions && (
                                    <td className="px-4 py-3">{actions(row)}</td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Mobile — cartes */}
            <div className="sm:hidden divide-y divide-slate-100">
                {paginated.length === 0 ? (
                    <div className="py-14 text-center text-slate-400 text-sm">{emptyMessage}</div>
                ) : paginated.map((row, i) => (
                    <div key={row.id ?? i} className="px-4 py-4 space-y-2">
                        {columns.map(col => (
                            <div key={col.key} className="flex justify-between items-start gap-2">
                                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide flex-shrink-0">
                                    {col.label}
                                </span>
                                <span className="text-sm text-slate-700 text-right">
                                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                                </span>
                            </div>
                        ))}
                        {actions && (
                            <div className="pt-1">{actions(row)}</div>
                        )}
                    </div>
                ))}
            </div>

            {/* ── Pagination ── */}
            <div className="px-5 py-3 border-t border-slate-100 flex items-center justify-between gap-3 flex-wrap">
                <p className="text-xs text-slate-400">
                    Affichage de{" "}
                    <span className="font-semibold text-slate-600">
                        {sorted.length === 0 ? 0 : (currentPage - 1) * pageSize + 1}–{Math.min(currentPage * pageSize, sorted.length)}
                    </span>{" "}
                    sur <span className="font-semibold text-slate-600">{sorted.length}</span>
                </p>

                {totalPages > 1 && (
                    <div className="flex items-center gap-1">
                        {/* Précédent */}
                        <button
                            onClick={() => setPage(p => Math.max(1, p - 1))}
                            disabled={currentPage === 1}
                            className="w-7 h-7 rounded flex items-center justify-center text-xs font-semibold text-slate-500 hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed transition cursor-pointer"
                        >
                            ‹
                        </button>

                        {pageNumbers.map((p, i) =>
                            p === "..." ? (
                                <span key={`ellipsis-${i}`} className="w-7 h-7 flex items-center justify-center text-xs text-slate-400">…</span>
                            ) : (
                                <button
                                    key={p}
                                    onClick={() => setPage(p)}
                                    className={`w-7 h-7 rounded flex items-center justify-center text-xs font-semibold transition cursor-pointer
                                        ${currentPage === p
                                            ? "bg-sky-500 text-white shadow-sm"
                                            : "text-slate-500 hover:bg-slate-100"}`}
                                >
                                    {p}
                                </button>
                            )
                        )}

                        {/* Suivant */}
                        <button
                            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                            disabled={currentPage === totalPages}
                            className="w-7 h-7 rounded flex items-center justify-center text-xs font-semibold text-slate-500 hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed transition cursor-pointer"
                        >
                            ›
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}