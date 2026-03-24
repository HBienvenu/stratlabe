import { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import Footer from "./Footer";

export default function AdminLayout({ children, title }) {
    const [active, setActive] = useState("dashboard");
    const [sideOpen, setSideOpen] = useState(true);
    const [openMenu, setOpenMenu] = useState(null);
    const [search, setSearch] = useState("");

    return (
        <div className="flex min-h-screen bg-slate-50">
            {/* ══ SIDEBAR ══ */}
            <Sidebar
                active={active}
                setActive={setActive}
                sideOpen={sideOpen}
                setSideOpen={setSideOpen}
                openMenu={openMenu}
                setOpenMenu={setOpenMenu}
            />

            {/* ══ MAIN WRAPPER ══ */}
            <div
                className={`flex flex-col flex-1 transition-all duration-300 min-w-0 ${sideOpen ? "ml-60" : "ml-[68px]"}`}
            >
                {/* ── HEADER ── */}
                <Header active={active} search={search} setSearch={setSearch} />

                {/* ── PAGE CONTENT ── */}
                <main className="flex-1 p-7 overflow-y-auto">{children}</main>

                {/* ── FOOTER ── */}
                <Footer />
            </div>
        </div>
    );
}
