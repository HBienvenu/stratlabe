import { useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "./Navbar";
import Footer from "./Footer";
import AOS from "aos";
import "aos/dist/aos.css";

gsap.registerPlugin(ScrollTrigger);

// ─── HOOK DARK MODE SANS FLASH ────────────────────────────────────────────────
// Clé unique "theme" — identique au script dans app.blade.php
// ─────────────────────────────────────────────────────────────────────────────
function useDarkMode() {
    const [dark, _setDark] = useState(() => {
        if (typeof window === "undefined") return false;
        const stored = localStorage.getItem("theme"); // ✅ clé "theme"
        if (stored) return stored === "dark";
        return window.matchMedia("(prefers-color-scheme: dark)").matches;
    });

    const setDark = (value) => {
        _setDark(value);
        if (value) {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark"); // ✅ clé "theme"
        } else {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light"); // ✅ clé "theme"
        }
    };

    useEffect(() => {
        const stored = localStorage.getItem("theme"); // ✅ clé "theme"
        const prefersDark = window.matchMedia(
            "(prefers-color-scheme: dark)",
        ).matches;
        const shouldBeDark = stored ? stored === "dark" : prefersDark;
        _setDark(shouldBeDark);
        document.documentElement.classList.toggle("dark", shouldBeDark);
    }, []);

    return [dark, setDark];
}

// ─── LAYOUT ───────────────────────────────────────────────────────────────────
export default function SiteLayout({ children }) {
    const [dark, setDark] = useDarkMode();

    useEffect(() => {
        AOS.init({
            duration: 700,
            easing: "ease-out-cubic",
            once: true,
            offset: 60,
        });

        import("gsap/ScrollToPlugin").then(({ ScrollToPlugin }) => {
            gsap.registerPlugin(ScrollToPlugin);
        });

        const link = document.createElement("link");
        link.href =
            "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&display=swap";
        link.rel = "stylesheet";
        document.head.appendChild(link);
    }, []);

    return (
        <div className="overflow-x-hidden flex flex-col min-h-screen">
            <Navbar dark={dark} setDark={setDark} />
            <main className="flex-1">{children}</main>
            <Footer />
        </div>
    );
}
