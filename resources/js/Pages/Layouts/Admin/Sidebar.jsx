const NAV_ITEMS = [
    { icon: "⊞", label: "Tableau de bord", key: "dashboard" },
    { icon: "🏦", label: "Sites / Agences", key: "sites" },
    { icon: "👥", label: "Clients", key: "clients" },
    {
        icon: "💳",
        label: "Crédits",
        key: "credits",
        children: [
            { label: "Toutes les demandes", key: "credits-all" },
            { label: "En attente", key: "credits-pending" },
            { label: "Approuvés", key: "credits-approved" },
            { label: "Rejetés", key: "credits-rejected" },
        ],
    },
    {
        icon: "📊",
        label: "Rapports",
        key: "rapports",
        children: [
            { label: "Rapport mensuel", key: "rapports-monthly" },
            { label: "Rapport trimestriel", key: "rapports-quarterly" },
            { label: "Rapport annuel", key: "rapports-annual" },
            { label: "Exporter les données", key: "rapports-export" },
        ],
    },
    { icon: "⚙️", label: "Paramètres", key: "parametres" },
];

export { NAV_ITEMS };

export default function Sidebar({
    active,
    setActive,
    sideOpen,
    setSideOpen,
    openMenu,
    setOpenMenu,
}) {
    return (
        <aside
            className={`fixed top-0 left-0 bottom-0 z-50 flex flex-col bg-gradient-to-b from-slate-900 to-slate-800 shadow-2xl transition-all duration-300 overflow-hidden ${sideOpen ? "w-60" : "w-[68px]"}`}
        >
            {/* ── Logo ── */}
            <div className="flex items-center gap-3 px-4 h-16 border-b border-white/10 flex-shrink-0">
                <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center text-lg shadow-lg">
                    🏦
                </div>
                {sideOpen && (
                    <div className="overflow-hidden whitespace-nowrap">
                        <p className="text-white font-bold text-sm leading-tight">
                            MicroFin
                        </p>
                        <p className="text-slate-400 text-xs">Administration</p>
                    </div>
                )}
            </div>

            {/* ── Nav ── */}
            <nav className="flex-1 px-2 py-3 space-y-0.5 overflow-y-auto">
                {NAV_ITEMS.map((item) => {
                    const hasChildren = !!item.children;
                    const isParentActive =
                        active === item.key ||
                        item.children?.some((c) => c.key === active);
                    const isExpanded = openMenu === item.key;

                    return (
                        <div key={item.key}>
                            {/* Parent */}
                            <button
                                onClick={() => {
                                    if (hasChildren) {
                                        setOpenMenu(
                                            isExpanded ? null : item.key,
                                        );
                                    } else {
                                        setActive(item.key);
                                        setOpenMenu(null);
                                    }
                                }}
                                className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg border-l-[3px] text-sm font-medium transition-all duration-150 cursor-pointer whitespace-nowrap
                                    ${
                                        isParentActive
                                            ? "border-sky-400 bg-sky-400/10 text-sky-400"
                                            : "border-transparent text-slate-400 hover:bg-white/5 hover:text-slate-200"
                                    }`}
                            >
                                <span className="text-lg flex-shrink-0">
                                    {item.icon}
                                </span>
                                {sideOpen && (
                                    <>
                                        <span className="flex-1 text-left">
                                            {item.label}
                                        </span>
                                        {hasChildren && (
                                            <span
                                                className="text-xs transition-transform duration-300 ease-in-out"
                                                style={{
                                                    display: "inline-block",
                                                    transform: isExpanded
                                                        ? "rotate(180deg)"
                                                        : "rotate(0deg)",
                                                }}
                                            >
                                                ▾
                                            </span>
                                        )}
                                    </>
                                )}
                            </button>

                            {/* Children — animé via max-height */}
                            {hasChildren && sideOpen && (
                                <div
                                    style={{
                                        maxHeight: isExpanded
                                            ? `${item.children.length * 44}px`
                                            : "0px",
                                        opacity: isExpanded ? 1 : 0,
                                        overflow: "hidden",
                                        transition:
                                            "max-height 0.3s ease, opacity 0.25s ease",
                                    }}
                                >
                                    <div className="ml-4 mt-0.5 mb-1 space-y-0.5 border-l border-white/10 pl-3">
                                        {item.children.map((child) => (
                                            <button
                                                key={child.key}
                                                onClick={() =>
                                                    setActive(child.key)
                                                }
                                                className={`flex items-center gap-2 w-full px-3 py-2 rounded-lg text-xs font-medium transition-all duration-150 cursor-pointer whitespace-nowrap
                                                    ${
                                                        active === child.key
                                                            ? "bg-sky-400/15 text-sky-400"
                                                            : "text-slate-500 hover:bg-white/5 hover:text-slate-300"
                                                    }`}
                                            >
                                                <span
                                                    className="w-1.5 h-1.5 rounded-full flex-shrink-0 transition-colors duration-150"
                                                    style={{
                                                        background:
                                                            active === child.key
                                                                ? "#38bdf8"
                                                                : "#475569",
                                                    }}
                                                />
                                                {child.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </nav>

            {/* ── Toggle ── */}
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
    );
}
